const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

test('sitemap.xml contains 769 unique canonical URLs with lastmod, changefreq, priority, and hreflang', () => {
  const xml = read('sitemap.xml');
  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  assert.equal(urlBlocks.length, 769, 'Expected 769 canonical URL blocks in sitemap.xml');

  const seen = new Set();
  const validFreq = new Set(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']);
  let recordCount = 0;
  let categoryCount = 0;
  let topicCount = 0;

  for (const block of urlBlocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    const changefreq = block.match(/<changefreq>([^<]+)<\/changefreq>/)?.[1];
    const priority = block.match(/<priority>([^<]+)<\/priority>/)?.[1];

    assert.ok(loc && loc.startsWith('https://functivo.com/hub/'), `Invalid loc: ${loc}`);
    assert.ok(!seen.has(loc), `Duplicate loc in sitemap.xml: ${loc}`);
    seen.add(loc);

    assert.match(lastmod || '', /^\d{4}-\d{2}-\d{2}$/, `Invalid lastmod for ${loc}: ${lastmod}`);
    assert.ok(validFreq.has(changefreq), `Invalid changefreq for ${loc}: ${changefreq}`);
    const p = Number(priority);
    assert.ok(Number.isFinite(p) && p >= 0 && p <= 1, `Invalid priority for ${loc}: ${priority}`);

    assert.match(block, /hreflang="ar"/, `Missing ar hreflang for ${loc}`);
    assert.match(block, /hreflang="en"/, `Missing en hreflang for ${loc}`);
    assert.match(block, /hreflang="es"/, `Missing es hreflang for ${loc}`);
    assert.match(block, /hreflang="fr"/, `Missing fr hreflang for ${loc}`);
    assert.match(block, /hreflang="de"/, `Missing de hreflang for ${loc}`);
    assert.match(block, /hreflang="x-default"/, `Missing x-default hreflang for ${loc}`);

    if (loc.includes('/record.html?')) recordCount += 1;
    if (loc.includes('/category.html?')) categoryCount += 1;
    if (loc.includes('/topic.html?')) topicCount += 1;
  }

  assert.equal(categoryCount, 13, 'All 13 categories must appear in sitemap.xml');
  assert.equal(topicCount, 52, 'All 52 topics must appear in sitemap.xml');
  assert.equal(recordCount, 620, 'All 620 published records must appear in sitemap.xml');
});

test('robots.txt allows public pages, blocks internal/admin paths, and links sitemap.xml', () => {
  const robots = read('robots.txt');
  assert.match(robots, /^User-agent:\s*\*/m);
  assert.match(robots, /^Allow:\s*\/hub\/$/m);
  for (const blocked of ['/hub/api/', '/hub/server/', '/hub/admin.html', '/hub/assistant-admin.html', '/hub/cms.html', '/hub/account.html', '/hub/profile.html']) {
    assert.ok(robots.includes(`Disallow: ${blocked}`), `robots.txt missing Disallow: ${blocked}`);
  }
  for (const noindexPage of ['/hub/search.html', '/hub/saved.html', '/hub/my-updates.html']) {
    assert.ok(!robots.includes(`Disallow: ${noindexPage}`), `robots.txt should keep ${noindexPage} crawlable so search engines read noindex`);
  }
  assert.match(robots, /^Sitemap:\s*https:\/\/functivo\.com\/hub\/sitemap\.xml$/m);
});

test('core HTML pages expose unique titles, descriptions, OpenGraph, Twitter cards, and WebSite SearchAction schema', () => {
  const pages = ['index.html', 'catalog.html', 'record.html', 'category.html', 'topic.html', 'search.html'];
  const titles = new Set();
  for (const file of pages) {
    const html = read(file);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1]?.trim();
    assert.ok(title && title.length >= 10, `${file} missing descriptive <title>`);
    assert.ok(!titles.has(title), `${file} has duplicate <title>: ${title}`);
    titles.add(title);
    assert.ok(desc && desc.length >= 40, `${file} missing descriptive meta description`);
    assert.match(html, /property="og:site_name"\s+content="Functivo Knowledge Hub"/, `${file} missing og:site_name`);
    assert.match(html, /property="og:locale"\s+content="ar_AR"/, `${file} missing og:locale`);
    assert.match(html, /property="og:image"\s+content="https:\/\/functivo\.com\/hub\/assets\/og-cover\.svg"/, `${file} missing og:image`);
    assert.match(html, /name="twitter:card"\s+content="summary_large_image"/, `${file} should use summary_large_image`);
    assert.match(html, /name="twitter:image"\s+content="https:\/\/functivo\.com\/hub\/assets\/og-cover\.svg"/, `${file} missing twitter:image`);
  }

  const indexHtml = read('index.html');
  assert.match(indexHtml, /<link\s+rel="canonical"\s+href="https:\/\/functivo\.com\/hub\/"/);
  const indexSchemaRaw = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  const indexSchema = JSON.parse(indexSchemaRaw);
  assert.equal(indexSchema['@type'], 'WebSite');
  assert.equal(indexSchema.url, 'https://functivo.com/hub/');
  assert.equal(indexSchema.potentialAction?.['@type'], 'SearchAction');
  assert.match(indexSchema.potentialAction?.target?.urlTemplate || '', /\/hub\/search\.html\?q=\{search_term_string\}/);

  assert.match(read('catalog.html'), /<link\s+rel="canonical"\s+href="https:\/\/functivo\.com\/hub\/catalog\.html"/);
  assert.match(read('search.html'), /name="robots"\s+content="noindex,follow"/);
});

test('dynamic SEO helpers emit og:site_name, og:locale, BreadcrumbList, CollectionPage, and type-aware record schemas', () => {
  const seoJs = read('src/seo.js');
  assert.match(seoJs, /addMeta\("og:site_name",\s*"Functivo Knowledge Hub"/);
  assert.match(seoJs, /addMeta\("og:locale"/);

  const pagesJs = read('src/pages.js');
  assert.match(pagesJs, /"@type":"BreadcrumbList"/);
  assert.match(pagesJs, /breadcrumbSchema/);
  assert.match(pagesJs, /"CollectionPage"/);

  const ctx = { window: {} };
  vm.runInNewContext(read('src/record-schema.js'), ctx);
  const builder = ctx.window.FUNCTIVO_RECORD_SCHEMA.build;
  const cases = [
    [{ id: 't1', type: 'definition', title: 'اختبار', titleEn: 'Test', summary: 'ملخص', summaryEn: 'Summary', primaryUrl: 'https://example.org/term' }, 'DefinedTerm'],
    [{ id: 'c1', type: 'company', title: 'شركة', titleEn: 'Company', summary: 'ملخص', summaryEn: 'Summary', primaryUrl: 'https://example.org/co' }, 'Organization'],
    [{ id: 'b1', type: 'brand', title: 'علامة', titleEn: 'Brand', summary: 'ملخص', summaryEn: 'Summary', primaryUrl: 'https://example.org/brand' }, 'Brand'],
    [{ id: 'd1', type: 'device', title: 'جهاز', titleEn: 'Device', summary: 'ملخص', summaryEn: 'Summary', primaryUrl: 'https://example.org/device' }, 'Product']
  ];
  for (const [rec, expectedType] of cases) {
    const schema = builder(rec, 'ar', `https://knowledge.functivo.com/record.html?type=${rec.type}&id=${rec.id}`);
    assert.equal(schema.mainEntity?.['@type'], expectedType);
  }
});

test('local server serves /sitemap.xml and /robots.txt and blocks private records JSON', async () => {
  const [sitemapRes, robotsRes, privateRes] = await Promise.all([
    fetch('http://127.0.0.1:3000/sitemap.xml'),
    fetch('http://127.0.0.1:3000/robots.txt'),
    fetch('http://127.0.0.1:3000/server/private/records-data.json')
  ]);
  assert.equal(sitemapRes.status, 200);
  assert.match(sitemapRes.headers.get('content-type') || '', /application\/xml/);
  assert.equal(robotsRes.status, 200);
  assert.match(robotsRes.headers.get('content-type') || '', /text\/plain/);
  assert.equal(privateRes.status, 404);
});
