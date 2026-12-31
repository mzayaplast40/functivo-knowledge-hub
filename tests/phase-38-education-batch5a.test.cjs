const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schemas = require('../src/data-schemas.js');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const BATCH5A_ADDED = [
  'scientific-method',
  'cognitive-load-theory',
  'constructivism-learning-theory'
];
const UNRESOLVED_REQUESTED_RELATED = [
  'learning-objectives', 'instructional-design', 'curriculum',
  'hypothesis', 'peer-review', 'critical-thinking',
  'working-memory', 'learning-theory',
  'active-learning', 'zone-of-proximal-development', 'cognitive-development'
];
const OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

test('Batch 5A adds 3 unique education definitions and skips existing Bloom taxonomy record', () => {
  const priv = loadPrivateRecords(ROOT);
  const ids = priv.records.map(r => r.id);
  assert.equal(priv.records.length, 611);
  assert.equal(new Set(ids).size, 611);
  assert.equal(priv.records.filter(r => r.type === 'definition').length, 556);

  const byId = new Map(priv.records.map(r => [r.id, r]));
  assert.equal(byId.has('blooms-taxonomy-revised'), true, 'Existing Bloom record must remain');
  assert.equal(byId.has('blooms-taxonomy'), false, 'Duplicate Bloom ID must be skipped');

  for (const stubId of UNRESOLVED_REQUESTED_RELATED) {
    assert.equal(byId.has(stubId), false, `Stub page should not exist for ${stubId}`);
  }

  for (const id of BATCH5A_ADDED) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing ${id}`);
    assert.equal(rec.category, 'education');
    assert.equal(rec.type, 'definition');
    assert.equal(rec.lastVerified, '2026-12-29');
    assert.equal(rec.contentStatus, 'Published');
    assert.ok(
      rec.sources.length >= 2 &&
      rec.sources.every(s => /^https:\/\/[^\s]+$/.test(s.url) && !s.url.includes(']('))
    );
    for (const relId of rec.relatedIds) {
      assert.ok(byId.has(relId), `Unresolved relatedId ${relId} in ${id}`);
    }
    const validation = schemas.validateRecord(rec, 'Definition');
    assert.equal(validation.valid, true, `${id}: ${JSON.stringify(validation.errors)}`);
  }
});

test('Batch 5A covers Ctrl+K search, all 14 language overlays, and sitemap with lastmod 2026-12-29', () => {
  const ctx = {
    window: {
      location: { href: 'http://localhost:3000/?lang=en', search: '?lang=en' },
      localStorage: { getItem: () => 'en', setItem: () => {} }
    },
    document: {
      documentElement: { lang: 'en', dir: 'ltr' },
      readyState: 'complete',
      addEventListener: () => {},
      querySelectorAll: () => [],
      querySelector: () => null
    },
    navigator: { platform: 'Linux', userAgent: 'Node' },
    URL,
    URLSearchParams
  };
  for (const rel of [
    'src/data.js', 'src/i18n.js', 'src/taxonomy.js', 'src/records-data.js',
    'src/content-policy.js', 'src/phase4-data.js', 'src/phase4-i18n.js',
    'src/os-updates-data.js', 'src/device-encyclopedia-data.js', 'src/phase9-search.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  const engine = ctx.window.FUNCTIVO_SEARCH;
  assert.equal(engine.count, 779);
  for (const [q, expectedId] of [
    ['Scientific Method', 'scientific-method'],
    ['Cognitive Load Theory', 'cognitive-load-theory'],
    ['Sweller', 'cognitive-load-theory'],
    ['Constructivism', 'constructivism-learning-theory'],
    ['Vygotsky', 'constructivism-learning-theory']
  ]) {
    assert.ok(engine.search(q, { language: 'en', limit: 15 }).some(h => h.id === expectedId), `Ctrl+K missing ${expectedId} for ${q}`);
  }

  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabic = /[\u0600-\u06FF]/;
  for (const lang of OVERLAY_LOCALES) {
    const octx = { window: { FUNCTIVO_RECORDS: { records: [] } } };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `src/records-${lang}.js`), 'utf8'), octx);
    const byId = octx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
    assert.equal(Object.keys(byId).length, 611, `${lang} count mismatch`);
    for (const id of BATCH5A_ADDED) {
      const e = byId[id];
      assert.ok(e && e.title && e.summary, `${lang} missing ${id}`);
      if (lang === 'ur') {
        assert.equal(arabicOnlyInUrdu.test(e.title) || arabicOnlyInUrdu.test(e.summary), false, `Arabic-only glyph in ur:${id}`);
      } else {
        assert.equal(anyArabic.test(e.title) || anyArabic.test(e.summary), false, `Arabic glyph in ${lang}:${id}`);
      }
    }
  }

  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const id of BATCH5A_ADDED) {
    const m = xml.match(new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/record\\.html\\?type=definition&amp;id=${id}</loc>[\\s\\S]*?</url>`));
    assert.ok(m, `sitemap missing ${id}`);
    assert.equal(m[0].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1], '2026-12-29');
    assert.ok(m[0].includes('hreflang="ur"'));
  }
});
