const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const CJK_RE = /[\u4E00-\u9FFF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Simplified Chinese UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh } = win.FUNCTIVO_I18N;
  assert.ok(zh, 'FUNCTIVO_I18N.zh must exist');
  assert.equal(zh.langName, '中文');
  assert.equal(zh.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, Object.keys(win.FUNCTIVO_I18N.en).length);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    const val = String(zh[key] ?? '').trim();
    assert.ok(val.length > 0, `zh.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `zh.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Simplified Chinese translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-zh.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['zh', 'descriptionZh', 'visualLabelZh', 'sampleZh', 'detailZh']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
      assert.match(val, CJK_RE, `Category ${cat.id}.${field} should contain Chinese characters`);
    }
    assert.ok(Array.isArray(cat.topicsZh) && cat.topicsZh.length === cat.topics.length, `Category ${cat.id}.topicsZh length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assert.ok(String(item.titleZh || '').trim(), 'latest item missing titleZh');
    assert.ok(String(item.descZh || '').trim(), 'latest item missing descZh');
    assert.doesNotMatch(item.titleZh, ARABIC_RE);
    assert.doesNotMatch(item.descZh, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assert.ok(String(item.labelZh || '').trim(), 'trending item missing labelZh');
    assert.doesNotMatch(item.labelZh, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assert.ok(String(item.titleZh || '').trim(), 'searchRecord missing titleZh');
    assert.doesNotMatch(item.titleZh, ARABIC_RE);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleZh', 'summaryZh', 'groupZh', 'contentZh']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length, `Policy section ${section} must exist in all 9 locales including zh`);
  }
});

test('All 545 records have Simplified Chinese title and summary in src/records-zh.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-zh.js']);
  const byId = win.FUNCTIVO_RECORDS_ZH?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const zh = byId[rec.id];
    assert.ok(zh, `Missing Chinese entry for record ${rec.id}`);
    assert.ok(String(zh.title || '').trim(), `Empty Chinese title for ${rec.id}`);
    assert.ok(String(zh.summary || '').trim(), `Empty Chinese summary for ${rec.id}`);
    assert.doesNotMatch(zh.title, ARABIC_RE, `Arabic leak in zh.title for ${rec.id}`);
    assert.doesNotMatch(zh.summary, ARABIC_RE, `Arabic leak in zh.summary for ${rec.id}`);
  }
});

test('All 10 device encyclopedia sections have Simplified Chinese translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleZh || '').trim(), `Device section ${sec.id} missing titleZh`);
    assert.ok(String(sec.summaryZh || '').trim(), `Device section ${sec.id} missing summaryZh`);
    assert.doesNotMatch(sec.titleZh, ARABIC_RE, `Device section ${sec.id}.titleZh contains Arabic`);
    assert.doesNotMatch(sec.summaryZh, ARABIC_RE, `Device section ${sec.id}.summaryZh contains Arabic`);
    assert.ok(Array.isArray(sec.categoriesZh) && sec.categoriesZh.length === sec.categories.length, `Device section ${sec.id}.categoriesZh length mismatch`);
    for (const catLabel of sec.categoriesZh) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesZh entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesZh`);
    }
  }
});

test('All 18 language-switcher HTML pages expose data-lang="zh" and load Chinese overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="zh"/, `${file} missing data-lang="zh" button`);
    }
    const langLoader = read("src/lang-loader.js");
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"zh"/, "lang-loader.js must register zh overlay");
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, "src/records-zh.js")), "src/records-zh.js must exist");
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-zh="/g) || []).length, 10, 'assistant.html must expose 10 Chinese nav labels');
  assert.equal((assistantHtml.match(/data-prompt-zh="/g) || []).length, 3, 'assistant.html must expose 3 Chinese suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, and sitemap.xml include Simplified Chinese (zh)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-zh.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /zh:\s*"zh_CN"/, 'src/seo.js must map zh -> zh_CN for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"zh"/, 'scripts/build-seo.mjs must include zh');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'zh',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=zh'
  );
  assert.equal(sampleSchema.inLanguage, 'zh');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_ZH.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangZhCount = (sitemap.match(/hreflang="zh"/g) || []).length;
  const langZhCount = (sitemap.match(/lang=zh/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangZhCount, locCount);
  assert.equal(langZhCount, locCount);
});

test('Client search module supports Simplified Chinese queries (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=zh' } },
    document: { documentElement: { lang: 'zh' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'zh', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-zh.js', 'src/records-zh.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  const zhJs = read('src/phase9-search.js');
  assert.match(zhJs, /RECORDS_ZH/, 'phase9-search.js must load RECORDS_ZH');
  assert.match(zhJs, /TAX_ZH/, 'phase9-search.js must load TAX_ZH');
  assert.match(zhJs, /人工智能/, 'phase9-search.js must include Chinese synonyms');
});
