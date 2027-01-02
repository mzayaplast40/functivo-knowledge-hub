'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src/data-schemas.js'));

const BATCH3_IDS = [
  'definition-dnssec',
  'definition-oauth-2',
  'definition-passkeys-webauthn',
  'definition-sbom',
  'definition-cbdc',
  'definition-basel-iii',
  'definition-consumer-price-index',
  'definition-special-drawing-rights',
  'definition-exoplanet',
  'definition-antimicrobial-resistance'
];

const EXPECTED_CAT = {
  'definition-dnssec': 'technology',
  'definition-oauth-2': 'technology',
  'definition-passkeys-webauthn': 'technology',
  'definition-sbom': 'technology',
  'definition-cbdc': 'finance',
  'definition-basel-iii': 'finance',
  'definition-consumer-price-index': 'finance',
  'definition-special-drawing-rights': 'finance',
  'definition-exoplanet': 'science',
  'definition-antimicrobial-resistance': 'science'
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

test('Batch 3: records dataset grows to 682 (626 definitions, 43 drivers, 1427 sources) with zero duplicates and valid existing categories', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();

  const phase4Ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), phase4Ctx, { filename: 'src/phase4-data.js' });
  assert.equal(phase4Ctx.window.FUNCTIVO_PHASE4.drivers.length, 43);

  const dataCtx = { window: {} };
  vm.runInNewContext(read('src/data.js'), dataCtx, { filename: 'src/data.js' });
  const validCategories = new Set(dataCtx.window.FUNCTIVO_DATA.categories.map((c) => c.id));

  assert.equal(priv.records.length, 682);
  assert.equal(pub.length, 682);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 682);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 682);
  assert.equal(priv.records.filter((r) => r.type === 'definition').length, 626);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1427);

  for (const r of priv.records) {
    assert.ok(validCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }
});

test('Batch 3: all 10 definitions pass schema validation, plain HTTPS official sources, conceptual imagery, and non-clinical AMR rules', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));
  const ref = byId.get('definition-prime-editing');

  for (const id of BATCH3_IDS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing Batch 3 record ${id}`);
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
    assert.match(rec.title, /\u2066[^\u2069]+\u2069/, `Arabic title missing bidi isolate in ${id}`);
  }

  const amr = byId.get('definition-antimicrobial-resistance');
  assert.match(amr.summaryEn, /Educational information only\. Not medical advice\./);
  assert.match(amr.summary, /معلومات تعليمية فقط\.\s*وليست نصيحة طبية/);
  assert.ok(!/deaths per year|700,000|1\.27 million|prescribe|mg\b|dosage/i.test(amr.descriptionEn));
});

test('Batch 3: bidirectional back-links hold without modifying existing records lastVerified dates', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));

  const expectedBacklinks = [
    ['domain-name-system', 'definition-dnssec'],
    ['tls-1-3', 'definition-dnssec'],
    ['tls-1-3', 'definition-oauth-2'],
    ['end-to-end-encryption', 'definition-oauth-2'],
    ['zero-trust-architecture-nist-sp-800-207', 'definition-passkeys-webauthn'],
    ['cve-system', 'definition-sbom'],
    ['gross-domestic-product-gdp', 'definition-cbdc'],
    ['inflation-price-level-change', 'definition-consumer-price-index'],
    ['world-bank', 'definition-special-drawing-rights'],
    ['nasa', 'definition-exoplanet'],
    ['definition-gravitational-waves', 'definition-exoplanet'],
    ['mrna-vaccine', 'definition-antimicrobial-resistance'],
    ['crispr-cas9', 'definition-antimicrobial-resistance'],
    ['definition-prime-editing', 'definition-antimicrobial-resistance']
  ];

  for (const [existingId, newId] of expectedBacklinks) {
    const target = byId.get(existingId);
    assert.ok(target, `Missing existing target ${existingId}`);
    assert.ok(Array.isArray(target.relatedIds) && target.relatedIds.includes(newId), `${existingId} missing back-link ${newId}`);
  }

  assert.equal(byId.get('zero-trust-architecture-nist-sp-800-207').lastVerified, '2026-12-31');
  assert.equal(byId.get('end-to-end-encryption').lastVerified, '2026-12-31');
});

test('Batch 3: all 14 overlays cover 682 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  const nonArabic = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id'];
  const arabicScript = /[\u0600-\u06FF]/;
  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  for (const lang of nonArabic) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 682, `${lang} count mismatch`);
    for (const id of BATCH3_IDS) {
      const entry = byId[id];
      assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ${lang}`);
      assert.ok(!arabicScript.test(`${entry.title} ${entry.summary}`), `Arabic bleed in ${lang}:${id}`);
    }
  }

  const ur = loadOverlay('ur');
  assert.equal(Object.keys(ur).length, 682, 'ur count mismatch');
  for (const id of BATCH3_IDS) {
    const entry = ur[id];
    assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ur`);
    const combined = `${entry.title} ${entry.summary} ${(entry.searchTerms || []).join(' ')}`;
    assert.ok(!arabicOnlyInUrdu.test(combined), `Arabic-only char in ur:${id}`);
    assert.match(entry.title, /\u2066[^\u2069]+\u2069/, `Urdu title missing bidi isolate in ${id}`);
  }
  assert.match(ur['definition-antimicrobial-resistance'].summary, /تعلیمی معلومات/);
});

test('Batch 3: Ctrl+K search reaches 864 items, indexes all 10 records, and sitemap.xml reaches 831 /hub URLs with 2027-01-01', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 864);

  const queries = [
    'DNSSEC',
    'OAuth 2.0',
    'WebAuthn',
    'SBOM',
    'CBDC',
    'Basel III',
    'Consumer Price Index',
    'Special Drawing Rights',
    'Exoplanet',
    'Antimicrobial Resistance'
  ];
  for (let i = 0; i < BATCH3_IDS.length; i++) {
    const res = engine.search(queries[i], { language: 'en', limit: 10 });
    assert.ok(res.some((r) => r.id === BATCH3_IDS[i]), `Search missed ${BATCH3_IDS[i]} for ${queries[i]}`);
  }
  assert.ok(engine.search('مقاومة مضادات الميكروبات', { language: 'ar', limit: 5 }).some((r) => r.id === 'definition-antimicrobial-resistance'));
  assert.ok(engine.search('صارفین قیمت اشاریہ', { language: 'ur', limit: 5 }).some((r) => r.id === 'definition-consumer-price-index'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 831);
  for (const id of BATCH3_IDS) {
    const re = new RegExp(`<loc>https://functivo\\.com/hub/record\\.html\\?type=definition&amp;id=${id}</loc>\\s*<lastmod>2027-01-01</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap.xml for ${id}`);
  }
});
