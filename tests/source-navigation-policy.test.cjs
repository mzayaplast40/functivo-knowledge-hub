const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function loadPolicy() {
  const window = {};
  vm.runInNewContext(read('src/source-policy.js'), { window, URL });
  return window.FUNCTIVO_SOURCE_POLICY;
}

test('shared source policy accepts HTTPS only and blocks credential-bearing URLs', () => {
  const policy = loadPolicy();
  assert.equal(policy.safeHttps('https://support.apple.com/en-us/100100'), 'https://support.apple.com/en-us/100100');
  assert.equal(policy.safeHttps('http://example.com/source'), '');
  assert.equal(policy.safeHttps('javascript:alert(1)'), '');
  assert.equal(policy.safeHttps('https://user:pass@example.com/path'), '');
  assert.equal(policy.link('javascript:alert(1)', 'Official source'), '');
});

test('external source links always preserve the Functivo tab and use safe rel attributes', () => {
  const policy = loadPolicy();
  const html = policy.link('https://support.apple.com/en-us/100100', 'المصدر الرسمي', 'source-cta', 'Apple update details');
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /data-external-source="true"/);
  assert.match(html, /المصدر الرسمي/);
  assert.match(html, /Apple update details/);
});

test('reference labels distinguish official, academic and partner sources', () => {
  const policy = loadPolicy();
  assert.equal(policy.sourceLabel({ status: 'official' }, 'ar'), 'المصدر الرسمي');
  assert.equal(policy.sourceLabel({ status: 'academic-reference-citation-only' }, 'ar'), 'المرجع الأكاديمي');
  assert.equal(policy.sourceLabel({ status: 'official-partner-reference-only' }, 'ar'), 'مرجع الشريك');
  assert.equal(policy.sourceLabel({ status: 'needs-review' }, 'ar'), 'فتح المرجع');
});

test('OS update listing cards keep users on Functivo; official source appears on the detail page', () => {
  const src = read('src/os-updates.js');
  const card = src.slice(src.indexOf('function card('), src.indexOf('function listing('));
  const detail = src.slice(src.indexOf('function detail('), src.indexOf('if(selectedId)'));
  assert.match(card, /href="\$\{route\(x\.id\)\}"/);
  assert.doesNotMatch(card, /x\.officialUrl/);
  assert.match(card, /source-note/);
  assert.match(detail, /SOURCE\?\.sourceLink/);
  assert.match(detail, /Official source|المصدر الرسمي/);
});

test('software, driver and operating-system cards expose source metadata but no outbound links', () => {
  const src = read('src/phase4.js');
  const render = src.slice(src.indexOf('function sourceLinks('), src.indexOf('function sourceCount('));
  assert.doesNotMatch(render, /<a\s|href=/);
  assert.match(src, /software-release-notes\.html\?id=/);
  assert.match(src, /technical-update-center\.html\?type=driver&id=/);
  assert.match(src, /technical-update-center\.html\?type=os&id=/);
});

test('compatibility matrix routes to the internal driver record, not the vendor site', () => {
  const src = read('src/phase4.js');
  const table = src.slice(src.indexOf('function compatibilityTable('), src.indexOf('function render()'));
  assert.match(table, /technical-update-center\.html\?type=driver&amp;id=\$\{encodeURIComponent\(x\.driverId\)\}/);
  assert.doesNotMatch(table, /href="\$\{esc\(x\.sourceUrl\)\}"/);
});

test('general records, release notes and technical details use shared source-link rendering', () => {
  assert.match(read('src/pages.js'), /sourcePolicy\?\.sourceLink/);
  assert.match(read('src/software-release-notes.js'), /externalLink\(officialUrl/);
  assert.match(read('src/technical-update-center.js'), /SOURCE\?\.sourceLink/);
  assert.match(read('src/phase10-explorer.js'), /Open Functivo details|تفاصيل السجل داخل Functivo/);
});

test('all relevant public detail and catalog pages load the shared source policy before their page module', () => {
  const pairs = [
    ['record.html', 'src/source-policy.js', 'src/pages.js'],
    ['catalog.html', 'src/source-policy.js', 'src/pages.js'],
    ['category.html', 'src/source-policy.js', 'src/pages.js'],
    ['topic.html', 'src/source-policy.js', 'src/pages.js'],
    ['saved.html', 'src/source-policy.js', 'src/pages.js'],
    ['search.html', 'src/source-policy.js', 'src/pages.js'],
    ['os-updates.html', 'src/source-policy.js', 'src/os-updates.js'],
    ['software-release-notes.html', 'src/source-policy.js', 'src/software-release-notes.js'],
    ['technical-update-center.html', 'src/source-policy.js', 'src/technical-update-center.js'],
    ['software.html', 'src/source-policy.js', 'src/phase4.js'],
    ['drivers.html', 'src/source-policy.js', 'src/phase4.js'],
    ['operating-systems.html', 'src/source-policy.js', 'src/phase4.js'],
    ['knowledge-explorer.html', 'src/source-policy.js', 'src/phase10-explorer.js']
  ];
  for (const [page, helper, module] of pairs) {
    const html = read(page);
    assert.ok(html.includes(helper), `${page} should load ${helper}`);
    assert.ok(html.indexOf(helper) < html.indexOf(module), `${page} should load source policy first`);
  }
});
