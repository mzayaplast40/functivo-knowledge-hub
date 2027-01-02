'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const LOCALES_14 = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const LOCALES_16 = ['ar', 'en', ...LOCALES_14];
const ARABIC_ONLY_CHARS = /[\u0623\u0625\u0629\u0649\u064A\u0643]/;
const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

const BATCH_10_IDS = [
  'definition-openid-connect',
  'definition-hardware-security-module',
  'definition-edge-computing',
  'definition-dns-over-https',
  'definition-fiat-currency',
  'definition-sifi',
  'definition-fx-intervention',
  'definition-quantum-decoherence',
  'definition-telomeres'
];

const CONCEPT_NOTE_AR = 'هذا مفهوم علمي أو هندسي مجرد؛ لا يحتاج إلى صورة منتج. تعرض الصفحة بطاقة مفاهيمية بدل صورة غير مرتبطة أو صورة مولدة توحي بأنها دليل تجريبي.';
const CONCEPT_NOTE_EN = 'This is an abstract scientific or engineering concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or a generated image presented as experimental evidence.';

const EXPECTED_BACKLINKS = [
  ['definition-oauth-2', 'definition-openid-connect'],
  ['definition-passkeys-webauthn', 'definition-openid-connect'],
  ['definition-saml-2', 'definition-openid-connect'],
  ['definition-json-web-token', 'definition-openid-connect'],
  ['definition-public-key-infrastructure', 'definition-hardware-security-module'],
  ['encryption', 'definition-hardware-security-module'],
  ['zero-trust-architecture-nist-sp-800-207', 'definition-hardware-security-module'],
  ['cloud-computing', 'definition-edge-computing'],
  ['definition-container-orchestration', 'definition-edge-computing'],
  ['cdn', 'definition-edge-computing'],
  ['definition-dnssec', 'definition-dns-over-https'],
  ['https-protocol', 'definition-dns-over-https'],
  ['tls-1-3', 'definition-dns-over-https'],
  ['definition-cbdc', 'definition-fiat-currency'],
  ['monetary-policy', 'definition-fiat-currency'],
  ['definition-purchasing-power-parity', 'definition-fiat-currency'],
  ['definition-basel-iii', 'definition-sifi'],
  ['definition-capital-adequacy-ratio', 'definition-sifi'],
  ['definition-lender-of-last-resort', 'definition-sifi'],
  ['definition-foreign-exchange-reserves', 'definition-fx-intervention'],
  ['definition-exchange-rate-regime', 'definition-fx-intervention'],
  ['monetary-policy', 'definition-fx-intervention'],
  ['quantum-entanglement', 'definition-quantum-decoherence'],
  ['definition-post-quantum-cryptography', 'definition-quantum-decoherence'],
  ['dna', 'definition-telomeres'],
  ['definition-epigenetics', 'definition-telomeres'],
  ['crispr-cas9', 'definition-telomeres']
];

const PRE_2027_DATES = {
  encryption: '2026-12-23',
  'zero-trust-architecture-nist-sp-800-207': '2026-12-31',
  'cloud-computing': '2026-12-15',
  cdn: '2026-12-30',
  'https-protocol': '2026-12-31',
  'tls-1-3': '2026-12-31',
  'monetary-policy': '2026-12-23',
  'quantum-entanglement': '2026-12-29',
  dna: '2026-12-30',
  'crispr-cas9': '2026-12-30'
};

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

test('Batch 10: records dataset grows to 682 (626 definitions, 43 drivers, 1427 sources), defers YCC, and audits categories cleanly', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();
  const phase4Ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), phase4Ctx, { filename: 'src/phase4-data.js' });
  const drivers = phase4Ctx.window.FUNCTIVO_PHASE4.drivers || [];

  assert.equal(priv.records.length, 682);
  assert.equal(pub.length, 682);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 682);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 682);
  assert.equal(priv.records.filter((r) => r.type === 'definition').length, 626);
  assert.equal(drivers.length, 43);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1427);
  assert.equal(priv.records.filter((r) => r.category === 'technology').length, 44);
  assert.equal(priv.records.filter((r) => r.category === 'finance').length, 35);
  assert.equal(priv.records.filter((r) => r.category === 'science').length, 348);

  const allowedCategories = new Set([
    'definitions', 'companies', 'devices', 'drivers', 'software', 'operating-systems',
    'technology', 'finance', 'science', 'education', 'geography', 'industry', 'sports'
  ]);
  for (const r of priv.records) {
    assert.ok(allowedCategories.has(r.category), `Invalid category ${r.category} on ${r.id}`);
  }

  assert.equal(priv.records.find((r) => r.id === 'definition-yield-curve-control'), undefined, 'Deferred YCC must not be present');

  const byId = new Map(priv.records.map((r) => [r.id, r]));
  for (const id of BATCH_10_IDS) {
    const r = byId.get(id);
    assert.ok(r, `Missing Batch 10 record ${id}`);
    assert.equal(r.contentStatus, 'Published');
    assert.equal(r.lastVerified, '2027-01-01');
    assert.equal(r.verificationStatus, 'verified');
    assert.equal(r.imageStatus, 'conceptual-no-photograph');
    assert.equal(r.imageNote, CONCEPT_NOTE_AR);
    assert.equal(r.imageNoteEn, CONCEPT_NOTE_EN);
    assert.equal(r.detailTemplate, 'knowledge-record');
    assert.equal(r.historyType, 'none');
    assert.ok(Array.isArray(r.sections) && r.sections.length >= 2, `${id} must have >= 2 sections`);
    assert.ok(Array.isArray(r.sources) && r.sources.length >= 2, `${id} must have >= 2 official sources`);
    for (const src of r.sources) {
      assert.equal(typeof src.url, 'string');
      assert.match(src.url, /^https:\/\//);
      assert.doesNotMatch(src.url, /\[.*\]\(/);
      assert.ok(src.id && src.title && src.publisher && src.verifiedAt && src.status === 'official' && src.usedFor);
    }
    const validSrcIds = new Set(r.sources.map((s) => s.id));
    for (const sec of r.sections) {
      for (const sid of sec.sourceIds || []) {
        assert.ok(validSrcIds.has(sid), `${id} section cites unknown sourceId ${sid}`);
      }
    }
    for (const rel of r.relatedIds) {
      assert.ok(byId.has(rel), `${id} references unknown relatedId ${rel}`);
    }
  }

  // Telomeres non-clinical note in all 16 locales
  const telo = byId.get('definition-telomeres');
  assert.ok(telo.limitations);
  assert.equal(telo.limitations.en, 'Educational information only. Not medical advice.');
  for (const loc of LOCALES_16) {
    assert.ok(telo.limitations[loc] && telo.limitations[loc].length > 8, `Missing telomeres limitation in ${loc}`);
  }

  // Content constraints
  const enOf = (id) => {
    const r = byId.get(id);
    return [r.titleEn, r.summaryEn, r.descriptionEn, ...(r.sections || []).map((s) => `${s.titleEn} ${s.bodyEn}`)].join(' ');
  };
  assert.doesNotMatch(enOf('definition-openid-connect'), /800-63C/i);
  assert.match(enOf('definition-hardware-security-module'), /FIPS 140-2/i);
  assert.match(enOf('definition-hardware-security-module'), /FIPS 140-3/i);
  assert.doesNotMatch(enOf('definition-edge-computing'), /\b(IEEE|ISO|latency|millisecond)\b/i);
  assert.doesNotMatch(enOf('definition-dns-over-https'), /\b(cloudflare|google|quad9|NIST)\b/i);
  assert.doesNotMatch(enOf('definition-fiat-currency'), /\b(IMF|BIS|inflation)\b/i);
  assert.doesNotMatch(enOf('definition-sifi'), /\b(jpmorgan|citigroup|hsbc|goldman|2\.5%)\b/i);
  assert.doesNotMatch(enOf('definition-fx-intervention'), /\b(BIS|japan|switzerland|china|brazil)\b/i);
  assert.doesNotMatch(enOf('definition-quantum-decoherence'), /\b(CERN|error\s+correction)\b/i);
  assert.doesNotMatch(enOf('definition-telomeres'), /\b(anti-aging|longevity|lifespan|cure|treatment|therapy)\b/i);

  // Bidirectional back-links and pre-2027 lastVerified preservation
  for (const [srcId, targetId] of EXPECTED_BACKLINKS) {
    const srcRec = byId.get(srcId);
    assert.ok(srcRec, `Back-link source ${srcId} must exist`);
    assert.ok(srcRec.relatedIds.includes(targetId), `${srcId} must back-link to ${targetId}`);
    if (PRE_2027_DATES[srcId]) {
      assert.equal(srcRec.lastVerified, PRE_2027_DATES[srcId], `Pre-2027 record ${srcId} lastVerified must remain unchanged`);
    }
  }
});

test('Batch 10: all 14 overlays cover 682 entries cleanly with zero Arabic bleed and pure Urdu RTL', () => {
  for (const lang of LOCALES_14) {
    const ctx = { window: {} };
    vm.runInNewContext(read(`src/records-${lang}.js`), ctx, { filename: `src/records-${lang}.js` });
    const obj = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`];
    assert.ok(obj && obj.byId, `Locale ${lang} must expose byId`);
    assert.equal(Object.keys(obj.byId).length, 682, `${lang} count mismatch`);

    for (const id of BATCH_10_IDS) {
      const entry = obj.byId[id];
      assert.ok(entry, `Missing Batch 10 record ${id} in ${lang}`);
      assert.ok(entry.title && entry.title.trim().length > 0);
      assert.ok(entry.summary && entry.summary.trim().length > 0);
      if (lang === 'ur') {
        assert.doesNotMatch(entry.title, ARABIC_ONLY_CHARS, `Urdu title ${id} contains Arabic-only char`);
        assert.doesNotMatch(entry.summary, ARABIC_ONLY_CHARS, `Urdu summary ${id} contains Arabic-only char`);
      } else {
        assert.doesNotMatch(entry.title, ARABIC_SCRIPT, `Arabic script bleed in ${lang} title ${id}`);
        assert.doesNotMatch(entry.summary, ARABIC_SCRIPT, `Arabic script bleed in ${lang} summary ${id}`);
      }
    }
  }
});

test('Batch 10: Ctrl+K search reaches 864 items, public-record-links has 682, and sitemap.xml reaches 831 /hub URLs with 2027-01-01', () => {
  const links = JSON.parse(read('public-record-links.json'));
  assert.equal(links.recordCount, 682);
  assert.equal(links.records.length, 682);

  const engine = loadSearchEngine();
  assert.equal(engine.count, 864);
  const queries = [
    ['OIDC', 'definition-openid-connect'],
    ['Hardware Security Module', 'definition-hardware-security-module'],
    ['Edge Computing', 'definition-edge-computing'],
    ['DNS over HTTPS', 'definition-dns-over-https'],
    ['Fiat Currency', 'definition-fiat-currency'],
    ['SIFI', 'definition-sifi'],
    ['Foreign Exchange Intervention', 'definition-fx-intervention'],
    ['Quantum Decoherence', 'definition-quantum-decoherence'],
    ['Telomeres', 'definition-telomeres']
  ];
  for (const [q, expectedId] of queries) {
    const hits = engine.search(q, { lang: 'en', limit: 20 });
    assert.ok(hits.some((h) => h.id === expectedId), `Search "${q}" must return ${expectedId}`);
  }

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 831);
  for (const id of BATCH_10_IDS) {
    const m = sm.match(new RegExp(`<loc>https://functivo\\.com/hub/[^<]*${id}[^<]*</loc>\\s*<lastmod>([^<]+)</lastmod>`));
    assert.ok(m, `sitemap.xml missing /hub entry for ${id}`);
    assert.equal(m[1], '2027-01-01', `sitemap.xml lastmod mismatch for ${id}`);
  }
});
