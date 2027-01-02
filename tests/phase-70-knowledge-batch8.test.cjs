'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const LOCALES_14 = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const ARABIC_ONLY_CHARS = /[\u0623\u0625\u0629\u0649\u064A\u0643]/;

const BATCH_8_IDS = [
  'definition-ssrf',
  'definition-certificate-transparency',
  'definition-webassembly',
  'definition-software-supply-chain-attack',
  'definition-lender-of-last-resort',
  'definition-exchange-rate-regime',
  'definition-neutrino-oscillation'
];

const DEFERRED_IDS = [
  'definition-moral-hazard',
  'definition-money-multiplier',
  'definition-base-editing'
];

const CONCEPT_NOTE_AR = 'هذا مفهوم علمي أو هندسي مجرد؛ لا يحتاج إلى صورة منتج. تعرض الصفحة بطاقة مفاهيمية بدل صورة غير مرتبطة أو صورة مولدة توحي بأنها دليل تجريبي.';
const CONCEPT_NOTE_EN = 'This is an abstract scientific or engineering concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or a generated image presented as experimental evidence.';

const EXPECTED_BACKLINKS = [
  ['definition-csrf', 'definition-ssrf'],
  ['definition-cross-site-scripting', 'definition-ssrf'],
  ['definition-sql-injection', 'definition-ssrf'],
  ['tls-1-3', 'definition-certificate-transparency'],
  ['definition-public-key-infrastructure', 'definition-certificate-transparency'],
  ['definition-dnssec', 'definition-certificate-transparency'],
  ['definition-cross-site-scripting', 'definition-webassembly'],
  ['definition-json-web-token', 'definition-webassembly'],
  ['cve-2024-3094-xz-utils', 'definition-software-supply-chain-attack'],
  ['cve-2021-44228-log4shell', 'definition-software-supply-chain-attack'],
  ['definition-sbom', 'definition-software-supply-chain-attack'],
  ['monetary-policy', 'definition-lender-of-last-resort'],
  ['definition-repurchase-agreement', 'definition-lender-of-last-resort'],
  ['definition-foreign-exchange-reserves', 'definition-lender-of-last-resort'],
  ['definition-foreign-exchange-reserves', 'definition-exchange-rate-regime'],
  ['definition-special-drawing-rights', 'definition-exchange-rate-regime'],
  ['definition-balance-of-payments', 'definition-exchange-rate-regime'],
  ['definition-cosmic-microwave-background', 'definition-neutrino-oscillation'],
  ['definition-dark-matter', 'definition-neutrino-oscillation'],
  ['definition-black-hole', 'definition-neutrino-oscillation']
];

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

test('Batch 8: records dataset grows to 673 (617 definitions, 43 drivers, 1408 sources), defers 3 concepts, and audits categories cleanly', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();
  const phase4Ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), phase4Ctx, { filename: 'src/phase4-data.js' });
  const drivers = phase4Ctx.window.FUNCTIVO_PHASE4.drivers || [];

  assert.equal(priv.records.length, 673);
  assert.equal(pub.length, 673);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 673);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 673);
  assert.equal(priv.records.filter((r) => r.type === 'definition').length, 617);
  assert.equal(drivers.length, 43);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1408);

  const allowedCategories = new Set([
    'definitions', 'companies', 'devices', 'drivers', 'software', 'operating-systems',
    'technology', 'finance', 'science', 'education', 'geography', 'industry', 'sports'
  ]);
  for (const r of priv.records) {
    assert.ok(allowedCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }

  for (const did of DEFERRED_IDS) {
    assert.equal(priv.records.find((r) => r.id === did), undefined, `Deferred record ${did} must not be present`);
  }

  const byId = new Map(priv.records.map((r) => [r.id, r]));
  for (const id of BATCH_8_IDS) {
    const r = byId.get(id);
    assert.ok(r, `Missing Batch 8 record ${id}`);
    assert.equal(r.contentStatus, 'Published');
    assert.equal(r.lastVerified, '2027-01-01');
    assert.equal(r.imageStatus, 'conceptual-no-photograph');
    assert.equal(r.imageNote, CONCEPT_NOTE_AR);
    assert.equal(r.imageNoteEn, CONCEPT_NOTE_EN);
    assert.equal(r.detailTemplate, 'knowledge-record');
    assert.equal(r.historyType, 'none');
    assert.ok(Array.isArray(r.sources) && r.sources.length >= 2, `${id} must have >= 2 official sources`);
    for (const src of r.sources) {
      assert.equal(typeof src.url, 'string');
      assert.match(src.url, /^https:\/\//);
      assert.doesNotMatch(src.url, /\[.*\]\(/);
      assert.ok(src.id && src.title && src.publisher && src.verifiedAt && src.status === 'official' && src.usedFor);
    }
    assert.ok(Array.isArray(r.relatedIds) && r.relatedIds.length > 0);
    for (const rel of r.relatedIds) {
      assert.ok(byId.has(rel), `${id} references unknown relatedId ${rel}`);
    }
  }

  // Content constraints
  const ssrf = byId.get('definition-ssrf');
  assert.doesNotMatch(JSON.stringify(ssrf), /```|<script|169\.254|127\.0\.0\.1|file:\/\/|gopher:\/\//i);

  const lolr = byId.get('definition-lender-of-last-resort');
  assert.ok(lolr.sources.some((s) => s.url === 'https://www.federalreserve.gov/faqs/banking_12841.htm'), 'Fed FAQ source must use .htm');
  assert.ok(lolr.relatedIds.includes('monetary-policy'));
  assert.ok(!lolr.relatedIds.includes('definition-monetary-policy'));
  assert.doesNotMatch(JSON.stringify(lolr), /\b(IMF|BIS|solvency\s+test|insolvency\s+test)\b/i);

  const wasm = byId.get('definition-webassembly');
  assert.match(wasm.descriptionEn, /Candidate Recommendation Draft/i);
  assert.match(wasm.descriptionEn, /not a finished Recommendation/i);
  assert.match(wasm.descriptionEn, /no ambient access/i);

  const supply = byId.get('definition-software-supply-chain-attack');
  assert.doesNotMatch(JSON.stringify(supply), /800-161/i);

  const fx = byId.get('definition-exchange-rate-regime');
  assert.doesNotMatch(JSON.stringify(fx), /\b(china|eurozone|japan|saudi|hong\s+kong|switzerland|united\s+states|brazil)\b/i);

  const nu = byId.get('definition-neutrino-oscillation');
  const nuEnText = [nu.titleEn, nu.summaryEn, nu.descriptionEn, ...(nu.sections || []).map((s) => `${s.titleEn} ${s.bodyEn}`), ...(nu.fields || []).map((f) => `${f.labelEn} ${f.valueEn}`)].join(' ');
  assert.doesNotMatch(nuEnText, /\b(CERN|Fermilab|eV|electronvolt|mixing\s+angle|theta)\b/i);

  // Bidirectional back-links (pre-2027 records must preserve their original lastVerified)
  const expectedPre2027 = {
    'tls-1-3': '2026-12-31',
    'cve-2024-3094-xz-utils': '2026-12-31',
    'cve-2021-44228-log4shell': '2026-12-31',
    'monetary-policy': '2026-12-23'
  };
  for (const [srcId, targetId] of EXPECTED_BACKLINKS) {
    const srcRec = byId.get(srcId);
    assert.ok(srcRec, `Back-link source ${srcId} must exist`);
    assert.ok(srcRec.relatedIds.includes(targetId), `${srcId} must back-link to ${targetId}`);
    if (expectedPre2027[srcId]) {
      assert.equal(srcRec.lastVerified, expectedPre2027[srcId], `Pre-2027 record ${srcId} lastVerified must remain unchanged`);
    }
  }
});

test('Batch 8: all 14 overlays cover 673 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  for (const lang of LOCALES_14) {
    const ctx = { window: {} };
    vm.runInNewContext(read(`src/records-${lang}.js`), ctx, { filename: `src/records-${lang}.js` });
    const obj = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`];
    assert.ok(obj && obj.byId, `Locale ${lang} must expose byId`);
    assert.equal(Object.keys(obj.byId).length, 673, `${lang} count mismatch`);

    for (const id of BATCH_8_IDS) {
      const entry = obj.byId[id];
      assert.ok(entry, `Missing Batch 8 record ${id} in ${lang}`);
      assert.ok(entry.title && entry.title.trim().length > 0, `Empty title for ${id} in ${lang}`);
      assert.ok(entry.summary && entry.summary.trim().length > 0, `Empty summary for ${id} in ${lang}`);
      if (lang === 'ur') {
        assert.doesNotMatch(entry.title, ARABIC_ONLY_CHARS, `Urdu title ${id} contains Arabic-only char`);
        assert.doesNotMatch(entry.summary, ARABIC_ONLY_CHARS, `Urdu summary ${id} contains Arabic-only char`);
      }
    }
  }
});

test('Batch 8: Ctrl+K search reaches 855 items, public-record-links has 673, and sitemap.xml reaches 822 /hub URLs with 2027-01-01', () => {
  const links = JSON.parse(read('public-record-links.json'));
  assert.equal(links.recordCount, 673);
  assert.equal(links.records.length, 673);

  const engine = loadSearchEngine();
  assert.equal(engine.count, 855);
  const queries = [
    ['SSRF', 'definition-ssrf'],
    ['Certificate Transparency', 'definition-certificate-transparency'],
    ['WebAssembly', 'definition-webassembly'],
    ['Supply Chain Attack', 'definition-software-supply-chain-attack'],
    ['Lender of Last Resort', 'definition-lender-of-last-resort'],
    ['Exchange Rate Regime', 'definition-exchange-rate-regime'],
    ['Neutrino Oscillation', 'definition-neutrino-oscillation']
  ];
  for (const [q, expectedId] of queries) {
    const hits = engine.search(q, { lang: 'en', limit: 20 });
    assert.ok(hits.some((h) => h.id === expectedId), `Search "${q}" must return ${expectedId}`);
  }

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 822);
  for (const id of BATCH_8_IDS) {
    const m = sm.match(new RegExp(`<loc>https://functivo\\.com/hub/[^<]*${id}[^<]*</loc>\\s*<lastmod>([^<]+)</lastmod>`));
    assert.ok(m, `sitemap.xml missing /hub entry for ${id}`);
    assert.equal(m[1], '2027-01-01', `sitemap.xml lastmod mismatch for ${id}`);
  }
});
