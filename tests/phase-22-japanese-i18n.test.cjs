const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const JA_CHAR_RE = /[\u3040-\u30FF\u4E00-\u9FFF]/;
const KANA_RE = /[\u3040-\u30FF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Japanese UI dictionary has 100% key coverage (156 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja } = win.FUNCTIVO_I18N;
  assert.ok(ja, 'FUNCTIVO_I18N.ja must exist');
  assert.equal(ja.langName, '日本語');
  assert.equal(ja.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 156);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    const val = String(ja[key] ?? '').trim();
    assert.ok(val.length > 0, `ja.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `ja.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Japanese translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-ja.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['ja', 'descriptionJa', 'visualLabelJa', 'sampleJa', 'detailJa']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
      assert.match(val, JA_CHAR_RE, `Category ${cat.id}.${field} should contain Japanese characters`);
    }
    assert.ok(Array.isArray(cat.topicsJa) && cat.topicsJa.length === cat.topics.length, `Category ${cat.id}.topicsJa length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assert.ok(String(item.titleJa || '').trim(), 'latest item missing titleJa');
    assert.ok(String(item.descJa || '').trim(), 'latest item missing descJa');
    assert.doesNotMatch(item.titleJa, ARABIC_RE);
    assert.doesNotMatch(item.descJa, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assert.ok(String(item.labelJa || '').trim(), 'trending item missing labelJa');
    assert.doesNotMatch(item.labelJa, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assert.ok(String(item.titleJa || '').trim(), 'searchRecord missing titleJa');
    assert.doesNotMatch(item.titleJa, ARABIC_RE);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleJa', 'summaryJa', 'groupJa', 'contentJa']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 14 locales including ja, hi, bn and tr`);
  }
});

test('All 545 records have Japanese title and summary in src/records-ja.js with kana and zero Arabic leaks', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-ja.js']);
  const byId = win.FUNCTIVO_RECORDS_JA?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const ja = byId[rec.id];
    assert.ok(ja, `Missing Japanese entry for record ${rec.id}`);
    assert.ok(String(ja.title || '').trim(), `Empty Japanese title for ${rec.id}`);
    assert.ok(String(ja.summary || '').trim(), `Empty Japanese summary for ${rec.id}`);
    assert.doesNotMatch(ja.title, ARABIC_RE, `Arabic leak in ja.title for ${rec.id}`);
    assert.doesNotMatch(ja.summary, ARABIC_RE, `Arabic leak in ja.summary for ${rec.id}`);
    assert.match(ja.summary, KANA_RE, `Japanese summary for ${rec.id} must contain kana`);
  }
});

test('All 10 device encyclopedia sections have Japanese translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleJa || '').trim(), `Device section ${sec.id} missing titleJa`);
    assert.ok(String(sec.summaryJa || '').trim(), `Device section ${sec.id} missing summaryJa`);
    assert.doesNotMatch(sec.titleJa, ARABIC_RE, `Device section ${sec.id}.titleJa contains Arabic`);
    assert.doesNotMatch(sec.summaryJa, ARABIC_RE, `Device section ${sec.id}.summaryJa contains Arabic`);
    assert.ok(Array.isArray(sec.categoriesJa) && sec.categoriesJa.length === sec.categories.length, `Device section ${sec.id}.categoriesJa length mismatch`);
    for (const catLabel of sec.categoriesJa) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesJa entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesJa`);
    }
  }
});

test('All 18 language-switcher HTML pages expose data-lang="ja" and load Japanese overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="ja"/, `${file} missing data-lang="ja" button`);
    }
    const langLoader = read('src/lang-loader.js');
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"ja"/, 'lang-loader.js must register ja overlay');
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, 'src/records-ja.js')), 'src/records-ja.js must exist');
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-ja="/g) || []).length, 10, 'assistant.html must expose 10 Japanese nav labels');
  assert.equal((assistantHtml.match(/data-prompt-ja="/g) || []).length, 3, 'assistant.html must expose 3 Japanese suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, and sitemap.xml include Japanese (ja)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-ja.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /ja:\s*"ja_JP"/, 'src/seo.js must map ja -> ja_JP for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"ja"/, 'scripts/build-seo.mjs must include ja');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'ja',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=ja'
  );
  assert.equal(sampleSchema.inLanguage, 'ja');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_JA.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangJaCount = (sitemap.match(/hreflang="ja"/g) || []).length;
  const langJaCount = (sitemap.match(/lang=ja/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangJaCount, locCount);
  assert.equal(langJaCount, locCount);
});

test('Client search module supports Japanese queries (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=ja' } },
    document: { documentElement: { lang: 'ja' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'ja', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-ja.js', 'src/records-ja.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  const jaJs = read('src/phase9-search.js');
  assert.match(jaJs, /RECORDS_JA/, 'phase9-search.js must load RECORDS_JA');
  assert.match(jaJs, /TAX_JA/, 'phase9-search.js must load TAX_JA');
  assert.match(jaJs, /人工知能/, 'phase9-search.js must include Japanese synonyms');

  const hits = searchApi.search('人工知能', { language: 'ja', limit: 5 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Japanese search for 人工知能 should return results');
});
