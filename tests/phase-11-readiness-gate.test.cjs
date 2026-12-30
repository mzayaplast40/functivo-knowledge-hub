const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { collectReadiness, normalizeOrigin } = require('../scripts/check-phase11-readiness.cjs');

const root = path.resolve(__dirname, '..');

test('readiness gate reports unresolved owner inputs without inventing values', () => {
  const report = collectReadiness({ origin: '' });
  assert.equal(report.launchReady, false);
  assert.equal(report.productionDeploymentPermitted, false);
  const vm = require('node:vm');
  const siteCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'src/site-config.js'), 'utf8'), siteCtx);
  assert.deepEqual(report.configuredLocales, [...siteCtx.window.FUNCTIVO_SITE_CONFIG.supportedLocales]);
  assert.equal(report.origin, 'https://knowledge.functivo.com');
  assert.ok(report.reviewRequired.includes('site-origin'));
  assert.ok(report.blockers.includes('original-locale-source'));
  assert.ok(report.blockers.includes('twelve-locale-implementation'));
  assert.ok(report.blockers.includes('legal-owner-contact'));
  assert.ok(report.blockers.includes('advertising-cmp'));
  assert.ok(report.blockers.includes('publisher-authorization'));
  assert.ok(report.blockers.includes('staging-verification'));
  assert.equal(report.analyticsDefaultOff, true);
  assert.equal(report.advertisingCodePresent, false);
});

test('a syntactically valid public HTTPS origin requires ownership and deployment review', () => {
  const report = collectReadiness({ origin: 'https://knowledge.functivo-site.com' });
  assert.equal(report.origin, 'https://knowledge.functivo-site.com');
  assert.equal(report.checks.find((item) => item.id === 'site-origin').status, 'review');
  assert.match(report.checks.find((item) => item.id === 'site-origin').detail, /ownership, DNS, TLS certificate/i);
  assert.equal(report.launchReady, false);
  assert.equal(report.productionDeploymentPermitted, false);
  assert.ok(report.blockers.length > 0);
});

test('reserved, local, private, IP, insecure and path-bearing origins are rejected', () => {
  for (const value of [
    'http://knowledge.example-site.tld',
    'https://localhost:8080',
    'https://project.local',
    'https://project.internal',
    'https://project.example',
    'https://project.test',
    'https://project.invalid',
    'https://knowledge.example.org',
    'https://sub.knowledge.example.com',
    'https://example.com',
    'https://example.net',
    'https://example.edu',
    'https://192.168.1.20',
    'https://127.0.0.1',
    'https://10.0.0.8',
    'https://[::1]',
    'https://knowledge.functivo-site.com/path',
    'https://user:pass@knowledge.example-site.tld',
    'https://singlelabel',
    'https://bad_host.example-site.tld'
  ]) {
    assert.equal(normalizeOrigin(value).valid, false, value);
  }
});

test('public DNS hostname with optional HTTPS port is normalized safely', () => {
  const result = normalizeOrigin('https://www.functivo-site.com:8443/');
  assert.equal(result.valid, true);
  assert.equal(result.value, 'https://www.functivo-site.com:8443');
  assert.equal(result.verificationRequired, true);
});

test('production readiness check is read-only and does not write a sitemap or domain config', () => {
  const configPath = path.join(root, 'src/site-config.js');
  const sitemapPath = path.join(root, 'sitemap.xml');
  const robotsPath = path.join(root, 'robots.txt');
  const before = fs.readFileSync(configPath, 'utf8');
  const sitemapBefore = fs.existsSync(sitemapPath);
  const robotsBefore = fs.existsSync(robotsPath);
  collectReadiness({ origin: 'https://knowledge.functivo-site.com' });
  assert.equal(fs.readFileSync(configPath, 'utf8'), before);
  assert.equal(fs.existsSync(sitemapPath), sitemapBefore);
  assert.equal(fs.existsSync(robotsPath), robotsBefore);
});

test('SEO build rejects reserved example domains before creating production files', () => {
  const configPath = path.join(root, 'src/site-config.js');
  const sitemapPath = path.join(root, 'sitemap.xml');
  const robotsPath = path.join(root, 'robots.txt');
  const before = fs.readFileSync(configPath, 'utf8');
  const sitemapExisted = fs.existsSync(sitemapPath);
  const robotsExisted = fs.existsSync(robotsPath);
  const result = spawnSync(process.execPath, [path.join(root, 'scripts/build-seo.mjs'), '--origin=https://knowledge.example.org'], {
    cwd: root,
    encoding: 'utf8',
    timeout: 10000
  });

  assert.equal(result.status, 2, result.stderr || result.stdout);
  assert.match(result.stderr, /reserved example or test domains/i);
  assert.equal(fs.readFileSync(configPath, 'utf8'), before);
  assert.equal(fs.existsSync(sitemapPath), sitemapExisted);
  assert.equal(fs.existsSync(robotsPath), robotsExisted);
});

console.log('PASS: launch gate rejects reserved/private origins and SEO build is read-only on invalid origins.');
