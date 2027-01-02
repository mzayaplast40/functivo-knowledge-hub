'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src/data-schemas.js'));

const BATCH5_IDS = [
  'definition-quic',
  'definition-saml-2',
  'definition-repurchase-agreement',
  'definition-credit-default-swap',
  'definition-capital-adequacy-ratio',
  'definition-balance-of-trade',
  'definition-optogenetics',
  'definition-dark-matter'
];

const EXPECTED_CAT = {
  'definition-quic': 'technology',
  'definition-saml-2': 'technology',
  'definition-repurchase-agreement': 'finance',
  'definition-credit-default-swap': 'finance',
  'definition-capital-adequacy-ratio': 'finance',
  'definition-balance-of-trade': 'finance',
  'definition-optogenetics': 'science',
  'definition-dark-matter': 'science'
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

test('Batch 5: records dataset grows to 682 (626 definitions, 43 drivers, 1427 sources), defers TPM 2.0 & Vector DB, and audits categories cleanly', () => {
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
  assert.equal(priv.records.filter((r) => r.category === 'technology').length, 44);
  assert.equal(priv.records.filter((r) => r.category === 'science').length, 348);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1427);

  const ids = new Set(priv.records.map((r) => r.id));
  assert.equal(ids.has('definition-tpm-2'), false, 'definition-tpm-2 must stay deferred');
  assert.equal(ids.has('definition-vector-database'), false, 'definition-vector-database must stay deferred');

  for (const r of priv.records) {
    assert.ok(validCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }
});

test('Batch 5: all 8 definitions pass schema validation, plain HTTPS official sources, conceptual imagery, CAR bounds, and Optogenetics non-clinical notice', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));
  const ref = byId.get('definition-cosmic-microwave-background');

  for (const id of BATCH5_IDS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing Batch 5 record ${id}`);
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

  const opto = byId.get('definition-optogenetics');
  assert.match(opto.summaryEn, /Educational information only\. Not medical advice\./);
  assert.match(opto.summary, /معلومات تعليمية فقط\.\s*وليست نصيحة طبية/);
  assert.ok(!/\btherapy\b|\btrial\b|\btreatment\b|\bclinical\b/i.test(opto.descriptionEn));

  const car = byId.get('definition-capital-adequacy-ratio');
  assert.match(car.descriptionEn, /8\s*(%|percent)/i);
  assert.match(car.descriptionEn, /6\s*(%|percent)/i);
  assert.match(car.descriptionEn, /differ|jurisdiction|national/i);

  const repo = byId.get('definition-repurchase-agreement');
  assert.ok(!/\bBIS\b|\bECB\b/i.test(repo.descriptionEn));

  const cds = byId.get('definition-credit-default-swap');
  assert.ok(!/\bSEC\b|\bFederal Reserve\b/i.test(cds.descriptionEn));

  const dm = byId.get('definition-dark-matter');
  assert.ok(!/\bCERN\b|\bWIMP\b|\baxion\b/i.test(dm.descriptionEn));
});

test('Batch 5: bidirectional back-links hold without altering existing records lastVerified dates', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));

  const expectedBacklinks = [
    ['tls-1-3', 'definition-quic'],
    ['definition-dnssec', 'definition-quic'],
    ['definition-bgp', 'definition-quic'],
    ['definition-oauth-2', 'definition-saml-2'],
    ['definition-passkeys-webauthn', 'definition-saml-2'],
    ['zero-trust-architecture-nist-sp-800-207', 'definition-saml-2'],
    ['quantitative-easing', 'definition-repurchase-agreement'],
    ['definition-basel-iii', 'definition-repurchase-agreement'],
    ['definition-yield-to-maturity', 'definition-repurchase-agreement'],
    ['definition-basel-iii', 'definition-credit-default-swap'],
    ['definition-non-performing-loan', 'definition-credit-default-swap'],
    ['definition-basel-iii', 'definition-capital-adequacy-ratio'],
    ['definition-current-account', 'definition-balance-of-trade'],
    ['gross-domestic-product-gdp', 'definition-balance-of-trade'],
    ['crispr-cas9', 'definition-optogenetics'],
    ['definition-epigenetics', 'definition-optogenetics'],
    ['definition-cosmic-microwave-background', 'definition-dark-matter'],
    ['definition-gravitational-waves', 'definition-dark-matter'],
    ['nasa', 'definition-dark-matter']
  ];

  for (const [existingId, newId] of expectedBacklinks) {
    const target = byId.get(existingId);
    assert.ok(target, `Missing target ${existingId}`);
    assert.ok(Array.isArray(target.relatedIds) && target.relatedIds.includes(newId), `${existingId} missing back-link ${newId}`);
  }

  assert.equal(byId.get('tls-1-3').lastVerified, '2026-12-31');
  assert.equal(byId.get('kubernetes').lastVerified, '2026-12-28');
  assert.equal(byId.get('quantitative-easing').lastVerified, '2026-12-29');
});

test('Batch 5: all 14 overlays cover 682 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  const nonArabic = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id'];
  const arabicScript = /[\u0600-\u06FF]/;
  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  for (const lang of nonArabic) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 682, `${lang} count mismatch`);
    for (const id of BATCH5_IDS) {
      const entry = byId[id];
      assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ${lang}`);
      assert.ok(!arabicScript.test(`${entry.title} ${entry.summary}`), `Arabic bleed in ${lang}:${id}`);
    }
  }

  const ur = loadOverlay('ur');
  assert.equal(Object.keys(ur).length, 682, 'ur count mismatch');
  for (const id of BATCH5_IDS) {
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
  assert.match(ur['definition-optogenetics'].summary, /تعلیمی معلومات/);
});

test('Batch 5: Ctrl+K search reaches 864 items, indexes all 8 records, and sitemap.xml reaches 831 /hub URLs with 2027-01-01', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 864);

  const queries = [
    'QUIC Transport Protocol',
    'Security Assertion Markup Language',
    'Repurchase Agreement',
    'Credit Default Swap',
    'Capital Adequacy Ratio',
    'Balance of Trade',
    'Optogenetics',
    'Dark Matter'
  ];
  for (let i = 0; i < BATCH5_IDS.length; i++) {
    const res = engine.search(queries[i], { language: 'en', limit: 10 });
    assert.ok(res.some((r) => r.id === BATCH5_IDS[i]), `Search missed ${BATCH5_IDS[i]} for ${queries[i]}`);
  }
  assert.ok(engine.search('نسبة كفاية رأس المال', { language: 'ar', limit: 5 }).some((r) => r.id === 'definition-capital-adequacy-ratio'));
  assert.ok(engine.search('تاریک مادہ', { language: 'ur', limit: 5 }).some((r) => r.id === 'definition-dark-matter'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 831);
  for (const id of BATCH5_IDS) {
    const re = new RegExp(`<loc>https://functivo\\.com/hub/record\\.html\\?type=definition&amp;id=${id}</loc>\\s*<lastmod>2027-01-01</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap.xml for ${id}`);
  }
});
