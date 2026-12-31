const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schemas = require('../src/data-schemas.js');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const BATCH10A_ADDED = [
  ['gdpr', 'definitions'],
  ['open-source-license', 'technology'],
  ['end-to-end-encryption', 'technology']
];
const EXPECTED_BACKLINKS = {
  'intellectual-property': ['gdpr', 'open-source-license'],
  'zero-trust-architecture-nist-sp-800-207': ['gdpr', 'end-to-end-encryption']
};
const ALLOWED_LATIN = new Set(['GDPR', 'EU', 'EEA', 'WIPO', 'MIT', 'GPL', 'E2EE', 'NIST', 'IETF']);
const OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

test('Batch 10A adds 3 unique law/privacy/OS records, skips duplicate intellectual-property, adds 4 back-links, and keeps AR/UR pure', () => {
  const priv = loadPrivateRecords(ROOT);
  const ids = priv.records.map(r => r.id);
  assert.equal(priv.records.length, 620);
  assert.equal(new Set(ids).size, 620);
  assert.equal(priv.records.filter(r => r.type === 'definition').length, 564);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1288);

  const byId = new Map(priv.records.map(r => [r.id, r]));
  // Ensure existing intellectual-property was not duplicated or overwritten
  assert.equal(priv.records.filter(r => r.id === 'intellectual-property').length, 1);
  assert.equal(byId.get('intellectual-property')?.title, 'الملكية الفكرية');
  assert.equal(byId.has('git'), false, 'Stub page should not exist for git');
  assert.equal(byId.has('vlc-media-player'), false, 'Stub page should not exist for vlc-media-player');
  assert.equal(byId.has('libreoffice'), false, 'Stub page should not exist for libreoffice');

  for (const [id, expectedCat] of BATCH10A_ADDED) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing ${id}`);
    assert.equal(rec.category, expectedCat);
    assert.equal(rec.type, 'definition');
    assert.ok(['2026-12-30', '2026-12-31'].includes(rec.lastVerified));
    assert.equal(rec.contentStatus, 'Published');
    assert.ok(
      rec.sources.length >= 2 &&
      rec.sources.every(s => /^https:\/\/[^\s]+$/.test(s.url) && !s.url.includes(']('))
    );
    for (const relId of rec.relatedIds) {
      assert.ok(byId.has(relId), `Unresolved relatedId ${relId} in ${id}`);
    }
    const arText = [rec.title, rec.summary, rec.description, ...rec.fields.map(f => `${f.label} ${f.value}`), ...rec.sections.map(s => `${s.title} ${s.body}`)].join(' ');
    const strayLatin = (arText.match(/[A-Za-z][A-Za-z0-9]*/g) || []).filter(w => !ALLOWED_LATIN.has(w));
    assert.deepEqual(strayLatin, [], `Stray Latin word in AR for ${id}: ${strayLatin.join(',')}`);

    const validation = schemas.validateRecord(rec, 'Definition');
    assert.equal(validation.valid, true, `${id}: ${JSON.stringify(validation.errors)}`);
  }

  for (const [targetId, expectedLinks] of Object.entries(EXPECTED_BACKLINKS)) {
    const target = byId.get(targetId);
    assert.ok(target, `Missing back-link target ${targetId}`);
    assert.ok(['2026-12-30', '2026-12-31'].includes(target.lastVerified));
    for (const linkId of expectedLinks) {
      assert.ok(target.relatedIds.includes(linkId), `${targetId} missing back-link ${linkId}`);
    }
  }
});

test('Batch 10A covers Ctrl+K search, all 14 language overlays, and sitemap with lastmod 2026-12-30', () => {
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
  assert.equal(engine.count, 788);
  for (const [q, expectedId] of [
    ['GDPR', 'gdpr'],
    ['General Data Protection Regulation', 'gdpr'],
    ['Open-Source License', 'open-source-license'],
    ['End-to-End Encryption', 'end-to-end-encryption'],
    ['E2EE', 'end-to-end-encryption']
  ]) {
    assert.ok(engine.search(q, { language: 'en', limit: 15 }).some(h => h.id === expectedId), `Ctrl+K missing ${expectedId} for ${q}`);
  }

  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabic = /[\u0600-\u06FF]/;
  for (const lang of OVERLAY_LOCALES) {
    const octx = { window: { FUNCTIVO_RECORDS: { records: [] } } };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `src/records-${lang}.js`), 'utf8'), octx);
    const byId = octx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
    assert.equal(Object.keys(byId).length, 620, `${lang} count mismatch`);
    for (const [id] of BATCH10A_ADDED) {
      const e = byId[id];
      assert.ok(e && e.title && e.summary, `${lang} missing ${id}`);
      if (lang === 'ur') {
        assert.equal(arabicOnlyInUrdu.test(e.title) || arabicOnlyInUrdu.test(e.summary), false, `Arabic-only glyph in ur:${id}`);
        const badLat = (`${e.title} ${e.summary}`.match(/[A-Za-z][A-Za-z0-9]*/g) || []).filter(w => !ALLOWED_LATIN.has(w));
        assert.deepEqual(badLat, [], `Stray Latin word in ur:${id}: ${badLat.join(',')}`);
      } else {
        assert.equal(anyArabic.test(e.title) || anyArabic.test(e.summary), false, `Arabic glyph in ${lang}:${id}`);
      }
    }
  }

  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const id of [...BATCH10A_ADDED.map(([id]) => id), ...Object.keys(EXPECTED_BACKLINKS)]) {
    const m = xml.match(new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/record\\.html\\?type=definition&amp;id=${id}</loc>[\\s\\S]*?</url>`));
    assert.ok(m, `sitemap missing ${id}`);
    assert.ok(['2026-12-30', '2026-12-31'].includes(m[0].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]));
    assert.ok(m[0].includes('hreflang="ur"'));
  }
  for (const [id, expectedMod] of [
    ['paris-agreement', '2026-12-29'],
    ['unesco', '2026-12-29'],
    ['inflation-price-level-change', '2026-12-16']
  ]) {
    const m = xml.match(new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/record\\.html\\?type=definition&amp;id=${id}</loc>[\\s\\S]*?</url>`));
    assert.ok(m, `sitemap missing ${id}`);
    assert.equal(m[0].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1], expectedMod);
  }
});
