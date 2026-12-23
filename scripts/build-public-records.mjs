import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const schemasPath = path.join(ROOT, 'src', 'data-schemas.js');
const dataSchemas = require(schemasPath);
if (!dataSchemas || typeof dataSchemas.validateRecord !== 'function') {
  throw new Error('Central data schemas module (src/data-schemas.js) is required and missing validateRecord.');
}
const { validateRecord } = dataSchemas;
const sourcePath = path.join(ROOT, 'server', 'private', 'records-data.json');
const outputPath = path.join(ROOT, 'src', 'records-data.js');
const ALLOWED_LICENSES = new Set(['cc0', 'public-domain', 'explicit-permission']);

function isClearedImage(image) {
  return Boolean(image && image.generated === false && image.publicDisplayAllowed === true &&
    ALLOWED_LICENSES.has(image.reusePermissionType) &&
    typeof image.licenseEvidenceUrl === 'string' && /^https:\/\//i.test(image.licenseEvidenceUrl));
}

function stripPrivateImageAudit(image) {
  if (!image || typeof image !== 'object') return image;
  const {
    rightsStatus,
    lastReviewedAt,
    verificationSource,
    assetSyncRequired,
    assetSyncNote,
    permissionEvidencePath,
    permissionHolder,
    permissionScope,
    ...publicImage
  } = image;
  return publicImage;
}

function loadSource() {
  const payload = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
  if (!payload || !Array.isArray(payload.records)) throw new Error('Private records source is missing a valid records array.');
  const seen = new Set();
  for (const record of payload.records) {
    if (!record || typeof record.id !== 'string' || !record.id.trim()) throw new Error('Every private record must have a stable ID.');
    if (seen.has(record.id)) throw new Error(`Duplicate record ID in private source: ${record.id}`);
    seen.add(record.id);
  }
  return payload;
}

const source = loadSource();
const published = source.records.filter(record => record.contentStatus === 'Published');
const schemaFailures = [];
for (const record of published) {
  const validation = validateRecord(record, record.type);
  if (!validation.valid) {
    const details = validation.errors.map(err => `${err.code}(${err.field}): ${err.message}`).join('; ');
    schemaFailures.push(`${record.id || record.slug || 'unknown'}: ${details}`);
  }
}
if (schemaFailures.length) {
  throw new Error(
    `Public records projection blocked: ${schemaFailures.length} Published record(s) failed validateRecord.\n` +
    schemaFailures.slice(0, 20).map(line => ` - ${line}`).join('\n')
  );
}
const publishedIds = new Set(published.map(record => record.id));
const publicRecords = published.map(record => {
  const {
    userProvidedImage,
    imageNote,
    imageReference,
    image,
    imageGallery,
    brandLogo,
    ...publicRecord
  } = record;
  const publicImage = image?.kind === 'photograph' && isClearedImage(image) ? stripPrivateImageAudit(image) : undefined;
  const publicLogo = isClearedImage(brandLogo) ? brandLogo : undefined;
  const safeImageReference = imageReference?.url
    ? { url: imageReference.url, label: imageReference.label, labelEn: imageReference.labelEn }
    : (!publicImage && image?.sourceUrl ? {
        url: image.sourceUrl,
        label: 'مرجع الصورة الخارجي',
        labelEn: 'External image reference'
      } : undefined);
  const publicGallery = (imageGallery || []).filter(item =>
    item && item.kind === 'photograph' && item.generated === false &&
    item.reusePermissionType === 'cc0' && item.publicDisplayAllowed === true &&
    typeof item.licenseEvidenceUrl === 'string' && /^https:\/\//i.test(item.licenseEvidenceUrl)).map(stripPrivateImageAudit);
  return {
    ...publicRecord,
    slug: String(record.slug || record.id).toLowerCase(),
    ...(publicImage ? { image: publicImage } : {}),
    ...(publicGallery.length ? { imageGallery: publicGallery } : {}),
    ...(publicLogo ? { brandLogo: publicLogo } : {}),
    ...(safeImageReference ? { imageReference: safeImageReference } : {}),
    ...(imageNote ? { imageNote } : {}),
    hasBlockedImage: Boolean(image && !publicImage),
    hasWithheldUserImage: Boolean(userProvidedImage),
    hasWithheldBrandLogo: Boolean(brandLogo && !publicLogo),
    relatedIds: (record.relatedIds || []).filter(id => publishedIds.has(id))
  };
});
const output = {
  schemaVersion: source.schemaVersion,
  generatedAt: source.generatedAt,
  updatedAt: source.updatedAt,
  publicationNotice: source.publicationAudit ? {
    decisionId: source.publicationAudit.decisionId,
    recordCount: publicRecords.length,
    ar: 'نُشرت هذه السجلات بناءً على طلب مالك المشروع. لا يعني النشر وحده اكتمال مراجعة تحريرية مستقلة لكل سجل؛ راجع مصادر كل سجل وحالة التحقق المسجلة فيه.',
    en: 'These records were published at the project owner’s request. Publication alone does not certify independent editorial review of every record; consult each record’s sources and recorded verification state.'
  } : null,
  records: publicRecords
};
fs.writeFileSync(outputPath, `window.FUNCTIVO_RECORDS = ${JSON.stringify(output)};\n`, 'utf8');
console.log(`Public records projection generated: ${publicRecords.length}/${source.records.length} explicitly Published records.`);
