const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const ARABIC_RE = /[\u0600-\u06FF]/;
const BENGALI_RE = /[\u0980-\u09FF]/;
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

function assertCleanTurkish(value, label) {
  const s = String(value ?? '').trim();
  assert.ok(s.length > 0, `${label} must not be empty`);
  assert.doesNotMatch(s, ARABIC_RE, `${label} must not contain Arabic: ${s}`);
  assert.doesNotMatch(s, BENGALI_RE, `${label} must not contain Bengali: ${s}`);
  assert.doesNotMatch(s, DEVANAGARI_RE, `${label} must not contain Devanagari: ${s}`);
  assert.doesNotMatch(s, CJK_RE, `${label} must not contain CJK/Hangul: ${s}`);
  assert.doesNotMatch(s, CYRILLIC_RE, `${label} must not contain Cyrillic: ${s}`);
}

test('Turkish UI dictionary has 100% key coverage (188 keys), ltr direction, and pure Turkish/no cross-script leaks', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr } = win.FUNCTIVO_I18N;
  assert.ok(tr, 'FUNCTIVO_I18N.tr must exist');
  assert.equal(tr.langName, 'Türkçe');
  assert.equal(tr.direction, 'ltr');
  assert.equal(bn.langName, 'বাংলা', 'Bengali langName must remain বাংলা');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 188);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    assertCleanTurkish(tr[key], `tr.${key}`);
  }
});

test('All 13 categories, 3 latest, 6 trending, 14 searchRecords, 52 topics, and 7 policy sections have Turkish translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-tr.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['tr', 'descriptionTr', 'visualLabelTr', 'sampleTr', 'detailTr']) {
      assertCleanTurkish(cat[field], `Category ${cat.id}.${field}`);
    }
    assert.ok(Array.isArray(cat.topicsTr) && cat.topicsTr.length === cat.topics.length, `Category ${cat.id}.topicsTr length mismatch`);
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assertCleanTurkish(item.titleTr, 'latest item titleTr');
    assertCleanTurkish(item.descTr, 'latest item descTr');
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assertCleanTurkish(item.labelTr, 'trending item labelTr');
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assertCleanTurkish(item.titleTr, 'searchRecord titleTr');
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    for (const field of ['titleTr', 'summaryTr', 'groupTr', 'contentTr']) {
      assertCleanTurkish(topic[field], `Topic ${topic.id}.${field}`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 14 locales including tr`);
  }
});

test('All 545 records, fieldLabels, factValues, sourceUsedForMap, searchTerms, limitations, and publicationNotice are covered in src/records-tr.js with zero cross-script leaks', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.ok(privateRecords.length >= 545, "private records must include at least the 545 baseline records");

  const win = loadWindow(['src/records-data.js', 'src/records-tr.js']);
  const trOverlay = win.FUNCTIVO_RECORDS_TR;
  assert.ok(trOverlay, 'FUNCTIVO_RECORDS_TR must exist');

  const byId = trOverlay.byId || {};
  assert.equal(Object.keys(byId).length, privateRecords.length, "overlay must contain every live record");

  for (const rec of privateRecords) {
    const tr = byId[rec.id];
    assert.ok(tr, `Missing Turkish entry for record ${rec.id}`);
    assertCleanTurkish(tr.title, `tr.byId.${rec.id}.title`);
    assertCleanTurkish(tr.summary, `tr.byId.${rec.id}.summary`);
    assert.ok(Array.isArray(tr.searchTerms), `tr.byId.${rec.id}.searchTerms must be an array`);
    for (const term of tr.searchTerms) {
      assertCleanTurkish(term, `tr.byId.${rec.id}.searchTerms`);
    }
  }

  // Verify field labels, fact values, sources, limitations, and notice across all 545 public records
  const pubRecords = win.FUNCTIVO_RECORDS.records;
  assert.equal(pubRecords.length, privateRecords.filter(r => r.contentStatus === "Published").length);
  assert.equal(typeof trOverlay.translateFieldLabel, 'function');
  assert.equal(typeof trOverlay.translateFactValue, 'function');
  assert.equal(typeof trOverlay.translateSourceUsedFor, 'function');
  assert.equal(typeof trOverlay.translateSearchTerm, 'function');
  assertCleanTurkish(trOverlay.publicationNotice, 'publicationNotice');

  assert.equal(trOverlay.translateFieldLabel('Type'), 'Tür');
  assert.equal(trOverlay.translateFieldLabel('Founded'), 'Kuruluş yılı');
  assert.equal(trOverlay.translateFactValue('1 July 2026'), '1 Temmuz 2026');
  assertCleanTurkish(trOverlay.translateSourceUsedFor('Definition of enthalpy and the thermodynamic relation H = U + pV.'), 'translateSourceUsedFor');

  for (const rec of pubRecords) {
    for (const f of (rec.fields || [])) {
      const lbl = trOverlay.translateFieldLabel(f.labelEn, f.label);
      const val = trOverlay.translateFactValue(f.valueEn, f.value);
      assertCleanTurkish(lbl, `field label on ${rec.id}`);
      assertCleanTurkish(val, `field value on ${rec.id}`);
    }
    if (rec.domainProfile) {
      for (const f of (rec.domainProfile.facts || [])) {
        const lbl = trOverlay.translateFieldLabel(f.labelEn, f.label);
        const val = trOverlay.translateFactValue(f.valueEn, f.value);
        assertCleanTurkish(lbl, `domainProfile fact label on ${rec.id}`);
        assertCleanTurkish(val, `domainProfile fact value on ${rec.id}`);
      }
      if (rec.domainProfile.limitations && rec.domainProfile.limitations.en) {
        assertCleanTurkish(trOverlay.limitations[rec.domainProfile.limitations.en], `limitation on ${rec.id}`);
      }
    }
    for (const src of (rec.sources || [])) {
      const usedFor = trOverlay.translateSourceUsedFor(src.usedForEn, src.usedFor);
      assertCleanTurkish(usedFor, `source usedFor on ${rec.id}`);
    }
  }
});

test('All 10 device encyclopedia sections and 39 Phase 04 entries have Turkish translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assertCleanTurkish(sec.titleTr, `Device section ${sec.id}.titleTr`);
    assertCleanTurkish(sec.summaryTr, `Device section ${sec.id}.summaryTr`);
    assert.ok(Array.isArray(sec.categoriesTr) && sec.categoriesTr.length === sec.categories.length, `Device section ${sec.id}.categoriesTr length mismatch`);
    for (const catLabel of sec.categoriesTr) {
      assertCleanTurkish(catLabel, `Device section ${sec.id}.categoriesTr`);
    }
  }

  const p4i18n = read('src/phase4-i18n.js');
  const trMatches = p4i18n.match(/\btr:\s*\[/g) || [];
  assert.equal(trMatches.length, (p4i18n.match(/\bes:\s*\[/g) || []).length, "phase4-i18n.js locale entry count must match es baseline");
});

test('All 18 language-switcher HTML pages expose data-lang="tr" and load Turkish overlays where applicable', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  let taxonomyCount = 0;
  let recordsCount = 0;
  let i18nCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    for (const tag of (html.match(/<script\b[^>]*>/gi) || [])) {
      assert.ok(!(tag.includes('src/') && !/\ssrc="src\//.test(tag)), `${file} has malformed script tag: ${tag}`);
      assert.ok(!/\ssrc=[^"']/.test(tag), `${file} has unquoted script src attribute: ${tag}`);
    }
    if (/\ssrc="src\/i18n\.js(?:\?[^"]*)?"/.test(html)) i18nCount += 1;
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="tr"/, `${file} missing data-lang="tr" button`);
    }
    if (/src="src\/taxonomy\.js/.test(html)) {
      taxonomyCount += 1;
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="taxonomy"/, `${file} loads taxonomy.js without lang-loader.js taxonomy loader`);
    }
    if (file !== "admin.html" && /src="src\/records-data\.js/.test(html)) {
      recordsCount += 1;
      assert.match(html, /src="src\/lang-loader\.js[^>]*data-load="records"/, `${file} loads records-data.js without lang-loader.js records loader`);
    }
    assert.doesNotMatch(html, /src="src\/(?:taxonomy|records)-tr\.js/, `${file} should rely on lang-loader.js instead of eager static tr overlays`);
  }
  assert.equal(i18nCount, 19, 'Expected 19 HTML pages with valid src="src/i18n.js..." tags');
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with language switchers');
  assert.equal(taxonomyCount, 19, 'Expected 19 HTML pages with dynamic taxonomy loader');
  assert.equal(recordsCount, taxonomyCount, 'Every non-admin page loading records-data.js must use dynamic records loader');
  const langLoader = read('src/lang-loader.js');
  assert.match(langLoader, /"tr"/, 'lang-loader.js must register tr overlay');

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-tr="/g) || []).length, 10, 'assistant.html must expose 10 Turkish nav labels');
  assert.equal((assistantHtml.match(/data-prompt-tr="/g) || []).length, 3, 'assistant.html must expose 3 Turkish suggestion prompts');
});

test('SEO config, schema helper, og:locale map, build-seo.mjs, sitemap.xml, and robots.txt include Turkish (tr)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js', 'src/records-tr.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /tr:\s*"tr_TR"/, 'src/seo.js must map tr -> tr_TR for og:locale');

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /"tr"/, 'scripts/build-seo.mjs must include tr');

  const sampleSchema = win.FUNCTIVO_RECORD_SCHEMA.build(
    { id: 'javascript-language', type: 'definition', title: 'جافاسكريبت', titleEn: 'JavaScript', summary: 'لغة', summaryEn: 'Lang', primaryUrl: 'https://developer.mozilla.org/' },
    'tr',
    'https://knowledge.functivo.com/record.html?type=definition&id=javascript-language&lang=tr'
  );
  assert.equal(sampleSchema.inLanguage, 'tr');
  assert.equal(sampleSchema.mainEntity?.name, win.FUNCTIVO_RECORDS_TR.byId['javascript-language'].title);

  const sitemap = read('sitemap.xml');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  assert.ok(locCount >= 664, `sitemap locCount (${locCount}) must preserve baseline`);
  assert.equal((sitemap.match(/hreflang="tr"/g) || []).length, locCount);
  assert.equal((sitemap.match(/lang=tr/g) || []).length, locCount);

  const robots = read('robots.txt');
  assert.match(robots, /Sitemap:\s*https:\/\/knowledge\.functivo\.com\/sitemap\.xml/);
});

test('Client search module supports Turkish queries including yapay zeka (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=tr' } },
    document: { documentElement: { lang: 'tr' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'tr', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-tr.js', 'src/records-tr.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  const searchSrc = read('src/phase9-search.js');
  assert.match(searchSrc, /RECORDS_TR/, 'phase9-search.js must load RECORDS_TR');
  assert.match(searchSrc, /TAX_TR/, 'phase9-search.js must load TAX_TR');

  const hits = searchApi.search('yapay zeka', { language: 'tr', limit: 10 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Turkish search for yapay zeka should return results');
});
