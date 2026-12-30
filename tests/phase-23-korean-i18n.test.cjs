const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const HANGUL_RE = /[\uAC00-\uD7AF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Korean UI dictionary has 100% key coverage (156 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja, ko } = win.FUNCTIVO_I18N;
  assert.ok(ko, 'FUNCTIVO_I18N.ko must exist');
  assert.equal(ko.langName, '한국어');
  assert.equal(ko.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 156);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja, ko })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    const val = String(ko[key] ?? '').trim();
    assert.ok(val.length > 0, `ko.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `ko.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Korean translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-ko.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['ko', 'descriptionKo', 'visualLabelKo', 'sampleKo', 'detailKo']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
      assert.match(val, HANGUL_RE, `Category ${cat.id}.${field} should contain Hangul characters`);
    }
    assert.ok(Array.isArray(cat.topicsKo) && cat.topicsKo.length === cat.topics.length, `Category ${cat.id}.topicsKo length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assert.ok(String(item.titleKo || '').trim(), 'latest item missing titleKo');
    assert.ok(String(item.descKo || '').trim(), 'latest item missing descKo');
    assert.doesNotMatch(item.titleKo, ARABIC_RE);
    assert.doesNotMatch(item.descKo, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assert.ok(String(item.labelKo || '').trim(), 'trending item missing labelKo');
    assert.doesNotMatch(item.labelKo, ARABIC_RE);
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assert.ok(String(item.titleKo || '').trim(), 'searchRecord missing titleKo');
    assert.doesNotMatch(item.titleKo, ARABIC_RE);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleKo', 'summaryKo', 'groupKo', 'contentKo']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 14 locales including ko, hi, bn and tr`);
  }
});

test('All 545 records have Korean title and summary in src/records-ko.js with Hangul and zero Arabic leaks', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-ko.js']);
  const byId = win.FUNCTIVO_RECORDS_KO?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const ko = byId[rec.id];
    assert.ok(ko, `Missing Korean entry for record ${rec.id}`);
    assert.ok(String(ko.title || '').trim(), `Empty Korean title for ${rec.id}`);
    assert.ok(String(ko.summary || '').trim(), `Empty Korean summary for ${rec.id}`);
    assert.doesNotMatch(ko.title, ARABIC_RE, `Arabic leak in ko.title for ${rec.id}`);
    assert.doesNotMatch(ko.summary, ARABIC_RE, `Arabic leak in ko.summary for ${rec.id}`);
    assert.match(ko.summary, HANGUL_RE, `Korean summary for ${rec.id} must contain Hangul`);
  }
});

test('All 10 device encyclopedia sections have Korean translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleKo || '').trim(), `Device section ${sec.id} missing titleKo`);
    assert.ok(String(sec.summaryKo || '').trim(), `Device section ${sec.id} missing summaryKo`);
    assert.doesNotMatch(sec.titleKo, ARABIC_RE, `Device section ${sec.id}.titleKo contains Arabic`);
    assert.doesNotMatch(sec.summaryKo, ARABIC_RE, `Device section ${sec.id}.summaryKo contains Arabic`);
    assert.ok(Array.isArray(sec.categoriesKo) && sec.categoriesKo.length === sec.categories.length, `Device section ${sec.id}.categoriesKo length mismatch`);
    for (const catLabel of sec.categoriesKo) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesKo entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesKo`);
    }
  }
});

test('All 18 language-switcher HTML pages expose data-lang="ko" and load Korean overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="ko"/, `${file} missing data-lang="ko" button`);
    }
    const langLoader = read('src/lang-loader.js');
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"ko"/, 'lang-loader.js must register ko overlay');
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, 'src/records-ko.js')), 'src/records-ko.js must exist');
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-ko="/g) || []).length, 10, 'assistant.html must expose 10 Korean nav labels');
  assert.equal((assistantHtml.match(/data-prompt-ko="/g) || []).length, 3, 'assistant.html must expose 3 Korean suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, and sitemap.xml include Korean (ko)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-ko.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /ko:\s*"ko_KR"/, 'src/seo.js must map ko -> ko_KR for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"ko"/, 'scripts/build-seo.mjs must include ko');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'ko',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=ko'
  );
  assert.equal(sampleSchema.inLanguage, 'ko');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_KO.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangKoCount = (sitemap.match(/hreflang="ko"/g) || []).length;
  const langKoCount = (sitemap.match(/lang=ko/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangKoCount, locCount);
  assert.equal(langKoCount, locCount);
});

test('Client search module supports Korean queries (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=ko' } },
    document: { documentElement: { lang: 'ko' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'ko', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-ko.js', 'src/records-ko.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  const koJs = read('src/phase9-search.js');
  assert.match(koJs, /RECORDS_KO/, 'phase9-search.js must load RECORDS_KO');
  assert.match(koJs, /TAX_KO/, 'phase9-search.js must load TAX_KO');
  assert.match(koJs, /인공지능/, 'phase9-search.js must include Korean synonyms');

  const hits = searchApi.search('인공지능', { language: 'ko', limit: 5 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Korean search for 인공지능 should return results');
});
