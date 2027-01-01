const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE3_IDS = [
  'algorithm',
  'encryption',
  'firewall',
  'virtual-private-network',
  'http-protocol',
  'https-protocol',
  'domain-name-system',
  'ip-address',
  'interest-rate',
  'stock-equity',
  'financial-bond',
  'supply-and-demand',
  'monetary-policy',
  'fiscal-policy',
  'contract-law',
  'intellectual-property',
  'copyright',
  'patent',
  'trademark',
  'data-privacy'
];

const privateData = loadPrivateRecords(ROOT);
const publicContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/records-data.js'), 'utf8'), publicContext);
const publicRecords = publicContext.window.FUNCTIVO_RECORDS.records;
const linkCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public-record-links.json'), 'utf8'));

test('dataset grows cleanly to 654 records (598 definitions) with all 20 Phase 3 records present', () => {
  assert.equal(privateData.records.length, 654);
  assert.equal(publicRecords.length, 654);
  assert.equal(linkCatalog.recordCount, 654);
  assert.equal(privateData.records.filter(r => r.type === 'definition').length, 598);
  assert.equal(publicRecords.filter(r => r.type === 'definition').length, 598);

  const privateIds = new Set(privateData.records.map(r => r.id));
  const publicIds = new Set(publicRecords.map(r => r.id));
  assert.equal(privateIds.size, 654, 'all private IDs must be unique');
  assert.equal(publicIds.size, 654, 'all public IDs must be unique');

  for (const id of PHASE3_IDS) {
    assert.ok(privateIds.has(id), `Missing Phase 3 definition in private data: ${id}`);
    assert.ok(publicIds.has(id), `Missing Phase 3 definition in public projection: ${id}`);
  }
});

test('all 20 new Phase 3 definitions satisfy the Phase 1 Definition schema with bilingual content, 2 HTTPS sources, and 2026-12-23 verification', () => {
  const allIds = new Set(privateData.records.map(r => r.id));
  const expectedCategories = {
    'interest-rate': 'finance',
    'stock-equity': 'finance',
    'financial-bond': 'finance',
    'supply-and-demand': 'finance',
    'monetary-policy': 'finance',
    'fiscal-policy': 'finance'
  };

  for (const id of PHASE3_IDS) {
    const record = privateData.records.find(r => r.id === id);
    const result = schemas.validateRecord(record, 'Definition');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.equal(record.slug, id);
    assert.equal(record.contentStatus, 'Published');
    assert.equal(record.verificationStatus, 'verified');
    assert.ok(['2026-12-23', '2026-12-30', '2026-12-31'].includes(record.lastVerified));
    assert.ok(['2026-12-23', '2026-12-30'].includes(record.lastReviewedAt));
    assert.equal(record.category, expectedCategories[id] || 'definitions');
    assert.ok(record.title && record.titleEn && record.summary && record.summaryEn && record.description && record.descriptionEn);
    assert.ok(Array.isArray(record.sections) && record.sections.length >= 2, `${id} must include sections with examples`);
    assert.ok(Array.isArray(record.fields) && record.fields.length >= 3, `${id} must include structured fields`);
    assert.ok(Array.isArray(record.aliases) && record.aliases.length >= 2, `${id} must include search aliases`);
    assert.equal(record.sources.length, 2, `${id} must have exactly 2 documented sources`);
    for (const source of record.sources) {
      assert.ok(schemas.isHttpsUrl(source.url), `${id} source must use HTTPS: ${source.url}`);
      assert.equal(source.verifiedAt, '2026-12-23');
      assert.equal(source.accessedAt, '2026-12-23');
    }
    assert.ok(Array.isArray(record.relatedIds) && record.relatedIds.length >= 3, `${id} must link to at least 3 related records`);
    for (const relatedId of record.relatedIds) {
      assert.ok(allIds.has(relatedId), `${id} has dangling relatedId: ${relatedId}`);
      assert.notEqual(relatedId, id, `${id} must not self-reference`);
    }
  }
});

test('financial bond is distinct from chemical bond records and non-definition records remain unchanged', () => {
  const finBond = privateData.records.find(r => r.id === 'financial-bond');
  const chemBond = privateData.records.find(r => r.id === 'chemical-bond');
  assert.ok(finBond && chemBond);
  assert.equal(finBond.category, 'finance');
  assert.notEqual(chemBond.category, 'finance');
  assert.equal(privateData.records.filter(r => r.type === 'company').length, 14);
  assert.equal(privateData.records.filter(r => r.type === 'brand').length, 7);
  assert.equal(privateData.records.filter(r => r.type === 'device').length, 29);
  assert.equal(privateData.records.filter(r => r.type === 'product').length, 6);
});
