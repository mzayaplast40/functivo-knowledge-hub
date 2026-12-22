import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAnalyticsStore } from '../server/analytics-store.mjs';
import { createApplication } from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ADMIN_TOKEN = 'a'.repeat(48);
const TEST_CONFIG = overrides => ({
  host: '127.0.0.1', port: 0, assistantEnabled: false, provider: 'openai', apiKey: '', model: 'gpt-6-luna',
  requestsPerMinute: 8, requestsPerDay: 40, tokenBudgetPerDay: 25000, globalRequestsPerDay: 100, requestTimeoutMs: 5000,
  adminToken: ADMIN_TOKEN, allowedKinds: ['category', 'topic', 'record', 'phase4'], analyticsEnabled: false, knowledgeGraphEnabled: false,
  ...overrides
});

async function withServer(config, callback) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-analytics-'));
  await fs.cp(path.join(ROOT, 'src'), path.join(directory, 'src'), { recursive: true });
  await fs.cp(path.join(ROOT, 'server'), path.join(directory, 'server'), { recursive: true });
  const runtime = path.join(directory, '.runtime');
  const { server } = createApplication({
    projectRoot: directory,
    config: TEST_CONFIG(config),
    usageFile: path.join(runtime, 'usage.json'),
    settingsFile: path.join(runtime, 'settings.json'),
    analyticsFile: path.join(runtime, 'analytics.json')
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try { await callback({ baseUrl, runtime }); }
  finally { await new Promise(resolve => server.close(resolve)); await fs.rm(directory, { recursive: true, force: true }); }
}

test('analytics aggregate stores counters only and never raw query text or IP addresses', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-analytics-store-'));
  const file = path.join(directory, 'aggregate.json');
  try {
    const store = createAnalyticsStore({ file, now: () => new Date('2026-12-16T00:00:00.000Z') });
    assert.equal(store.record({ eventType: 'search_submit', route: '/search.html?q=secret', locale: 'en', query: 'my private medical query', ip: '203.0.113.77', queryLength: 38, resultCount: 0, filtersUsed: true }), true);
    assert.equal(store.record({ eventType: 'script_injection', route: '/', locale: 'ar' }), false);
    const stored = await fs.readFile(file, 'utf8');
    assert.equal(stored.includes('my private medical query'), false);
    assert.equal(stored.includes('203.0.113.77'), false);
    assert.equal(stored.includes('secret'), false);
    const summary = store.snapshot(30);
    assert.equal(summary.routes['/search.html'], 1, 'analytics route aggregation should retain the real page extension');
    assert.equal(summary.searches, 1);
    assert.equal(summary.zeroResultSearches, 1);
    assert.equal(summary.filteredSearches, 1);
    assert.equal(summary.locales.en, 1);
  } finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test('analytics endpoints stay disabled by default and do not write usage files', async () => {
  await withServer({ analyticsEnabled: false }, async ({ baseUrl, runtime }) => {
    const status = await fetch(`${baseUrl}/api/analytics/status`);
    assert.equal(status.status, 200);
    assert.equal((await status.json()).enabled, false);
    const event = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ eventType: 'page_view', route: '/', locale: 'ar' })
    });
    assert.equal(event.status, 204);
    await assert.rejects(fs.access(path.join(runtime, 'analytics.json')));
  });
});

test('enabled analytics accept privacy-safe events and protect aggregate admin summaries', async () => {
  await withServer({ analyticsEnabled: true }, async ({ baseUrl, runtime }) => {
    const forbidden = await fetch(`${baseUrl}/api/analytics/admin/summary`);
    assert.equal(forbidden.status, 401);
    const event = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: baseUrl },
      body: JSON.stringify({ eventType: 'search_submit', route: '/search.html?q=hidden', locale: 'ar', query: 'private query that must never persist', queryLength: 45, resultCount: 0, filtersUsed: true })
    });
    assert.equal(event.status, 202);
    const opened = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: baseUrl },
      body: JSON.stringify({ eventType: 'search_result_open', route: '/record.html', locale: 'en', resultKind: 'record', resultCategory: 'definitions' })
    });
    assert.equal(opened.status, 202);
    const summaryResponse = await fetch(`${baseUrl}/api/analytics/admin/summary`, { headers: { authorization: `Bearer ${ADMIN_TOKEN}` } });
    assert.equal(summaryResponse.status, 200);
    const payload = await summaryResponse.json();
    assert.equal(payload.enabled, true);
    assert.equal(payload.summary.searches, 1);
    assert.equal(payload.summary.zeroResultSearches, 1);
    assert.equal(payload.summary.resultOpens, 1);
    assert.equal(payload.summary.routes['/search.html'], 1, 'analytics must store the actual page path, without query parameters');
    assert.equal(payload.summary.routes['/record.html'], 1);
    assert.equal(payload.privacy.rawQueriesStored, false);
    assert.equal(payload.privacy.ipAddressesStored, false);
    const saved = await fs.readFile(path.join(runtime, 'analytics.json'), 'utf8');
    assert.equal(saved.includes('private query that must never persist'), false);
    assert.equal(saved.includes('hidden'), false);
    assert.equal(saved.includes('/search.html'), true);
    assert.equal(saved.includes('/record.html'), true);
  });
});

test('analytics rejects cross-origin writes and unsupported event types', async () => {
  await withServer({ analyticsEnabled: true }, async ({ baseUrl }) => {
    const crossOrigin = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://attacker.invalid' },
      body: JSON.stringify({ eventType: 'page_view', route: '/', locale: 'ar' })
    });
    assert.equal(crossOrigin.status, 403);
    const invalid = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: baseUrl },
      body: JSON.stringify({ eventType: 'email_capture', route: '/', locale: 'ar' })
    });
    assert.equal(invalid.status, 400);
    const traversal = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: baseUrl },
      body: JSON.stringify({ eventType: 'page_view', route: '/../private', locale: 'ar' })
    });
    assert.equal(traversal.status, 400);
  });
});
