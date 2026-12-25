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

test('French UI dictionary has 100% key coverage (150 keys), ltr direction, and zero Arabic characters', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr } = win.FUNCTIVO_I18N;
  assert.ok(fr, 'FUNCTIVO_I18N.fr must exist');
  assert.equal(fr.langName, 'Français');
  assert.equal(fr.direction, 'ltr');

  const arKeys = Object.keys(ar).sort();
  const enKeys = Object.keys(en).sort();
  const esKeys = Object.keys(es).sort();
  const frKeys = Object.keys(fr).sort();
  assert.equal(arKeys.length, 150);
  assert.deepEqual(enKeys, arKeys);
  assert.deepEqual(esKeys, arKeys);
  assert.deepEqual(frKeys, arKeys);

  for (const key of frKeys) {
    const val = String(fr[key] ?? '').trim();
    assert.ok(val.length > 0, `fr.${key} must not be empty`);
    assert.doesNotMatch(val, ARABIC_RE, `fr.${key} must not contain Arabic text: ${val}`);
  }
});

test('All 13 categories, 52 topics, and 7 policy sections have French translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-fr.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['fr', 'descriptionFr', 'visualLabelFr', 'sampleFr', 'detailFr']) {
      const val = String(cat[field] || '').trim();
      assert.ok(val.length > 0, `Category ${cat.id} missing ${field}`);
      assert.doesNotMatch(val, ARABIC_RE, `Category ${cat.id}.${field} contains Arabic`);
    }
    assert.ok(Array.isArray(cat.topicsFr) && cat.topicsFr.length === cat.topics.length, `Category ${cat.id}.topicsFr length mismatch`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleFr', 'summaryFr', 'groupFr', 'contentFr']) {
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

test('All 545 records have French title and summary in src/records-fr.js with zero Arabic or empty strings', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.equal(privateRecords.length, 545);

  const win = loadWindow(['src/records-fr.js']);
  const byId = win.FUNCTIVO_RECORDS_FR?.byId || {};
  assert.equal(Object.keys(byId).length, 545, 'records-fr.js must contain exactly 545 entries');

  for (const rec of privateRecords) {
    const fr = byId[rec.id];
    assert.ok(fr, `Missing French entry for record ${rec.id}`);
    assert.ok(String(fr.title || '').trim(), `Empty French title for ${rec.id}`);
    assert.ok(String(fr.summary || '').trim(), `Empty French summary for ${rec.id}`);
    assert.doesNotMatch(fr.title, ARABIC_RE, `Arabic leak in fr.title for ${rec.id}`);
    assert.doesNotMatch(fr.summary, ARABIC_RE, `Arabic leak in fr.summary for ${rec.id}`);
  }
});

test('All 18 language-switcher HTML pages expose data-lang="fr" and load French overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="fr"/, `${file} missing data-lang="fr" button`);
    }
    if (/src="src\/taxonomy\.js/.test(html)) {
      assert.match(html, /src="src\/taxonomy-fr\.js/, `${file} loads taxonomy.js without taxonomy-fr.js`);
    }
    if (/src="src\/records-data\.js/.test(html)) {
      assert.match(html, /src="src\/records-fr\.js/, `${file} loads records-data.js without records-fr.js`);
    }
  }
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');
});

test('SEO config, schema helper, og:locale map, and sitemap.xml include French (fr)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-fr.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ['ar', 'en', 'es', 'fr', 'de', 'it']);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /fr:\s*"fr_FR"/, 'src/seo.js must map fr -> fr_FR for og:locale');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'fr',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=fr'
  );
  assert.equal(sampleSchema.inLanguage, 'fr');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_FR.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  const hreflangFrCount = (sitemap.match(/hreflang="fr"/g) || []).length;
  const langFrCount = (sitemap.match(/lang=fr/g) || []).length;
  assert.equal(locCount, 664);
  assert.equal(hreflangFrCount, 664);
  assert.equal(langFrCount, 664);
});
