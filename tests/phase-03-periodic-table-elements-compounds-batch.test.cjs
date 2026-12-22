const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const { records } = loadPrivateRecords(root);
const byId = new Map(records.map(record => [record.id, record]));
const ids = [
  'periodic-table', 'periodic-law', 'group-periodic-table', 'period-periodic-table',
  'periodic-block', 's-block', 'p-block', 'd-block', 'f-block', 'alkali-metals',
  'alkaline-earth-metals', 'halogens', 'noble-gases', 'transition-element',
  'lanthanoids', 'actinoids', 'metalloid', 'periodic-trends', 'atomic-radius',
  'first-ionization-energy', 'electron-affinity', 'valence-electrons',
  'electron-configuration', 'hydrogen-element', 'carbon-element', 'nitrogen-element',
  'oxygen-element', 'sodium-element', 'chlorine-element', 'iron-element',
  'water-compound', 'carbon-dioxide-compound', 'sodium-chloride-compound',
  'ammonia-compound', 'methane-compound', 'glucose-compound'
];
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-PERIODIC-BATCH-MANIFEST.json'), 'utf8'));
const backupPath = path.join(root, 'server/private/backups/records-data-pre-periodic-table-elements-compounds-20261217.json');
const backupBytes = fs.readFileSync(backupPath);
const nextBatchBaselinePath = path.join(root, 'server/private/backups/records-data-pre-chemistry-bonding-20261217.json');
const nextBatchBaselineBytes = fs.readFileSync(nextBatchBaselinePath);
const backup = JSON.parse(backupBytes.toString('utf8'));
const allIds = new Set(records.map(record => record.id));
const normalizeTerm = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');

assert.equal(backup.records.length, 164, 'rollback snapshot preserves the immediately previous 164-record dataset');
assert.equal(crypto.createHash('sha256').update(backupBytes).digest('hex'), manifest.backupSha256, 'rollback snapshot checksum matches manifest');
assert.equal(manifest.baselineRecords, 164);
assert.equal(manifest.addedRecords, 36);
assert.equal(manifest.totalRecords, 200);
assert.equal(manifest.addedDefinitions, 36);
assert.equal(manifest.totalDefinitions, 187);
assert.equal(crypto.createHash('sha256').update(nextBatchBaselineBytes).digest('hex'), manifest.datasetSha256, 'the 200-record post-periodic snapshot is retained byte-for-byte as the next batch baseline');
assert.ok(records.length >= 232, 'the historical 200-record dataset remains present after later additive batches');
assert.ok(records.filter(record => record.type === 'definition').length >= 219, 'historical periodic definitions remain present after later additive batches');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain globally unique');
assert.equal(ids.length, 36);
assert.equal(ids.filter(id => byId.has(id)).length, ids.length, 'each expected batch ID exists exactly once');
assert.equal(ids.filter(id => backup.records.some(record => record.id === id)).length, 0, 'none of the new IDs existed in the exact pre-batch snapshot');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'the batch does not publish any private editorial content');
assert.equal(records.filter(record => record.contentStatus === 'In Review').length, 0, 'all current records follow the owner-approved Published state');

for (const id of ids) {
  const record = byId.get(id);
  assert.equal(record.type, 'definition', `${id} is a definition`);
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published', `${id} remains unpublished`);
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined);
  assert.equal(record.userProvidedImage, undefined);
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 180 && record.descriptionEn.length >= 180);
  assert.ok(record.aliases.length >= 2 && record.aliasesEn.length >= 2);
  assert.ok(record.fields.length >= 3, `${id} has useful structured bilingual fields`);
  assert.equal(record.sections.length, 4);
  assert.ok(record.sources.length >= 2);
  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${id} source IDs are unique`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr);
    assert.ok(source.license);
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220, `${id}/${section.title} is substantial in both languages`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${id}/${section.title} uses only declared sources`);
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${id} has no repeated relationships`);
  assert.ok(record.relatedIds.every(relatedId => allIds.has(relatedId)), `${id} has no dangling relationships`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Ensure none of the new terms collides with an existing title or alias after normalization.
for (const id of ids) {
  const record = byId.get(id);
  const values = [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn].filter(Boolean);
  const local = new Set();
  for (const value of values) {
    const key = normalizeTerm(value);
    assert.ok(key && !local.has(key), `${id} has no normalized title/alias collision within itself`);
    local.add(key);
    for (const other of records) {
      if (other.id === id) continue;
      const otherValues = [other.title, other.titleEn, ...(other.aliases || []), ...(other.aliasesEn || [])].filter(Boolean);
      assert.ok(!otherValues.some(candidate => normalizeTerm(candidate) === key), `normalized term collision: ${value} (${id} / ${other.id})`);
    }
  }
}

// Element data are explicitly tied to stable periodic-table identifiers and units.
const expectedElements = {
  'hydrogen-element': ['H', '1', '1.008', '1s¹'],
  'carbon-element': ['C', '6', '12.011', '[He] 2s² 2p²'],
  'nitrogen-element': ['N', '7', '14.007', '[He] 2s² 2p³'],
  'oxygen-element': ['O', '8', '15.999', '[He] 2s² 2p⁴'],
  'sodium-element': ['Na', '11', '22.990', '[Ne] 3s¹'],
  'chlorine-element': ['Cl', '17', '35.45', '[Ne] 3s² 3p⁵'],
  'iron-element': ['Fe', '26', '55.845', '[Ar] 3d⁶ 4s²']
};
for (const [id, values] of Object.entries(expectedElements)) {
  const fields = byId.get(id).fields;
  const valueFor = label => fields.find(field => field.labelEn === label)?.valueEn;
  assert.equal(valueFor('Symbol'), values[0], `${id} symbol`);
  assert.equal(valueFor('Atomic number'), values[1], `${id} atomic number`);
  assert.equal(valueFor('Relative atomic mass'), values[2], `${id} relative atomic mass`);
  assert.equal(valueFor('Electron configuration'), values[3], `${id} configuration`);
}
const hydrogenCas = byId.get('hydrogen-element').fields.find(field => field.labelEn === 'CAS Registry Number for molecular hydrogen (H₂)');
assert.equal(hydrogenCas?.valueEn, '1333-74-0', 'CAS is scoped to molecular H2, not an isolated atom');
assert.ok(byId.get('hydrogen-element').sources.some(source => source.id === 'nist-hydrogen-molecular-cas' && source.url.includes('ID=C1333740')));

// Compound identity values and formula-unit handling must stay distinct.
const expectedCompounds = {
  'water-compound': ['H2O', '18.0153 g·mol⁻¹', '7732-18-5', '962'],
  'carbon-dioxide-compound': ['CO2', '44.0095 g·mol⁻¹', '124-38-9', '280'],
  'sodium-chloride-compound': ['NaCl', '58.443 g·mol⁻¹', '7647-14-5', '5234'],
  'ammonia-compound': ['NH3', '17.0305 g·mol⁻¹', '7664-41-7', '222'],
  'methane-compound': ['CH4', '16.0425 g·mol⁻¹', '74-82-8', '297'],
  'glucose-compound': ['C6H12O6', '180.1559 g·mol⁻¹', '50-99-7', '5793']
};
for (const [id, values] of Object.entries(expectedCompounds)) {
  const fields = byId.get(id).fields;
  const valueFor = label => fields.find(field => field.labelEn === label)?.valueEn;
  assert.equal(valueFor('Formula'), values[0], `${id} formula`);
  assert.equal(valueFor(id === 'sodium-chloride-compound' ? 'Molar mass per formula unit' : 'Reported molar mass'), values[1], `${id} molar mass`);
  assert.equal(valueFor('CAS Registry Number'), values[2], `${id} CAS`);
  assert.equal(valueFor('PubChem CID'), values[3], `${id} PubChem CID`);
}
assert.match(byId.get('sodium-chloride-compound').fields.find(field => field.labelEn === 'Formula type').valueEn, /formula unit/i);
assert.ok(byId.get('sodium-chloride-compound').sections.every(section => /formula-unit|formula unit/i.test(section.bodyEn)));

// Element/compound relationships must reflect actual formula composition, not text similarity.
for (const [compound, elements] of Object.entries({
  'water-compound': ['hydrogen-element', 'oxygen-element'],
  'carbon-dioxide-compound': ['carbon-element', 'oxygen-element'],
  'sodium-chloride-compound': ['sodium-element', 'chlorine-element'],
  'ammonia-compound': ['nitrogen-element', 'hydrogen-element'],
  'methane-compound': ['carbon-element', 'hydrogen-element'],
  'glucose-compound': ['carbon-element', 'hydrogen-element', 'oxygen-element']
})) {
  for (const element of elements) {
    assert.ok(byId.get(compound).relatedIds.includes(element), `${compound} links to actual constituent ${element}`);
    assert.ok(byId.get(element).relatedIds.includes(compound), `${element} links back to ${compound}`);
  }
}
assert.ok(!byId.get('nitrogen-element').relatedIds.includes('glucose-compound'), 'glucose contains no nitrogen');
assert.ok(!byId.get('iron-element').relatedIds.includes('carbon-element'), 'unrelated element records are not cross-linked');
for (const id of ['hydrogen-element','carbon-element','nitrogen-element','oxygen-element','sodium-element','chlorine-element','iron-element']) {
  assert.ok(byId.get('periodic-table').relatedIds.includes(id));
}

// Exact official terminology references for definitions that carry a formal IUPAC meaning.
assert.ok(byId.get('transition-element').sources.some(source => source.url.endsWith('/T06456')));
assert.ok(byId.get('first-ionization-energy').sources.some(source => source.url.endsWith('/I03199')));
assert.ok(byId.get('electron-affinity').sources.some(source => source.url.endsWith('/E01977')));
assert.ok(byId.get('atomic-radius').sources.some(source => source.url.endsWith('/Help/AtomicData')));

// Newly added drafts are absent from the public projection and never enter public RAG records.
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480, 'there are no explicitly published records in the public projection');
assert.ok(ids.every(id => !publicRecords.some(record => record.id === id)));

console.log('Phase 03 periodic table, elements and compounds batch: 36 records validated.');
