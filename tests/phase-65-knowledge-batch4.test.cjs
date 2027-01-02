'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src/data-schemas.js'));

const BATCH4_IDS = [
  'definition-bgp',
  'definition-container-orchestration',
  'definition-opentelemetry',
  'definition-foreign-direct-investment',
  'definition-non-performing-loan',
  'definition-yield-to-maturity',
  'definition-current-account',
  'definition-epigenetics',
  'definition-cosmic-microwave-background'
];

const EXPECTED_CAT = {
  'definition-bgp': 'technology',
  'definition-container-orchestration': 'technology',
  'definition-opentelemetry': 'technology',
  'definition-foreign-direct-investment': 'finance',
  'definition-non-performing-loan': 'finance',
  'definition-yield-to-maturity': 'finance',
  'definition-current-account': 'finance',
  'definition-epigenetics': 'science',
  'definition-cosmic-microwave-background': 'science'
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

test('Batch 4: records dataset grows to 682 (626 definitions, 43 drivers, 1427 sources), defers definition-mutual-tls, and audits categories cleanly', () => {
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
  assert.equal(ids.has('definition-mutual-tls'), false, 'definition-mutual-tls must stay deferred');

  for (const r of priv.records) {
    assert.ok(validCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }
});

test('Batch 4: all 9 definitions pass schema validation, plain HTTPS official sources, conceptual imagery, and Epigenetics non-clinical notice', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));
  const ref = byId.get('definition-prime-editing');

  for (const id of BATCH4_IDS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing Batch 4 record ${id}`);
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

  const epi = byId.get('definition-epigenetics');
  assert.match(epi.summaryEn, /Educational information only\. Not medical advice\./);
  assert.match(epi.summary, /معلومات تعليمية فقط\.\s*وليست نصيحة طبية/);
  assert.ok(!/cancer|therapy|treat\b|diagnos/i.test(epi.descriptionEn));

  const npl = byId.get('definition-non-performing-loan');
  assert.ok(!/\bECB\b|\bBIS\b/i.test(npl.descriptionEn));

  const cmb = byId.get('definition-cosmic-microwave-background');
  assert.ok(!/2\.725|2\.7\s*K|kelvin/i.test(cmb.descriptionEn));
});

test('Batch 4: bidirectional back-links hold without altering existing records lastVerified dates', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));

  const expectedBacklinks = [
    ['domain-name-system', 'definition-bgp'],
    ['definition-dnssec', 'definition-bgp'],
    ['tls-1-3', 'definition-bgp'],
    ['kubernetes', 'definition-container-orchestration'],
    ['docker', 'definition-container-orchestration'],
    ['kubernetes', 'definition-opentelemetry'],
    ['gross-domestic-product-gdp', 'definition-foreign-direct-investment'],
    ['definition-basel-iii', 'definition-non-performing-loan'],
    ['compound-annual-growth-rate', 'definition-yield-to-maturity'],
    ['definition-special-drawing-rights', 'definition-current-account'],
    ['dna', 'definition-epigenetics'],
    ['definition-prime-editing', 'definition-epigenetics'],
    ['nasa', 'definition-cosmic-microwave-background'],
    ['definition-exoplanet', 'definition-cosmic-microwave-background']
  ];

  for (const [existingId, newId] of expectedBacklinks) {
    const target = byId.get(existingId);
    assert.ok(target, `Missing target ${existingId}`);
    assert.ok(Array.isArray(target.relatedIds) && target.relatedIds.includes(newId), `${existingId} missing back-link ${newId}`);
  }

  assert.equal(byId.get('kubernetes').lastVerified, '2026-12-28');
  assert.equal(byId.get('tls-1-3').lastVerified, '2026-12-31');
});

test('Batch 4: all 14 overlays cover 682 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  const nonArabic = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id'];
  const arabicScript = /[\u0600-\u06FF]/;
  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  for (const lang of nonArabic) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 682, `${lang} count mismatch`);
    for (const id of BATCH4_IDS) {
      const entry = byId[id];
      assert.ok(entry && entry.title && entry.summary, `Missing ${id} in ${lang}`);
      assert.ok(!arabicScript.test(`${entry.title} ${entry.summary}`), `Arabic bleed in ${lang}:${id}`);
    }
  }

  const ur = loadOverlay('ur');
  assert.equal(Object.keys(ur).length, 682, 'ur count mismatch');
  for (const id of BATCH4_IDS) {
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
  assert.match(ur['definition-epigenetics'].summary, /تعلیمی معلومات/);
});

test('Batch 4: Ctrl+K search reaches 864 items, indexes all 9 records, and sitemap.xml reaches 831 /hub URLs with 2027-01-01', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 864);

  const queries = [
    'Border Gateway Protocol',
    'Container Orchestration',
    'OpenTelemetry',
    'Foreign Direct Investment',
    'Non-Performing Loan',
    'Yield to Maturity',
    'Current Account',
    'Epigenetics',
    'Cosmic Microwave Background'
  ];
  for (let i = 0; i < BATCH4_IDS.length; i++) {
    const res = engine.search(queries[i], { language: 'en', limit: 10 });
    assert.ok(res.some((r) => r.id === BATCH4_IDS[i]), `Search missed ${BATCH4_IDS[i]} for ${queries[i]}`);
  }
  assert.ok(engine.search('بروتوكول بوابة الحدود', { language: 'ar', limit: 5 }).some((r) => r.id === 'definition-bgp'));
  assert.ok(engine.search('ایپی جینیٹکس', { language: 'ur', limit: 5 }).some((r) => r.id === 'definition-epigenetics'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 831);
  for (const id of BATCH4_IDS) {
    const re = new RegExp(`<loc>https://functivo\\.com/hub/record\\.html\\?type=definition&amp;id=${id}</loc>\\s*<lastmod>2027-01-01</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap.xml for ${id}`);
  }
});
