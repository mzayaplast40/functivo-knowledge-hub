const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const schemas = require(path.join(root, 'src', 'data-schemas.js'));
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

function loadBrowserData(files) {
  const context = { window: {} };
  for (const file of files) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }
  return context.window;
}

const REQUIRED_MODELS = [
  'Definition',
  'Company',
  'Brand',
  'Device',
  'Product',
  'DriverPackage',
  'Software',
  'OperatingSystemRelease',
  'Source',
  'CompatibilityRelation'
];

test('central schema registry freezes all 10 required entity models', () => {
  assert.ok(Object.isFrozen(schemas));
  assert.ok(Object.isFrozen(schemas.SCHEMAS));
  for (const model of REQUIRED_MODELS) {
    assert.ok(schemas.SCHEMAS[model], `Missing schema definition for ${model}`);
    assert.ok(Object.isFrozen(schemas.SCHEMAS[model]), `Schema ${model} must be frozen`);
  }
  assert.equal(Object.keys(schemas.SCHEMAS).length, 10);
  assert.ok(schemas.OS_UPDATE_EXTENSION, 'OSUpdate extension must be documented');
});

test('validators reject malformed IDs, slugs, non-HTTPS URLs, invalid dates, and bad governance states', () => {
  const badDef = schemas.validateRecord({
    id: 'bad id with spaces',
    slug: 'INVALID_SLUG',
    type: 'definition',
    category: 'definitions',
    title: 'اختبار',
    titleEn: 'Test',
    summary: 'ملخص',
    summaryEn: 'Summary',
    description: 'وصف',
    descriptionEn: 'Description',
    lastVerified: '2026-13-45',
    contentStatus: 'Live',
    sources: [{ title: 'Bad Source', publisher: 'Test', url: 'http://example.com', verifiedAt: '2026-12-22', id: 's1', status: 'official', usedFor: 'test' }]
  }, 'Definition');

  assert.equal(badDef.valid, false);
  const codes = new Set(badDef.errors.map(err => err.code));
  assert.ok(codes.has('INVALID_ID'));
  assert.ok(codes.has('INVALID_SLUG'));
  assert.ok(codes.has('INVALID_VERIFICATION_DATE'));
  assert.ok(codes.has('INVALID_CONTENT_STATUS'));
  assert.ok(codes.has('INSUFFICIENT_SOURCES'));
  assert.ok(codes.has('INVALID_SOURCE_URL'));

  const badCompat = schemas.validateRecord({
    id: 'compat-bad',
    driverId: 'missing-driver',
    device: 'Device X',
    operatingSystem: 'Windows 11',
    architecture: 'x64',
    status: 'made-up-status',
    sourceUrl: 'ftp://example.com/driver',
    verifiedAt: 'not-a-date'
  }, 'CompatibilityRelation', { driverIds: new Set(['known-driver']), osIds: new Set(['win-11']) });

  assert.equal(badCompat.valid, false);
  const compatCodes = new Set(badCompat.errors.map(err => err.code));
  assert.ok(compatCodes.has('DANGLING_DRIVER_REF'));
  assert.ok(compatCodes.has('INVALID_COMPAT_STATUS'));
  assert.ok(compatCodes.has('INVALID_URL'));
  assert.ok(compatCodes.has('INVALID_VERIFICATION_DATE'));

  const badSource = schemas.validateSource({
    title: 'Missing fields',
    url: 'javascript:alert(1)'
  });
  assert.equal(badSource.valid, false);
  assert.ok(badSource.errors.some(err => err.code === 'INVALID_SOURCE_URL'));
});

test('all 682 private and public records pass regression validation with zero critical errors', () => {
  const privateData = loadPrivateRecords(root);
  const browser = loadBrowserData(['src/records-data.js']);
  const publicRecords = browser.FUNCTIVO_RECORDS.records;

  assert.equal(privateData.records.length, 682);
  assert.equal(publicRecords.length, 682);

  const privateResult = schemas.validateCollection(privateData.records);
  assert.equal(privateResult.valid, true, JSON.stringify(privateResult.errors.slice(0, 5), null, 2));
  assert.equal(privateResult.errors.length, 0);

  const publicResult = schemas.validateCollection(publicRecords);
  assert.equal(publicResult.valid, true, JSON.stringify(publicResult.errors.slice(0, 5), null, 2));
  assert.equal(publicResult.errors.length, 0);
});

test('Phase 4 datasets and OS updates pass structural validation and preserve baseline counts', () => {
  const browser = loadBrowserData(['src/phase4-data.js', 'src/os-updates-data.js']);
  const privateData = loadPrivateRecords(root);
  const summary = schemas.validateAllDatasets({
    records: privateData.records,
    phase4: browser.FUNCTIVO_PHASE4
  });

  const errorsByGroup = Object.fromEntries(
    Object.entries(summary.results).filter(([, part]) => part.errors.length).map(([k, part]) => [k, part.errors.slice(0, 10)])
  );
  assert.equal(summary.valid, true, JSON.stringify(errorsByGroup, null, 2));
  assert.equal(summary.errorCount, 0);
  assert.equal(summary.results.records.count, 682);
  assert.equal(summary.results.software.count, 16);
  assert.equal(summary.results.drivers.count, 43);
  assert.equal(summary.results.operatingSystems.count, 26);
  assert.equal(summary.results.osUpdates.count, 22);
  assert.equal(summary.results.compatibility.count, 20);
});

test('documented legacy governance gaps do not silently worsen beyond baseline ceilings', () => {
  const browser = loadBrowserData(['src/phase4-data.js', 'src/os-updates-data.js']);
  const privateData = loadPrivateRecords(root);
  const summary = schemas.validateAllDatasets({
    records: privateData.records,
    phase4: browser.FUNCTIVO_PHASE4
  });

  const recGaps = schemas.summarizeGaps(summary.results.records.warnings);
  assert.ok((recGaps['GOVERNANCE_GAP:verificationStatus'] || 0) <= 35, 'verificationStatus gap must not grow');
  assert.ok((recGaps['GOVERNANCE_GAP:lastReviewedAt'] || 0) <= 405, 'lastReviewedAt gap must not grow');
  assert.ok((recGaps['SOURCE_GAP:accessedAt'] || 0) <= 1013, 'source accessedAt gap must not grow');

  const drvGaps = schemas.summarizeGaps(summary.results.drivers.warnings);
  assert.ok((drvGaps['GOVERNANCE_GAP:releaseDate'] || 0) <= 20, 'driver releaseDate gap must not grow beyond selector entries and unconfirmed-date driver');

  const compatGaps = schemas.summarizeGaps(summary.results.compatibility.warnings);
  assert.ok((compatGaps['UNLINKED_OS_ID:osId'] || 0) <= 15, 'compatibility unlinked osId gap must not grow beyond vendor-scoped entries');
});
