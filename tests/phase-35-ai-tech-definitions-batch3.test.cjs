const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schemas = require('../src/data-schemas.js');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');

function loadBrowserContext(lang = 'ar') {
  const ctx = {
    window: {
      location: { href: `http://localhost:3000/?lang=${lang}`, search: `?lang=${lang}` },
      localStorage: { getItem: () => lang, setItem: () => {} }
    },
    document: {
      documentElement: { lang, dir: (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr' },
      readyState: 'complete',
      addEventListener: () => {},
      querySelectorAll: () => [],
      querySelector: () => null
    },
    navigator: { platform: 'Linux', userAgent: 'Node' },
    URL,
    URLSearchParams
  };
  const files = [
    'src/data.js',
    'src/i18n.js',
    'src/taxonomy.js',
    lang !== 'ar' && lang !== 'en' ? `src/taxonomy-${lang}.js` : null,
    'src/records-data.js',
    lang !== 'ar' && lang !== 'en' ? `src/records-${lang}.js` : null,
    'src/content-policy.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/device-encyclopedia-data.js',
    'src/phase9-search.js'
  ].filter(Boolean);
  for (const rel of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window;
}

const BATCH3_EIGHT_DEFINITIONS = [
  ['large-language-model', 'Large Language Model (LLM)', 'technology'],
  ['retrieval-augmented-generation', 'Retrieval-Augmented Generation (RAG)', 'technology'],
  ['neural-processing-unit', 'Neural Processing Unit (NPU)', 'definitions'],
  ['nvme', 'Non-Volatile Memory Express', 'definitions'],
  ['uefi', 'Unified Extensible Firmware Interface', 'definitions'],
  ['zero-trust-architecture-nist-sp-800-207', 'Zero Trust Architecture (NIST SP 800-207)', 'technology'],
  ['docker', 'Docker', 'technology'],
  ['kubernetes', 'Kubernetes', 'technology']
];

const OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

test('zero duplicate IDs, slugs, or titles exist across all 608 records and catalogs', () => {
  const priv = loadPrivateRecords(ROOT);
  const win = loadBrowserContext('ar');
  const pub = win.FUNCTIVO_RECORDS.records;

  assert.equal(priv.records.length, 608);
  assert.equal(pub.length, 608);

  const privIds = priv.records.map(r => r.id);
  const pubIds = pub.map(r => r.id);
  const pubSlugs = pub.map(r => r.slug);
  const titlesEn = pub.map(r => `${r.category}::${r.type}::${String(r.titleEn || '').trim().toLowerCase()}`);

  assert.equal(new Set(privIds).size, 608, 'All private record IDs must be unique');
  assert.equal(new Set(pubIds).size, 608, 'All public record IDs must be unique');
  assert.equal(new Set(pubSlugs).size, 608, 'All public record slugs must be unique');
  assert.equal(new Set(titlesEn).size, 608, 'All category-scoped typed record titles must be unique');

  const batch3Ids = new Set(BATCH3_EIGHT_DEFINITIONS.map(([id]) => id));
  const otherTitles = new Set(pub.filter(r => !batch3Ids.has(r.id)).map(r => String(r.titleEn || '').trim().toLowerCase()));
  for (const [id, titleEn] of BATCH3_EIGHT_DEFINITIONS) {
    assert.equal(otherTitles.has(titleEn.toLowerCase()), false, `Batch 3 title collides with existing record: ${id} (${titleEn})`);
  }
});

test('all 8 technical and AI definitions include required bilingual content, examples, relationships, official sources, and valid schemas', () => {
  const priv = loadPrivateRecords(ROOT);
  const byId = new Map(priv.records.map(r => [r.id, r]));

  for (const [id, titleEn, expectedCategory] of BATCH3_EIGHT_DEFINITIONS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing definition record: ${id}`);
    assert.equal(rec.type, 'definition');
    assert.equal(rec.category, expectedCategory);
    assert.equal(rec.titleEn, titleEn);
    assert.ok(rec.title && rec.summary && rec.summaryEn && rec.description && rec.descriptionEn, `${id} missing core bilingual text`);
    assert.ok(Array.isArray(rec.sections) && rec.sections.length >= 2, `${id} missing detailed sections`);
    const combinedAr = rec.sections.map(s => `${s.title} ${s.body}`).join(' ');
    const combinedEn = rec.sections.map(s => `${s.titleEn} ${s.bodyEn}`).join(' ');
    assert.ok(/مثال/.test(combinedAr), `${id} missing Arabic practical example`);
    assert.ok(/example/i.test(combinedEn), `${id} missing English practical example`);

    assert.ok(Array.isArray(rec.relatedIds) && rec.relatedIds.length >= 3, `${id} must link to related existing terms`);
    for (const relId of rec.relatedIds) {
      assert.ok(byId.has(relId), `${id} references non-existent relatedId: ${relId}`);
    }

    assert.ok(Array.isArray(rec.sources) && rec.sources.length >= 2, `${id} requires >= 2 official sources`);
    for (const src of rec.sources) {
      assert.ok(schemas.isHttpsUrl(src.url), `${id} source must use HTTPS URL: ${src.url}`);
      assert.match(src.verifiedAt, /^\d{4}-\d{2}-\d{2}$/, `${id} source missing verifiedAt date`);
    }
    assert.match(rec.lastVerified, /^\d{4}-\d{2}-\d{2}$/, `${id} missing lastVerified`);

    const validation = schemas.validateRecord(rec, 'Definition');
    assert.equal(validation.valid, true, `${id} schema errors: ${JSON.stringify(validation.errors)}`);
  }
});

test('Ctrl+K search retrieves all 8 terms across supported languages and all 14 record overlays cover all 608 records cleanly', () => {
  const queries = [
    ['Large Language Model', 'large-language-model'],
    ['LLM', 'large-language-model'],
    ['RAG', 'retrieval-augmented-generation'],
    ['Neural Processing Unit', 'neural-processing-unit'],
    ['NPU', 'neural-processing-unit'],
    ['NVMe', 'nvme'],
    ['UEFI', 'uefi'],
    ['Zero-Trust Security', 'zero-trust-architecture-nist-sp-800-207'],
    ['Docker', 'docker'],
    ['Kubernetes', 'kubernetes']
  ];

  for (const lang of ['ar', 'en', 'ur', 'es', 'id']) {
    const win = loadBrowserContext(lang);
    const engine = win.FUNCTIVO_SEARCH;
    assert.equal(engine.count, 769);
    for (const [q, expectedId] of queries) {
      const hits = engine.search(q, { language: lang, limit: 15 });
      assert.ok(hits.some(h => h.id === expectedId), `Ctrl+K (${lang}) query "${q}" missing ${expectedId}`);
    }
  }

  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabicScript = /[\u0600-\u06FF]/;
  for (const lang of OVERLAY_LOCALES) {
    const win = loadBrowserContext(lang);
    const overlay = win[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`];
    assert.ok(overlay && overlay.byId, `Missing overlay for ${lang}`);
    assert.equal(Object.keys(overlay.byId).length, 608, `${lang} overlay must contain all 608 records`);

    for (const [id] of BATCH3_EIGHT_DEFINITIONS) {
      const item = overlay.byId[id];
      assert.ok(item && item.title && item.summary, `${lang} overlay missing ${id}`);
      if (lang === 'ur') {
        assert.equal(arabicOnlyInUrdu.test(item.title) || arabicOnlyInUrdu.test(item.summary), false, `Arabic-only glyph leaked into Urdu (${id})`);
      } else {
        assert.equal(anyArabicScript.test(item.title) || anyArabicScript.test(item.summary), false, `Arabic glyph leaked into ${lang} (${id})`);
      }
    }
  }
});

test('sitemap.xml includes all 8 definitions with 16-language hreflang links including ur', () => {
  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const [id] of BATCH3_EIGHT_DEFINITIONS) {
    const locUrl = `https://knowledge.functivo.com/record.html?type=definition&amp;id=${id}`;
    assert.ok(xml.includes(`<loc>${locUrl}</loc>`), `sitemap.xml missing ${id}`);
    const blockMatch = xml.match(new RegExp(`<url>\\s*<loc>${locUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>[\\s\\S]*?</url>`));
    assert.ok(blockMatch, `sitemap block missing for ${id}`);
    assert.ok(blockMatch[0].includes('hreflang="ur"'), `sitemap block for ${id} missing hreflang="ur"`);
  }
});
