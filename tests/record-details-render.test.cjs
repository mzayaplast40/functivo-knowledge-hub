const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const dataset = loadPrivateRecords(root);
const byId = new Map(dataset.records.map((record) => [record.id, record]));

test('record type presentation passes a defined record title to the shared source-link helper', () => {
  const source = read('src/pages.js');
  const start = source.indexOf('function recordTypePresentation(x)');
  const end = source.indexOf('\n  function recordNarrativeHeading', start);
  assert.ok(start >= 0 && end > start, 'recordTypePresentation function must exist');
  const fn = source.slice(start, end);
  assert.match(fn, /sourcePolicy\?\.link\(x\.primaryUrl,[\s\S]*?recordTitle\(x\)\)/,
    'the fourth source-policy argument must use the current record title');
  assert.doesNotMatch(fn, /,title\)/, 'no free/unbound title identifier may be passed');
  const sandbox = {
    window: { FUNCTIVO_SOURCE_POLICY: { link: (url, label, className, context) => `<a class=\"${className}\" aria-label=\"${context}\" href=\"${url}\">${label}</a>` } },
    state: { lang: 'en' },
    L: (ar, en, es) => en,
    local: (item, ar, en) => item[en] || item[ar] || '',
    esc: (value) => String(value ?? ''),
    typeLabel: () => 'Brand',
    recordTitle: (record) => record.title
  };
  vm.runInNewContext(`${fn}\nglobalThis.__renderRecordTypePresentation = recordTypePresentation;`, sandbox);
  const rendered = sandbox.__renderRecordTypePresentation({ type: 'brand', title: 'Apple', primaryUrl: 'https://www.apple.com', fields: [] });
  assert.match(rendered, /aria-label=\"Apple\"/, 'the real function must render the record title without a ReferenceError');
  assert.match(rendered, /Official source/, 'the primary source action should still render');
  assert.match(source, /function renderRecord\(type,id\)/);
  assert.match(source, /recordTypePresentation\(x\)/, 'record details renderer must include type-specific facts');
});

test('all 545 public records remain available to the detail-page dataset', () => {
  assert.equal(dataset.records.length, 545);
  for (const record of dataset.records) {
    assert.ok(record.id && record.type && record.category, `record ${record.id || '(unknown)'} requires routing metadata`);
    assert.ok(record.title && record.titleEn, `${record.id} requires Arabic and English titles`);
    assert.ok(Array.isArray(record.sections), `${record.id} requires the detail sections collection`);
    assert.ok(Array.isArray(record.sources), `${record.id} requires the source collection`);
  }
});

test('brand-apple records the reviewed 3840x2880 display derivative without changing source dimensions', () => {
  const apple = byId.get('brand-apple');
  assert.ok(apple?.image);
  assert.equal(apple.image.displayWidth, 3840);
  assert.equal(apple.image.displayHeight, 2880);
  assert.equal(apple.image.width, 8064);
  assert.equal(apple.image.height, 6048);
  assert.equal(apple.image.publicDisplayAllowed, true);
  assert.match(apple.image.displayUrl, /Apple_Park_aerial_view%2C_June_2024\.jpg\?width=3840$/);
  assert.equal(apple.image.sharedAssetOwnerId, 'apple-inc');
});

test('canon-inc reuses the exact verified public files owned by brand-canon', () => {
  const company = byId.get('canon-inc');
  const brand = byId.get('brand-canon');
  assert.ok(company?.image && brand?.image);
  for (const key of ['assetPath', 'cardAssetPath', 'originalUrl', 'displayUrl', 'sourceUrl', 'licenseEvidenceUrl', 'width', 'height', 'displayWidth', 'displayHeight', 'cardWidth', 'cardHeight', 'sha256']) {
    if (brand.image[key] !== undefined) assert.equal(company.image[key], brand.image[key], `canon-inc ${key} must reuse brand-canon exactly`);
  }
  assert.equal(company.image.sharedAssetOwnerId, 'brand-canon');
  assert.equal(company.image.assetSyncRequired, false, 'private-only sync controls must not be exposed in the public projection');
  assert.equal(company.image.publicDisplayAllowed, true);
  assert.equal(company.image.reusePermissionType, 'cc0');
  for (const relative of [company.image.assetPath, company.image.cardAssetPath]) {
    assert.ok(fs.existsSync(path.join(root, relative)), `shared Canon image file must exist: ${relative}`);
  }
});

test('record.html loads data, responsive image registry, schema and source policy before pages.js', () => {
  const html = read('record.html');
  for (const dependency of ['src/records-data.js', 'src/image-variants.js', 'src/record-schema.js', 'src/source-policy.js']) {
    assert.ok(html.includes(dependency), `record.html must load ${dependency}`);
    assert.ok(html.indexOf(dependency) < html.indexOf('src/pages.js'), `${dependency} must load before pages.js`);
  }
});

test('detail renderer preserves structured content, verified primary photos and approved galleries', () => {
  const source = read('src/pages.js');
  assert.match(source, /function recordPhotoPanel\(x\)/);
  assert.match(source, /function recordImageGallery\(x\)/);
  assert.match(source, /function recordBrandIdentity\(x\)/);
  assert.match(source, /domainProfilePresentation\(x\)/);
  assert.match(source, /\$\("#pageContent"\)\.innerHTML=.*recordPhotoPanel\(x\).*recordImageGallery\(x\)/s);
});
