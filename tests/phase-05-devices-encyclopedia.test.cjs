const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE5_DEVICE_IDS = [
  'device-intel-core-ultra-7-265k',
  'device-amd-ryzen-7-9800x3d',
  'device-nvidia-geforce-rtx-4090',
  'device-amd-radeon-rx-7900-xtx',
  'device-samsung-990-pro-2tb',
  'device-samsung-t7-shield-2tb',
  'device-dell-xps-13-9345',
  'device-lenovo-thinkpad-x1-carbon-gen12',
  'device-samsung-galaxy-s24-ultra',
  'device-dell-ultrasharp-u2724de',
  'device-epson-eb-l260f-projector',
  'device-asus-rt-ax88u-pro',
  'device-epson-ecotank-et-2850',
  'device-brother-hl-l2460dw',
  'device-brother-ads-1300'
];

const privateData = loadPrivateRecords(ROOT);
const publicContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/records-data.js'), 'utf8'), publicContext);
const publicRecords = publicContext.window.FUNCTIVO_RECORDS.records;
const linkCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public-record-links.json'), 'utf8'));

test('dataset grows to 673 records with 29 verified devices', () => {
  assert.equal(privateData.records.length, 673);
  assert.equal(publicRecords.length, 673);
  assert.equal(linkCatalog.recordCount, 673);
  assert.deepEqual(linkCatalog.typeCounts, {
    definition: 617,
    company: 14,
    brand: 7,
    device: 29,
    product: 6
  });

  const privateIds = new Set(privateData.records.map(r => r.id));
  const publicIds = new Set(publicRecords.map(r => r.id));
  assert.equal(privateIds.size, 673);
  assert.equal(publicIds.size, 673);

  for (const id of PHASE5_DEVICE_IDS) {
    assert.ok(privateIds.has(id), `Missing Phase 5 device in private data: ${id}`);
    assert.ok(publicIds.has(id), `Missing Phase 5 device in public projection: ${id}`);
  }
});

test('all 15 Phase 5 devices satisfy the Device schema with technical specs, 2 HTTPS sources, and no unverified imagery', () => {
  const allIds = new Set(privateData.records.map(r => r.id));

  for (const id of PHASE5_DEVICE_IDS) {
    const record = privateData.records.find(r => r.id === id);
    const result = schemas.validateRecord(record, 'Device');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.equal(record.slug, id);
    assert.equal(record.type, 'device');
    assert.equal(record.category, 'devices');
    assert.equal(record.contentStatus, 'Published');
    assert.equal(record.verificationStatus, 'verified');
    assert.ok(['2026-12-23', '2026-12-31'].includes(record.lastVerified));
    assert.equal(record.lastReviewedAt, '2026-12-23');
    assert.equal(record.imageStatus, 'conceptual-no-photograph', `${id} must use conceptual visual rather than unverified imagery`);
    assert.ok(record.imageNote && record.imageNoteEn, `${id} must carry bilingual conceptual-visual notes`);
    assert.equal(record.image, undefined, `${id} must not expose unverified image metadata`);
    assert.equal(record.brandLogo, undefined, `${id} must not expose unverified logo metadata`);
    assert.ok(Array.isArray(record.fields) && record.fields.length >= 5, `${id} must include at least 5 technical specification fields`);
    assert.ok(schemas.isHttpsUrl(record.primaryUrl), `${id} primaryUrl must use HTTPS`);
    assert.ok(Array.isArray(record.sources) && record.sources.length === 2, `${id} must include exactly 2 documented HTTPS sources`);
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

test('Phase 5 devices cross-link properly with Phase 4 companies, brands, and products', () => {
  const byId = new Map(privateData.records.map(r => [r.id, r]));

  assert.ok(byId.get('device-intel-core-ultra-7-265k').relatedIds.includes('intel-corporation'));
  assert.ok(byId.get('device-amd-ryzen-7-9800x3d').relatedIds.includes('advanced-micro-devices'));
  assert.ok(byId.get('device-nvidia-geforce-rtx-4090').relatedIds.includes('nvidia-corporation'));
  assert.ok(byId.get('device-samsung-990-pro-2tb').relatedIds.includes('samsung-electronics'));
  assert.ok(byId.get('device-dell-xps-13-9345').relatedIds.includes('dell-technologies'));
  assert.ok(byId.get('device-lenovo-thinkpad-x1-carbon-gen12').relatedIds.includes('lenovo-group'));
  assert.ok(byId.get('device-epson-ecotank-et-2850').relatedIds.includes('seiko-epson-corporation'));
  assert.ok(byId.get('device-brother-hl-l2460dw').relatedIds.includes('brother-industries'));
});
