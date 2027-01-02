const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE9_BY_CATEGORY = {
  technology: [
    'iso-iec-42001-ai-management-system',
    'owasp-top-10-web-security',
    'zero-trust-architecture-nist-sp-800-207'
  ],
  education: [
    'blooms-taxonomy-revised',
    'open-educational-resources-oer',
    'pisa-international-assessment'
  ],
  geography: [
    'iso-3166-country-codes',
    'coordinated-universal-time-utc',
    'geographic-information-system-gis'
  ],
  industry: [
    'incoterms-2020-trade-rules',
    'supply-chain-management-scm',
    'harmonized-system-hs-code'
  ],
  sports: [
    'world-anti-doping-code-wada',
    'paralympic-classification-ipc',
    'fiba-official-basketball-rules'
  ]
};

const ALL_PHASE9_IDS = Object.values(PHASE9_BY_CATEGORY).flat();

const privateData = loadPrivateRecords(ROOT);
const publicContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/records-data.js'), 'utf8'), publicContext);
const publicRecords = publicContext.window.FUNCTIVO_RECORDS.records;
const linkCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public-record-links.json'), 'utf8'));

test('dataset grows to 682 records (626 definitions) with all 15 Phase 9 records unique in private and public projections', () => {
  assert.equal(ALL_PHASE9_IDS.length, 15);
  assert.equal(privateData.records.length, 682);
  assert.equal(publicRecords.length, 682);
  assert.equal(linkCatalog.recordCount, 682);
  assert.deepEqual(linkCatalog.typeCounts, {
    definition: 626,
    company: 14,
    brand: 7,
    device: 29,
    product: 6
  });

  const privateIds = new Set(privateData.records.map(r => r.id));
  const publicIds = new Set(publicRecords.map(r => r.id));
  assert.equal(privateIds.size, 682, 'all private IDs must be unique');
  assert.equal(publicIds.size, 682, 'all public IDs must be unique');

  for (const id of ALL_PHASE9_IDS) {
    assert.ok(privateIds.has(id), `Missing Phase 9 record in private data: ${id}`);
    assert.ok(publicIds.has(id), `Missing Phase 9 record in public projection: ${id}`);
    assert.equal(privateData.records.filter(r => r.id === id).length, 1, `Duplicate ID in private data: ${id}`);
    assert.equal(publicRecords.filter(r => r.id === id).length, 1, `Duplicate ID in public projection: ${id}`);
  }
});

test('all 15 Phase 9 records satisfy the Definition schema with verified 2026-12-23 HTTPS sources and valid cross-links', () => {
  const allIds = new Set(privateData.records.map(r => r.id));

  for (const [expectedCategory, ids] of Object.entries(PHASE9_BY_CATEGORY)) {
    for (const id of ids) {
      const record = privateData.records.find(r => r.id === id);
      const result = schemas.validateRecord(record, 'Definition');
      assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
      assert.equal(record.slug, id);
      assert.equal(record.type, 'definition');
      assert.equal(record.category, expectedCategory);
      assert.equal(record.contentStatus, 'Published');
      assert.equal(record.verificationStatus, 'verified');
      assert.ok(['2026-12-23', '2026-12-30', '2026-12-31'].includes(record.lastVerified));
      assert.ok(['2026-12-23', '2026-12-30'].includes(record.lastReviewedAt));
      assert.equal(record.imageStatus, 'conceptual-no-photograph', `${id} must use conceptual visual rather than unverified imagery`);
      assert.ok(record.imageNote && record.imageNoteEn, `${id} must carry bilingual conceptual-visual notes`);
      assert.equal(record.image, undefined, `${id} must not expose unverified image metadata`);
      assert.equal(record.brandLogo, undefined, `${id} must not expose unverified logo metadata`);
      assert.ok(record.title && record.titleEn && record.summary && record.summaryEn && record.description && record.descriptionEn);
      assert.ok(Array.isArray(record.sources) && record.sources.length === 2, `${id} must have exactly 2 documented HTTPS sources`);
      for (const source of record.sources) {
        assert.ok(schemas.isHttpsUrl(source.url), `${id} source must use HTTPS: ${source.url}`);
        assert.equal(source.verifiedAt, '2026-12-23');
        assert.equal(source.accessedAt, '2026-12-23');
      }
      assert.ok(Array.isArray(record.relatedIds) && record.relatedIds.length >= 1, `${id} must define valid relatedIds`);
      for (const relId of record.relatedIds) {
        assert.ok(allIds.has(relId), `${id} has dangling relatedId: ${relId}`);
        assert.notEqual(relId, id, `${id} must not self-reference`);
      }
    }
  }
});

test('underrepresented knowledge domains meet Phase 9 minimum counts', () => {
  const counts = privateData.records.reduce((acc, record) => {
    acc[record.category] = (acc[record.category] || 0) + 1;
    return acc;
  }, {});

  assert.ok(counts.technology >= 6, `technology expected >= 6, got ${counts.technology}`);
  assert.ok(counts.education >= 5, `education expected >= 5, got ${counts.education}`);
  assert.ok(counts.geography >= 5, `geography expected >= 5, got ${counts.geography}`);
  assert.ok(counts.industry >= 5, `industry expected >= 5, got ${counts.industry}`);
  assert.ok(counts.sports >= 7, `sports expected >= 7, got ${counts.sports}`);
});
