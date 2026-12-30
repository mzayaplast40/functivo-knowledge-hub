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

test('Portuguese UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt } = win.FUNCTIVO_I18N;
  assert.ok(pt, 'FUNCTIVO_I18N.pt must exist');
  assert.equal(pt.langName, 'Português');
  assert.equal(pt.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  const enKeys = Object.keys(en).sort();
  const esKeys = Object.keys(es).sort();
  const frKeys = Object.keys(fr).sort();
  const deKeys = Object.keys(de).sort();
  const itKeys = Object.keys(it).sort();
  const ptKeys = Object.keys(pt).sort();
  assert.equal(arKeys.length, enKeys.length);
  assert.deepEqual(enKeys, arKeys);
  assert.deepEqual(esKeys, arKeys);
  assert.deepEqual(frKeys, arKeys);
  assert.deepEqual(deKeys, arKeys);
  assert.deepEqual(itKeys, arKeys);
  assert.deepEqual(ptKeys, arKeys);

  for (const key of ptKeys) {
    const val = String(pt[key] ?? '').trim();
    assert.ok(val.length > 0, `pt.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `pt.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Portuguese translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-pt.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['pt', 'descriptionPt', 'visualLabelPt', 'samplePt', 'detailPt']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
    }
    assert.ok(Array.isArray(cat.topicsPt) && cat.topicsPt.length === cat.topics.length, `Category ${cat.id}.topicsPt length mismatch`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titlePt', 'summaryPt', 'groupPt', 'contentPt']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length, `Policy section ${section} must exist in ar, en, es, fr, de, it, and pt`);
  }
});

test('All 545 records have Portuguese title and summary in src/records-pt.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-pt.js']);
  const byId = win.FUNCTIVO_RECORDS_PT?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const pt = byId[rec.id];
    assert.ok(pt, `Missing Portuguese entry for record ${rec.id}`);
    assert.ok(String(pt.title || '').trim(), `Empty Portuguese title for ${rec.id}`);
    assert.ok(String(pt.summary || '').trim(), `Empty Portuguese summary for ${rec.id}`);
    assert.doesNotMatch(pt.title, ARABIC_RE, `Arabic leak in pt.title for ${rec.id}`);
    assert.doesNotMatch(pt.summary, ARABIC_RE, `Arabic leak in pt.summary for ${rec.id}`);
  }
});

test('All 10 device encyclopedia sections have Portuguese translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assert.ok(String(sec.titlePt || '').trim(), `Device section ${sec.id} missing titlePt`);
    assert.ok(String(sec.summaryPt || '').trim(), `Device section ${sec.id} missing summaryPt`);
    assert.doesNotMatch(sec.titlePt, ARABIC_RE, `Device section ${sec.id}.titlePt contains Arabic`);
    assert.doesNotMatch(sec.summaryPt, ARABIC_RE, `Device section ${sec.id}.summaryPt contains Arabic`);
    assert.ok(Array.isArray(sec.categoriesPt) && sec.categoriesPt.length === sec.categories.length, `Device section ${sec.id}.categoriesPt length mismatch`);
    for (const catLabel of sec.categoriesPt) {
      assert.ok(String(catLabel || '').trim(), `Empty categoriesPt entry in ${sec.id}`);
      assert.doesNotMatch(catLabel, ARABIC_RE, `Arabic leak in ${sec.id}.categoriesPt`);
    }
  }
});

test('All 18 language-switcher HTML pages expose data-lang="pt" and load Portuguese overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="pt"/, `${file} missing data-lang="pt" button`);
    }
    const langLoader = read("src/lang-loader.js");
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"pt"/, "lang-loader.js must register pt overlay");
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, "src/records-pt.js")), "src/records-pt.js must exist");
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-pt="/g) || []).length, 10, 'assistant.html must expose 10 Portuguese nav labels');
  assert.equal((assistantHtml.match(/data-prompt-pt="/g) || []).length, 3, 'assistant.html must expose 3 Portuguese suggestion prompts');
});

test('SEO config, schema helper, og:locale map, and sitemap.xml include Portuguese (pt)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-pt.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /pt:\s*"pt_PT"/, 'src/seo.js must map pt -> pt_PT for og:locale');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'pt',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=pt'
  );
  assert.equal(sampleSchema.inLanguage, 'pt');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_PT.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangPtCount = (sitemap.match(/hreflang="pt"/g) || []).length;
  const langPtCount = (sitemap.match(/lang=pt/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangPtCount, locCount);
  assert.equal(langPtCount, locCount);
});
