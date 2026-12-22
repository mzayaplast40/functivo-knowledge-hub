import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { fileURLToPath } from 'node:url';
import { createApplication, loadConfig } from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEST_USER = {
  id: '11111111-2222-4333-8444-555555555555',
  email: 'member@example.com',
  email_confirmed_at: '2026-12-13T18:00:00Z'
};

async function availablePort() {
  const probe = net.createServer();
  await new Promise((resolve, reject) => {
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', resolve);
  });
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

function makeProviderFetch({ confirmationRequired = false } = {}) {
  const calls = [];
  const fetchImpl = async (input, options = {}) => {
    const url = new URL(String(input));
    calls.push({ url: url.toString(), method: options.method || 'GET', headers: options.headers || {}, body: options.body ? JSON.parse(options.body) : null });
    if (url.pathname === '/rest/v1/rpc/fkh_auth_schema_ready') return Response.json(true, { status: 200 });
    if (url.pathname === '/auth/v1/signup') {
      if (confirmationRequired) return Response.json({ user: TEST_USER }, { status: 200 });
      return Response.json({ user: TEST_USER, access_token: 'access-token-test', refresh_token: 'refresh-token-test', expires_in: 3600 }, { status: 200 });
    }
    if (url.pathname === '/auth/v1/token' && url.searchParams.get('grant_type') === 'password') {
      return Response.json({ user: TEST_USER, access_token: 'access-token-login', refresh_token: 'refresh-token-login', expires_in: 3600 }, { status: 200 });
    }
    if (url.pathname === '/auth/v1/token' && url.searchParams.get('grant_type') === 'refresh_token') {
      return Response.json({ user: TEST_USER, access_token: 'access-token-refreshed', refresh_token: 'refresh-token-rotated', expires_in: 3600 }, { status: 200 });
    }
    if (url.pathname === '/auth/v1/user') return Response.json(TEST_USER, { status: 200 });
    if (url.pathname === '/auth/v1/logout') return new Response(null, { status: 204 });
    if (url.pathname === '/rest/v1/fkh_user_profiles') {
      return Response.json([{ id: TEST_USER.id, display_name: 'Functivo Member', username: null, account_status: 'active' }], { status: 200 });
    }
    if (url.pathname === '/rest/v1/fkh_user_roles') return Response.json([{ role: 'member' }], { status: 200 });
    throw new Error(`Unexpected Supabase request: ${url.toString()}`);
  };
  fetchImpl.calls = calls;
  return fetchImpl;
}

async function withAuthServer(callback, { authEnabled = true, providerFetch = makeProviderFetch() } = {}) {
  const port = await availablePort();
  const config = {
    host: '127.0.0.1', port,
    assistantEnabled: false, provider: 'openai', apiKey: '', model: 'test-model',
    requestsPerMinute: 6, requestsPerDay: 60, tokenBudgetPerDay: 120000,
    globalRequestsPerDay: 500, requestTimeoutMs: 5000, adminToken: '',
    allowedKinds: ['category', 'topic', 'record', 'phase4'],
    communityEnabled: false, communityAuthProvider: 'none', communityDatabaseUrl: '',
    authEnabled,
    supabaseUrl: 'https://functivo-test.supabase.co',
    supabasePublishableKey: 'sb_publishable_test_key_123456',
    authCsrfSecret: 'test-csrf-secret-with-more-than-32-bytes-123456',
    authAppOrigin: `http://127.0.0.1:${port}`,
    authCookieSecure: false,
    nodeEnv: 'test'
  };
  const runtimeDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'functivo-phase11a-'));
  const { server } = createApplication({
    projectRoot: ROOT,
    config,
    fetchImpl: providerFetch,
    usageFile: path.join(runtimeDir, 'usage.json'),
    settingsFile: path.join(runtimeDir, 'settings.json')
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  try { await callback(`http://127.0.0.1:${port}`, providerFetch); }
  finally {
    await new Promise((resolve) => server.close(resolve));
    await fs.promises.rm(runtimeDir, { recursive: true, force: true });
  }
}

async function csrfFor(baseUrl) {
  const response = await fetch(`${baseUrl}/api/auth/csrf`);
  const payload = await response.json();
  const setCookie = response.headers.get('set-cookie') || '';
  const cookiePair = setCookie.split(';')[0];
  return { token: payload.csrfToken, cookie: cookiePair, response };
}

const originHeaders = (baseUrl) => ({ origin: baseUrl });

test('Phase 11-A auth is opt-in and exposes no secret configuration', async () => {
  const config = loadConfig({}, ROOT);
  assert.equal(config.authEnabled, false);
  assert.equal(config.supabaseUrl, '');
  assert.equal(config.supabasePublishableKey, '');
  await withAuthServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/auth/status`);
    const payload = await response.json();
    assert.equal(payload.enabled, false);
    assert.ok(payload.missingRequirements.includes('AUTH_ENABLED'));
    assert.equal(JSON.stringify(payload).includes('test-csrf-secret'), false);
  }, { authEnabled: false });
});

test('CSRF token is signed and mutations reject foreign origins', async () => {
  await withAuthServer(async (baseUrl) => {
    const csrf = await csrfFor(baseUrl);
    assert.equal(csrf.response.status, 200);
    assert.match(csrf.cookie, /^functivo_csrf=/);
    assert.match(csrf.response.headers.get('set-cookie'), /SameSite=Strict/);

    const rejected = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { ...originHeaders('https://evil.example'), cookie: csrf.cookie, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'member@example.com', password: 'secret-pass-123' })
    });
    assert.equal(rejected.status, 403);
    assert.equal((await rejected.json()).code, 'AUTH_ORIGIN_REJECTED');
  });
});

test('signup keeps Supabase session tokens in HttpOnly cookies and never returns them to the browser script', async () => {
  const providerFetch = makeProviderFetch();
  await withAuthServer(async (baseUrl) => {
    const csrf = await csrfFor(baseUrl);
    const response = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { ...originHeaders(baseUrl), cookie: csrf.cookie, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: JSON.stringify({ displayName: 'Functivo Member', email: 'member@example.com', password: 'strong-password-123' })
    });
    assert.equal(response.status, 201);
    const payload = await response.json();
    assert.equal(payload.ok, true);
    assert.equal(JSON.stringify(payload).includes('access-token-test'), false);
    const cookies = response.headers.get('set-cookie') || '';
    assert.match(cookies, /functivo_access=/);
    assert.match(cookies, /functivo_refresh=/);
    assert.match(cookies, /HttpOnly/);
    assert.doesNotMatch(cookies, /Secure/); // Local HTTP test only.
    const signupCall = providerFetch.calls.find((call) => call.url.endsWith('/auth/v1/signup'));
    assert.ok(signupCall);
    assert.equal(signupCall.body.data.display_name, 'Functivo Member');
  }, { providerFetch });
});

test('email confirmation flow returns a neutral confirmation message without creating a browser session', async () => {
  const providerFetch = makeProviderFetch({ confirmationRequired: true });
  await withAuthServer(async (baseUrl) => {
    const csrf = await csrfFor(baseUrl);
    const response = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { ...originHeaders(baseUrl), cookie: csrf.cookie, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: JSON.stringify({ displayName: 'Functivo Member', email: 'member@example.com', password: 'strong-password-123' })
    });
    assert.equal(response.status, 202);
    assert.equal((await response.json()).confirmationRequired, true);
    assert.equal(response.headers.get('set-cookie'), null);
  }, { providerFetch });
});

test('login, /me profile lookup and logout use the authenticated Supabase identity', async () => {
  const providerFetch = makeProviderFetch();
  await withAuthServer(async (baseUrl) => {
    const csrf = await csrfFor(baseUrl);
    const login = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { ...originHeaders(baseUrl), cookie: csrf.cookie, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'member@example.com', password: 'strong-password-123' })
    });
    assert.equal(login.status, 200);
    const sessionCookies = login.headers.get('set-cookie') || '';
    assert.match(sessionCookies, /functivo_access=/);
    assert.match(sessionCookies, /functivo_refresh=/);
    assert.match(sessionCookies, /HttpOnly/);
    const authCookies = `${csrf.cookie}; ${sessionCookies.split(/, (?=functivo_refresh=)/).join('; ')}`;

    const me = await fetch(`${baseUrl}/api/auth/me`, { headers: { cookie: authCookies } });
    assert.equal(me.status, 200);
    const mePayload = await me.json();
    assert.equal(mePayload.authenticated, true);
    assert.equal(mePayload.user.email, TEST_USER.email);
    assert.equal(mePayload.user.displayName, 'Functivo Member');
    assert.deepEqual(mePayload.user.roles, ['member']);

    const logout = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { ...originHeaders(baseUrl), cookie: authCookies, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: '{}'
    });
    assert.equal(logout.status, 200);
    assert.match(logout.headers.get('set-cookie') || '', /Max-Age=0/);
    assert.ok(providerFetch.calls.some((call) => call.url.includes('/auth/v1/logout?scope=local')));
  }, { providerFetch });
});

test('signup rejects invalid inputs before calling Supabase', async () => {
  const providerFetch = makeProviderFetch();
  await withAuthServer(async (baseUrl) => {
    const csrf = await csrfFor(baseUrl);
    const response = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { ...originHeaders(baseUrl), cookie: csrf.cookie, 'x-csrf-token': csrf.token, 'content-type': 'application/json' },
      body: JSON.stringify({ displayName: 'X', email: 'not-an-email', password: 'short' })
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).code, 'AUTH_INVALID_INPUT');
    assert.equal(providerFetch.calls.some((call) => call.url.endsWith('/auth/v1/signup')), false);
  }, { providerFetch });
});

test('community routes remain closed even when account authentication is configured', async () => {
  await withAuthServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/community/comments`);
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, 'COMMUNITY_PRELAUNCH');
  });
});

test('Phase 11-A migration uses RLS, prevents client role writes and keeps private helper schema unexposed', () => {
  const migration = fs.readFileSync(path.join(ROOT, 'supabase/migrations/20261213000000_functivo_knowledge_identity_security.sql'), 'utf8');
  for (const item of ['fkh_user_profiles', 'fkh_user_roles', 'fkh_audit_log', 'fkh_on_auth_user_created']) assert.match(migration, new RegExp(item));
  assert.match(migration, /enable row level security/i);
  assert.match(migration, /revoke all on public\.fkh_user_roles from anon, authenticated/i);
  assert.match(migration, /grant select on public\.fkh_user_roles to authenticated/i);
  assert.match(migration, /security definer[\s\S]*set search_path = ''/i);
  assert.match(migration, /insert into public\.fkh_user_roles \(user_id, role\)[\s\S]*'member'/i);
  assert.match(migration, /fkh_auth_schema_ready/);
  assert.doesNotMatch(migration, /grant\s+(insert|update|delete|all)[\s\S]{0,100}fkh_user_roles\s+to\s+authenticated/i);
});

test('community preview offers a separate account page and clearly keeps interactions closed', () => {
  const html = fs.readFileSync(path.join(ROOT, 'community-preview.html'), 'utf8');
  const script = fs.readFileSync(path.join(ROOT, 'src/community-preview.js'), 'utf8');
  assert.match(html, /href="account\.html"/);
  assert.match(script, /الحسابات مستقلة عن المشاركة/);
  assert.match(script, /Community preview/);
  assert.match(script, /تعليقات أو إعجابات أو تقييمات أو بلاغات/);
});

test('concurrent account reads share one rotating Supabase refresh operation', async () => {
  const baseFetch = makeProviderFetch();
  let refreshCalls = 0;
  const providerFetch = async (input, options = {}) => {
    const url = new URL(String(input));
    if (url.pathname === '/auth/v1/user' && options.headers?.authorization === 'Bearer expired-access') {
      return Response.json({ message: 'expired' }, { status: 401 });
    }
    if (url.pathname === '/auth/v1/token' && url.searchParams.get('grant_type') === 'refresh_token') {
      refreshCalls += 1;
      await new Promise((resolve) => setTimeout(resolve, 25));
      return Response.json({ user: TEST_USER, access_token: 'access-token-rotated', refresh_token: 'refresh-token-rotated', expires_in: 3600 }, { status: 200 });
    }
    return baseFetch(input, options);
  };
  await withAuthServer(async (baseUrl) => {
    const cookieHeader = 'functivo_access=expired-access; functivo_refresh=refresh-token-shared';
    const responses = await Promise.all([
      fetch(`${baseUrl}/api/auth/me`, { headers: { cookie: cookieHeader } }),
      fetch(`${baseUrl}/api/auth/me`, { headers: { cookie: cookieHeader } })
    ]);
    assert.deepEqual(responses.map((response) => response.status), [200, 200]);
    const payloads = await Promise.all(responses.map((response) => response.json()));
    assert.ok(payloads.every((payload) => payload.authenticated === true));
    assert.equal(refreshCalls, 1);
  }, { providerFetch });
});


test('account portal is noindex, bilingual, and loads only its dedicated account scripts', () => {
  const html = fs.readFileSync(path.join(ROOT, 'account.html'), 'utf8');
  assert.match(html, /name="robots" content="noindex,nofollow,noarchive"/);
  assert.match(html, /href="src\/account\.css"/);
  assert.match(html, /src="src\/account\.js"/);
  assert.match(html, /data-account-lang="ar"/);
  assert.match(html, /data-account-lang="en"/);
  assert.doesNotMatch(html, /phase9-search\.(?:css|js)/);
});

test('profile page is noindex and uses the authenticated, server-enforced profile API', () => {
  const html = fs.readFileSync(new URL('../profile.html', import.meta.url), 'utf8');
  const script = fs.readFileSync(new URL('../src/profile.js', import.meta.url), 'utf8');
  assert.match(html, /noindex,nofollow,noarchive/);
  assert.match(html, /src\/profile\.js/);
  assert.match(script, /api\/auth\/me/);
  assert.match(script, /api\/community\/profile\/me/);
  assert.match(script, /x-csrf-token/);
  assert.match(script, /allowMentions/);
});
