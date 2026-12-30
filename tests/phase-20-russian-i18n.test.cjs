const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;

function loadWindow(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window;
}

test('Russian UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru } = win.FUNCTIVO_I18N;
  assert.ok(ru, 'FUNCTIVO_I18N.ru must exist');
  assert.equal(ru.langName, 'Русский');
  assert.equal(ru.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  const enKeys = Object.keys(en).sort();
  const esKeys = Object.keys(es).sort();
  const frKeys = Object.keys(fr).sort();
  const deKeys = Object.keys(de).sort();
  const itKeys = Object.keys(it).sort();
  const ptKeys = Object.keys(pt).sort();
  const ruKeys = Object.keys(ru).sort();
  assert.equal(arKeys.length, enKeys.length);
  assert.deepEqual(enKeys, arKeys);
  assert.deepEqual(esKeys, arKeys);
  assert.deepEqual(frKeys, arKeys);
  assert.deepEqual(deKeys, arKeys);
  assert.deepEqual(itKeys, arKeys);
  assert.deepEqual(ptKeys, arKeys);
  assert.deepEqual(ruKeys, arKeys);

  for (const key of ruKeys) {
    const val = String(ru[key] ?? '').trim();
    assert.ok(val.length > 0, `ru.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `ru.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Russian translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-ru.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['ru', 'descriptionRu', 'visualLabelRu', 'sampleRu', 'detailRu']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
    }
    assert.ok(Array.isArray(cat.topicsRu) && cat.topicsRu.length === cat.topics.length, `Category ${cat.id}.topicsRu length mismatch`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleRu', 'summaryRu', 'groupRu', 'contentRu']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length, `Policy section ${section} must exist in ar, en, es, fr, de, it, pt, and ru`);
  }
});

test('All 545 records have Russian title and summary in src/records-ru.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-ru.js']);
  const byId = win.FUNCTIVO_RECORDS_RU?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const ru = byId[rec.id];
    assert.ok(ru, `Missing Russian entry for record ${rec.id}`);
    assert.ok(String(ru.title || '').trim(), `Empty Russian title for ${rec.id}`);
    assert.ok(String(ru.summary || '').trim(), `Empty Russian summary for ${rec.id}`);
    assert.doesNotMatch(ru.title, ARABIC_RE, `Arabic leak in ru.title for ${rec.id}`);
    assert.doesNotMatch(ru.summary, ARABIC_RE, `Arabic leak in ru.summary for ${rec.id}`);
  }
});

test('All 10 device encyclopedia sections have Russian translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titleRu || '').trim(), `Device section ${sec.id} missing titleRu`);
    assert.ok(String(sec.summaryRu || '').trim(), `Device section ${sec.id} missing summaryRu`);
    assert.doesNotMatch(sec.titleRu, ARABIC_RE, `Device section ${sec.id}.titleRu contains Arabic`);
    assert.doesNotMatch(sec.summaryRu, ARABIC_RE, `Device section ${sec.id}.summaryRu contains Arabic`);
    assert.ok(Array.isArray(sec.categoriesRu) && sec.categoriesRu.length === sec.categories.length, `Device section ${sec.id}.categoriesRu length mismatch`);
    for (const catLabel of sec.categoriesRu) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesRu entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesRu`);
    }
  }
});

test('All 18 language-switcher HTML pages expose data-lang="ru" and load Russian overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="ru"/, `${file} missing data-lang="ru" button`);
    }
    const langLoader = read("src/lang-loader.js");
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"ru"/, "lang-loader.js must register ru overlay");
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, "src/records-ru.js")), "src/records-ru.js must exist");
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-ru="/g) || []).length, 10, 'assistant.html must expose 10 Russian nav labels');
  assert.equal((assistantHtml.match(/data-prompt-ru="/g) || []).length, 3, 'assistant.html must expose 3 Russian suggestion prompts');
});

test('SEO config, schema helper, og:locale map, and sitemap.xml include Russian (ru)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-ru.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /ru:\s*"ru_RU"/, 'src/seo.js must map ru -> ru_RU for og:locale');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'ru',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=ru'
  );
  assert.equal(sampleSchema.inLanguage, 'ru');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_RU.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangRuCount = (sitemap.match(/hreflang="ru"/g) || []).length;
  const langRuCount = (sitemap.match(/lang=ru/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangRuCount, locCount);
  assert.equal(langRuCount, locCount);
});
