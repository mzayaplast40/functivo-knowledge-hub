const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

const pagesJs = read('src/pages.js');
const pagesCss = read('src/pages.css');
const phase8Css = read('src/phase8.css');

test('pending photo and rights-review placeholder UI labels are removed from record cards and panels', () => {
  assert.doesNotMatch(pagesJs, /PHOTO PENDING|الصورة قيد التحقق/);
  assert.doesNotMatch(pagesJs, /RIGHTS REVIEW|مراجعة الحقوق|مراجعة حقوق الصورة/);
  assert.doesNotMatch(pagesJs, /record-photo-pending/);
  assert.match(pagesJs, /fkh-unified-visual/);
  assert.match(pagesJs, /fkh-unified-panel/);
  assert.match(pagesJs, /record-icon-box/);
  assert.match(pagesJs, /visualSvgIcon/);
});

test('all 10 knowledge categories have dark and light unified visual themes', () => {
  for (const theme of ['definitions', 'science', 'devices', 'companies', 'technology', 'finance', 'education', 'geography', 'industry', 'sports']) {
    assert.match(pagesCss, new RegExp(`\\.fkh-theme-${theme}\\b`), `Missing dark theme rule for ${theme}`);
    assert.match(phase8Css, new RegExp(`body\\.phase8-light \\.fkh-theme-${theme}\\b`), `Missing light theme rule for ${theme}`);
  }
});

test('centered icon box inside circle orbit uses rounded 14px corners and dark gradient background', () => {
  assert.match(pagesCss, /\.record-card-visual:not\(\.record-concept-card\)>span\s*\{/);
  assert.match(pagesCss, /\.record-icon-box\s*\{[^}]*border-radius:\s*14px/);
  assert.match(pagesCss, /\.record-icon-box\s*\{[^}]*linear-gradient/);
  assert.match(pagesCss, /\.record-visual-emblem\s*\{[^}]*overflow:\s*hidden/);
  assert.match(pagesCss, /\.record-concept-orbit\s*\{[^}]*overflow:\s*hidden/);
  assert.match(phase8Css, /body\.phase8-light \.record-icon-box\s*\{[^}]*linear-gradient/);
});

test('server disables stale JS/CSS caching and catalog.html busts asset cache', () => {
  const serverJs = read('server/server.mjs');
  const catalogHtml = read('catalog.html');
  assert.match(serverJs, /isHtml\s*\|\|\s*isServiceWorker\s*\?\s*'no-cache'\s*:\s*isCodeOrData\s*\?\s*'public, max-age=3600, stale-while-revalidate=86400'/);
  assert.match(catalogHtml, /src\/pages\.css\?v=/);
  assert.match(catalogHtml, /src\/phase8\.css\?v=/);
  assert.match(catalogHtml, /src\/pages\.js\?v=/);
});

test('all catalog cards render unified circle orbit icon boxes while detail panels keep verified photos', () => {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), ctx);
  const records = ctx.window.FUNCTIVO_RECORDS.records;
  const totalRecords = JSON.parse(read('server/private/records-data.json')).records.length;
  assert.equal(records.length, totalRecords);

  const fnStart = pagesJs.indexOf('  function visualThemeKey(x){');
  const fnEnd = pagesJs.indexOf('  function recordCard(x){');
  assert.ok(fnStart >= 0 && fnEnd > fnStart);
  const snippet = pagesJs.slice(fnStart, fnEnd);

  const sandbox = {
    state: { lang: 'en' },
    L: (ar, en, es) => en,
    esc: (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    bidiEsc: (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    metaSep: '<span class="fkh-meta-sep" aria-hidden="true">·</span>',
    local: (o, ar, en) => o?.[en] || o?.[ar] || '',
    typeLabel: (t) => t,
    cat: (id) => ({ id, name: id, en: id }),
    catName: (c) => c.en,
    recordTitle: (x) => x.titleEn || x.title,
    recordSummary: (x) => x.summaryEn || x.summary,
    recordPublicImage: (x) => (x?.image?.kind === 'photograph' && x?.image?.generated === false && x?.image?.publicDisplayAllowed === true && ['cc0', 'public-domain', 'explicit-permission'].includes(x?.image?.reusePermissionType) && /^https:\/\//i.test(x?.image?.licenseEvidenceUrl || '')) ? x.image : null,
    recordImageReference: () => null,
    responsiveImageAttributes: () => '',
    photoDateBasisLabel: () => 'source',
    photoFreshnessLabel: () => 'current'
  };
  vm.runInNewContext(`${snippet}\nglobalThis.__card = recordPhotoCard; globalThis.__panel = recordPhotoPanel; globalThis.__iconKey = visualIconKeyForRecord;`, sandbox);

  let cardUnifiedCount = 0;
  let panelPhotoCount = 0;
  let panelUnifiedCount = 0;
  for (const record of records) {
    const cardHtml = sandbox.__card(record);
    assert.match(cardHtml, /record-concept-card fkh-unified-visual fkh-theme-/, `${record.id}: catalog card must use unified circle orbit design`);
    assert.match(cardHtml, /record-icon-box/, `${record.id}: catalog card must render centered .record-icon-box`);
    assert.match(cardHtml, /fkh-visual-svg/, `${record.id}: catalog card must render SVG vector icon`);
    assert.doesNotMatch(cardHtml, /<img\b|record-photo-visual|record-visual-symbol|PHOTO PENDING|RIGHTS REVIEW|الصورة قيد التحقق|مراجعة الحقوق/i, `${record.id}: catalog card must not render photo img or long text inside orbit`);
    cardUnifiedCount += 1;

    const panelHtml = sandbox.__panel(record);
    if (panelHtml.includes('record-photo-panel')) panelPhotoCount += 1;
    else {
      assert.match(panelHtml, /record-concept-orbit[^>]*>.*record-icon-box.*fkh-visual-svg/s, `${record.id}: detail panel orbit must render centered SVG icon box`);
      panelUnifiedCount += 1;
    }
  }
  assert.equal(cardUnifiedCount, totalRecords);
  assert.equal(panelPhotoCount, 11);
  assert.equal(panelUnifiedCount, totalRecords - panelPhotoCount);

  const expectedIcons = {
    // All 19 companies & brands
    'apple-inc': 'brand-apple',
    'brand-apple': 'brand-apple',
    'hp-inc': 'brand-hp',
    'brand-hp': 'brand-hp',
    'brand-hp-laserjet': 'printer',
    'canon-inc': 'brand-canon',
    'brand-canon': 'brand-canon',
    'microsoft-corporation': 'brand-microsoft',
    'brand-microsoft': 'brand-microsoft',
    'samsung-electronics': 'brand-samsung',
    'intel-corporation': 'brand-intel',
    'brand-intel': 'brand-intel',
    'advanced-micro-devices': 'brand-amd',
    'brand-amd': 'brand-amd',
    'nvidia-corporation': 'brand-nvidia',
    'dell-technologies': 'brand-dell',
    'lenovo-group': 'brand-lenovo',
    'seiko-epson-corporation': 'brand-epson',
    'brother-industries': 'brand-brother',
    // Hardware & devices
    'device-hp-laserjet-4103fdw': 'printer',
    'product-hp-laserjet-pro-4000': 'printer',
    'device-canon-eos-r5-mark-ii': 'camera',
    'device-macbook-pro-14-m4': 'laptop',
    'product-amd-ryzen-5-9600x': 'technology',
    'device-amd-ryzen-7-9800x3d': 'technology',
    'product-apple-m4-chip': 'technology',
    'central-processing-unit': 'technology',
    // Smart topic classification & false-positive guards
    'javascript-language': 'code',
    'algorithm': 'code',
    'application-programming-interface': 'code',
    'operating-system': 'os',
    'cloud-computing': 'cloud',
    'virtualization': 'cloud',
    'wi-fi': 'wifi',
    'bluetooth': 'wifi',
    'ethernet': 'network',
    'who-health-literacy': 'heartbeat',
    'who-health-promotion': 'heartbeat',
    'galvanic-cell': 'molecule',
    'electrolytic-cell': 'molecule',
    'water-compound': 'molecule',
    'chemical-element-iupac-definition': 'atom',
    'ohms-law': 'bolt',
    'boyles-law': 'molecule',
    'inflation-price-level-change': 'bank',
    'gross-domestic-product-gdp': 'bank',
    'interest-rate': 'bank',
    'stock-equity': 'trending-up',
    'financial-bond': 'trending-up',
    'supply-and-demand': 'trending-up',
    'incoterms-2020-trade-rules': 'scale',
    'ifab-laws-of-the-game-2026-27': 'scale',
    'cybersecurity': 'shield',
    'data-privacy': 'shield',
    'zero-trust-architecture-nist-sp-800-207': 'shield'
  };
  for (const [id, expected] of Object.entries(expectedIcons)) {
    const rec = records.find(r => r.id === id);
    assert.ok(rec, `Missing record ${id}`);
    assert.equal(sandbox.__iconKey(rec), expected, `${id} should map to ${expected} SVG icon`);
  }
});
