const test = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

function browserData(files) {
  const context = { window: {} };
  for (const file of files) {
    vm.runInNewContext(read(file), context, { filename: file });
  }
  return context.window;
}

// This build must expose only the two verified locales until the original Functivo source is supplied.
{
  const app = browserData(['src/i18n.js', 'src/site-config.js']);
  const locales = Object.keys(app.FUNCTIVO_I18N).sort();
  assert.deepEqual(locales, ['ar', 'de', 'en', 'es', 'fr', 'it']);
  assert.deepEqual([...app.FUNCTIVO_SITE_CONFIG.supportedLocales].sort(), locales);
  assert.equal(app.FUNCTIVO_SITE_CONFIG.defaultLocale, 'ar');

  const arabicKeys = Object.keys(app.FUNCTIVO_I18N.ar).sort();
  const englishKeys = Object.keys(app.FUNCTIVO_I18N.en).sort();
  const spanishKeys = Object.keys(app.FUNCTIVO_I18N.es).sort();
  const frenchKeys = Object.keys(app.FUNCTIVO_I18N.fr).sort();
  const germanKeys = Object.keys(app.FUNCTIVO_I18N.de).sort();
  const italianKeys = Object.keys(app.FUNCTIVO_I18N.it).sort();
  assert.deepEqual(englishKeys, arabicKeys, 'Arabic and English UI dictionaries must have identical key coverage');
  assert.deepEqual(spanishKeys, arabicKeys, 'Arabic and Spanish UI dictionaries must have identical key coverage');
  assert.deepEqual(frenchKeys, arabicKeys, 'Arabic and French UI dictionaries must have identical key coverage');
  assert.deepEqual(germanKeys, arabicKeys, 'Arabic and German UI dictionaries must have identical key coverage');
  assert.deepEqual(italianKeys, arabicKeys, 'Arabic and Italian UI dictionaries must have identical key coverage');
  for (const locale of locales) {
    for (const [key, value] of Object.entries(app.FUNCTIVO_I18N[locale])) {
      assert.equal(typeof value, 'string', `${locale}.${key} must be a string`);
      assert.ok(value.trim(), `${locale}.${key} must not be empty`);
    }
  }
  assert.equal(arabicKeys.length, 150, 'Current UI translation baseline changed; review coverage before updating this assertion');
}

// Verify actual data translations rather than treating a visible language switch as completed localization.
{
  const app = browserData([
    'src/data.js',
    'src/taxonomy.js',
    'src/phase4-data.js',
    'src/os-updates-data.js',
    'src/software-release-notes-data.js'
  ]);
  const categories = app.FUNCTIVO_DATA.categories;
  const topics = app.FUNCTIVO_TAXONOMY.topics;
  assert.equal(categories.length, 13);
  assert.equal(topics.length, 52);

  for (const category of categories) {
    for (const field of ['name', 'en', 'description', 'descriptionEn', 'detail', 'detailEn', 'sample', 'sampleEn', 'visualLabel', 'visualLabelEn']) {
      assert.ok(String(category[field] || '').trim(), `Category ${category.id} is missing ${field}`);
    }
    assert.equal(category.topics.length, category.topicsEn.length, `Category ${category.id} topic labels are not paired`);
  }

  for (const topic of topics) {
    for (const field of ['title', 'titleEn', 'summary', 'summaryEn', 'content', 'contentEn']) {
      assert.ok(String(topic[field] || '').trim(), `Topic ${topic.id} is missing ${field}`);
    }
  }

  const phase4 = app.FUNCTIVO_PHASE4;
  const requiredFields = {
    software: ['title', 'titleEn', 'summary', 'summaryEn'],
    operatingSystems: ['title', 'titleEn', 'summary', 'summaryEn'],
    drivers: ['title', 'titleEn', 'summary', 'summaryEn'],
    osUpdates: ['title', 'titleEn', 'summary', 'summaryEn']
  };
  for (const [group, fields] of Object.entries(requiredFields)) {
    assert.ok(Array.isArray(phase4[group]), `Missing ${group} data`);
    for (const item of phase4[group]) {
      for (const field of fields) assert.ok(String(item[field] || '').trim(), `${group}.${item.id} is missing ${field}`);
    }
  }

  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.equal(privateRecords.length, 545);
  for (const record of privateRecords) {
    for (const field of ['title', 'titleEn', 'summary', 'summaryEn', 'description', 'descriptionEn']) {
      assert.ok(String(record[field] || '').trim(), `Record ${record.id} is missing ${field}`);
    }
    assert.ok(record.fields.length > 0, `Record ${record.id} has no structured fields`);
    for (const field of record.fields) {
      for (const key of ['label', 'labelEn', 'value', 'valueEn']) {
        assert.ok(String(field[key] || '').trim(), `Record ${record.id} field is missing ${key}`);
      }
    }
    assert.ok(record.sections.length > 0, `Record ${record.id} has no explanatory sections`);
    for (const section of record.sections) {
      for (const key of ['title', 'titleEn', 'body', 'bodyEn']) {
        assert.ok(String(section[key] || '').trim(), `Record ${record.id} section is missing ${key}`);
      }
    }
  }

  const statusCounts = privateRecords.reduce((counts, record) => {
    const status = record.contentStatus || 'Unspecified';
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, {});
  assert.equal(statusCounts.Published, 545);
  assert.equal(statusCounts['In Review'] || 0, 0);
  assert.equal(statusCounts.Unspecified || 0, 0);
}

// All indexable content pages must share the runtime SEO bootstrap; utility and preview pages must be noindex.
{
  const indexablePages = [
    'index.html', 'catalog.html', 'devices.html', 'category.html', 'topic.html', 'record.html',
    'software.html', 'software-release-notes.html', 'drivers.html', 'operating-systems.html',
    'os-updates.html', 'policies.html'
  ];
  for (const file of indexablePages) {
    const html = read(file);
    assert.match(html, /src\/site-config\.js/, `${file} must load the real-origin configuration`);
    assert.match(html, /src\/seo\.js/, `${file} must load the canonical/hreflang/metadata bootstrap`);
    assert.match(html, /<title>\s*[^<]+<\/title>/i, `${file} must have a title`);
    assert.match(html, /<meta[^>]+name=["']description["'][^>]+content=["'][^"']{20,}["']/i, `${file} must have a useful description`);
  }

  const noindexPages = [
    'account.html', 'admin.html', 'assistant-admin.html', 'assistant.html', 'cms.html',
    'community-preview.html', 'knowledge-explorer.html', 'my-updates.html', 'profile.html',
    'saved.html', 'search.html', 'technical-update-center.html', 'card-showcase.html'
  ];
  for (const file of noindexPages) {
    assert.match(read(file), /<meta[^>]+name=["']robots["'][^>]+noindex/i, `${file} must declare noindex`);
  }
  assert.equal(fs.existsSync(path.join(root, 'sitemap.xml')), true, 'Generated sitemap.xml must exist for https://knowledge.functivo.com');
  assert.equal(fs.existsSync(path.join(root, 'robots.txt')), true, 'Generated robots.txt must exist for https://knowledge.functivo.com');
  assert.match(read('robots.txt'), /Sitemap:\s*https:\/\/knowledge\.functivo\.com\/sitemap\.xml/);
}

// Policy pages are bilingual; the analytics preference is not represented as an advertising CMP.
{
  const policies = read('src/policies.js');
  for (const section of ['about', 'privacy', 'cookies', 'terms', 'copyright', 'sources', 'contact']) {
    const matches = policies.match(new RegExp(`\\[\\"${section}\\"`, 'g')) || [];
    assert.equal(matches.length, 6, `Policy section ${section} must exist in Arabic, English, Spanish, French, German, and Italian`);
  }
  assert.match(policies, /mailto:support@functivo\.com/);
  assert.match(policies, /support@functivo\.com/);
  assert.match(policies, /لا يعني انعدام الاحتفاظ لدى المزود/, 'Arabic privacy text must accurately explain the limits of store=false');
  assert.match(policies, /مجاميع يومية.*90 يومًا/, 'Arabic privacy policy must disclose analytics aggregation and retention');
  assert.match(policies, /daily aggregates.*90 days/i, 'English privacy policy must disclose analytics aggregation and retention');

  const analytics = read('src/analytics.js');
  assert.match(analytics, /privacy-consent-v1/);
  assert.match(analytics, /data-consent-action="allow"/);
  assert.match(analytics, /data-consent-action="essential"/);
  assert.match(analytics, /analyticsEnabled/);
  assert.match(analytics, /privacy-consent-data-use/);
  assert.match(analytics, /no more than 90 days/i);
  assert.match(analytics, /لا تتجاوز 90 يومًا/);
  assert.match(read('.env.example'), /ANALYTICS_ENABLED=false/);

  assert.equal(fs.existsSync(path.join(root, 'ads.txt')), false, 'A real ads.txt requires an authorized publisher line');
  assert.match(read('ads.txt.example'), /real publisher authorization/i);
  for (const file of fs.readdirSync(root).filter((entry) => entry.endsWith('.html'))) {
    const html = read(file);
    assert.doesNotMatch(html, /adsbygoogle|ca-pub-\d+|google_ad_client/i, `Ad code must remain disabled in ${file}`);
  }
}

console.log('PASS: bilingual coverage, record translation fields, page-level SEO, legal-policy parity, privacy consent boundaries and disabled advertising.');


test('analytics data stays aggregated, strips query parameters, excludes raw text/IP and caps retention at 90 days', async () => {
  const { createAnalyticsStore } = await import(pathToFileURL(path.join(root, 'server/analytics-store.mjs')).href);
  const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-analytics-privacy-'));
  const aggregateFile = path.join(temporaryDirectory, 'analytics-aggregate.json');
  let clock = new Date('2026-12-18T12:00:00.000Z');

  try {
    const store = createAnalyticsStore({
      file: aggregateFile,
      maxDays: 120,
      now: () => new Date(clock)
    });

    for (let index = 0; index < 91; index += 1) {
      const isLatestDay = index === 90;
      store.record({
        eventType: isLatestDay ? 'search_submit' : 'page_view',
        route: isLatestDay ? '/search.html?q=private-search-term&token=secret' : '/index.html',
        locale: 'en',
        queryLength: isLatestDay ? 18 : undefined,
        resultCount: isLatestDay ? 4 : undefined,
        filtersUsed: isLatestDay,
        topResultKind: isLatestDay ? 'topic' : undefined,
        topResultCategory: isLatestDay ? 'science' : undefined,
        query: 'private-search-term',
        ipAddress: '203.0.113.42'
      });
      clock.setUTCDate(clock.getUTCDate() + 1);
    }

    const saved = JSON.parse(fs.readFileSync(aggregateFile, 'utf8'));
    assert.equal(store.retentionDays, 90);
    assert.equal(saved.retentionDays, 90);
    assert.equal(saved.days.length, 90);
    assert.equal(saved.days.at(-1).routes['/search.html'], 1);
    assert.equal(saved.days.at(-1).searches.queryLength.short, 1);
    assert.equal(saved.days.at(-1).resultCategories.science, 1);

    const serialized = JSON.stringify(saved);
    assert.doesNotMatch(serialized, /private-search-term/);
    assert.doesNotMatch(serialized, /203\.0\.113\.42/);
    assert.doesNotMatch(serialized, /token=secret/);
  } finally {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});
