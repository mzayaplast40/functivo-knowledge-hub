'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { normalizeOrigin } = require('./site-origin.cjs');
const { collectReadiness } = require('./check-phase11-readiness.cjs');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const REQUIRED_MIGRATION_DIRECTORY = path.join(PROJECT_ROOT, 'supabase', 'migrations');
const REQUIRED_STAGING_ARTIFACTS = new Set([
  'health',
  'browser',
  'performance',
  'migrations',
  'restore',
  'rollback'
]);

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const result = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || line.trimStart().startsWith('#')) continue;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    result[match[1]] = value;
  }
  return result;
}

function mergeEnvironment(root, suppliedEnvironment) {
  return {
    ...parseEnvFile(path.join(root, '.env')),
    ...suppliedEnvironment
  };
}

function isDateTime(value) {
  return typeof value === 'string' && value.trim() !== '' && Number.isFinite(Date.parse(value));
}

function readJsonFile(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function safeProjectFile(root, relativePath) {
  if (typeof relativePath !== 'string' || !relativePath.trim() || path.isAbsolute(relativePath)) return null;
  const candidate = path.resolve(root, relativePath);
  const relative = path.relative(root, candidate);
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return null;
  try {
    const realRoot = fs.realpathSync(root);
    const realCandidate = fs.realpathSync(candidate);
    const realRelative = path.relative(realRoot, realCandidate);
    if (!realRelative || realRelative === '..' || realRelative.startsWith(`..${path.sep}`) || path.isAbsolute(realRelative)) return null;
    if (!fs.statSync(realCandidate).isFile()) return null;
    return realCandidate;
  } catch {
    return null;
  }
}

function hashFile(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function inspectExternalFile(filePath, expectedHash, extension) {
  if (typeof filePath !== 'string' || !filePath.trim()) return { valid: false, detail: 'File path is not configured.' };
  if (typeof expectedHash !== 'string' || !/^[a-f0-9]{64}$/i.test(expectedHash)) {
    return { valid: false, detail: 'A 64-character SHA-256 digest is required.' };
  }
  const absolutePath = path.resolve(filePath);
  if (extension && path.extname(absolutePath).toLowerCase() !== extension) {
    return { valid: false, detail: `The file must have the ${extension} extension.` };
  }
  try {
    if (!fs.statSync(absolutePath).isFile()) return { valid: false, detail: 'Configured path is not a regular file.' };
    const actualHash = hashFile(absolutePath);
    return actualHash.toLowerCase() === expectedHash.toLowerCase()
      ? { valid: true, detail: `SHA-256 verified for ${path.basename(absolutePath)}.`, sha256: actualHash }
      : { valid: false, detail: `SHA-256 mismatch for ${path.basename(absolutePath)}.` };
  } catch {
    return { valid: false, detail: `File was not found or could not be read: ${path.basename(absolutePath)}.` };
  }
}

function listRequiredMigrations(root) {
  const directory = path.join(root, 'supabase', 'migrations');
  try {
    return fs.readdirSync(directory)
      .filter((name) => /^\d{14}_.+\.sql$/.test(name))
      .sort();
  } catch {
    return [];
  }
}

function verifyTarBackup(archivePath, expectedHash) {
  const inspected = inspectExternalFile(archivePath, expectedHash, '.gz');
  if (!inspected.valid) return inspected;
  const listing = spawnSync('tar', ['-tzf', path.resolve(archivePath)], {
    encoding: 'utf8',
    windowsHide: true,
    timeout: 15000,
    maxBuffer: 2 * 1024 * 1024
  });
  if (listing.error || listing.status !== 0) {
    return { valid: false, detail: 'Unable to inspect the gzip TAR archive with the system tar utility.' };
  }
  const entries = new Set(listing.stdout.split(/\r?\n/).filter(Boolean));
  if (!entries.has('schema.sql') || !entries.has('public-data.sql')) {
    return { valid: false, detail: 'Backup archive must contain schema.sql and public-data.sql at its root.' };
  }
  return { valid: true, detail: 'Backup archive structure and SHA-256 verified.' };
}

function validateOrigin(value, label) {
  const normalized = normalizeOrigin(value);
  return normalized.valid
    ? { valid: true, value: normalized.value, detail: `${label} has valid public HTTPS URL syntax; DNS and TLS still require live verification.` }
    : { valid: false, value: null, detail: normalized.reason };
}

function check(id, label, valid, detail) {
  return { id, label, status: valid ? 'ready' : 'blocked', detail };
}

function checkEvidenceArtifacts(root, artifacts) {
  if (!Array.isArray(artifacts)) {
    return { valid: false, detail: 'The evidence artifacts array is missing.' };
  }
  const seen = new Set();
  const failures = [];
  for (const artifact of artifacts) {
    const kind = String(artifact?.kind ?? '');
    if (!REQUIRED_STAGING_ARTIFACTS.has(kind)) continue;
    if (seen.has(kind)) {
      failures.push(`${kind}: duplicate evidence entry`);
      continue;
    }
    seen.add(kind);
    const resolved = safeProjectFile(root, artifact.path);
    if (!resolved) {
      failures.push(`${kind}: missing, unsafe, or non-project evidence file`);
      continue;
    }
    if (!/^[a-f0-9]{64}$/i.test(String(artifact.sha256 ?? ''))) {
      failures.push(`${kind}: SHA-256 is missing or invalid`);
      continue;
    }
    if (hashFile(resolved).toLowerCase() !== String(artifact.sha256).toLowerCase()) {
      failures.push(`${kind}: SHA-256 mismatch`);
    }
  }
  for (const kind of REQUIRED_STAGING_ARTIFACTS) {
    if (!seen.has(kind)) failures.push(`${kind}: evidence file not supplied`);
  }
  return failures.length
    ? { valid: false, detail: failures.join('; ') }
    : { valid: true, detail: 'All six staging evidence files exist inside the project and match their SHA-256 digests.' };
}

function collectPhase13Readiness({
  root = PROJECT_ROOT,
  target = 'staging',
  env = process.env,
  launchReadiness = null
} = {}) {
  const absoluteRoot = path.resolve(root);
  if (!['staging', 'production'].includes(target)) throw new TypeError('target must be staging or production.');
  const configuration = mergeEnvironment(absoluteRoot, env);
  const baseReadiness = launchReadiness || collectReadiness({
    origin: configuration.FUNCTIVO_SITE_ORIGIN || configuration.APP_ORIGIN || ''
  });
  const checks = [];

  checks.push(check(
    'phase11-launch-gate',
    'Previous launch readiness gate',
    Boolean(baseReadiness.launchReady && baseReadiness.productionDeploymentPermitted),
    baseReadiness.launchReady
      ? 'The existing Phase 11 launch gate is clear.'
      : `The existing Phase 11 launch gate remains blocked: ${(baseReadiness.blockers || []).join(', ') || 'review items remain'}.`
  ));

  const source = inspectExternalFile(
    configuration.FUNCTIVO_ORIGINAL_SOURCE_PATH,
    configuration.FUNCTIVO_ORIGINAL_SOURCE_SHA256,
    '.zip'
  );
  checks.push(check('original-functivo-source', 'Original Functivo source ZIP and SHA-256', source.valid, source.detail));

  const stagingOrigin = validateOrigin(configuration.FUNCTIVO_STAGING_ORIGIN, 'Staging origin');
  checks.push(check('staging-origin', 'Dedicated HTTPS Staging origin', stagingOrigin.valid, stagingOrigin.detail));

  const productionOrigin = validateOrigin(configuration.FUNCTIVO_PRODUCTION_ORIGIN, 'Production origin');
  const productionOriginSeparate = stagingOrigin.valid && productionOrigin.valid
    && stagingOrigin.value !== productionOrigin.value;
  checks.push(check(
    'separate-origins',
    'Staging and Production origins are separate',
    target === 'staging' ? (stagingOrigin.valid && (!configuration.FUNCTIVO_PRODUCTION_ORIGIN || productionOriginSeparate)) : productionOriginSeparate,
    productionOriginSeparate
      ? 'Staging and Production origins are syntactically valid and distinct.'
      : target === 'staging' && stagingOrigin.valid && !configuration.FUNCTIVO_PRODUCTION_ORIGIN
        ? 'Staging origin is valid; Production origin has not yet been configured.'
        : 'A valid Production HTTPS origin, distinct from Staging, is required.'
  ));

  const mergeApprovalPath = path.join(absoluteRoot, 'docs', 'phase13', 'MERGE-APPROVAL.json');
  const mergeApproval = readJsonFile(mergeApprovalPath);
  const mergeApprovalValid = Boolean(
    mergeApproval
    && mergeApproval.approved === true
    && mergeApproval.scope === 'knowledge-hub-into-functivo'
    && isDateTime(mergeApproval.approvedAt)
    && typeof mergeApproval.approvalReference === 'string'
    && mergeApproval.approvalReference.trim().length >= 4
    && source.valid
    && String(mergeApproval.sourceSha256 || '').toLowerCase() === source.sha256
  );
  checks.push(check(
    'merge-approval',
    'Separate approval for merging into the original Functivo site',
    mergeApprovalValid,
    mergeApprovalValid
      ? 'A dated merge approval is recorded and bound to the verified original source ZIP.'
      : 'A separate merge approval record bound to the verified original source SHA-256 is missing or invalid. Publishing approval alone does not substitute for merge approval.'
  ));

  const supabaseUrl = (() => {
    try {
      const parsed = new URL(String(configuration.SUPABASE_URL || ''));
      return parsed.protocol === 'https:' && !parsed.username && !parsed.password
        && parsed.pathname === '/' && !parsed.search && !parsed.hash;
    } catch {
      return false;
    }
  })();
  const supabaseReady = supabaseUrl && String(configuration.SUPABASE_PUBLISHABLE_KEY || '').trim().length > 0;
  checks.push(check(
    'staging-supabase-project',
    'Dedicated Supabase Staging project configuration',
    supabaseReady,
    supabaseReady
      ? 'Staging Supabase URL and publishable key are configured; migration and RLS evidence are still required.'
      : 'A dedicated HTTPS Supabase Staging URL and publishable key are not configured. Secret values are never printed by this check.'
  ));

  const stagingEvidencePath = path.join(absoluteRoot, 'docs', 'phase13', 'STAGING-VERIFICATION.json');
  const stagingEvidence = readJsonFile(stagingEvidencePath);
  const stagingEvidenceOrigin = validateOrigin(stagingEvidence?.origin, 'Recorded Staging evidence origin');
  const requiredMigrations = listRequiredMigrations(absoluteRoot);
  const appliedMigrations = Array.isArray(stagingEvidence?.migrations?.appliedFiles)
    ? [...stagingEvidence.migrations.appliedFiles].map(String).sort()
    : [];
  const migrationsMatch = requiredMigrations.length > 0
    && appliedMigrations.length === requiredMigrations.length
    && requiredMigrations.every((name, index) => name === appliedMigrations[index]);
  const evidenceChecks = stagingEvidence?.checks || {};
  const allStagingChecksPassed = ['health', 'browser', 'performance', 'migrations', 'backupRestore', 'rollback']
    .every((key) => evidenceChecks[key] === true);
  const stagingEvidenceValid = Boolean(
    stagingEvidence
    && stagingOrigin.valid
    && stagingEvidenceOrigin.valid
    && stagingEvidenceOrigin.value === stagingOrigin.value
    && isDateTime(stagingEvidence.verifiedAt)
    && typeof stagingEvidence.releaseId === 'string'
    && stagingEvidence.releaseId.trim().length >= 4
    && migrationsMatch
    && allStagingChecksPassed
  );
  checks.push(check(
    'staging-verification',
    'Staging health, browser, performance, migrations, backup/restore and rollback evidence',
    stagingEvidenceValid,
    stagingEvidenceValid
      ? `Staging release ${stagingEvidence.releaseId} has complete recorded checks and all ${requiredMigrations.length} migrations.`
      : 'A complete STAGING-VERIFICATION.json matching the configured Staging origin, all current migrations, six passed check flags and a release ID is required.'
  ));

  const artifactCheck = checkEvidenceArtifacts(absoluteRoot, stagingEvidence?.artifacts);
  checks.push(check('staging-evidence-files', 'Staging evidence files and SHA-256 manifest', artifactCheck.valid, artifactCheck.detail));

  const backup = stagingEvidence?.backup || {};
  const backupResult = verifyTarBackup(backup.archivePath, backup.sha256);
  const backupMetadataValid = Boolean(
    backupResult.valid
    && backup.structureVerified === true
    && backup.restoreTested === true
    && backup.restoreTarget === 'staging'
    && isDateTime(backup.testedAt)
  );
  checks.push(check(
    'staging-backup-restore',
    'Verified Staging database backup and successful restore test',
    backupMetadataValid,
    backupMetadataValid
      ? backupResult.detail + ' Restore evidence identifies Staging as the restore target.'
      : `${backupResult.detail} A successful restore to the isolated Staging project, with timestamp, must be recorded.`
  ));

  const productionApprovalPath = path.join(absoluteRoot, 'docs', 'phase13', 'PRODUCTION-APPROVAL.json');
  const productionApproval = readJsonFile(productionApprovalPath);
  const productionApprovalValid = Boolean(
    productionApproval
    && productionApproval.approved === true
    && productionApproval.scope === 'production-release'
    && isDateTime(productionApproval.approvedAt)
    && typeof productionApproval.approvalReference === 'string'
    && productionApproval.approvalReference.trim().length >= 4
    && stagingEvidence?.releaseId
    && productionApproval.stagingReleaseId === stagingEvidence.releaseId
  );
  checks.push(target === 'staging'
    ? {
      id: 'production-release-approval',
      label: 'Separate Production release approval tied to the verified Staging release',
      status: 'not_applicable',
      detail: 'Not required for a Staging-only preflight.'
    }
    : check(
      'production-release-approval',
      'Separate Production release approval tied to the verified Staging release',
      productionApprovalValid,
      productionApprovalValid
        ? 'Production release approval is recorded for the exact Staging release.'
        : 'A separate Production approval tied to the verified Staging release is missing or invalid.'
    ));

  const provider = String(configuration.FUNCTIVO_DEPLOYMENT_PROVIDER || '').trim();
  const providerValid = provider.length >= 2 && !/^(choose|none|example|todo|tbd)$/i.test(provider);
  checks.push(check(
    'deployment-provider',
    'Selected hosting/deployment provider',
    providerValid,
    providerValid ? 'A deployment provider is identified.' : 'Hosting provider has not been selected; no provider-specific deployment files were generated.'
  ));

  const blockers = checks.filter((item) => item.status === 'blocked');
  return {
    generatedAt: new Date().toISOString(),
    target,
    projectRoot: path.basename(absoluteRoot),
    preflightPassed: blockers.length === 0,
    deploymentExecuted: false,
    deploymentPermittedByThisTool: false,
    summary: {
      checks: checks.length,
      ready: checks.filter((item) => item.status === 'ready').length,
      blocked: blockers.length,
      notApplicable: checks.filter((item) => item.status === 'not_applicable').length
    },
    checks,
    blockers: blockers.map((item) => item.id)
  };
}

if (require.main === module) {
  const targetArg = process.argv.find((item) => item.startsWith('--target='));
  const target = targetArg ? targetArg.slice('--target='.length) : 'staging';
  try {
    const report = collectPhase13Readiness({ target });
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    process.exitCode = report.preflightPassed ? 0 : 2;
  } catch (error) {
    process.stderr.write(`Phase 13 preflight failed: ${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = {
  REQUIRED_STAGING_ARTIFACTS,
  collectPhase13Readiness,
  verifyTarBackup
};
