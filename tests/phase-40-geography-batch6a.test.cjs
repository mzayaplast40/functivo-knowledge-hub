const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schemas = require('../src/data-schemas.js');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const BATCH6A_ADDED = ['nile-river', 'suez-canal', 'mariana-trench', 'mount-everest'];
const UNRESOLVED_REQUESTED_RELATED = [
  'africa', 'river-delta', 'aswan-high-dam',
  'supply-chain-management',
  'oceanography', 'plate-tectonics',
  'himalayas', 'nepal', 'china'
];
const OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

test('Batch 6A adds 4 unique geography definitions with valid relatedIds and plain HTTPS sources', () => {
  const priv = loadPrivateRecords(ROOT);
  const ids = priv.records.map(r => r.id);
  assert.equal(priv.records.length, 605);
  assert.equal(new Set(ids).size, 605);
  assert.equal(priv.records.filter(r => r.type === 'definition').length, 556);

  const byId = new Map(priv.records.map(r => [r.id, r]));
  assert.equal(byId.has('supply-chain-management-scm'), true, 'Existing SCM record must remain');
  for (const stubId of UNRESOLVED_REQUESTED_RELATED) {
    assert.equal(byId.has(stubId), false, `Stub page should not exist for ${stubId}`);
  }

  for (const id of BATCH6A_ADDED) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing ${id}`);
    assert.equal(rec.category, 'geography');
    assert.equal(rec.type, 'definition');
    assert.ok(['2026-12-29', '2026-12-30'].includes(rec.lastVerified));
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

test('Batch 6A covers Ctrl+K search, all 14 language overlays, and sitemap with lastmod 2026-12-29', () => {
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
  assert.equal(engine.count, 763);
  for (const [q, expectedId] of [
    ['Nile River', 'nile-river'],
    ['Suez Canal', 'suez-canal'],
    ['Ever Given', 'suez-canal'],
    ['Mariana Trench', 'mariana-trench'],
    ['Challenger Deep', 'mariana-trench'],
    ['Mount Everest', 'mount-everest']
  ]) {
    assert.ok(engine.search(q, { language: 'en', limit: 15 }).some(h => h.id === expectedId), `Ctrl+K missing ${expectedId} for ${q}`);
  }

  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabic = /[\u0600-\u06FF]/;
  for (const lang of OVERLAY_LOCALES) {
    const octx = { window: { FUNCTIVO_RECORDS: { records: [] } } };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `src/records-${lang}.js`), 'utf8'), octx);
    const byId = octx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
    assert.equal(Object.keys(byId).length, 605, `${lang} count mismatch`);
    for (const id of BATCH6A_ADDED) {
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
  for (const id of BATCH6A_ADDED) {
    const m = xml.match(new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/record\\.html\\?type=definition&amp;id=${id}</loc>[\\s\\S]*?</url>`));
    assert.ok(m, `sitemap missing ${id}`);
    assert.ok(['2026-12-29', '2026-12-30'].includes(m[0].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]));
    assert.ok(m[0].includes('hreflang="ur"'));
  }
});
