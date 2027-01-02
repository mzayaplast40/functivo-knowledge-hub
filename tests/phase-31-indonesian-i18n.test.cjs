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

function assertCleanIndonesian(value, label) {
  const s = String(value ?? '').trim();
  assert.ok(s.length > 0, `${label} must not be empty`);
  assert.doesNotMatch(s, ARABIC_RE, `${label} must not contain Arabic: ${s}`);
  assert.doesNotMatch(s, BENGALI_RE, `${label} must not contain Bengali: ${s}`);
  assert.doesNotMatch(s, DEVANAGARI_RE, `${label} must not contain Devanagari: ${s}`);
  assert.doesNotMatch(s, CJK_RE, `${label} must not contain CJK/Hangul: ${s}`);
  assert.doesNotMatch(s, CYRILLIC_RE, `${label} must not contain Cyrillic: ${s}`);
}

test('Indonesian UI dictionary has 100% key coverage (201 keys), ltr direction, and clean Bahasa Indonesia', () => {
  const win = loadWindow(['src/i18n.js']);
  const { ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id } = win.FUNCTIVO_I18N;
  assert.ok(id, 'FUNCTIVO_I18N.id must exist');
  assert.equal(id.langName, 'Bahasa Indonesia');
  assert.equal(id.direction, 'ltr');
  assert.equal(tr.langName, 'Türkçe', 'Turkish langName must remain Türkçe');

  const arKeys = Object.keys(ar).sort();
  assert.equal(arKeys.length, 201);
  for (const [code, dict] of Object.entries({ en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id })) {
    assert.deepEqual(Object.keys(dict).sort(), arKeys, `${code} keys must match ar keys`);
  }

  for (const key of arKeys) {
    assertCleanIndonesian(id[key], `id.${key}`);
  }
});

test('All 13 categories, 3 latest, 6 trending, 14 searchRecords, 52 topics, and 7 policy sections have Indonesian translations', () => {
  const win = loadWindow(['src/data.js', 'src/taxonomy.js', 'src/taxonomy-id.js']);
  const categories = win.FUNCTIVO_DATA.categories;
  assert.equal(categories.length, 13);
  for (const cat of categories) {
    for (const field of ['nameId', 'descriptionId', 'visualLabelId', 'sampleId', 'detailId']) {
      assertCleanIndonesian(cat[field], `Category ${cat.id}.${field}`);
    }
    assert.ok(Array.isArray(cat.topicsId) && cat.topicsId.length === cat.topics.length, `Category ${cat.id}.topicsId length mismatch`);
    for (const topicLabel of cat.topicsId) {
      assertCleanIndonesian(topicLabel, `Category ${cat.id}.topicsId`);
    }
  }

  for (const item of win.FUNCTIVO_DATA.latest) {
    assertCleanIndonesian(item.titleId, 'latest item titleId');
    assertCleanIndonesian(item.descId, 'latest item descId');
  }
  for (const item of win.FUNCTIVO_DATA.trending) {
    assertCleanIndonesian(item.labelId, 'trending item labelId');
  }
  for (const item of win.FUNCTIVO_DATA.searchRecords) {
    assertCleanIndonesian(item.titleId, 'searchRecord titleId');
  }

  const taxId = win.FUNCTIVO_TAXONOMY_ID;
  assert.ok(taxId && taxId.groups && taxId.byId, 'FUNCTIVO_TAXONOMY_ID overlay must exist');
  assert.equal(Object.keys(taxId.groups).length, 13, 'Expected 13 Indonesian taxonomy groups');
  for (const [groupEn, groupId] of Object.entries(taxId.groups)) {
    assertCleanIndonesian(groupId, `Taxonomy group ${groupEn}`);
  }

  const topics = win.FUNCTIVO_TAXONOMY.topics;
  assert.equal(topics.length, 52);
  for (const topic of topics) {
    const idEntry = taxId.byId[topic.id];
    assert.ok(idEntry, `Missing FUNCTIVO_TAXONOMY_ID.byId entry for ${topic.id}`);
    for (const field of ['title', 'summary', 'group', 'content']) {
      assertCleanIndonesian(idEntry[field], `Topic ${topic.id}.${field}`);
    }
  }

  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, loadWindow(["src/site-config.js"]).FUNCTIVO_SITE_CONFIG.supportedLocales.length || 16, `Policy section ${section} must exist in all 15 locales including id`);
  }
});

test('All 10 device encyclopedia sections, 39 Phase 04 entries, and software release notes have Indonesian translations', () => {
  const win = loadWindow(['src/device-encyclopedia-data.js']);
  const sections = win.FUNCTIVO_DEVICE_SECTIONS || [];
  assert.equal(sections.length, 10);
  for (const sec of sections) {
    assertCleanIndonesian(sec.titleId, `Device section ${sec.id}.titleId`);
    assertCleanIndonesian(sec.summaryId, `Device section ${sec.id}.summaryId`);
    assert.ok(Array.isArray(sec.categoriesId) && sec.categoriesId.length === sec.categories.length, `Device section ${sec.id}.categoriesId length mismatch`);
    for (const catLabel of sec.categoriesId) {
      assertCleanIndonesian(catLabel, `Device section ${sec.id}.categoriesId`);
    }
  }

  const p4i18n = read('src/phase4-i18n.js');
  const idMatches = p4i18n.match(/\bid:\s*\[/g) || [];
  assert.equal(idMatches.length, (p4i18n.match(/\bes:\s*\[/g) || []).length, "phase4-i18n.js locale entry count must match es baseline");

  const releaseNotesSrc = read('src/software-release-notes.js');
  assert.match(releaseNotesSrc, /,id:\s*\{/, 'software-release-notes.js must contain id dictionary');
});

test('All 18 language-switcher HTML pages expose data-lang="id" and smart loader routes ?lang=id safely', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let switcherCount = 0;
  let i18nCount = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (/\ssrc="src\/i18n\.js(?:\?[^"]*)?"/.test(html)) i18nCount += 1;
    if (html.includes('data-lang="en"')) {
      switcherCount += 1;
      assert.match(html, /data-lang="id"/, `${file} missing data-lang="id" button`);
    }
    assert.doesNotMatch(html, /src="src\/(?:taxonomy|records)-id\.js/, `${file} should rely on lang-loader.js instead of eager static id overlays`);
  }
  assert.equal(i18nCount, 19, 'Expected 19 HTML pages with valid src="src/i18n.js..." tags');
  assert.equal(switcherCount, 18, 'Expected 18 HTML pages with 15-language switchers');

  const writtenTags = [];
  const loaderCtx = {
    window: { location: { search: '?lang=id', href: 'https://knowledge.functivo.com/?lang=id' } },
    document: { readyState: 'loading', write: (tag) => writtenTags.push(tag), addEventListener: () => {} },
    URL,
    URLSearchParams,
  };
  loaderCtx.document.currentScript = { getAttribute: (name) => (name === 'data-load' ? 'taxonomy' : null) };
  vm.runInNewContext(read('src/lang-loader.js'), loaderCtx, { filename: 'src/lang-loader.js' });
  assert.equal(writtenTags.length, 1);
  assert.match(writtenTags[0], /src\/taxonomy-id\.js\?v=/);

  const recordsTags = [];
  loaderCtx.document.write = (tag) => recordsTags.push(tag);
  loaderCtx.document.currentScript = { getAttribute: (name) => (name === 'data-load' ? 'records' : null) };
  vm.runInNewContext(read('src/lang-loader.js'), loaderCtx, { filename: 'src/lang-loader.js' });
  assert.equal(recordsTags.length, 1, 'Phase 2 loader must eagerly request src/records-id.js');
  assert.match(recordsTags[0], /src\/records-id\.js\?v=/);

  const assistantHtml = read('assistant.html');
  assert.equal((assistantHtml.match(/data-label-id="/g) || []).length, 10, 'assistant.html must expose 10 Indonesian nav labels');
  assert.equal((assistantHtml.match(/data-prompt-id="/g) || []).length, 3, 'assistant.html must expose 3 Indonesian suggestion prompts');
});

test('Site config, seo.js, record-schema.js, and og-image.mjs include Indonesian (id)', () => {
  const win = loadWindow(['src/site-config.js', 'src/record-schema.js']);
  assert.deepEqual([...win.FUNCTIVO_SITE_CONFIG.supportedLocales], ["ar","en","es","fr","de","pt","it","ru","zh","ja","ko","hi","bn","tr","id","ur"]);

  const seoJs = read('src/seo.js');
  assert.match(seoJs, /id:\s*"id_ID"/, 'src/seo.js must map id -> id_ID for og:locale');

  const ogJs = read('server/og-image.mjs');
  assert.match(ogJs, /\bid:\s*\{/, 'server/og-image.mjs must include id OG image copy');
});

test('Client search module supports Indonesian queries including kecerdasan buatan (phase9-search.js)', () => {
  const ctx = {
    window: { location: { search: '?lang=id' } },
    document: { documentElement: { lang: 'id' }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => 'id', setItem: () => {} },
    URLSearchParams,
    console,
  };
  for (const file of ['src/i18n.js', 'src/data.js', 'src/taxonomy.js', 'src/taxonomy-id.js', 'src/phase9-search.js']) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  const searchApi = ctx.window.FUNCTIVO_SEARCH;
  assert.ok(searchApi && typeof searchApi.search === 'function', 'FUNCTIVO_SEARCH.search must exist');

  const searchSrc = read('src/phase9-search.js');
  assert.match(searchSrc, /TAX_ID/, 'phase9-search.js must load TAX_ID');

  const hits = searchApi.search('kecerdasan buatan', { language: 'id', limit: 10 });
  assert.ok(Array.isArray(hits) && hits.length > 0, 'Indonesian search for kecerdasan buatan should return results');
  for (const hit of hits) {
    assertCleanIndonesian(hit.displayTitle, `search hit displayTitle for ${hit.id}`);
    assertCleanIndonesian(hit.displaySummary, `search hit displaySummary for ${hit.id}`);
  }
});
