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

test('Spanish UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es } = win.FUNCTIVO_I18N;
  assert.ok(es, 'FUNCTIVO_I18N.es must exist');
  assert.equal(es.langName, 'Español');
  assert.equal(es.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  const enKeys = Object.keys(en).sort();
  const esKeys = Object.keys(es).sort();
  assert.equal(arKeys.length, enKeys.length);
  assert.deepEqual(enKeys, arKeys);
  assert.deepEqual(esKeys, arKeys);

  for (const key of esKeys) {
    const val = String(es[key] ?? '').trim();
    assert.ok(val.length > 0, `es.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `es.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have Spanish translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-es.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['es', 'descriptionEs', 'visualLabelEs', 'sampleEs', 'detailEs']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
    }
    assert.ok(Array.isArray(cat.topicsEs) && cat.topicsEs.length === cat.topics.length, `Category ${cat.id}.topicsEs length mismatch`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleEs', 'summaryEs', 'groupEs', 'contentEs']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length, `Policy section ${section} must exist in ar, en, es, fr, de, and it`);
  }
});

test('All 545 records have Spanish title and summary in src/records-es.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-es.js']);
  const byId = win.FUNCTIVO_RECORDS_ES?.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const es = byId[rec.id];
    assert.ok(es, `Missing Spanish entry for record ${rec.id}`);
    assert.ok(String(es.title || '').trim(), `Empty Spanish title for ${rec.id}`);
    assert.ok(String(es.summary || '').trim(), `Empty Spanish summary for ${rec.id}`);
    assert.doesNotMatch(es.title, ARABIC_RE, `Arabic leak in es.title for ${rec.id}`);
    assert.doesNotMatch(es.summary, ARABIC_RE, `Arabic leak in es.summary for ${rec.id}`);
  }
});

test('All 18 language-switcher HTML pages expose data-lang="es" and load Spanish overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="es"/, `${file} missing data-lang="es" button`);
    }
    const langLoader = read("src/lang-loader.js");
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
      assert.match(langLoader, /"es"/, "lang-loader.js must register es overlay");
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
      assert.ok(fs.existsSync(path.join(ROOT, "src/records-es.js")), "src/records-es.js must exist");
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');
});

test('SEO config, schema helper, og:locale map, and sitemap.xml include Spanish (es)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-es.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /es:\s*"es_ES"/, 'src/seo.js must map es -> es_ES for og:locale');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'es',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=es'
  );
  assert.equal(sampleSchema.inLanguage, 'es');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_ES.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangEsCount = (sitemap.match(/hreflang="es"/g) || []).length;
  const langEsCount = (sitemap.match(/lang=es/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal(hreflangEsCount, locCount);
  assert.equal(langEsCount, locCount);
});
