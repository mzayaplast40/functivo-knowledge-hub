import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RECORDS_RELATIVE_PATH = 'server/private/records-data.json';
const IMAGE_SYNC_RELATIVE_PATH = 'assets/knowledge-image-sync-status.json';
const ALLOWED_IMAGE_PERMISSION_TYPES = new Set(['cc0', 'public-domain', 'explicit-permission']);

function isValidDateOnly(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(String(value ?? ''));
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function hasPublicImageClearance(image) {
  if (!image || typeof image !== 'object') return false;
  const permissionType = String(image.reusePermissionType ?? '').toLowerCase();
  return image.publicDisplayAllowed === true
    && ALLOWED_IMAGE_PERMISSION_TYPES.has(permissionType)
    && Boolean(safeHttpsUrl(image.licenseEvidenceUrl));
}

function findSyncImageTarget(record, id) {
  if (!record || typeof id !== 'string') return null;
  const marker = '::gallery::';
  const markerIndex = id.indexOf(marker);
  if (markerIndex >= 0) {
    const galleryId = id.slice(markerIndex + marker.length);
    return (Array.isArray(record.imageGallery) ? record.imageGallery : [])
      .find(image => String(image?.id ?? '') === galleryId) ?? null;
  }
  return record.image && typeof record.image === 'object' ? record.image : null;
}

function readJson(root, relativePath, required = true) {
  const absolutePath = path.join(root, relativePath);
  try {
    return JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  } catch (error) {
    if (!required && error.code === 'ENOENT') return null;
    throw new Error(`Unable to read ${relativePath}: ${error.message}`, { cause: error });
  }
}

function resolveProjectAsset(root, relativePath) {
  if (typeof relativePath !== 'string' || !relativePath.trim()) {
    return { validPath: false, exists: false, absolutePath: null };
  }
  const absolutePath = path.resolve(root, relativePath);
  const relative = path.relative(root, absolutePath);
  const lexicallySafe = relative !== '' && !relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative);
  if (!lexicallySafe) return { validPath: false, exists: false, absolutePath: null };
  try {
    const realRoot = fs.realpathSync(root);
    const realTarget = fs.realpathSync(absolutePath);
    const realRelative = path.relative(realRoot, realTarget);
    const validPath = realRelative !== '' && !realRelative.startsWith(`..${path.sep}`) && realRelative !== '..' && !path.isAbsolute(realRelative);
    return {
      validPath,
      exists: validPath && fs.statSync(realTarget).isFile(),
      absolutePath: validPath ? realTarget : null
    };
  } catch (error) {
    if (error.code === 'ENOENT') return { validPath: true, exists: false, absolutePath };
    return { validPath: false, exists: false, absolutePath: null };
  }
}

function ageInDays(dateString, asOfDate) {
  if (!isValidDateOnly(dateString)) return null;
  const date = Date.parse(`${dateString}T00:00:00.000Z`);
  const asOf = Date.parse(`${asOfDate}T00:00:00.000Z`);
  return Math.floor((asOf - date) / 86_400_000);
}

function countBy(items, selector) {
  const counts = {};
  for (const item of items) {
    const key = String(selector(item) ?? '(missing)');
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

export function buildMaintenanceAudit({ root = PROJECT_ROOT, asOfDate = new Date().toISOString().slice(0, 10) } = {}) {
  const absoluteRoot = path.resolve(root);
  if (!isValidDateOnly(asOfDate)) throw new TypeError('asOfDate must be a valid YYYY-MM-DD date.');

  const payload = readJson(absoluteRoot, RECORDS_RELATIVE_PATH);
  if (!payload || !Array.isArray(payload.records)) {
    throw new TypeError(`${RECORDS_RELATIVE_PATH} must contain a records array.`);
  }
  const records = payload.records;
  const imageSync = readJson(absoluteRoot, IMAGE_SYNC_RELATIVE_PATH, false);
  const findings = {
    duplicateRecordIds: [],
    missingRecordIds: [],
    missingRecordVerificationDates: [],
    invalidRecordVerificationDates: [],
    recordsWithoutSources: [],
    sourcesWithoutIds: [],
    duplicateSourceIdsWithinRecord: [],
    conflictingSourceIds: [],
    invalidSourceUrls: [],
    missingSourceVerificationDates: [],
    invalidSourceVerificationDates: [],
    brokenSectionSourceReferences: [],
    brokenRelatedRecordReferences: [],
    incompleteBilingualFields: [],
    incompleteBilingualSections: [],
    missingLocalImageAssets: [],
    unsafeLocalImagePaths: [],
    imageRightsNotCleared: [],
    userProvidedImageRightsUnverified: [],
    imageSyncFailures: [],
    imageSyncWithheldByRightsGate: [],
    imageGalleryPublicDisplayWithheld: [],
    imageSyncEntriesForUnknownRecords: []
  };

  const recordIds = new Set();
  const allSourcesById = new Map();
  const allSources = [];
  const sectionSourceReferenceCount = { total: 0, valid: 0 };
  const relatedReferenceCount = { total: 0, valid: 0 };
  const relatedReferences = [];
  const verificationDates = [];
  const sourceVerificationDates = [];
  const recordTypes = countBy(records, record => record.type || '(missing)');

  for (const record of records) {
    const recordId = typeof record?.id === 'string' ? record.id.trim() : '';
    if (!recordId) findings.missingRecordIds.push({ title: record?.title ?? null });
    else if (recordIds.has(recordId)) findings.duplicateRecordIds.push(recordId);
    else {
      recordIds.add(recordId);
    }

    const lastVerified = record?.lastVerified;
    if (!lastVerified) findings.missingRecordVerificationDates.push(recordId || '(missing id)');
    else if (!isValidDateOnly(lastVerified)) findings.invalidRecordVerificationDates.push({ recordId, value: lastVerified });
    else verificationDates.push(lastVerified);

    const requiredBilingualFields = ['title', 'titleEn', 'summary', 'summaryEn', 'description', 'descriptionEn'];
    const missingFields = requiredBilingualFields.filter(field => !String(record?.[field] ?? '').trim());
    if (missingFields.length) findings.incompleteBilingualFields.push({ recordId, fields: missingFields });

    const recordSources = Array.isArray(record?.sources) ? record.sources : [];
    if (!recordSources.length) findings.recordsWithoutSources.push(recordId || '(missing id)');
    const localSourceIds = new Set();

    for (const source of recordSources) {
      const sourceId = typeof source?.id === 'string' ? source.id.trim() : '';
      if (!sourceId) findings.sourcesWithoutIds.push({ recordId });
      else if (localSourceIds.has(sourceId)) findings.duplicateSourceIdsWithinRecord.push({ recordId, sourceId });
      else localSourceIds.add(sourceId);

      const normalizedUrl = safeHttpsUrl(source?.url);
      if (!normalizedUrl) findings.invalidSourceUrls.push({ recordId, sourceId: sourceId || null, url: source?.url ?? null });

      if (!source?.verifiedAt) findings.missingSourceVerificationDates.push({ recordId, sourceId: sourceId || null });
      else if (!isValidDateOnly(source.verifiedAt)) findings.invalidSourceVerificationDates.push({ recordId, sourceId: sourceId || null, value: source.verifiedAt });
      else sourceVerificationDates.push(source.verifiedAt);

      if (sourceId) {
        const existing = allSourcesById.get(sourceId) ?? new Set();
        existing.add(normalizedUrl ?? String(source?.url ?? ''));
        allSourcesById.set(sourceId, existing);
      }
      allSources.push({ recordId, sourceId: sourceId || null, url: normalizedUrl });
    }

    for (const section of Array.isArray(record?.sections) ? record.sections : []) {
      const sectionTitleMissing = !String(section?.title ?? '').trim() || !String(section?.titleEn ?? '').trim();
      const sectionBodyMissing = !String(section?.body ?? '').trim() || !String(section?.bodyEn ?? '').trim();
      if (sectionTitleMissing || sectionBodyMissing) {
        findings.incompleteBilingualSections.push({
          recordId,
          sectionTitle: section?.title ?? null,
          missing: [sectionTitleMissing ? 'title/titleEn' : null, sectionBodyMissing ? 'body/bodyEn' : null].filter(Boolean)
        });
      }
      for (const sourceId of Array.isArray(section?.sourceIds) ? section.sourceIds : []) {
        sectionSourceReferenceCount.total += 1;
        if (localSourceIds.has(sourceId)) sectionSourceReferenceCount.valid += 1;
        else findings.brokenSectionSourceReferences.push({ recordId, sourceId });
      }
    }

    for (const relatedId of Array.isArray(record?.relatedIds) ? record.relatedIds : []) {
      relatedReferences.push({ recordId, relatedId });
    }

    for (const imageField of ['image', 'userProvidedImage']) {
      const image = record?.[imageField];
      if (!image || typeof image !== 'object') continue;
      for (const assetField of ['assetPath', 'cardAssetPath']) {
        if (!image[assetField]) continue;
        const resolved = resolveProjectAsset(absoluteRoot, image[assetField]);
        const issue = { recordId, imageField, assetField, path: image[assetField] };
        if (!resolved.validPath) findings.unsafeLocalImagePaths.push(issue);
        else if (!resolved.exists) findings.missingLocalImageAssets.push(issue);
      }
      if (imageField === 'image') {
        const permissionType = String(image.reusePermissionType ?? '').toLowerCase();
        const hasEvidence = Boolean(safeHttpsUrl(image.licenseEvidenceUrl));
        if (image.publicDisplayAllowed !== true || !ALLOWED_IMAGE_PERMISSION_TYPES.has(permissionType) || !hasEvidence) {
          findings.imageRightsNotCleared.push({
            recordId,
            publicDisplayAllowed: image.publicDisplayAllowed ?? null,
            reusePermissionType: image.reusePermissionType ?? null,
            hasHttpsLicenseEvidence: hasEvidence,
            rightsStatus: image.rightsStatus ?? null
          });
        }
      }
      if (imageField === 'userProvidedImage' && /unverified|not-cleared|unknown/i.test(String(image.rightsStatus ?? ''))) {
        findings.userProvidedImageRightsUnverified.push({ recordId, rightsStatus: image.rightsStatus ?? null });
      }
    }

    for (const image of Array.isArray(record?.imageGallery) ? record.imageGallery : []) {
      if (!hasPublicImageClearance(image)) {
        findings.imageGalleryPublicDisplayWithheld.push({
          recordId,
          imageId: image?.id ?? null,
          publicDisplayAllowed: image?.publicDisplayAllowed ?? null,
          reusePermissionType: image?.reusePermissionType ?? null,
          hasHttpsLicenseEvidence: Boolean(safeHttpsUrl(image?.licenseEvidenceUrl)),
          rightsStatus: image?.rightsStatus ?? null,
          decision: image?.rightsReviewDecision ?? null
        });
      }
    }
  }

  for (const reference of relatedReferences) {
    relatedReferenceCount.total += 1;
    if (typeof reference.relatedId === 'string' && recordIds.has(reference.relatedId)) relatedReferenceCount.valid += 1;
    else findings.brokenRelatedRecordReferences.push(reference);
  }

  for (const [sourceId, urls] of allSourcesById.entries()) {
    if (urls.size > 1) findings.conflictingSourceIds.push({ sourceId, urls: [...urls].sort() });
  }

  if (imageSync) {
    const recordsById = new Map(records.filter(record => typeof record?.id === 'string').map(record => [record.id, record]));
    for (const failed of Array.isArray(imageSync.failed) ? imageSync.failed : []) {
      const failedId = typeof failed?.id === 'string' ? failed.id : '';
      const ownerRecordId = failed?.recordId ?? (failedId ? failedId.split('::gallery::')[0] : null);
      const ownerRecord = ownerRecordId ? recordsById.get(ownerRecordId) : null;
      const currentImage = findSyncImageTarget(ownerRecord, failedId);
      if (currentImage && !hasPublicImageClearance(currentImage)) {
        findings.imageSyncWithheldByRightsGate.push({
          recordId: ownerRecordId,
          id: failedId || null,
          errorAtLastAttempt: failed?.error ?? null,
          rightsStatus: currentImage.rightsStatus ?? null,
          decision: currentImage.rightsReviewDecision ?? null
        });
      } else {
        findings.imageSyncFailures.push({ recordId: failedId || null, error: failed?.error ?? null });
      }
      if (ownerRecordId && !recordIds.has(ownerRecordId)) findings.imageSyncEntriesForUnknownRecords.push({ recordId: ownerRecordId, type: 'failed' });
    }
    for (const item of Array.isArray(imageSync.items) ? imageSync.items : []) {
      const ownerRecordId = item?.recordId ?? (typeof item?.id === 'string' ? item.id.split('::gallery::')[0] : null);
      if (ownerRecordId && !recordIds.has(ownerRecordId)) findings.imageSyncEntriesForUnknownRecords.push({ recordId: ownerRecordId, type: 'item' });
    }
  }

  const ages = verificationDates.map(date => ageInDays(date, asOfDate)).filter(value => value !== null);
  const sourceAges = sourceVerificationDates.map(date => ageInDays(date, asOfDate)).filter(value => value !== null);
  const missingImageRecordIds = [...new Set(findings.missingLocalImageAssets.map(item => item.recordId))].sort();
  const uniqueSourceIds = allSourcesById.size;
  const failedSyncRecordIds = [...new Set(findings.imageSyncFailures.map(item => item.recordId).filter(Boolean))].sort();

  return {
    auditVersion: 2,
    generatedAt: new Date().toISOString(),
    asOfDate,
    readOnly: true,
    sourceFiles: {
      records: RECORDS_RELATIVE_PATH,
      imageSyncStatus: imageSync ? IMAGE_SYNC_RELATIVE_PATH : null
    },
    summary: {
      records: records.length,
      recordTypes,
      sources: allSources.length,
      uniqueSourceIds,
      sectionSourceReferences: sectionSourceReferenceCount,
      relatedRecordReferences: relatedReferenceCount,
      recordVerification: {
        oldest: verificationDates.length ? [...verificationDates].sort()[0] : null,
        newest: verificationDates.length ? [...verificationDates].sort().at(-1) : null,
        maximumAgeDays: ages.length ? Math.max(...ages) : null,
        invalidOrMissing: findings.missingRecordVerificationDates.length + findings.invalidRecordVerificationDates.length
      },
      sourceVerification: {
        oldest: sourceVerificationDates.length ? [...sourceVerificationDates].sort()[0] : null,
        newest: sourceVerificationDates.length ? [...sourceVerificationDates].sort().at(-1) : null,
        maximumAgeDays: sourceAges.length ? Math.max(...sourceAges) : null,
        invalidOrMissing: findings.missingSourceVerificationDates.length + findings.invalidSourceVerificationDates.length
      },
      bilingual: {
        recordsWithIncompleteCoreFields: findings.incompleteBilingualFields.length,
        sectionsWithIncompleteTranslation: findings.incompleteBilingualSections.length
      },
      images: {
        recordsWithMissingLocalAssets: missingImageRecordIds.length,
        missingLocalAssetReferences: findings.missingLocalImageAssets.length,
        unsafeLocalAssetPaths: findings.unsafeLocalImagePaths.length,
        rightsNotCleared: findings.imageRightsNotCleared.length,
        userProvidedRightsUnverified: findings.userProvidedImageRightsUnverified.length,
        galleryImagesWithPublicDisplayWithheld: findings.imageGalleryPublicDisplayWithheld.length,
        syncFailures: findings.imageSyncFailures.length,
        syncFailedRecordIds: failedSyncRecordIds,
        syncWithheldByRightsGate: findings.imageSyncWithheldByRightsGate.length,
        syncWithheldRecordIds: [...new Set(findings.imageSyncWithheldByRightsGate.map(item => item.id).filter(Boolean))].sort()
      }
    },
    findings
  };
}

function printHumanReport(report) {
  const { summary, findings } = report;
  const lines = [
    'Functivo Knowledge Hub — Phase 14 Maintenance Audit',
    `As of: ${report.asOfDate}`,
    `Records: ${summary.records} | Sources: ${summary.sources} (${summary.uniqueSourceIds} unique source IDs)`,
    `Record verification: ${summary.recordVerification.oldest ?? 'n/a'} → ${summary.recordVerification.newest ?? 'n/a'} | max age ${summary.recordVerification.maximumAgeDays ?? 'n/a'} days`,
    `Source verification: ${summary.sourceVerification.oldest ?? 'n/a'} → ${summary.sourceVerification.newest ?? 'n/a'} | max age ${summary.sourceVerification.maximumAgeDays ?? 'n/a'} days`,
    `Relationships: ${summary.sectionSourceReferences.valid}/${summary.sectionSourceReferences.total} section-source refs valid; ${summary.relatedRecordReferences.valid}/${summary.relatedRecordReferences.total} related refs valid`,
    `Bilingual gaps: ${summary.bilingual.recordsWithIncompleteCoreFields} records; ${summary.bilingual.sectionsWithIncompleteTranslation} sections`,
    `Images: ${summary.images.recordsWithMissingLocalAssets} records with missing local assets (${summary.images.missingLocalAssetReferences} paths); ${summary.images.rightsNotCleared} primary records with rights not cleared; ${summary.images.galleryImagesWithPublicDisplayWithheld} gallery images withheld from public display; ${summary.images.syncFailures} sync failures; ${summary.images.syncWithheldByRightsGate} old sync entries now withheld by rights gate`,
    '',
    'Findings:',
    ...Object.entries(findings).map(([key, value]) => `- ${key}: ${value.length}`),
    '',
    'Read-only audit: no project content, assets, or runtime settings were changed.'
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
}

function parseArguments(argv) {
  const options = { json: false, asOfDate: new Date().toISOString().slice(0, 10), root: PROJECT_ROOT };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--json') options.json = true;
    else if (argument.startsWith('--as-of=')) options.asOfDate = argument.slice('--as-of='.length);
    else if (argument === '--as-of') options.asOfDate = argv[++index] ?? '';
    else if (argument.startsWith('--root=')) options.root = path.resolve(argument.slice('--root='.length));
    else if (argument === '--root') options.root = path.resolve(argv[++index] ?? '');
    else if (argument === '--help' || argument === '-h') options.help = true;
    else throw new Error(`Unknown argument: ${argument}`);
  }
  return options;
}

function printHelp() {
  process.stdout.write([
    'Usage: node scripts/phase14-maintenance-audit.mjs [options]',
    '',
    'Options:',
    '  --json           Print a machine-readable JSON report.',
    '  --as-of DATE     Use a fixed YYYY-MM-DD date for verification-age calculations.',
    '  --root PATH      Audit a project directory other than the current project.',
    '  --help           Show this help.',
    '',
    'The audit is read-only and does not access the network or modify project files.'
  ].join('\n') + '\n');
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  try {
    const options = parseArguments(process.argv.slice(2));
    if (options.help) printHelp();
    else {
      const report = buildMaintenanceAudit({ root: options.root, asOfDate: options.asOfDate });
      if (options.json) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
      else printHumanReport(report);
    }
  } catch (error) {
    process.stderr.write(`Maintenance audit failed: ${error.message}\n`);
    process.exitCode = 2;
  }
}
