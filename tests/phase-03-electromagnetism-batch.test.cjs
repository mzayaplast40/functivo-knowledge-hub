const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const dataBytes = fs.readFileSync(path.join(root, 'server/private/records-data.json'));
const data = JSON.parse(dataBytes.toString('utf8'));
const backupBytes = fs.readFileSync(path.join(root, 'server/private/backups/records-data-pre-phase-03-electromagnetism-20261218.json'));
const snapshotBytes = fs.readFileSync(path.join(root, 'server/private/snapshots/records-data-after-phase-03-electromagnetism-20261218.json'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-ELECTROMAGNETISM-MANIFEST.json'), 'utf8'));
const rows = fs.readFileSync(path.join(root, 'data/batches/phase-03-electromagnetism-20261218.jsonl'), 'utf8')
  .split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const expectedIds = rows.map((row) => row.id);
const historicalSnapshot = JSON.parse(snapshotBytes.toString('utf8'));
const records = historicalSnapshot.records;
const currentById = new Map(data.records.map((record) => [record.id, record]));
const byId = new Map(records.map((record) => [record.id, record]));
const added = expectedIds.map((id) => byId.get(id));
const publicText = fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8');
const publicMatch = publicText.match(/window\.FUNCTIVO_RECORDS\s*=\s*(\{[\s\S]*?\})\s*;/);
assert.ok(publicMatch, 'public projection must contain its JSON assignment');
const publicProjection = JSON.parse(publicMatch[1]);

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function normalize(value) {
  return String(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N}_]/gu, '');
}

function content(record) {
  return [record.description, record.descriptionEn, record.fields.map((field) => `${field.value} ${field.valueEn}`).join(' '),
    record.sections.map((section) => `${section.body} ${section.bodyEn}`).join(' ')].join(' ');
}

assert.equal(manifest.batch, 'phase-03-physics-electromagnetism');
assert.equal(manifest.verifiedAt, '2026-12-18');
assert.equal(manifest.baselineRecords, 397);
assert.equal(manifest.baselineDefinitions, 384);
assert.equal(manifest.addedRecords, 35);
assert.equal(manifest.addedDefinitions, 35);
assert.equal(manifest.totalRecords, 432);
assert.equal(manifest.totalDefinitions, 419);
assert.equal(manifest.inReviewAdded, 35);
assert.equal(manifest.publishedAdded, 0);
assert.equal(records.length, 432);
assert.equal(records.filter((record) => record.type === 'definition').length, 419);
assert.equal(new Set(records.map((record) => record.id)).size, records.length);
assert.deepEqual(manifest.newIds, expectedIds);
assert.equal(added.every(Boolean), true, 'all batch records must be present');
assert.equal(sha256(backupBytes), manifest.backupSha256);
assert.equal(JSON.parse(backupBytes.toString('utf8')).records.length, 397);
assert.equal(sha256(snapshotBytes), manifest.snapshotSha256);
assert.ok(data.records.length >= records.length, 'later Phase 03 batches may extend the current cumulative dataset');
for (const historicalRecord of records) {
  assert.deepEqual((({ slug, contentStatus, ...value }) => value)(currentById.get(historicalRecord.id)), (({ slug, contentStatus, ...value }) => value)(historicalRecord), `historical electromagnetic record content remains unchanged apart from the owner publication/slug overlay: ${historicalRecord.id}`);
}
assert.equal(JSON.parse(snapshotBytes.toString('utf8')).records.length, 432);
assert.equal(sha256(backupBytes), '8e8698deded8da6597b7e245d3468b20d300c97b1a2811198188e32545350003');

const names = new Map();
for (const record of records) {
  for (const name of [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean)) {
    const key = normalize(name);
    if (!names.has(key)) names.set(key, new Set());
    names.get(key).add(record.id);
  }
}
for (const record of added) {
  assert.equal(record.type, 'definition');
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published');
  assert.equal(record.lastVerified, '2026-12-18');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined, 'abstract scientific definitions must not receive fictitious product imagery');
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 130 && record.descriptionEn.length >= 130);
  assert.ok(Array.isArray(record.aliases) && record.aliases.length >= 1);
  assert.ok(Array.isArray(record.aliasesEn) && record.aliasesEn.length >= 1);
  assert.equal(record.fields.length, 4);
  assert.ok(record.fields.every((field) => field.label && field.labelEn && field.value && field.valueEn));
  assert.equal(record.sections.length, 4);
  assert.equal(record.sources.length, 2);
  assert.equal(new Set(record.sources.map((source) => source.id)).size, 2);
  const sourceIds = new Set(record.sources.map((source) => source.id));
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-18');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
    assert.ok(['OpenStax', 'MIT OpenCourseWare'].includes(source.publisher));
    assert.equal(source.status, 'academic-reference-citation-only');
  }
  for (const section of record.sections) {
    assert.ok(section.title && section.titleEn);
    assert.ok(section.body.length >= 150 && section.bodyEn.length >= 150);
    assert.equal(section.sourceIds.length, 2);
    assert.ok(section.sourceIds.every((sourceId) => sourceIds.has(sourceId)));
  }
  assert.equal(record.sections[2].exampleKind, 'worked-or-contextual-example');
  assert.ok(record.sections[2].body.length > 180 && record.sections[2].bodyEn.length > 180);
  assert.ok(record.primaryUrl && record.sources.some((source) => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
  assert.ok(record.reviewNote && record.reviewNoteEn);
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length);
  assert.ok(record.relatedIds.every((id) => byId.has(id)), `${record.id} must have resolved relationships`);
  for (const name of [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn]) {
    assert.deepEqual([...names.get(normalize(name))], [record.id], `unique normalized name: ${record.id}/${name}`);
  }
}

assert.equal(added.reduce((total, record) => total + record.sources.length, 0), 70);
assert.equal(manifest.sourceCount, 70);
assert.equal(new Set(added.flatMap((record) => record.sources.map((source) => source.url))).size, 12);
assert.equal(manifest.uniqueSourceUrls, 12);
assert.equal(added.reduce((total, record) => total + record.relatedIds.length, 0), 129);
assert.equal(manifest.relatedEdges, 129);
assert.equal(records.filter((record) => record.contentStatus === 'Published').length, 480);
assert.equal(publicProjection.records.length, 0, 'review-only content must not enter public projection');
assert.equal(expectedIds.filter((id) => publicProjection.records.some((record) => record.id === id)).length, 0);
assert.match(fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8'), /record\?\.contentStatus !== 'Published'/,
  'local RAG must continue to require Published status');

const by = (id) => byId.get(id);
assert.match(content(by('coulombs-law')), /F = \(1\/\(4πε\)\).*r²/);
assert.match(content(by('electric-field')), /E⃗ = F⃗\/q/);
assert.match(content(by('electric-flux')), /Φ_E = ∫ E⃗·dA⃗/);
assert.match(content(by('gauss-law')), /Q_enclosed\/ε₀/);
assert.match(content(by('electric-potential')), /V = U\/q/);
assert.match(content(by('resistivity')), /R = ρL\/A/);
assert.match(content(by('electromotive-force')), /ℰ = W_source\/q/);
assert.match(content(by('kirchhoffs-laws')), /ΣI_in = ΣI_out/);
assert.match(content(by('lorentz-force')), /F⃗ = q\(E⃗ \+ v⃗×B⃗\)/);
assert.match(content(by('magnetic-force-on-current-carrying-conductor')), /F⃗ = I L⃗×B⃗/);
assert.match(content(by('biot-savart-law')), /dB⃗ = \(μ₀\/4π\)/);
assert.match(content(by('ampere-law')), /∮ B⃗·dℓ⃗ = μ₀I_enclosed/);
assert.match(content(by('magnetic-flux')), /Φ_B = ∫ B⃗·dA⃗/);
assert.match(content(by('faradays-law')), /ℰ = −N dΦ_B\/dt/);
assert.match(content(by('self-inductance')), /ℰ_L = −L dI\/dt/);
assert.match(content(by('maxwells-equations')), /μ₀ε₀dΦ_E\/dt/);

assert.equal(manifest.publicProjectionRecordsAfterBuild, 0);
assert.equal(manifest.externalServicesActivated, false);
assert.equal(manifest.productionDeploymentPerformed, false);
assert.equal(manifest.visualBrowserTestingPerformed, false);
console.log('PASS: Phase 03 electromagnetism — 35 bilingual definitions, 70 citations, 12 verified academic URLs, 129 resolved links, formulas, examples, unique names, and publication isolation validated.');
