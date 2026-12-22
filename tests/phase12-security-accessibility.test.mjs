import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApplication, loadConfig } from '../server/server.mjs';
import { createRateLimiter, getApiRatePolicy } from '../server/rate-limiter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlFiles = fs.readdirSync(ROOT).filter((name) => name.endsWith('.html')).sort();

function temporaryDirectory() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-phase12-'));
}

async function withServer(callback) {
  const temp = temporaryDirectory();
  const config = loadConfig({ HOST: '127.0.0.1', PORT: '0', NODE_ENV: 'test' }, ROOT);
  const { server } = createApplication({
    projectRoot: ROOT,
    config,
    usageFile: path.join(temp, 'assistant-usage.json'),
    settingsFile: path.join(temp, 'assistant-settings.json'),
    analyticsFile: path.join(temp, 'analytics-aggregate.json')
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await callback({ baseUrl, server });
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

test('shared limiter uses fixed windows and exposes bounded remaining capacity', () => {
  let now = 1000;
  const limiter = createRateLimiter({ maxEntries: 100, clock: () => now });
  assert.deepEqual(limiter.take('client-a', 2, 60000), {
    allowed: true, limit: 2, remaining: 1, retryAfter: 0, resetAfter: 60
  });
  assert.equal(limiter.take('client-a', 2, 60000).allowed, true);
  const denied = limiter.take('client-a', 2, 60000);
  assert.equal(denied.allowed, false);
  assert.equal(denied.remaining, 0);
  assert.equal(denied.retryAfter, 60);
  now += 60001;
  assert.equal(limiter.take('client-a', 2, 60000).allowed, true);
});

test('shared limiter bounds stored client keys and validates policy inputs', () => {
  let now = 1000;
  const limiter = createRateLimiter({ maxEntries: 100, clock: () => now });
  for (let index = 0; index < 150; index += 1) limiter.take(`client-${index}`, 3, 60000);
  assert.ok(limiter.size <= 100);
  assert.throws(() => limiter.take('', 3, 60000), /key/i);
  assert.throws(() => limiter.take('client', 0, 60000), /limit/i);
  now += 60001;
  assert.equal(limiter.take('fresh-client', 1, 60000).allowed, true);
});

test('API policies apply stricter centralized limits to sensitive write routes', () => {
  assert.deepEqual(getApiRatePolicy('/api/auth/login', 'POST'), { scope: 'auth:write', limit: 10, windowMs: 60000 });
  assert.deepEqual(getApiRatePolicy('/api/assistant', 'POST'), { scope: 'assistant:request', limit: 6, windowMs: 60000 });
  assert.deepEqual(getApiRatePolicy('/api/analytics/event', 'POST'), { scope: 'analytics:event', limit: 60, windowMs: 60000 });
  assert.deepEqual(getApiRatePolicy('/api/cms/items', 'PATCH'), { scope: 'platform:write', limit: 20, windowMs: 60000 });
});

test('all root pages provide a working keyboard skip link and a focusable main target', () => {
  assert.equal(htmlFiles.length, 25);
  for (const filename of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT, filename), 'utf8');
    assert.match(html, /<html\b[^>]*\blang=["'][^"']+["']/i, `${filename}: language`);
    assert.match(html, /<meta\b[^>]*name=["']viewport["']/i, `${filename}: viewport`);
    assert.match(html, /<title>[^<]+<\/title>/i, `${filename}: title`);
    assert.match(html, /<link\b[^>]*href=["']src\/accessibility\.css["']/i, `${filename}: shared accessibility stylesheet`);
    const skip = html.match(/<a\b[^>]*class=["']fkh-skip-link["'][^>]*href=["']#([^"']+)["'][^>]*>/i);
    assert.ok(skip, `${filename}: skip link`);
    const target = new RegExp(`<main\\b(?=[^>]*\\bid=["']${skip[1]}["'])(?=[^>]*\\btabindex=["']-1["'])[^>]*>`, 'i');
    assert.match(html, target, `${filename}: skip link target`);
  }
});

test('root HTML images have explicit alternative text', () => {
  for (const filename of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT, filename), 'utf8');
    for (const match of html.matchAll(/<img\b([^>]*)>/gi)) {
      assert.match(match[1], /\balt\s*=/i, `${filename}: image has alt text`);
    }
  }
});

test('accessibility stylesheet preserves visible focus and reduced-motion preferences', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/accessibility.css'), 'utf8');
  assert.match(css, /\.fkh-skip-link:focus/);
  assert.match(css, /\.fkh-skip-link:focus-visible[\s\S]*?outline:\s*3px solid/);
  assert.match(css, /main\[id\]:focus[\s\S]*?outline:\s*3px solid/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('HTTP responses use hardened headers and the health endpoint reveals no configuration secrets', async () => {
  await withServer(async ({ baseUrl, server }) => {
    assert.equal(server.headersTimeout, 15000);
    assert.equal(server.keepAliveTimeout, 5000);
    assert.equal(server.maxRequestsPerSocket, 100);
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('x-frame-options'), 'DENY');
    assert.equal(response.headers.get('cross-origin-opener-policy'), 'same-origin');
    assert.equal(response.headers.get('x-permitted-cross-domain-policies'), 'none');
    assert.match(response.headers.get('content-security-policy') || '', /frame-src 'none'/);
    assert.match(response.headers.get('content-security-policy') || '', /object-src 'none'/);
    assert.equal(response.headers.get('strict-transport-security'), null, 'HSTS is set at the verified TLS edge, not on local HTTP.');
    assert.deepEqual(await response.json(), { ok: true, status: 'healthy' });
  });
});

test('central API rate limiting returns 429 and Retry-After without trusting forwarded IP headers', async () => {
  await withServer(async ({ baseUrl }) => {
    let last;
    for (let index = 0; index < 125; index += 1) {
      last = await fetch(`${baseUrl}/api/health`, {
        headers: { 'x-forwarded-for': `198.51.100.${(index % 200) + 1}` }
      });
      if (last.status === 429) break;
    }
    assert.equal(last.status, 429);
    assert.ok(Number(last.headers.get('retry-after')) >= 1);
    assert.equal((await last.json()).code, 'RATE_LIMITED');
  });
});

test('admin and CMS search/filter controls expose translated accessible labels', () => {
  const requiredLabels = {
    'admin.html': ['typeFilter', 'statusFilter', 'linkStatusFilter'],
    'cms.html': ['contentSearch', 'contentStatus', 'teamSearch']
  };
  for (const [filename, ids] of Object.entries(requiredLabels)) {
    const html = fs.readFileSync(path.join(ROOT, filename), 'utf8');
    for (const id of ids) {
      const label = new RegExp(`<label\\b(?=[^>]*\\bfor=[\"']${id}[\"'])(?=[^>]*class=[\"'][^\"']*fkh-visually-hidden)[^>]*>[\\s\\S]*?</label>`, 'i');
      assert.match(html, label, `${filename}: accessible label for ${id}`);
    }
  }
  const css = fs.readFileSync(path.join(ROOT, 'src/accessibility.css'), 'utf8');
  assert.match(css, /\.fkh-visually-hidden[\s\S]*?clip-path:\s*inset\(50%\)/);
  const cms = fs.readFileSync(path.join(ROOT, 'src/cms.js'), 'utf8');
  for (const key of ['contentSearchLabel', 'contentStatusLabel', 'teamSearchLabel']) {
    assert.ok(cms.includes(`${key}:`), `CMS translation key ${key}`);
  }
});
