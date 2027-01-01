const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Phase 13 SEO readiness: site-config exposes hubOrigin, build-seo supports PUBLIC_SITE_ORIGIN, sitemap/robots/hreflang valid, no fake ads.txt', () => {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/site-config.js'), ctx);
  const cfg = ctx.window.FUNCTIVO_SITE_CONFIG;
  assert.equal(cfg.origin, 'https://functivo.com');
  assert.equal(cfg.hubOrigin, 'https://functivo.com/hub');
  assert.equal(cfg.basePath, '/hub');
  assert.equal(cfg.supportedLocales.length, 16);

  const buildSeo = read('scripts/build-seo.mjs');
  assert.match(buildSeo, /PUBLIC_SITE_ORIGIN/);
  assert.match(buildSeo, /https:\/\/functivo\.com/);
  assert.match(buildSeo, /hubOrigin/);

  const sitemap = read('sitemap.xml');
  const urlCount = (sitemap.match(/<loc>/g) || []).length;
  assert.ok(urlCount >= 743, `Expected >= 743 canonical URLs in sitemap.xml, found ${urlCount}`);
  assert.match(sitemap, /hreflang="x-default"/);

  const robots = read('robots.txt');
  assert.match(robots, /^Sitemap:\s*https:\/\/functivo\.com\/hub\/sitemap\.xml$/m);

  // ads.txt must not be fabricated without a verified Google publisher ID
  assert.equal(fs.existsSync(path.join(ROOT, 'ads.txt')), false);
  const adsExample = read('ads.txt.example');
  assert.doesNotMatch(adsExample, /pub-\d{10,}/);
});

test('Phase 13 safe source-update pipeline logs Needs Review proposals without auto-publishing or overwriting history', async () => {
  const mod = await import(pathToFileURL(path.join(ROOT, 'scripts/check-official-updates.mjs')).href);

  assert.equal(mod.validateOfficialUrl('https://api.github.com/repos/microsoft/vscode/releases/latest').valid, true);
  assert.equal(mod.validateOfficialUrl('http://api.github.com/repos/microsoft/vscode/releases/latest').valid, false);
  assert.equal(mod.validateOfficialUrl('https://127.0.0.1/feed').valid, false);

  assert.equal(mod.compareVersionStrings('26.13.0 LTS', '26.14.0'), 1);
  assert.equal(mod.compareVersionStrings('19.0 (as of 2026-12-31)', '19.0'), 0);

  const rssItem = mod.extractRssLatestItem('<rss><channel><item><title>PostgreSQL 19.1 Released!</title><link>https://www.postgresql.org/about/news/</link></item></channel></rss>');
  assert.equal(rssItem.title, 'PostgreSQL 19.1 Released!');

  const proposal = mod.evaluateFeedProposal({
    feed: mod.OFFICIAL_RELEASE_FEEDS.find((f) => f.recordId === 'software-postgresql'),
    recordedItem: { id: 'software-postgresql', version: '19.0 (as of 2026-12-31)' },
    payloadText: '<rss><channel><item><title>PostgreSQL 19.1 Released!</title></item></channel></rss>',
    detectedAt: '2026-12-30T17:00:00.000Z'
  });
  assert.ok(proposal);
  assert.equal(proposal.reviewStatus, 'Needs Review');
  assert.equal(proposal.autoPublish, false);
  assert.equal(proposal.overwriteHistorical, false);
  assert.equal(proposal.proposedVersion, '19.1');
  assert.equal(proposal.recordedVersion, '19.0 (as of 2026-12-31)');

  const tempOut = path.join(os.tmpdir(), `functivo-pending-${Date.now()}.json`);
  try {
    const manifest = await mod.runUpdateCheck({
      rootDir: ROOT,
      outputPath: tempOut,
      offline: true,
      dryRun: false,
      limit: 10
    });
    assert.equal(manifest.policy.autoPublish, false);
    assert.equal(manifest.policy.overwriteHistorical, false);
    assert.equal(manifest.policy.htmlScrapingAllowed, false);
    assert.equal(manifest.policy.humanReviewRequired, true);
    assert.ok(fs.existsSync(tempOut));
  } finally {
    fs.rmSync(tempOut, { force: true });
  }

  const pendingOnDisk = JSON.parse(read('server/private/pending-updates.json'));
  assert.equal(pendingOnDisk.policy.autoPublish, false);
  assert.equal(pendingOnDisk.policy.humanReviewRequired, true);

  const workflow = read('.github/workflows/source-check.yml');
  assert.match(workflow, /check-official-updates\.mjs/);
  assert.match(workflow, /server\/private\/pending-updates\.json/);
  assert.match(workflow, /contents:\s*read/);
});

test('Phase 13 documentation: ADSENSE-READINESS-REPORT.md, Arabic Windows guide in README.md, and CHANGELOG.md Phases 12A-13 exist', () => {
  const adsenseReport = read('docs/ADSENSE-READINESS-REPORT.md');
  assert.match(adsenseReport, /611/);
  assert.match(adsenseReport, /71/);
  assert.match(adsenseReport, /CMP/i);
  assert.match(adsenseReport, /TCF/i);
  assert.match(adsenseReport, /ads\.txt/i);
  assert.match(adsenseReport, /conceptual/i);

  const readme = read('README.md');
  assert.match(readme, /Windows/);
  assert.match(readme, /npm run lint/);
  assert.match(readme, /check-official-updates\.mjs/);
  assert.match(readme, /ADSENSE-READINESS-REPORT\.md/);

  const changelog = read('CHANGELOG.md');
  for (const phaseLabel of ['12A', '12B', '12C', 'المرحلة 13']) {
    assert.ok(changelog.includes(phaseLabel), `CHANGELOG.md missing ${phaseLabel}`);
  }
});
