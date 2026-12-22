const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const context = { window: { FUNCTIVO_RECORDS: dataset }, URL, Date };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/record-schema.js'), 'utf8'), context);

const records = dataset.records;
const build = context.window.FUNCTIVO_RECORD_SCHEMA.build;
const byId = id => records.find(record => record.id === id);
const makeSchema = id => build(byId(id), 'en', `https://knowledge.functivo.com/record.html?type=${byId(id).type}&id=${id}`);

assert.equal(typeof build, 'function', 'type-aware schema builder must be available');
assert.equal(makeSchema('javascript-language').mainEntity['@type'], 'DefinedTerm');
assert.equal(makeSchema('javascript-language').mainEntity.inDefinedTermSet['@type'], 'DefinedTermSet');
assert.equal(makeSchema('apple-inc').mainEntity['@type'], 'Organization');
assert.equal(makeSchema('brand-hp-laserjet').mainEntity['@type'], 'Brand');
assert.equal(makeSchema('device-hp-laserjet-4103fdw').mainEntity['@type'], 'Product');
assert.equal(makeSchema('product-apple-m4-chip').mainEntity['@type'], 'Product');

const apple = makeSchema('apple-inc').mainEntity;
assert.equal(apple.foundingDate, '1977-01-03', 'Apple legal incorporation date must be distinct from the 1976 start-of-activity date');
const hpCompany = makeSchema('hp-inc').mainEntity;
assert.equal(hpCompany.foundingDate, undefined, 'HP historical origins must not be mislabeled as current legal-entity founding date');

const hpPrinter = makeSchema('device-hp-laserjet-4103fdw').mainEntity;
assert.equal(hpPrinter.manufacturer.name, 'HP Inc.');
assert.equal(hpPrinter.model, 'LaserJet Pro MFP 4103fdw');
assert.equal(hpPrinter.mpn, '2Z629A');
assert.equal(hpPrinter.sku, undefined, 'manufacturer product number must not be mislabeled as merchant SKU');
assert.equal(hpPrinter.image, undefined, 'HP image with no republication permission must not enter public structured data');
assert.equal(makeSchema('device-hp-laserjet-4103fdw').dateModified, undefined, 'source verification dates must not be misrepresented as page modification dates');
assert.ok(hpPrinter.additionalProperty.some(item => item.name === 'Black print speed (A4)'), 'device-specific specification fields must be included');

const canonCamera = makeSchema('device-canon-eos-r5-mark-ii').mainEntity;
assert.equal(canonCamera.manufacturer.name, 'Canon Inc.');
assert.equal(canonCamera.model, 'EOS R5 Mark II');
assert.ok(canonCamera.image?.startsWith('https://'), 'exact Canon camera photograph is CC0-cleared and may be exposed in schema');
const amdProduct = makeSchema('product-amd-ryzen-5-9600x').mainEntity;
assert.equal(amdProduct.manufacturer.name, 'AMD');
assert.ok(amdProduct.image?.startsWith('https://'), 'exact AMD die-shot is CC0-cleared and may be exposed in schema');
const canonCompany = makeSchema('canon-inc').mainEntity;
assert.equal(canonCompany.foundingDate, '1937-08-10');
assert.equal(canonCompany.logo, undefined, 'unlicensed owner-uploaded logos must not enter public structured data');
const hpBrand = makeSchema('brand-hp').mainEntity;
assert.equal(hpBrand.logo, undefined, 'unlicensed logos must not enter Brand schema');
const appleM4 = makeSchema('product-apple-m4-chip').mainEntity;
assert.equal(appleM4.manufacturer.name, 'Apple');
assert.equal(appleM4.brand, undefined, 'a company field alone must not be misrepresented as an explicit Brand field');
assert.ok(appleM4.additionalProperty.length >= 4, 'product specification fields must be represented as PropertyValue entries');

for (const record of records) {
  const schema = build(record, 'ar', `https://knowledge.functivo.com/record.html?type=${record.type}&id=${record.id}`);
  assert.equal(schema['@type'], 'WebPage', `page schema required for ${record.id}`);
  assert.ok(schema.mainEntity?.['@type'], `typed mainEntity required for ${record.id}`);
  assert.equal(schema.inLanguage, 'ar');
}

const recordHtml = fs.readFileSync(path.join(root, 'record.html'), 'utf8');
const schemaScriptIndex = recordHtml.indexOf('src/record-schema.js');
const pageScriptIndex = recordHtml.indexOf('src/pages.js');
assert.ok(schemaScriptIndex >= 0 && pageScriptIndex > schemaScriptIndex, 'record-schema.js must load before pages.js');

console.log(`PASS: ${records.length} typed JSON-LD record profiles, source-grounded company dates, manufacturer/model/MPN fields and image eligibility.`);
