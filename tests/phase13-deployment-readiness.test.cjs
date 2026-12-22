'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const test = require('node:test');
const { collectPhase13Readiness } = require('../scripts/check-phase13-deployment-readiness.cjs');

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function writeJson(root, relativePath, value) {
  const filePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
  return filePath;
}

function createFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-phase13-'));
  fs.mkdirSync(path.join(root, 'supabase', 'migrations'), { recursive: true });
  const migrationNames = [
    '20261213000000_identity.sql',
    '20261214000000_platform.sql'
  ];
  for (const name of migrationNames) fs.writeFileSync(path.join(root, 'supabase', 'migrations', name), '-- test migration\n');

  const sourcePath = path.join(root, 'original-functivo.zip');
  fs.writeFileSync(sourcePath, 'fixture original Functivo source archive');
  const backupDirectory = path.join(root, 'backup-content');
  fs.mkdirSync(backupDirectory);
  fs.writeFileSync(path.join(backupDirectory, 'schema.sql'), 'CREATE TABLE fixture (id integer);\n');
  fs.writeFileSync(path.join(backupDirectory, 'public-data.sql'), 'INSERT INTO fixture VALUES (1);\n');
  const backupPath = path.join(root, 'staging-backup.tar.gz');
  execFileSync('tar', ['-czf', backupPath, '-C', backupDirectory, 'schema.sql', 'public-data.sql']);

  const artifactKinds = ['health', 'browser', 'performance', 'migrations', 'restore', 'rollback'];
  const artifacts = artifactKinds.map((kind) => {
    const relativePath = `docs/phase13/evidence/${kind}.json`;
    const filePath = path.join(root, relativePath);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify({ kind, verified: true })}\n`);
    return { kind, path: relativePath, sha256: sha256(filePath) };
  });

  const stagingOrigin = 'https://staging.fun-example.tld';
  const releaseId = 'staging-release-001';
  writeJson(root, 'docs/phase13/MERGE-APPROVAL.json', {
    approved: true,
    scope: 'knowledge-hub-into-functivo',
    approvedAt: '2026-12-21T12:00:00.000Z',
    approvalReference: 'OWNER-APPROVAL-01',
    sourceSha256: sha256(sourcePath)
  });
  const stagingEvidence = {
    origin: stagingOrigin,
    verifiedAt: '2026-12-21T13:00:00.000Z',
    releaseId,
    checks: {
      health: true,
      browser: true,
      performance: true,
      migrations: true,
      backupRestore: true,
      rollback: true
    },
    migrations: { appliedFiles: migrationNames },
    backup: {
      archivePath: backupPath,
      sha256: sha256(backupPath),
      structureVerified: true,
      restoreTested: true,
      restoreTarget: 'staging',
      testedAt: '2026-12-21T13:30:00.000Z'
    },
    artifacts
  };
  writeJson(root, 'docs/phase13/STAGING-VERIFICATION.json', stagingEvidence);

  const env = {
    FUNCTIVO_ORIGINAL_SOURCE_PATH: sourcePath,
    FUNCTIVO_ORIGINAL_SOURCE_SHA256: sha256(sourcePath),
    FUNCTIVO_STAGING_ORIGIN: stagingOrigin,
    FUNCTIVO_PRODUCTION_ORIGIN: 'https://www.fun-example.tld',
    SUPABASE_URL: 'https://staging-project.supabase.co',
    SUPABASE_PUBLISHABLE_KEY: 'fixture-publishable-key-not-a-secret',
    FUNCTIVO_DEPLOYMENT_PROVIDER: 'fixture-hosting-provider'
  };
  const launchReadiness = {
    launchReady: true,
    productionDeploymentPermitted: true,
    blockers: []
  };
  return { root, env, launchReadiness, sourcePath, stagingEvidence };
}

function cleanup(fixture) {
  fs.rmSync(fixture.root, { recursive: true, force: true });
}

test('blocks Phase 13 when original Functivo source is not supplied', () => {
  const fixture = createFixture();
  try {
    delete fixture.env.FUNCTIVO_ORIGINAL_SOURCE_PATH;
    delete fixture.env.FUNCTIVO_ORIGINAL_SOURCE_SHA256;
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.equal(report.preflightPassed, false);
    assert.ok(report.blockers.includes('original-functivo-source'));
  } finally {
    cleanup(fixture);
  }
});

test('requires the original Functivo source SHA-256 to match', () => {
  const fixture = createFixture();
  try {
    fixture.env.FUNCTIVO_ORIGINAL_SOURCE_SHA256 = '0'.repeat(64);
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.ok(report.blockers.includes('original-functivo-source'));
    assert.ok(report.blockers.includes('merge-approval'));
  } finally {
    cleanup(fixture);
  }
});

test('rejects example, local and non-HTTPS staging origins', () => {
  const fixture = createFixture();
  try {
    fixture.env.FUNCTIVO_STAGING_ORIGIN = 'http://localhost:8080';
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.ok(report.blockers.includes('staging-origin'));
    assert.ok(report.blockers.includes('separate-origins'));
  } finally {
    cleanup(fixture);
  }
});

test('requires all current migrations to be represented in Staging evidence', () => {
  const fixture = createFixture();
  try {
    fixture.stagingEvidence.migrations.appliedFiles.pop();
    writeJson(fixture.root, 'docs/phase13/STAGING-VERIFICATION.json', fixture.stagingEvidence);
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.ok(report.blockers.includes('staging-verification'));
  } finally {
    cleanup(fixture);
  }
});

test('requires evidence artifacts with matching hashes and a verified restorable backup', () => {
  const fixture = createFixture();
  try {
    fixture.stagingEvidence.artifacts[0].sha256 = 'f'.repeat(64);
    fixture.stagingEvidence.backup.restoreTested = false;
    writeJson(fixture.root, 'docs/phase13/STAGING-VERIFICATION.json', fixture.stagingEvidence);
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.ok(report.blockers.includes('staging-evidence-files'));
    assert.ok(report.blockers.includes('staging-backup-restore'));
  } finally {
    cleanup(fixture);
  }
});

test('production target needs a separate approval tied to the Staging release', () => {
  const fixture = createFixture();
  try {
    const report = collectPhase13Readiness({ ...fixture, target: 'production' });
    assert.equal(report.preflightPassed, false);
    assert.ok(report.blockers.includes('production-release-approval'));
  } finally {
    cleanup(fixture);
  }
});

test('does not disclose environment values or backup paths in the report', () => {
  const fixture = createFixture();
  try {
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    const serialized = JSON.stringify(report);
    assert.equal(serialized.includes('fixture-publishable-key-not-a-secret'), false);
    assert.equal(serialized.includes(fixture.sourcePath), false);
    assert.equal(serialized.includes(fixture.stagingEvidence.backup.archivePath), false);
  } finally {
    cleanup(fixture);
  }
});

test('staging preflight can pass in an isolated fixture but never authorizes or executes deployment', () => {
  const fixture = createFixture();
  try {
    const report = collectPhase13Readiness({ ...fixture, target: 'staging' });
    assert.equal(report.preflightPassed, true);
    assert.equal(report.deploymentExecuted, false);
    assert.equal(report.deploymentPermittedByThisTool, false);
    assert.equal(report.summary.notApplicable, 1);
    assert.equal(report.summary.ready, 10);
  } finally {
    cleanup(fixture);
  }
});
