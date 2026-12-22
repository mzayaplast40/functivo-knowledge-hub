const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const records = dataset.records;
const ids = new Set(records.map(record => record.id));
const batchIds = [
  'si-system', 'measurement-uncertainty', 'velocity', 'acceleration', 'mass', 'force',
  'momentum', 'work-physics', 'energy-physics', 'power-physics', 'density', 'pressure',
  'temperature', 'electric-charge', 'electric-current', 'voltage', 'electrical-resistance',
  'ohms-law', 'electrical-power', 'capacitance', 'inductance', 'frequency', 'wavelength',
  'electromagnetic-wave'
];
const batch = batchIds.map(id => records.find(record => record.id === id));

assert.ok(records.length >= 164, 'the cumulative dataset includes the 20 mathematics/statistics and 26 chemistry definitions');
assert.equal(batch.filter(Boolean).length, 24, 'all 24 science and engineering definitions exist exactly once');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs must be unique');
assert.ok(records.filter(record => record.type === 'definition').length >= 151, 'the unified dataset contains 151 definitions');

for (const record of batch) {
  assert.equal(record.type, 'definition');
  assert.equal(record.category, 'definitions');
  assert.equal(record.contentStatus, 'Published', `${record.id} must remain in editorial review`);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph', `${record.id} is an abstract concept`);
  assert.equal(record.image, undefined, `${record.id} must not use an unrelated product image`);
  assert.equal(record.userProvidedImage, undefined);
  assert.equal(record.visual, 'definition-concept');
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 180 && record.descriptionEn.length >= 180);
  assert.ok(record.aliases.length >= 2 && record.tags.length >= 4);
  assert.equal(record.sections.length, 4);
  assert.ok(record.fields.length >= 2);
  assert.ok(record.sources.length >= 2);
  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${record.id} has unique source identifiers`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.verifiedAt);
    assert.match(source.url, /^https:\/\//);
    if (source.publisher === 'OpenStax') {
      assert.equal(source.status, 'academic-reference-citation-only');
      assert.ok(source.reuseNote && source.reuseNoteAr, 'OpenStax non-commercial reuse limitation must be recorded');
    }
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220);
    assert.ok(section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)));
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${record.id} must not repeat related IDs`);
  assert.ok(record.relatedIds.every(id => ids.has(id)), `${record.id} must only point to existing records`);
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

for (const [id, formula] of [
  ['velocity', 'Δx / Δt'], ['acceleration', 'Δv / Δt'], ['force', 'F_net = m a'],
  ['momentum', 'p = m v'], ['work-physics', 'W = F d cos θ'], ['energy-physics', 'K = ½ m v²'],
  ['density', 'ρ = m / V'], ['pressure', 'p = F⊥ / A'], ['electric-current', 'I_avg = ΔQ / Δt'],
  ['ohms-law', 'V = I R'], ['electrical-power', 'P = V I'], ['capacitance', 'C = Q / V'],
  ['inductance', 'ε = −L (dI/dt)'], ['frequency', 'f = 1 / T'], ['wavelength', 'v = f λ'],
  ['electromagnetic-wave', 'c = f λ']
]) {
  const record = records.find(item => item.id === id);
  assert.ok(record, `required definition ${id} exists`);
  assert.ok(record.fields.some(field => `${field.value} ${field.valueEn}`.includes(formula)), `${id} includes its expected formula or relationship`);
}

const ohmsLaw = batch.find(record => record.id === 'ohms-law');
assert.match(ohmsLaw.description, /بعض الموصلات|المجال الأومي|العناصر غير الخطية/);
assert.match(ohmsLaw.descriptionEn, /ohmic|non-ohmic|some elements/i);
const pressure = batch.find(record => record.id === 'pressure');
assert.match(pressure.description, /الضغط المطلق|الضغط المقاس/);
const waves = batch.find(record => record.id === 'electromagnetic-wave');
assert.match(waves.description, /لا تحتاج|دون اهتزاز مادة/);
assert.ok(waves.sources.some(source => source.url.includes('maxwells-equations-and-electromagnetic-waves')));

console.log('Phase 03 science and engineering definitions: 24 records validated.');
