import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApplication, loadConfig } from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEST_CONFIG = (overrides = {}) => ({
  host: '127.0.0.1', port: 0,
  assistantEnabled: false, provider: 'openai', apiKey: '', model: 'test-model',
  requestsPerMinute: 6, requestsPerDay: 60, tokenBudgetPerDay: 120000,
  globalRequestsPerDay: 500, requestTimeoutMs: 5000, adminToken: '',
  allowedKinds: ['category', 'topic', 'record', 'phase4'],
  communityEnabled: false, communityAuthProvider: 'none', communityDatabaseUrl: '',
  ...overrides
});

async function withServer(config, callback) {
  const directory = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'functivo-phase11-'));
  const { server } = createApplication({
    projectRoot: ROOT,
    config,
    usageFile: path.join(directory, 'usage.json'),
    settingsFile: path.join(directory, 'settings.json')
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const url = `http://127.0.0.1:${server.address().port}`;
  try { await callback(url); }
  finally {
    await new Promise(resolve => server.close(resolve));
    await fs.promises.rm(directory, { recursive: true, force: true });
  }
}

test('community remains disabled by default even if deployment variables are absent', () => {
  const config = loadConfig({}, ROOT);
  assert.equal(config.communityEnabled, false);
  assert.equal(config.communityAuthProvider, 'none');
  assert.equal(config.communityDatabaseUrl, '');
});

test('community status exposes launch blockers without returning credentials or connection strings', async () => {
  const secrets = {
    communityEnabled: true,
    communityAuthProvider: 'oidc-provider-name',
    communityDatabaseUrl: 'postgres://member:very-private-password@database.example/community'
  };
  await withServer(TEST_CONFIG(secrets), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/community/status`);
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.state, 'prelaunch');
    assert.equal(payload.requestedEnabled, true);
    assert.equal(payload.enabled, false);
    assert.equal(payload.launchBlocked, true);
    assert.equal(payload.prerequisites.authProviderConfigured, true);
    assert.equal(payload.prerequisites.databaseConfigured, true);
    assert.equal(payload.prerequisites.identityMigrationReady, false);
    assert.equal(payload.prerequisites.authenticationAdapterIntegrated, false);
    assert.equal(payload.prerequisites.persistentStorageReady, false);
    assert.equal(payload.prerequisites.persistentCommunityStorageIntegrated, false);
    assert.equal(payload.prerequisites.roleAuthorizationIntegrated, false);
    assert.equal(payload.prerequisites.moderationWorkflowIntegrated, false);
    assert.ok(Object.values(payload.features).every(value => value === false));
    const serialized = JSON.stringify(payload);
    assert.equal(serialized.includes('very-private-password'), false);
    assert.equal(serialized.includes('postgres://'), false);
    assert.equal(serialized.includes('oidc-provider-name'), false);
  });
});

test('all community write and read APIs fail closed before authentication and moderation are integrated', async () => {
  await withServer(TEST_CONFIG({ communityEnabled: true, communityAuthProvider: 'oidc', communityDatabaseUrl: 'postgres://configured-but-not-connected' }), async (baseUrl) => {
    const endpoints = [
      '/api/community/comments', '/api/community/reactions', '/api/community/ratings',
      '/api/community/reports', '/api/community/profiles', '/api/community/moderation'
    ];
    for (const endpoint of endpoints) {
      for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
        const response = await fetch(`${baseUrl}${endpoint}`, {
          method,
          headers: method === 'GET' ? {} : { 'content-type': 'application/json' },
          body: method === 'GET' ? undefined : JSON.stringify({ body: 'Should never be stored' })
        });
        assert.equal(response.status, 503, `${method} ${endpoint} must remain closed`);
        assert.equal(response.headers.get('retry-after'), '3600');
        const payload = await response.json();
        assert.equal(payload.code, 'COMMUNITY_PRELAUNCH');
        assert.equal(JSON.stringify(payload).includes('Should never be stored'), false);
      }
    }
  });
});

test('community preview clearly labels every input as disabled and does not invent member content', () => {
  const html = fs.readFileSync(path.join(ROOT, 'community-preview.html'), 'utf8');
  assert.match(html, /noindex,nofollow,noarchive/);
  assert.match(html, /disabled/);
  assert.match(html, /لا توجد تعليقات تجريبية أو حسابات وهمية/);
  assert.match(html, /لا توجد مشاركات حقيقية بعد/);
  assert.match(html, /community-preview\.js/);
  assert.match(html, /community-admin-preview/);
  assert.match(html, /roleModerator/);
  assert.match(html, /phase8\.js/);
  assert.doesNotMatch(html, /data-comment-submit|data-reaction-action|data-report-submit/);
});

test('topic and record pages load the gated pre-launch community notice without changing local data contracts', () => {
  for (const file of ['topic.html', 'record.html']) {
    const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    assert.match(html, /src\/community\.css/);
    assert.match(html, /src\/phase11-community\.js/);
  }
  const script = fs.readFileSync(path.join(ROOT, 'src/phase11-community.js'), 'utf8');
  assert.match(script, /api\/community\/status/);
  assert.match(script, /community-preview\.html/);
  assert.match(script, /MutationObserver/);
  assert.doesNotMatch(script, /localStorage\.setItem|fetch\([^)]*POST/);
});


test('serves the noindex community preview and its local assets while keeping deployment files private', async () => {
  await withServer(TEST_CONFIG(), async (baseUrl) => {
    const page = await fetch(`${baseUrl}/community-preview.html`);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /noindex,nofollow,noarchive/);
    assert.match(html, /community-admin-preview/);
    for (const asset of ['/src/community-preview.css', '/src/community-preview.js', '/src/community.css', '/src/phase11-community.js']) {
      const response = await fetch(`${baseUrl}${asset}`);
      assert.equal(response.status, 200, `${asset} must be served`);
    }
    const privateSource = await fetch(`${baseUrl}/server/server.mjs`);
    assert.equal(privateSource.status, 404);
    const environment = await fetch(`${baseUrl}/.env`);
    assert.equal(environment.status, 404);
  });
});

test('community schema is explicitly documented as design-only and covers identity, moderation and audit', () => {
  const sql = fs.readFileSync(path.join(ROOT, 'docs/database/PHASE-11-COMMUNITY-SCHEMA.sql'), 'utf8');
  for (const table of [
    'community_users', 'community_user_profiles', 'community_user_roles', 'community_sessions',
    'community_comments', 'community_comment_revisions', 'community_reactions', 'community_ratings',
    'community_reports', 'community_badges', 'community_user_badges', 'community_moderation_actions',
    'community_rate_limits', 'community_audit_events'
  ]) assert.match(sql, new RegExp(`CREATE TABLE IF NOT EXISTS ${table}`));
  assert.match(sql, /DESIGN-ONLY/);
  assert.match(sql, /session_token_hash/);
  assert.match(sql, /csrf_token_hash/);
  assert.match(sql, /pending_review/);
  assert.match(sql, /RAISE\(ABORT/);
});
