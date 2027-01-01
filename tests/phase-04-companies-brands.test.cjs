const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE4_COMPANIES = [
  'microsoft-corporation',
  'samsung-electronics',
  'intel-corporation',
  'advanced-micro-devices',
  'nvidia-corporation',
  'dell-technologies',
  'lenovo-group',
  'seiko-epson-corporation',
  'brother-industries'
];

const PHASE4_BRANDS = [
  'brand-microsoft',
  'brand-intel',
  'brand-amd'
];

const PHASE4_PRODUCTS = [
  'product-microsoft-windows-11',
  'product-nvidia-geforce-rtx',
  'product-intel-core-ultra'
];

const ALL_PHASE4_IDS = [...PHASE4_COMPANIES, ...PHASE4_BRANDS, ...PHASE4_PRODUCTS];

const privateData = loadPrivateRecords(ROOT);
const publicContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/records-data.js'), 'utf8'), publicContext);
const publicRecords = publicContext.window.FUNCTIVO_RECORDS.records;
const linkCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public-record-links.json'), 'utf8'));

test('dataset grows to 654 records with exact entity breakdown', () => {
  assert.equal(privateData.records.length, 654);
  assert.equal(publicRecords.length, 654);
  assert.equal(linkCatalog.recordCount, 654);
  assert.deepEqual(linkCatalog.typeCounts, {
    definition: 598,
    company: 14,
    brand: 7,
    device: 29,
    product: 6
  });

  const privateIds = new Set(privateData.records.map(r => r.id));
  const publicIds = new Set(publicRecords.map(r => r.id));
  assert.equal(privateIds.size, 654);
  assert.equal(publicIds.size, 654);

  for (const id of ALL_PHASE4_IDS) {
    assert.ok(privateIds.has(id), `Missing Phase 4 entity in private data: ${id}`);
    assert.ok(publicIds.has(id), `Missing Phase 4 entity in public projection: ${id}`);
  }
});

test('all 15 Phase 4 entities satisfy Company, Brand, and Product schemas without unverified images', () => {
  const allIds = new Set(privateData.records.map(r => r.id));

  for (const id of ALL_PHASE4_IDS) {
    const record = privateData.records.find(r => r.id === id);
    const schemaName = record.type === 'company' ? 'Company' : record.type === 'brand' ? 'Brand' : 'Product';
    const result = schemas.validateRecord(record, schemaName);
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.equal(record.slug, id);
    assert.equal(record.contentStatus, 'Published');
    assert.equal(record.verificationStatus, 'verified');
    assert.equal(record.lastVerified, '2026-12-23');
    assert.equal(record.lastReviewedAt, '2026-12-23');
    assert.equal(record.imageStatus, 'conceptual-no-photograph', `${id} must use conceptual visual rather than unverified imagery`);
    assert.ok(record.imageNote && record.imageNoteEn, `${id} must carry bilingual conceptual-visual notes`);
    assert.equal(record.image, undefined, `${id} must not expose unverified image metadata`);
    assert.equal(record.brandLogo, undefined, `${id} must not expose unverified logo metadata`);
    assert.ok(schemas.isHttpsUrl(record.primaryUrl), `${id} primaryUrl must use HTTPS`);
    assert.ok(Array.isArray(record.sources) && record.sources.length === 2, `${id} must include 2 documented HTTPS sources`);
    for (const source of record.sources) {
      assert.ok(schemas.isHttpsUrl(source.url), `${id} source must use HTTPS: ${source.url}`);
      assert.equal(source.verifiedAt, '2026-12-23');
      assert.equal(source.accessedAt, '2026-12-23');
    }
    assert.ok(Array.isArray(record.relatedIds) && record.relatedIds.length >= 2, `${id} must define valid relatedIds`);
    for (const relId of record.relatedIds) {
      assert.ok(allIds.has(relId), `${id} has dangling relatedId: ${relId}`);
      assert.notEqual(relId, id);
    }
  }
});

test('legal companies, brands, and products remain cleanly separated and cross-linked', () => {
  const byId = new Map(privateData.records.map(r => [r.id, r]));

  assert.equal(byId.get('microsoft-corporation').type, 'company');
  assert.equal(byId.get('brand-microsoft').type, 'brand');
  assert.equal(byId.get('product-microsoft-windows-11').type, 'product');
  assert.ok(byId.get('microsoft-corporation').relatedIds.includes('brand-microsoft'));
  assert.ok(byId.get('microsoft-corporation').relatedIds.includes('product-microsoft-windows-11'));
  assert.ok(byId.get('brand-microsoft').relatedIds.includes('microsoft-corporation'));

  assert.equal(byId.get('intel-corporation').type, 'company');
  assert.equal(byId.get('brand-intel').type, 'brand');
  assert.equal(byId.get('product-intel-core-ultra').type, 'product');
  assert.ok(byId.get('intel-corporation').relatedIds.includes('brand-intel'));
  assert.ok(byId.get('intel-corporation').relatedIds.includes('product-intel-core-ultra'));

  assert.equal(byId.get('advanced-micro-devices').type, 'company');
  assert.equal(byId.get('brand-amd').type, 'brand');
  assert.ok(byId.get('advanced-micro-devices').relatedIds.includes('product-amd-ryzen-5-9600x'));
  assert.ok(byId.get('brand-amd').relatedIds.includes('product-amd-ryzen-5-9600x'));

  assert.equal(byId.get('nvidia-corporation').type, 'company');
  assert.equal(byId.get('product-nvidia-geforce-rtx').type, 'product');
  assert.ok(byId.get('nvidia-corporation').relatedIds.includes('product-nvidia-geforce-rtx'));
});
