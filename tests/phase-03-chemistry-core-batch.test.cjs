const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const records = loadPrivateRecords(root).records;
const backupPath = path.join(root, 'server/private/backups/records-data-pre-chemistry-core-20261217.json');
const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
const ids = [
  'atom', 'molecule', 'ion', 'cation', 'anion', 'isotope', 'atomic-number', 'mass-number',
  'relative-atomic-mass', 'proton', 'neutron', 'electron', 'chemical-compound', 'chemical-formula',
  'molecular-formula', 'empirical-formula', 'chemical-bond', 'covalent-bond', 'ionic-bond',
  'electronegativity', 'oxidation-state', 'oxidation', 'reduction', 'acid', 'base', 'pH'
];
const allIds = new Set(records.map(record => record.id));
const oldIds = new Set(backup.records.map(record => record.id));
const byId = new Map(records.map(record => [record.id, record]));
const batch = ids.map(id => records.filter(record => record.id === id));

assert.equal(backup.records.length, 117, 'the rollback snapshot preserves the immediately previous dataset');
assert.ok(records.length >= 164, 'the current dataset contains the previous 117 records plus 26 chemistry entries');
assert.ok(records.filter(record => record.type === 'definition').length >= 151, 'the cumulative glossary has 151 definitions');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain unique');
assert.equal(ids.filter(id => oldIds.has(id)).length, 0, 'none of the chemistry IDs existed in the pre-batch snapshot');
assert.equal(batch.filter(matches => matches.length === 1).length, 26, 'each chemistry identifier exists exactly once');
assert.equal(records.filter(record => record.contentStatus === 'In Review').length, 0, 'owner publication moved the current dataset out of review');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'this batch does not publish any content');

for (const [index, matches] of batch.entries()) {
  const record = matches[0];
  assert.equal(record.type, 'definition', `${ids[index]} is a definition`);
  assert.equal(record.category, 'definitions');
  assert.equal(record.contentStatus, 'Published', `${record.id} must not be self-published`);
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined);
  assert.equal(record.userProvidedImage, undefined);
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 180 && record.descriptionEn.length >= 180);
  assert.ok(record.aliases.length >= 2 && record.tags.length >= 4);
  assert.ok(record.fields.length >= 3, `${record.id} includes structured bilingual fields`);
  assert.equal(record.sections.length, 4);
  assert.equal(record.sources.length, 2, `${record.id} has two distinct factual/terminology references`);

  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr);
    if (source.publisher === 'IUPAC') {
      assert.equal(source.status, 'terminology-reference-citation-only');
      assert.match(source.license, /CC BY-SA 4\.0/);
    } else if (source.publisher === 'OpenStax') {
      assert.equal(source.status, 'academic-reference-citation-only');
      assert.match(source.license, /CC BY-NC-SA 4\.0/);
      assert.match(source.reuseNote, /independently authored/i);
      assert.match(source.reuseNote, /no OpenStax wording/i);
    } else {
      assert.fail(`Unexpected source publisher for ${record.id}: ${source.publisher}`);
    }
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220);
    assert.ok(section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(id => sourceIds.has(id)));
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length);
  assert.ok(record.relatedIds.every(id => allIds.has(id)), `${record.id} has no dangling relationship`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Ensure backlinks were added without deleting prior links.
for (const [recordId, relatedId] of [
  ['chemical-element-iupac-definition', 'atom'],
  ['chemical-element-iupac-definition', 'isotope'],
  ['electric-charge', 'ion'],
  ['electric-charge', 'cation'],
  ['electric-charge', 'anion'],
  ['logarithm', 'pH'],
  ['temperature', 'pH']
]) assert.ok(byId.get(recordId).relatedIds.includes(relatedId), `${recordId} links to ${relatedId}`);

// Verify the pH record cites the specific pH/pOH section, not only a generic acid/base chapter.
assert.ok(byId.get('pH').sources.some(source => source.url.endsWith('/14-2-ph-and-poh')));

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480, 'no editorial-review record is exposed to visitors');
for (const id of ids) assert.ok(!publicRecords.some(record => record.id === id), `${id} is not in public records`);

// New display names and search aliases must not collide with a different existing glossary entry.
const normalizeTerm = value => String(value).toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');
const newNameKeys = new Set();
for (const id of ids) {
  const record = byId.get(id);
  const names = [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])];
  for (const name of names) {
    const key = normalizeTerm(name);
    if (!key) continue;
    assert.ok(!newNameKeys.has(key), `duplicate term/alias within chemistry batch: ${name}`);
    newNameKeys.add(key);
    const collisions = records.filter(other => other.id !== id && [other.title, other.titleEn, ...(other.aliases || []), ...(other.aliasesEn || [])].some(value => normalizeTerm(value) === key));
    assert.equal(collisions.length, 0, `${id} term/alias collides with another record: ${name}`);
  }
}

const knowledgeBase = fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8');
assert.match(knowledgeBase, /record\?\.contentStatus !== 'Published'/, 'RAG ingests only explicitly published records');

console.log('PASS: Phase 03 chemistry core batch — 26 unique bilingual definitions, sources, licenses, relationships and publication isolation validated.');
