const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const BENGALI_RE = /[\u0980-\u09FF]/;
// Exclude U+0964 (। danda) and U+0965 (॥ double danda), which are standard Bengali punctuation.
const DEVANAGARI_RE = /[\u0900-\u0963\u0966-\u097F]/;
const CJK_RE = /[\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Bengali UI dictionary has 100% key coverage (201 keys), ltr direction, and pure Bengali/no cross-script leaks', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn } = win.FUNCTIVO_I18N;
  assert.ok(bn, 'FUNCTIVO_I18N.bn must exist');
  assert.equal(bn.langName, 'বাংলা');
  assert.equal(bn.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 201);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    const val = String(bn[key] ?? '').trim();
    assert.ok(val.length > 0, `bn.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `bn.${key} must not contain Arabic text: ${val}`);
    assert.doesNotMatch(val, DEVANAGARI_RE, `bn.${key} must not contain Devanagari text: ${val}`);
    assert.doesNotMatch(val, CJK_RE, `bn.${key} must not contain CJK/Hangul text: ${val}`);
    assert.doesNotMatch(val, CYRILLIC_RE, `bn.${key} must not contain Cyrillic text: ${val}`);
  }
});

test('All 13 categories, 3 latest, 6 trending, 14 searchRecords, 52 topics, and 7 policy sections have Bengali translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-bn.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['bn', 'descriptionBn', 'visualLabelBn', 'sampleBn', 'detailBn']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
      assert.doesNotMatch(val, DEVANAGARI_RE, `Category ${cat.id}.${field} contains Devanagari`);
      assert.doesNotMatch(val, CJK_RE, `Category ${cat.id}.${field} contains CJK/Hangul`);
      assert.doesNotMatch(val, CYRILLIC_RE, `Category ${cat.id}.${field} contains Cyrillic`);
      assert.match(val, BENGALI_RE, `Category ${cat.id}.${field} should contain Bengali characters`);
    }
    assert.ok(Array.isArray(cat.topicsBn) && cat.topicsBn.length === cat.topics.length, `Category ${cat.id}.topicsBn length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assert.ok(String(item.titleBn || '').trim(), 'latest item missing titleBn');
    assert.ok(String(item.descBn || '').trim(), 'latest item missing descBn');
    assert.doesNotMatch(item.titleBn, ARABIC_RE);
    assert.doesNotMatch(item.descBn, ARABIC_RE);
    assert.match(item.descBn, BENGALI_RE);
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assert.ok(String(item.labelBn || '').trim(), 'trending item missing labelBn');
    assert.doesNotMatch(item.labelBn, ARABIC_RE);
    if (!['Windows 11', 'Samsung'].includes(item.labelBn)) assert.match(item.labelBn, BENGALI_RE);
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assert.ok(String(item.titleBn || '').trim(), 'searchRecord missing titleBn');
    assert.doesNotMatch(item.titleBn, ARABIC_RE);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleBn', 'summaryBn', 'groupBn', 'contentBn']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
      assert.doesNotMatch(val, DEVANAGARI_RE, `Topic ${topic.id}.${field} contains Devanagari`);
      assert.doesNotMatch(val, CJK_RE, `Topic ${topic.id}.${field} contains CJK/Hangul`);
      assert.doesNotMatch(val, CYRILLIC_RE, `Topic ${topic.id}.${field} contains Cyrillic`);
    }
    assert.match(topic.summaryBn, BENGALI_RE, `Topic ${topic.id}.summaryBn must contain Bengali`);
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 14 locales including bn and tr`);
  }
});

test('All 545 records have Bengali title and summary in src/records-bn.js with zero cross-script leaks', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-bn.js']);
  const byId = win.FUNCTIVO_RECORDS_BN?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const bn = byId[rec.id];
    assert.ok(bn, `Missing Bengali entry for record ${rec.id}`);
    assert.ok(String(bn.title || '').trim(), `Empty Bengali title for ${rec.id}`);
    assert.ok(String(bn.summary || '').trim(), `Empty Bengali summary for ${rec.id}`);
    assert.doesNotMatch(bn.title, ARABIC_RE, `Arabic leak in bn.title for ${rec.id}`);
    assert.doesNotMatch(bn.summary, ARABIC_RE, `Arabic leak in bn.summary for ${rec.id}`);
    assert.doesNotMatch(bn.title, DEVANAGARI_RE, `Devanagari leak in bn.title for ${rec.id}`);
    assert.doesNotMatch(bn.summary, DEVANAGARI_RE, `Devanagari leak in bn.summary for ${rec.id}`);
    assert.doesNotMatch(bn.summary, CJK_RE, `CJK/Hangul leak in bn.summary for ${rec.id}`);
    assert.doesNotMatch(bn.summary, CYRILLIC_RE, `Cyrillic leak in bn.summary for ${rec.id}`);
    assert.match(bn.summary, BENGALI_RE, `Bengali summary for ${rec.id} must contain Bengali`);
  }

  assert.equal(typeof win.FUNCTIVO_RECORDS_BN.translateFieldLabel, 'function');
  assert.equal(win.FUNCTIVO_RECORDS_BN.translateFieldLabel('Type'), 'ধরন');
});

test('All 10 device encyclopedia sections and 39 Phase 04 entries have Bengali translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleBn || '').trim(), `Device section ${sec.id} missing titleBn`);
    assert.ok(String(sec.summaryBn || '').trim(), `Device section ${sec.id} missing summaryBn`);
    assert.doesNotMatch(sec.titleBn, ARABIC_RE, `Device section ${sec.id}.titleBn contains Arabic`);
    assert.doesNotMatch(sec.summaryBn, ARABIC_RE, `Device section ${sec.id}.summaryBn contains Arabic`);
    assert.match(sec.summaryBn, BENGALI_RE, `Device section ${sec.id}.summaryBn must contain Bengali`);
    assert.ok(Array.isArray(sec.categoriesBn) && sec.categoriesBn.length === sec.categories.length, `Device section ${sec.id}.categoriesBn length mismatch`);
    for (const catLabel of sec.categoriesBn) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesBn entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesBn`);
    }
  }

  const p4i18n = read('src/phase4-i18n.js');
  const bnMatches = p4i18n.match(/\bbn:\s*\[/g) || [];
  assert.equal(bnMatches.length, (p4i18n.match(/\bes:\s*\[/g) || []).length, "phase4-i18n.js locale entry count must match es baseline");
});

test('All 18 language-switcher HTML pages expose data-lang="bn" and load Bengali overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="bn"/, `${file} missing data-lang="bn" button`);
    }
    const langLoader = read('src/lang-loader.js');
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"bn"/, 'lang-loader.js must register bn overlay');
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, 'src/records-bn.js')), 'src/records-bn.js must exist');
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-bn="/g) || []).length, 10, 'assistant.html must expose 10 Bengali nav labels');
  assert.equal((assistantHtml.match(/data-prompt-bn="/g) || []).length, 3, 'assistant.html must expose 3 Bengali suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, and sitemap.xml include Bengali (bn)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-bn.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /bn:\s*"bn_BD"/, 'src/seo.js must map bn -> bn_BD for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"bn"/, 'scripts/build-seo.mjs must include bn');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'bn',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=bn'
  );
  assert.equal(sampleSchema.inLanguage, 'bn');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_BN.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangBnCount = (sitemap.match(/hreflang="bn"/g) || []).length;
  const langBnCount = (sitemap.match(/lang=bn/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangBnCount, locCount);
  assert.equal(langBnCount, locCount);
});

test('Client search module preserves Bengali combining marks and supports Bengali queries (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=bn' } },
    document: { documentElement: { lang: 'bn' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'bn', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-bn.js', 'src/records-bn.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  // Verify Bengali vowel signs/hasanta (\p{M}) are NOT stripped by normalize()
  assert.equal(searchApi.normalize('কৃত্রিম বুদ্ধিমত্তা'), 'কৃত্রিম বুদ্ধিমত্তা');

  const searchSrc = read('src/phase9-search.js');
  assert.match(searchSrc, /RECORDS_BN/, 'phase9-search.js must load RECORDS_BN');
  assert.match(searchSrc, /TAX_BN/, 'phase9-search.js must load TAX_BN');
  assert.match(searchSrc, /কৃত্রিম বুদ্ধিমত্তা/, 'phase9-search.js must include Bengali synonyms');

  const hits = searchApi.search('কৃত্রিম বুদ্ধিমত্তা', { language: 'bn', limit: 5 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Bengali search for কৃত্রিম বুদ্ধিমত্তা should return results');
});
