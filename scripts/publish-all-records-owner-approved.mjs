import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(ROOT, 'server/private/records-data.json');
const BACKUP_DIR = path.join(ROOT, 'server/private/backups');
const BACKUP = path.join(BACKUP_DIR, 'records-data-before-owner-bulk-publication-20261222.json');
const EXPECTED_COUNT = 480;
const ALLOWED_TYPES = new Set(['definition', 'company', 'brand', 'device', 'product']);
const APPROVAL_FLAG = '--owner-approved';

function fail(message) {
  console.error(`BLOCKED: ${message}`);
  process.exit(2);
}

if (!process.argv.includes(APPROVAL_FLAG)) {
  fail(`Explicit owner approval flag required: node scripts/publish-all-records-owner-approved.mjs ${APPROVAL_FLAG}`);
}

const original = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
if (!Array.isArray(original.records) || original.records.length !== EXPECTED_COUNT) {
  fail(`Expected exactly ${EXPECTED_COUNT} records; found ${original.records?.length ?? 'invalid data'}.`);
}
if (original.publicationAudit?.decisionId === 'owner-bulk-publish-2026-12-22') {
  console.log('ALREADY_APPLIED: Owner-approved publication audit is present; no changes written.');
  process.exit(0);
}

const ids = new Set();
const slugs = new Set();
const records = original.records;
for (const record of records) {
  if (!record || typeof record.id !== 'string' || !record.id.trim()) fail('A record has no stable ID.');
  if (ids.has(record.id)) fail(`Duplicate ID: ${record.id}`);
  ids.add(record.id);
  if (!ALLOWED_TYPES.has(record.type)) fail(`Unsupported record type ${record.type} (${record.id}).`);
  const slug = record.id.toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`Cannot derive a safe URL slug for ${record.id}.`);
  if (slugs.has(slug)) fail(`Slug collision: ${slug}`);
  slugs.add(slug);
  for (const field of ['title', 'titleEn', 'summary', 'summaryEn', 'description', 'descriptionEn', 'lastVerified']) {
    if (typeof record[field] !== 'string' || !record[field].trim()) fail(`Required field ${field} is missing for ${record.id}.`);
  }
  if (!Array.isArray(record.sources) || record.sources.length < 1) fail(`No source records for ${record.id}.`);
  for (const source of record.sources) {
    if (!source.id || !source.title || !source.publisher || !/^https:\/\//i.test(String(source.url || '')) || !source.verifiedAt || !(source.usedFor || source.claimSupported)) {
      fail(`Incomplete or unsafe HTTPS source metadata for ${record.id}.`);
    }
  }
  if (!Array.isArray(record.relatedIds) || record.relatedIds.some((id) => typeof id !== 'string')) {
    fail(`Invalid relatedIds for ${record.id}.`);
  }
}
for (const record of records) {
  for (const relatedId of record.relatedIds) {
    if (!ids.has(relatedId)) fail(`Dangling relation ${record.id} -> ${relatedId}.`);
  }
}

const previousStatusCounts = records.reduce((counts, record) => {
  const status = record.contentStatus || '(missing)';
  counts[status] = (counts[status] || 0) + 1;
  return counts;
}, {});
const lastReviewedAtMissingCount = records.filter((record) => !record.lastReviewedAt).length;
const verificationStatusMissingCount = records.filter((record) => !record.verificationStatus).length;

fs.mkdirSync(BACKUP_DIR, { recursive: true });
if (!fs.existsSync(BACKUP)) {
  const backupPayload = `${JSON.stringify(original, null, 2)}\n`;
  fs.writeFileSync(BACKUP, backupPayload, { flag: 'wx' });
  fs.writeFileSync(`${BACKUP}.sha256`, `${crypto.createHash('sha256').update(backupPayload).digest('hex')}  ${path.basename(BACKUP)}\n`, { flag: 'wx' });
}

const timestamp = '2026-12-22T17:25:15Z';
const next = structuredClone(original);
next.updatedAt = timestamp;
next.publicationAudit = {
  decisionId: 'owner-bulk-publish-2026-12-22',
  decisionType: 'explicit-owner-request',
  requestedAction: 'Publish all 480 knowledge records in the public projection.',
  appliedAt: timestamp,
  recordCount: records.length,
  previousStatusCounts,
  publishedStatus: 'Published',
  lastReviewedAtMissingCount,
  verificationStatusMissingCount,
  independentEditorialReview: 'not-certified-by-this-operation',
  note: 'Publication was applied at the project owner’s explicit request. Existing verification and editorial-review metadata were preserved; missing reviewer dates and verification statuses were not fabricated. Image rights and privacy restrictions remain enforced by the public projection.'
};
for (const record of next.records) {
  record.slug = record.id.toLowerCase();
  record.contentStatus = 'Published';
}

const temporary = `${SOURCE}.${process.pid}.tmp`;
fs.writeFileSync(temporary, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
fs.renameSync(temporary, SOURCE);
console.log(JSON.stringify({
  status: 'published',
  records: next.records.length,
  previousStatusCounts,
  lastReviewedAtMissingCount,
  verificationStatusMissingCount,
  backup: path.relative(ROOT, BACKUP),
  decisionId: next.publicationAudit.decisionId
}, null, 2));
