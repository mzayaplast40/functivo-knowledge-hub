const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const records = loadPrivateRecords(root).records;
const backupPath = path.join(root, 'server/private/backups/records-data-pre-chemistry-reactions-solutions-20261217.json');
const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
const ids = [
  'chemical-reaction', 'reactant', 'reaction-product', 'chemical-equation',
  'balanced-chemical-equation', 'stoichiometric-number', 'stoichiometry', 'mole',
  'avogadro-constant', 'molar-mass', 'limiting-reactant', 'excess-reactant',
  'theoretical-yield', 'actual-yield', 'percent-yield', 'chemical-solution',
  'solute', 'solvent', 'solubility', 'amount-concentration', 'molarity'
];
const allIds = new Set(records.map(record => record.id));
const oldIds = new Set(backup.records.map(record => record.id));
const byId = new Map(records.map(record => [record.id, record]));
const batch = ids.map(id => records.filter(record => record.id === id));
const normalizeTerm = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');

assert.equal(backup.records.length, 143, 'rollback snapshot preserves the immediately previous 143-record dataset');
assert.ok(records.length >= 164, 'current dataset contains the previous 143 records plus 21 new chemistry entries');
assert.ok(records.filter(record => record.type === 'definition').length >= 151, 'cumulative glossary contains 151 definitions');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain unique');
assert.equal(ids.filter(id => oldIds.has(id)).length, 0, 'none of the new chemistry IDs existed in the pre-batch snapshot');
assert.equal(batch.filter(matches => matches.length === 1).length, ids.length, 'each new chemistry identifier exists exactly once');
assert.equal(records.filter(record => record.contentStatus === 'In Review').length, 0, 'owner-approved publication is reflected across the current dataset');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'no record is implicitly published');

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
  assert.ok(record.fields.length >= 3, `${record.id} contains structured bilingual fields`);
  assert.equal(record.sections.length, 4);
  assert.ok(record.sources.length >= 2, `${record.id} has multiple sources`);

  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${record.id} source IDs are unique`);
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
    } else if (source.publisher === 'BIPM') {
      assert.equal(source.status, 'official-standards-reference-citation-only');
      assert.match(source.url, /bipm\.org/);
    } else {
      assert.fail(`Unexpected source publisher for ${record.id}: ${source.publisher}`);
    }
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220, `${record.id}/${section.title} is substantial in both languages`);
    assert.ok(section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(id => sourceIds.has(id)));
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length);
  assert.ok(record.relatedIds.every(id => allIds.has(id)), `${record.id} has no dangling relationship`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Enforce non-duplicated titles and aliases across the complete glossary.
for (const record of batch.map(matches => matches[0])) {
  const values = [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean);
  const local = new Set();
  for (const value of values) {
    const key = normalizeTerm(value);
    if (!key) continue;
    assert.ok(!local.has(key), `${record.id} repeats a title or alias: ${value}`);
    local.add(key);
    const collisions = records.filter(other => other.id !== record.id &&
      [other.title, other.titleEn, ...(other.aliases || []), ...(other.aliasesEn || [])]
        .filter(Boolean).some(existing => normalizeTerm(existing) === key));
    assert.equal(collisions.length, 0, `term/alias collision: ${value} (${collisions.map(item => item.id).join(', ')})`);
  }
}

// Important cross-links are additive and resolve to stable record IDs.
for (const [recordId, relatedId] of [
  ['chemical-formula', 'chemical-equation'],
  ['chemical-compound', 'reaction-product'],
  ['atom', 'mole'],
  ['molecule', 'avogadro-constant'],
  ['temperature', 'solubility'],
  ['acid', 'chemical-solution'],
  ['pH', 'amount-concentration'],
  ['chemical-equation', 'stoichiometric-number'],
  ['stoichiometry', 'limiting-reactant'],
  ['theoretical-yield', 'actual-yield']
]) assert.ok(byId.get(recordId).relatedIds.includes(relatedId), `${recordId} links to ${relatedId}`);

const stoichNumber = byId.get('stoichiometric-number');
assert.ok(stoichNumber.sources.some(source => source.url.endsWith('/S06025')));
assert.match(stoichNumber.description, /موجبة للنواتج وسالبة للمتفاعلات/);
assert.match(stoichNumber.descriptionEn, /positive for products and negative for reactants/i);
const molarMass = byId.get('molar-mass');
assert.ok(molarMass.sources.some(source => source.url.endsWith('/12214')));
const solvent = byId.get('solvent');
assert.ok(solvent.sources.some(source => source.url.endsWith('/S05746')));
const molarity = byId.get('molarity');
assert.ok(molarity.sources.some(source => source.url.endsWith('/M03977')));
for (const id of ['mole', 'avogadro-constant']) {
  const record = byId.get(id);
  assert.ok(record.sources.some(source => source.publisher === 'BIPM'));
  assert.match(`${record.summary} ${record.summaryEn}`, /6\.02214076×10²³|6\.02214076\s*[×x]\s*10\^?23/i);
}

// Private editorial drafts must not enter public output or the RAG index.
const publicContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), publicContext);
const publicRecords = publicContext.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480, 'no editorial-review content is exposed to visitors');
for (const id of ids) assert.ok(!publicRecords.some(record => record.id === id), `${id} is not in public records`);
const knowledgeBase = fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8');
assert.match(knowledgeBase, /record\?\.contentStatus !== 'Published'/, 'RAG ingests only explicitly published records');

console.log(`PASS: Phase 03 chemistry reactions/solutions batch — ${ids.length} unique bilingual definitions, source policies, relationships, terminology collisions and publication isolation validated.`);
