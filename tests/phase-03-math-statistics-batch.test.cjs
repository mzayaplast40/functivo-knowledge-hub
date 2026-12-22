const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const backupPath = path.join(root, 'server/private/backups/records-data-pre-math-statistics-20261217.json');
const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
const ids = [
  'mathematical-variable', 'algebraic-expression', 'mathematical-equation',
  'mathematical-inequality', 'mathematical-function', 'function-domain',
  'function-range', 'ratio', 'proportion', 'percentage', 'exponentiation',
  'logarithm', 'probability', 'random-variable', 'arithmetic-mean', 'median',
  'mode-statistics', 'variance-statistics', 'standard-deviation',
  'correlation-coefficient'
];
const records = dataset.records;
const allIds = new Set(records.map(record => record.id));
const batch = ids.map(id => records.filter(record => record.id === id));

assert.ok(records.length >= 164, 'the dataset includes all cumulative batches, including 20 mathematics/statistics and 26 chemistry definitions');
assert.ok(records.filter(record => record.type === 'definition').length >= 151, 'the dataset contains 151 definitions');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'record IDs remain unique');
assert.equal(backup.records.length, 97, 'a recoverable pre-batch data backup is included');
const oldIds = new Set(backup.records.map(record => record.id));
assert.equal(ids.filter(id => oldIds.has(id)).length, 0, 'none of the new IDs existed in the pre-batch snapshot');
assert.equal(batch.filter(matches => matches.length === 1).length, 20, 'all 20 new identifiers exist exactly once');

for (const [index, record] of batch.map(matches => matches[0]).entries()) {
  assert.equal(record.type, 'definition', `${ids[index]} is a definition`);
  assert.equal(record.category, 'definitions');
  assert.equal(record.contentStatus, 'Published', `${record.id} must remain unpublished`);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph', `${record.id} is an abstract concept`);
  assert.equal(record.image, undefined, `${record.id} must not claim a product photograph`);
  assert.equal(record.userProvidedImage, undefined);
  assert.equal(record.visual, 'definition-concept');
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 180 && record.descriptionEn.length >= 180);
  assert.ok(record.aliases.length >= 2 && record.tags.length >= 4);
  assert.ok(record.fields.length >= 3, `${record.id} includes structured bilingual fields`);
  assert.equal(record.sections.length, 4, `${record.id} has four detail sections`);
  assert.equal(record.sources.length, 2, `${record.id} has two reference sources`);

  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${record.id} source IDs are unique`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher === 'OpenStax' && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.equal(source.status, 'academic-reference-citation-only');
    assert.ok(source.reuseNote && source.reuseNoteAr);
    assert.match(source.reuseNote, /independently authored/i);
    assert.match(source.reuseNote, /CC BY-NC-SA/);
    assert.match(source.reuseNote, /AI-training|generative-AI ingestion/i);
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220, `${record.id}/${section.title} is substantive in both languages`);
    assert.ok(section.sourceIds.length >= 2, `${record.id}/${section.title} cites references`);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${record.id}/${section.title} cites only sources attached to the record`);
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${record.id} has no repeated relationships`);
  assert.ok(record.relatedIds.every(id => allIds.has(id)), `${record.id} only references existing records`);
  assert.ok(record.referencePolicy && record.referencePolicyAr);
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.match(record.reviewNote, /مراجعة/);
}

// Existing science, economics and education records are linked additively to relevant new terms.
for (const [recordId, relatedId] of [
  ['measurement-uncertainty', 'arithmetic-mean'],
  ['measurement-uncertainty', 'variance-statistics'],
  ['measurement-uncertainty', 'standard-deviation'],
  ['inflation-price-level-change', 'percentage'],
  ['gross-domestic-product-gdp', 'percentage']
]) {
  assert.ok(records.find(record => record.id === recordId).relatedIds.includes(relatedId), `${recordId} links to ${relatedId}`);
}

// Public projection and RAG must not receive these review-only records.
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480, 'no review-only records are exposed in the public projection');
for (const id of ids) assert.ok(!publicRecords.some(record => record.id === id), `${id} is absent from public data`);
const knowledgeBase = fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8');
assert.match(knowledgeBase, /record\?\.contentStatus !== 'Published'/, 'RAG only ingests explicitly published records');

console.log('PASS: Phase 03 mathematics/statistics batch — 20 unique bilingual definitions, source policies, relationships and publication isolation validated.');
