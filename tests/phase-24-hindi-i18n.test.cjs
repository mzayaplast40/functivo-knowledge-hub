const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const DEVANAGARI_RE = /[\u0900-\u097F]/;
const CJK_RE = /[\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Hindi UI dictionary has 100% key coverage (188 keys), ltr direction, and pure Devanagari/no cross-script leaks', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi } = win.FUNCTIVO_I18N;
  assert.ok(hi, 'FUNCTIVO_I18N.hi must exist');
  assert.equal(hi.langName, 'हिन्दी');
  assert.equal(hi.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 188);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja, ko, hi })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    const val = String(hi[key] ?? '').trim();
    assert.ok(val.length > 0, `hi.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `hi.${key} must not contain Arabic text: ${val}`);
    assert.doesNotMatch(val, CJK_RE, `hi.${key} must not contain CJK/Hangul text: ${val}`);
    assert.doesNotMatch(val, CYRILLIC_RE, `hi.${key} must not contain Cyrillic text: ${val}`);
  }
});

test('All 13 categories, 3 latest, 6 trending, 14 searchRecords, 52 topics, and 7 policy sections have Hindi translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-hi.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['hi', 'descriptionHi', 'visualLabelHi', 'sampleHi', 'detailHi']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
      assert.doesNotMatch(val, CJK_RE, `Category ${cat.id}.${field} contains CJK/Hangul`);
      assert.doesNotMatch(val, CYRILLIC_RE, `Category ${cat.id}.${field} contains Cyrillic`);
      assert.match(val, DEVANAGARI_RE, `Category ${cat.id}.${field} should contain Devanagari characters`);
    }
    assert.ok(Array.isArray(cat.topicsHi) && cat.topicsHi.length === cat.topics.length, `Category ${cat.id}.topicsHi length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assert.ok(String(item.titleHi || '').trim(), 'latest item missing titleHi');
    assert.ok(String(item.descHi || '').trim(), 'latest item missing descHi');
    assert.doesNotMatch(item.titleHi, ARABIC_RE);
    assert.doesNotMatch(item.descHi, ARABIC_RE);
    assert.match(item.descHi, DEVANAGARI_RE);
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assert.ok(String(item.labelHi || '').trim(), 'trending item missing labelHi');
    assert.doesNotMatch(item.labelHi, ARABIC_RE);
    if (!['Windows 11', 'Samsung'].includes(item.labelHi)) assert.match(item.labelHi, DEVANAGARI_RE);
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assert.ok(String(item.titleHi || '').trim(), 'searchRecord missing titleHi');
    assert.doesNotMatch(item.titleHi, ARABIC_RE);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleHi', 'summaryHi', 'groupHi', 'contentHi']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
      assert.doesNotMatch(val, CJK_RE, `Topic ${topic.id}.${field} contains CJK/Hangul`);
      assert.doesNotMatch(val, CYRILLIC_RE, `Topic ${topic.id}.${field} contains Cyrillic`);
    }
    assert.match(topic.summaryHi, DEVANAGARI_RE, `Topic ${topic.id}.summaryHi must contain Devanagari`);
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 14 locales including hi, bn and tr`);
  }
});

test('All 545 records have Hindi title and summary in src/records-hi.js with Devanagari and zero cross-script leaks', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-hi.js']);
  const byId = win.FUNCTIVO_RECORDS_HI?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const hi = byId[rec.id];
    assert.ok(hi, `Missing Hindi entry for record ${rec.id}`);
    assert.ok(String(hi.title || '').trim(), `Empty Hindi title for ${rec.id}`);
    assert.ok(String(hi.summary || '').trim(), `Empty Hindi summary for ${rec.id}`);
    assert.doesNotMatch(hi.title, ARABIC_RE, `Arabic leak in hi.title for ${rec.id}`);
    assert.doesNotMatch(hi.summary, ARABIC_RE, `Arabic leak in hi.summary for ${rec.id}`);
    assert.doesNotMatch(hi.summary, CJK_RE, `CJK/Hangul leak in hi.summary for ${rec.id}`);
    assert.doesNotMatch(hi.summary, CYRILLIC_RE, `Cyrillic leak in hi.summary for ${rec.id}`);
    assert.match(hi.summary, DEVANAGARI_RE, `Hindi summary for ${rec.id} must contain Devanagari`);
  }
});

test('All 10 device encyclopedia sections and 39 Phase 04 entries have Hindi translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleHi || '').trim(), `Device section ${sec.id} missing titleHi`);
    assert.ok(String(sec.summaryHi || '').trim(), `Device section ${sec.id} missing summaryHi`);
    assert.doesNotMatch(sec.titleHi, ARABIC_RE, `Device section ${sec.id}.titleHi contains Arabic`);
    assert.doesNotMatch(sec.summaryHi, ARABIC_RE, `Device section ${sec.id}.summaryHi contains Arabic`);
    assert.match(sec.summaryHi, DEVANAGARI_RE, `Device section ${sec.id}.summaryHi must contain Devanagari`);
    assert.ok(Array.isArray(sec.categoriesHi) && sec.categoriesHi.length === sec.categories.length, `Device section ${sec.id}.categoriesHi length mismatch`);
    for (const catLabel of sec.categoriesHi) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesHi entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesHi`);
    }
  }

  const p4i18n = read('src/phase4-i18n.js');
  const hiMatches = p4i18n.match(/\bhi:\s*\[/g) || [];
  assert.equal(hiMatches.length, (p4i18n.match(/\bes:\s*\[/g) || []).length, "phase4-i18n.js locale entry count must match es baseline");
});

test('All 18 language-switcher HTML pages expose data-lang="hi" and load Hindi overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="hi"/, `${file} missing data-lang="hi" button`);
    }
    const langLoader = read('src/lang-loader.js');
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"hi"/, 'lang-loader.js must register hi overlay');
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, 'src/records-hi.js')), 'src/records-hi.js must exist');
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-hi="/g) || []).length, 10, 'assistant.html must expose 10 Hindi nav labels');
  assert.equal((assistantHtml.match(/data-prompt-hi="/g) || []).length, 3, 'assistant.html must expose 3 Hindi suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, and sitemap.xml include Hindi (hi)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-hi.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /hi:\s*"hi_IN"/, 'src/seo.js must map hi -> hi_IN for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"hi"/, 'scripts/build-seo.mjs must include hi');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'hi',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=hi'
  );
  assert.equal(sampleSchema.inLanguage, 'hi');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_HI.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangHiCount = (sitemap.match(/hreflang="hi"/g) || []).length;
  const langHiCount = (sitemap.match(/lang=hi/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangHiCount, locCount);
  assert.equal(langHiCount, locCount);
});

test('Client search module preserves Devanagari combining marks and supports Hindi queries (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=hi' } },
    document: { documentElement: { lang: 'hi' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'hi', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-hi.js', 'src/records-hi.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  // Verify Devanagari vowel matras (\p{M}) are NOT stripped by normalize()
  assert.equal(searchApi.normalize('कृत्रिम बुद्धिमत्ता'), 'कृत्रिम बुद्धिमत्ता');

  const hiJs = read('src/phase9-search.js');
  assert.match(hiJs, /RECORDS_HI/, 'phase9-search.js must load RECORDS_HI');
  assert.match(hiJs, /TAX_HI/, 'phase9-search.js must load TAX_HI');
  assert.match(hiJs, /कृत्रिम बुद्धिमत्ता/, 'phase9-search.js must include Hindi synonyms');

  const hits = searchApi.search('कृत्रिम बुद्धिमत्ता', { language: 'hi', limit: 5 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Hindi search for कृत्रिम बुद्धिमत्ता should return results');
});
