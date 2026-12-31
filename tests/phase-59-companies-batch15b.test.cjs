const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const OVERLAY_LANGS = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

function loadPublicRecords() {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), ctx, { filename: 'src/records-data.js' });
  return ctx.window.FUNCTIVO_RECORDS.records;
}

function loadOverlay(lang) {
  const ctx = { window: {} };
  const file = `src/records-${lang}.js`;
  vm.runInNewContext(read(file), ctx, { filename: file });
  return ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
}

function loadSearchEngine() {
  const ctx = {
    window: {
      location: { search: '', href: 'https://knowledge.functivo.com/search.html' },
      localStorage: { getItem: () => null, setItem: () => {} }
    },
    document: {
      documentElement: { lang: 'en', dir: 'ltr' },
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
  for (const file of [
    'src/data.js',
    'src/taxonomy.js',
    'src/records-data.js',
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

test('Batch 15B: adds company-qualcomm (620 records, 14 companies, 1288 sources) and skips existing AMD/Intel/NVIDIA companies', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();

  assert.equal(priv.records.length, 620);
  assert.equal(pub.length, 620);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 620);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 620);
  assert.equal(priv.records.filter((r) => r.type === 'company').length, 14);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1288);

  const byId = new Map(priv.records.map((r) => [r.id, r]));
  // Existing companies preserved, no duplicate company-amd/company-intel/company-nvidia created
  assert.ok(byId.has('advanced-micro-devices'));
  assert.ok(byId.has('intel-corporation'));
  assert.ok(byId.has('nvidia-corporation'));
  assert.equal(byId.has('company-amd'), false);
  assert.equal(byId.has('company-intel'), false);
  assert.equal(byId.has('company-nvidia'), false);

  const q = byId.get('company-qualcomm');
  assert.ok(q);
  const validation = schemas.validateRecord(q, 'Company');
  assert.equal(validation.valid, true, JSON.stringify(validation.errors));
  assert.equal(q.type, 'company');
  assert.equal(q.category, 'companies');
  assert.equal(q.contentStatus, 'Published');
  assert.equal(q.lastVerified, '2026-12-31');
  assert.equal(q.releaseDate, undefined, 'Must not fabricate month/day for 1985 founding year');
  assert.equal(q.imageStatus, 'conceptual-no-photograph');
  const ref = byId.get('intel-corporation');
  assert.equal(q.imageNote, ref.imageNote);
  assert.equal(q.imageNoteEn, ref.imageNoteEn);

  // No support URL field, no unverified financial/executive data
  assert.equal(q.fields.some((f) => /support/i.test(f.labelEn)), false);
  const serialized = JSON.stringify(q);
  assert.doesNotMatch(serialized, /revenue|employee|market cap|ceo|stock price|1985-01-01/i);
  assert.ok(q.sources.every((s) => /^https:\/\/[^\s]+$/.test(s.url) && !s.url.includes('](')));
  assert.ok(q.sources.some((s) => s.url === 'https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm'));

  // Bidirectional back-links
  for (const relId of ['central-processing-unit', 'device-dell-xps-13-9345']) {
    const target = byId.get(relId);
    assert.ok(target, `Missing ${relId}`);
    assert.ok(target.relatedIds.includes('company-qualcomm'), `${relId} missing back-link to company-qualcomm`);
    assert.equal(target.lastVerified, '2026-12-31');
  }
});

test('Batch 15B: all 14 overlays cover 620 records with pure scripts and Latin brand/legal names', () => {
  const arabicOnlyForUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabic = /[\u0600-\u06FF]/;

  for (const lang of OVERLAY_LANGS) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 620, `${lang} count mismatch`);
    const entry = byId['company-qualcomm'];
    assert.ok(entry && entry.title && entry.summary, `${lang} missing company-qualcomm`);
    assert.ok(entry.title.includes('QUALCOMM Incorporated'));
    assert.ok(entry.summary.includes('Snapdragon'));
    const txt = JSON.stringify(entry);
    if (lang === 'ur') {
      assert.doesNotMatch(txt, arabicOnlyForUrdu, 'ur:company-qualcomm contains Arabic-only letters');
    } else {
      assert.doesNotMatch(txt, anyArabic, `${lang}:company-qualcomm leaks Arabic script`);
    }
  }
});

test('Batch 15B: Ctrl+K search reaches 788 items and sitemap.xml contains 754 URLs with 2026-12-31 lastmod', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 788);
  assert.ok(engine.search('Qualcomm', { language: 'en', limit: 10 }).some((r) => r.id === 'company-qualcomm'));
  assert.ok(engine.search('Snapdragon', { language: 'en', limit: 10 }).some((r) => r.id === 'company-qualcomm'));
  assert.ok(engine.search('Qualcomm', { language: 'ar', limit: 10 }).some((r) => r.id === 'company-qualcomm'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 754);
  for (const id of ['company-qualcomm', 'central-processing-unit', 'device-dell-xps-13-9345']) {
    assert.match(sm, new RegExp(`<url>\\s*<loc>[^<]*${id}[^<]*</loc>\\s*<lastmod>2026-12-31</lastmod>`), `sitemap missing 2026-12-31 lastmod for ${id}`);
  }
});
