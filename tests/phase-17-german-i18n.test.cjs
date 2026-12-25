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

test('German UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de } = win.FUNCTIVO_I18N;
  assert.ok(de, 'FUNCTIVO_I18N.de must exist');
  assert.equal(de.langName, 'Deutsch');
  assert.equal(de.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  const enKeys = Object.keys(en).sort();
  const esKeys = Object.keys(es).sort();
  const frKeys = Object.keys(fr).sort();
  const deKeys = Object.keys(de).sort();
  assert.equal(arKeys.length, 150);
  assert.deepEqual(enKeys, arKeys);
  assert.deepEqual(esKeys, arKeys);
  assert.deepEqual(frKeys, arKeys);
  assert.deepEqual(deKeys, arKeys);

  for (const key of deKeys) {
    const val = String(de[key] ?? '').trim();
    assert.ok(val.length > 0, `de.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `de.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have German translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-de.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['de', 'descriptionDe', 'visualLabelDe', 'sampleDe', 'detailDe']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
    }
    assert.ok(Array.isArray(cat.topicsDe) && cat.topicsDe.length === cat.topics.length, `Category ${cat.id}.topicsDe length mismatch`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleDe', 'summaryDe', 'groupDe', 'contentDe']) {
      const val = String(topic[field] || '').trim();
      assert.ok(val.length > 0, `Topic ${topic.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Topic ${topic.id}.${field} contains Arabic`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, 6, `Policy section ${section} must exist in ar, en, es, fr, de, and it`);
  }
});

test('All 545 records have German title and summary in src/records-de.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.equal(privateRecords.length, 545);

  const win = loadWindow(['src/records-de.js']);
  const byId = win.FUNCTIVO_RECORDS_DE?.byId || {};
  assert.equal(Object.keys(byId).length, 545, 'records-de.js must contain exactly 545 entries');

  for (const rec of privateRecords) {
    const de = byId[rec.id];
    assert.ok(de, `Missing German entry for record ${rec.id}`);
    assert.ok(String(de.title || '').trim(), `Empty German title for ${rec.id}`);
    assert.ok(String(de.summary || '').trim(), `Empty German summary for ${rec.id}`);
    assert.doesNotMatch(de.title, ARABIC_RE, `Arabic leak in de.title for ${rec.id}`);
    assert.doesNotMatch(de.summary, ARABIC_RE, `Arabic leak in de.summary for ${rec.id}`);
  }
});

test('All 18 language-switcher HTML pages expose data-lang="de" and load German overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="de"/, `${file} missing data-lang="de" button`);
    }
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/taxonomy-de\.js/, `${file} loads taxonomy.js without taxonomy-de.js`);
    }
    if (/src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/records-de\.js/, `${file} loads records-data.js without records-de.js`);
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');
});

test('SEO config, schema helper, og:locale map, and sitemap.xml include German (de)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-de.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ['ar', 'en', 'es', 'fr', 'de', 'it']);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /de:\s*"de_DE"/, 'src/seo.js must map de -> de_DE for og:locale');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'de',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=de'
  );
  assert.equal(sampleSchema.inLanguage, 'de');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_DE.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangDeCount = (sitemap.match(/hreflang="de"/g) || []).length;
  const langDeCount = (sitemap.match(/lang=de/g) || []).length;
  assert.equal(locCount, 664);
  assert.equal(hreflangDeCount, 664);
  assert.equal(langDeCount, 664);
});
