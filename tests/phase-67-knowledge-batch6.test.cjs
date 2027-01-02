'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src/data-schemas.js'));

const BATCH6_IDS = [
  'definition-cross-site-scripting',
  'definition-sql-injection',
  'definition-json-web-token',
  'definition-balance-of-payments',
  'definition-exchange-traded-fund',
  'definition-black-hole'
];

const EXPECTED_CAT = {
  'definition-cross-site-scripting': 'technology',
  'definition-sql-injection': 'technology',
  'definition-json-web-token': 'technology',
  'definition-balance-of-payments': 'finance',
  'definition-exchange-traded-fund': 'finance',
  'definition-black-hole': 'science'
};

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function loadPublicRecords() {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), ctx, { filename: 'src/records-data.js' });
  return ctx.window.FUNCTIVO_RECORDS.records;
}

function loadSearchEngine() {
  const ctx = {
    window: {},
    document: {
      documentElement: { lang: 'en', dir: 'ltr' },
      body: { classList: { toggle: () => {} } },
      querySelector: () => null,
      querySelectorAll: () => [],
      getElementById: () => null,
      addEventListener: () => {}
    },
    URL,
    URLSearchParams,
    Date,
    Intl
  };
  ctx.window = ctx;
  for (const file of [
    'src/data.js',
    'src/taxonomy.js',
    'src/records-data.js',
    'src/records-ur.js',
    'src/content-policy.js',
    'src/device-encyclopedia-data.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/phase9-search.js'
  ]) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window.FUNCTIVO_SEARCH;
}

function loadOverlay(lang) {
  const ctx = { window: {} };
  const file = `src/records-${lang}.js`;
  vm.runInNewContext(read(file), ctx, { filename: file });
  return ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
}

test('Batch 6: records dataset grows to 673 (617 definitions, 43 drivers, 1408 sources), skips duplicates & defers CDN/stem-cells, and audits categories cleanly', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();

  const phase4Ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), phase4Ctx, { filename: 'src/phase4-data.js' });
  assert.equal(phase4Ctx.window.FUNCTIVO_PHASE4.drivers.length, 43);

  const dataCtx = { window: {} };
  vm.runInNewContext(read('src/data.js'), dataCtx, { filename: 'src/data.js' });
  const validCategories = new Set(dataCtx.window.FUNCTIVO_DATA.categories.map((c) => c.id));

  assert.equal(priv.records.length, 673);
  assert.equal(pub.length, 673);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 673);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 673);
  assert.equal(priv.records.filter((r) => r.type === 'definition').length, 617);
  assert.equal(priv.records.filter((r) => r.category === 'technology').length, 40);
  assert.equal(priv.records.filter((r) => r.category === 'science').length, 346);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1408);

  const ids = new Set(priv.records.map((r) => r.id));
  assert.equal(ids.has('definition-monetary-policy'), false, 'monetary-policy duplicate must stay skipped');
  assert.equal(ids.has('definition-fiscal-policy'), false, 'fiscal-policy duplicate must stay skipped');
  assert.equal(ids.has('monetary-policy'), true, 'existing monetary-policy preserved');
  assert.equal(ids.has('fiscal-policy'), true, 'existing fiscal-policy preserved');
  assert.equal(ids.has('definition-content-delivery-network'), false, 'definition-content-delivery-network must stay deferred');
  assert.equal(ids.has('definition-stem-cells'), false, 'definition-stem-cells must stay deferred');

  for (const r of priv.records) {
    assert.ok(validCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }
});

test('Batch 6: all 6 definitions pass schema validation, plain HTTPS official sources, conceptual imagery, no attack payloads, and ETF neutral note', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));
  const ref = byId.get('definition-dark-matter');

  for (const id of BATCH6_IDS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing Batch 6 record ${id}`);
    assert.equal(rec.type, 'definition');
    assert.equal(rec.category, EXPECTED_CAT[id]);
    assert.equal(rec.contentStatus, 'Published');
    assert.equal(rec.lastVerified, '2027-01-01');
    assert.equal(schemas.validateRecord(rec, 'Definition').valid, true);
    assert.equal(rec.imageStatus, 'conceptual-no-photograph');
    assert.equal(rec.imageNote, ref.imageNote);
    assert.equal(rec.imageNoteEn, ref.imageNoteEn);
    assert.ok(Array.isArray(rec.sources) && rec.sources.length >= 2, `${id} needs >= 2 sources`);
    for (const s of rec.sources) {
      assert.match(s.url, /^https:\/\//, `Non-HTTPS URL in ${id}`);
      assert.ok(!/\[.*\]\(/.test(s.url), `Markdown URL in ${id}`);
      assert.equal(s.sourceType, 'official');
      assert.equal(s.status, 'official');
    }
    if (/[A-Za-z0-9]/.test(rec.title)) {
      assert.match(rec.title, /\u2066[^\u2069]+\u2069/, `Arabic title missing bidi isolate in ${id}`);
    }
    if (/[A-Za-z0-9]/.test(rec.summary)) {
      assert.match(rec.summary, /\u2066[^\u2069]+\u2069/, `Arabic summary missing bidi isolate in ${id}`);
    }
  }

  const xss = byId.get('definition-cross-site-scripting');
  assert.ok(!/<script|onerror=|alert\(/i.test(xss.descriptionEn + xss.description));

  const sqli = byId.get('definition-sql-injection');
  assert.ok(!/UNION\s+SELECT|OR\s+1=1|DROP\s+TABLE/i.test(sqli.descriptionEn + sqli.description));

  const jwt = byId.get('definition-json-web-token');
  assert.ok(!/\bHS256\b|\bRS256\b|\bnone\b algorithm/i.test(jwt.descriptionEn));

  const etf = byId.get('definition-exchange-traded-fund');
  assert.match(etf.summaryEn, /General information only, not investment advice\./);
  assert.match(etf.summary, /معلومات عامة فقط، وليست نصيحة استثمارية/);
  assert.ok(!/S&P 500|expense ratio|basis points/i.test(etf.descriptionEn));

  const bh = byId.get('definition-black-hole');
  assert.ok(!/solar mass|Nobel|\bESA\b/i.test(bh.descriptionEn));
});

test('Batch 6: BoP/Current Account/Trade Balance triad and bidirectional back-links hold without altering existing lastVerified dates', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));

  const bop = byId.get('definition-balance-of-payments');
  const ca = byId.get('definition-current-account');
  const bot = byId.get('definition-balance-of-trade');
  assert.ok(bop.relatedIds.includes('definition-current-account'));
  assert.ok(bop.relatedIds.includes('definition-balance-of-trade'));
  assert.ok(ca.relatedIds.includes('definition-balance-of-payments'));
  assert.ok(ca.relatedIds.includes('definition-balance-of-trade'));
  assert.ok(bot.relatedIds.includes('definition-balance-of-payments'));
  assert.ok(bot.relatedIds.includes('definition-current-account'));

  const expectedBacklinks = [
    ['cve-system', 'definition-cross-site-scripting'],
    ['cve-system', 'definition-sql-injection'],
    ['definition-oauth-2', 'definition-json-web-token'],
    ['definition-saml-2', 'definition-json-web-token'],
    ['gross-domestic-product-gdp', 'definition-balance-of-payments'],
    ['monetary-policy', 'definition-balance-of-payments'],
    ['compound-annual-growth-rate', 'definition-exchange-traded-fund'],
    ['financial-bond', 'definition-exchange-traded-fund'],
    ['definition-gravitational-waves', 'definition-black-hole'],
    ['definition-dark-matter', 'definition-black-hole'],
    ['nasa', 'definition-black-hole']
  ];

  for (const [existingId, newId] of expectedBacklinks) {
    const target = byId.get(existingId);
    assert.ok(target, `Missing target ${existingId}`);
    assert.ok(Array.isArray(target.relatedIds) && target.relatedIds.includes(newId), `${existingId} missing back-link ${newId}`);
  }

  assert.equal(byId.get('monetary-policy').lastVerified, '2026-12-23');
  assert.equal(byId.get('fiscal-policy').lastVerified, '2026-12-23');
  assert.equal(byId.get('tls-1-3').lastVerified, '2026-12-31');
});

test('Batch 6: all 14 overlays cover 673 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  const nonArabic = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id'];
  const arabicScript = /[\u0600-\u06FF]/;
  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  for (const lang of nonArabic) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 673, `${lang} count mismatch`);
    for (const id of BATCH6_IDS) {
      const entry = byId[id];
      assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ${lang}`);
      assert.ok(!arabicScript.test(`${entry.title} ${entry.summary}`), `Arabic bleed in ${lang}:${id}`);
    }
  }

  const ur = loadOverlay('ur');
  assert.equal(Object.keys(ur).length, 673, 'ur count mismatch');
  for (const id of BATCH6_IDS) {
    const entry = ur[id];
    assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ur`);
    const combined = `${entry.title} ${entry.summary} ${(entry.searchTerms || []).join(' ')}`;
    assert.ok(!arabicOnlyInUrdu.test(combined), `Arabic-only char in ur:${id}`);
    if (/[A-Za-z0-9]/.test(entry.title)) {
      assert.match(entry.title, /\u2066[^\u2069]+\u2069/, `Urdu title missing bidi isolate in ${id}`);
    }
    if (/[A-Za-z0-9]/.test(entry.summary)) {
      assert.match(entry.summary, /\u2066[^\u2069]+\u2069/, `Urdu summary missing bidi isolate in ${id}`);
    }
  }
  assert.match(ur['definition-exchange-traded-fund'].summary, /سرمایہ کاری کا مشورہ نہیں/);
});

test('Batch 6: Ctrl+K search reaches 855 items, indexes all 6 records, and sitemap.xml reaches 822 /hub URLs with 2027-01-01', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 855);

  const queries = [
    'Cross-Site Scripting',
    'SQL Injection',
    'JSON Web Token',
    'Balance of Payments',
    'Exchange-Traded Fund',
    'Black Hole'
  ];
  for (let i = 0; i < BATCH6_IDS.length; i++) {
    const res = engine.search(queries[i], { language: 'en', limit: 10 });
    assert.ok(res.some((r) => r.id === BATCH6_IDS[i]), `Search missed ${BATCH6_IDS[i]} for ${queries[i]}`);
  }
  assert.ok(engine.search('ميزان المدفوعات', { language: 'ar', limit: 5 }).some((r) => r.id === 'definition-balance-of-payments'));
  assert.ok(engine.search('بلیک ہول', { language: 'ur', limit: 5 }).some((r) => r.id === 'definition-black-hole'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 822);
  for (const id of BATCH6_IDS) {
    const re = new RegExp(`<loc>https://functivo\\.com/hub/record\\.html\\?type=definition&amp;id=${id}</loc>\\s*<lastmod>2027-01-01</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap.xml for ${id}`);
  }
});
