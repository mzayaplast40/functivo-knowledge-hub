import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const ACCESS_COOKIE = 'functivo_access';
const REFRESH_COOKIE = 'functivo_refresh';
const CSRF_COOKIE = 'functivo_csrf';
const REFRESH_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
const AUTH_TIMEOUT_MS = 10000;

function parseCookies(header = '') {
  const cookies = new Map();
  for (const part of String(header).split(';')) {
    const separator = part.indexOf('=');
    if (separator < 1) continue;
    const name = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();
    if (!name) continue;
    try { cookies.set(name, decodeURIComponent(value)); }
    catch { cookies.set(name, ''); }
  }
  return cookies;
}

function safeEqual(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string' || !left || !right) return false;
  const a = Buffer.from(left, 'utf8');
  const b = Buffer.from(right, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

function normalizeOrigin(value) {
  try {
    const parsed = new URL(String(value || ''));
    if (!['http:', 'https:'].includes(parsed.protocol)) return '';
    if (parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) return '';
    return parsed.origin;
  } catch { return ''; }
}

function cookie(name, value, { secure, httpOnly = true, sameSite = 'Lax', maxAge } = {}) {
  const pieces = [`${name}=${encodeURIComponent(value)}`, 'Path=/', `SameSite=${sameSite}`];
  if (httpOnly) pieces.push('HttpOnly');
  if (secure) pieces.push('Secure');
  if (Number.isFinite(maxAge)) pieces.push(`Max-Age=${Math.max(0, Math.floor(maxAge))}`);
  return pieces.join('; ');
}

function publicUser(user) {
  if (!user || typeof user.id !== 'string') return null;
  return {
    id: user.id,
    email: typeof user.email === 'string' ? user.email : null,
    emailConfirmed: Boolean(user.email_confirmed_at || user.confirmed_at)
  };
}

function providerError(status, payload) {
  const error = new Error('Supabase authentication request failed.');
  error.providerStatus = status;
  error.providerCode = String(payload?.code || payload?.error_code || '').slice(0, 80);
  return error;
}

export function createSupabaseAuth({ config, fetchImpl = fetch } = {}) {
  const supabaseUrl = String(config?.supabaseUrl || '').replace(/\/+$/, '');
  const publishableKey = String(config?.supabasePublishableKey || '');
  const csrfSecret = String(config?.authCsrfSecret || '');
  const expectedOrigin = normalizeOrigin(config?.authAppOrigin);
  const secureCookies = config?.authCookieSecure !== false;
  const nodeEnv = String(config?.nodeEnv || process.env.NODE_ENV || '').toLowerCase();
  const validSupabaseUrl = (() => {
    try {
      const parsed = new URL(supabaseUrl);
      return parsed.protocol === 'https:' || (parsed.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsed.hostname));
    } catch { return false; }
  })();
  const configured = Boolean(
    config?.authEnabled === true && validSupabaseUrl && publishableKey.length >= 10 &&
    Buffer.byteLength(csrfSecret, 'utf8') >= 32 && expectedOrigin &&
    !(nodeEnv === 'production' && !secureCookies)
  );
  let schemaReadyCache = { checkedAt: 0, ready: false, unreachable: false };
  let schemaCheckInFlight = null;
  // Supabase rotates refresh tokens. Coalesce simultaneous refresh attempts for
  // the same browser cookie to avoid replaying a single-use refresh token.
  const refreshInFlight = new Map();

  async function checkSchemaReady(force = false) {
    if (!configured) return false;
    if (!force && Date.now() - schemaReadyCache.checkedAt < 15000) return schemaReadyCache.ready;
    if (schemaCheckInFlight) return schemaCheckInFlight;
    schemaCheckInFlight = (async () => {
      try {
        const { response, payload } = await callSupabase('/rest/v1/rpc/fkh_auth_schema_ready', {
          method: 'POST',
          body: {}
        });
        const ready = response.ok && payload === true;
        schemaReadyCache = { checkedAt: Date.now(), ready, unreachable: false };
        return ready;
      } catch {
        schemaReadyCache = { checkedAt: Date.now(), ready: false, unreachable: true };
        return false;
      } finally {
        schemaCheckInFlight = null;
      }
    })();
    return schemaCheckInFlight;
  }

  const csrfSignature = (nonce) => createHmac('sha256', csrfSecret).update(nonce).digest('base64url');
  const validCsrfToken = (token) => {
    if (typeof token !== 'string' || token.length > 200) return false;
    const separator = token.lastIndexOf('.');
    if (separator < 16) return false;
    const nonce = token.slice(0, separator);
    const signature = token.slice(separator + 1);
    return safeEqual(signature, csrfSignature(nonce));
  };

  async function callSupabase(endpoint, { method = 'GET', body, accessToken, timeoutMs = AUTH_TIMEOUT_MS } = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    const headers = {
      apikey: publishableKey,
      accept: 'application/json'
    };
    if (body !== undefined) headers['content-type'] = 'application/json';
    if (accessToken) headers.authorization = `Bearer ${accessToken}`;
    try {
      const response = await fetchImpl(`${supabaseUrl}${endpoint}`, {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal
      });
      const payload = response.status === 204 ? null : await response.json().catch(() => null);
      return { response, payload };
    } catch (cause) {
      const error = new Error('Supabase authentication service is unavailable.');
      error.code = 'AUTH_PROVIDER_UNAVAILABLE';
      error.statusCode = 503;
      error.cause = cause;
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  function sessionCookies(session) {
    const accessToken = typeof session?.access_token === 'string' ? session.access_token : '';
    const refreshToken = typeof session?.refresh_token === 'string' ? session.refresh_token : '';
    if (!accessToken || !refreshToken) return [];
    const accessAge = Math.min(3600, Math.max(60, Number(session.expires_in) || 3600));
    return [
      cookie(ACCESS_COOKIE, accessToken, { secure: secureCookies, httpOnly: true, sameSite: 'Lax', maxAge: accessAge }),
      cookie(REFRESH_COOKIE, refreshToken, { secure: secureCookies, httpOnly: true, sameSite: 'Lax', maxAge: REFRESH_COOKIE_MAX_AGE })
    ];
  }

  function clearSessionCookies() {
    return [
      cookie(ACCESS_COOKIE, '', { secure: secureCookies, httpOnly: true, sameSite: 'Lax', maxAge: 0 }),
      cookie(REFRESH_COOKIE, '', { secure: secureCookies, httpOnly: true, sameSite: 'Lax', maxAge: 0 })
    ];
  }

  function originIsAllowed(request) {
    const origin = normalizeOrigin(request?.headers?.origin);
    return Boolean(origin && expectedOrigin && safeEqual(origin, expectedOrigin));
  }

  function issueCsrf(request) {
    const existing = parseCookies(request?.headers?.cookie).get(CSRF_COOKIE) || '';
    const nonce = randomBytes(24).toString('base64url');
    const token = validCsrfToken(existing)
      ? existing
      : `${nonce}.${csrfSignature(nonce)}`;
    return {
      token,
      cookie: cookie(CSRF_COOKIE, token, { secure: secureCookies, httpOnly: false, sameSite: 'Strict', maxAge: 60 * 60 * 8 })
    };
  }

  function verifyCsrf(request) {
    const cookies = parseCookies(request?.headers?.cookie);
    const cookieToken = cookies.get(CSRF_COOKIE) || '';
    const headerToken = String(request?.headers?.['x-csrf-token'] || '');
    return validCsrfToken(cookieToken) && validCsrfToken(headerToken) && safeEqual(cookieToken, headerToken);
  }

  async function signUp({ email, password, displayName }) {
    const { response, payload } = await callSupabase('/auth/v1/signup', {
      method: 'POST',
      body: { email, password, data: { display_name: displayName } }
    });
    if (!response.ok) {
      const error = providerError(response.status, payload);
      error.statusCode = response.status === 429 ? 429 : 400;
      error.code = response.status === 429 ? 'AUTH_RATE_LIMITED' : 'AUTH_SIGNUP_REJECTED';
      throw error;
    }
    const session = payload?.access_token && payload?.refresh_token ? payload : payload?.session;
    return {
      confirmationRequired: !session?.access_token,
      cookies: sessionCookies(session),
      user: publicUser(payload?.user || session?.user)
    };
  }

  async function signIn({ email, password }) {
    const { response, payload } = await callSupabase('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: { email, password }
    });
    if (!response.ok) {
      const error = providerError(response.status, payload);
      error.statusCode = response.status === 429 ? 429 : 401;
      error.code = response.status === 429 ? 'AUTH_RATE_LIMITED' : 'AUTH_INVALID_CREDENTIALS';
      throw error;
    }
    const cookies = sessionCookies(payload);
    if (cookies.length !== 2 || !payload?.user?.id) {
      const error = new Error('The authentication provider did not return a complete session.');
      error.statusCode = 502;
      error.code = 'AUTH_SESSION_INVALID';
      throw error;
    }
    return { cookies, user: publicUser(payload.user) };
  }

  async function verifyAccessToken(accessToken) {
    const { response, payload } = await callSupabase('/auth/v1/user', { accessToken });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) return { valid: false };
      const error = providerError(response.status, payload);
      error.statusCode = 503;
      error.code = 'AUTH_PROVIDER_UNAVAILABLE';
      throw error;
    }
    const user = publicUser(payload);
    if (!user) return { valid: false };
    return { valid: true, user };
  }

  async function refreshSession(refreshToken) {
    if (refreshInFlight.has(refreshToken)) return refreshInFlight.get(refreshToken);
    const pending = (async () => {
      const { response, payload } = await callSupabase('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        body: { refresh_token: refreshToken }
      });
      if (!response.ok || !payload?.access_token || !payload?.refresh_token) return null;
      const verified = await verifyAccessToken(payload.access_token);
      if (!verified.valid) return null;
      return { user: verified.user, cookies: sessionCookies(payload), accessToken: payload.access_token };
    })();
    refreshInFlight.set(refreshToken, pending);
    try {
      return await pending;
    } finally {
      if (refreshInFlight.get(refreshToken) === pending) refreshInFlight.delete(refreshToken);
    }
  }

  async function resolveSession(request) {
    const cookies = parseCookies(request?.headers?.cookie);
    let accessToken = cookies.get(ACCESS_COOKIE) || '';
    const refreshToken = cookies.get(REFRESH_COOKIE) || '';
    if (!accessToken && !refreshToken) return { authenticated: false, cookies: [] };

    if (accessToken) {
      const verified = await verifyAccessToken(accessToken);
      if (verified.valid) return { authenticated: true, user: verified.user, accessToken, cookies: [] };
    }
    if (refreshToken) {
      const refreshed = await refreshSession(refreshToken);
      if (refreshed) return { authenticated: true, user: refreshed.user, accessToken: refreshed.accessToken, cookies: refreshed.cookies };
    }
    return { authenticated: false, cookies: clearSessionCookies() };
  }

  async function restSelect(table, params, accessToken) {
    const url = new URL(`${supabaseUrl}/rest/v1/${table}`);
    url.search = new URLSearchParams(params).toString();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), AUTH_TIMEOUT_MS);
    try {
      const response = await fetchImpl(url, {
        method: 'GET',
        headers: {
          apikey: publishableKey,
          authorization: `Bearer ${accessToken}`,
          accept: 'application/json'
        },
        signal: controller.signal
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !Array.isArray(payload)) {
        const error = new Error('The Functivo identity tables are not ready or cannot be read securely.');
        error.statusCode = response.status >= 500 ? 503 : 503;
        error.code = 'AUTH_SCHEMA_NOT_READY';
        throw error;
      }
      return payload;
    } catch (cause) {
      if (cause?.code === 'AUTH_SCHEMA_NOT_READY') throw cause;
      const error = new Error('Supabase database is unavailable.');
      error.statusCode = 503;
      error.code = 'AUTH_DATABASE_UNAVAILABLE';
      error.cause = cause;
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function getSessionContext(request) {
    const session = await resolveSession(request);
    if (!session.authenticated) return { authenticated: false, cookies: session.cookies, user: null, accessToken: '' };
    const userId = session.user.id;
    const [profiles, roleRows] = await Promise.all([
      restSelect('fkh_user_profiles', {
        select: 'id,display_name,username,account_status',
        id: `eq.${userId}`
      }, session.accessToken),
      restSelect('fkh_user_roles', {
        select: 'role',
        user_id: `eq.${userId}`
      }, session.accessToken)
    ]);
    const profile = profiles[0];
    const roles = [...new Set(roleRows.map((item) => String(item?.role || '')).filter(Boolean))].sort();
    if (!profile || roles.length === 0) {
      const error = new Error('Apply the Functivo Phase 11-A database migration before using account profiles.');
      error.statusCode = 503;
      error.code = 'AUTH_SCHEMA_NOT_READY';
      throw error;
    }
    if (profile.account_status !== 'active') {
      const error = new Error('This account is not currently active.');
      error.statusCode = 403;
      error.code = 'AUTH_ACCOUNT_INACTIVE';
      error.cookies = clearSessionCookies();
      throw error;
    }
    return {
      authenticated: true,
      cookies: session.cookies,
      accessToken: session.accessToken,
      user: {
        ...session.user,
        displayName: String(profile.display_name || ''),
        username: profile.username || null,
        accountStatus: profile.account_status,
        roles
      }
    };
  }

  async function getCurrentUser(request) {
    const context = await getSessionContext(request);
    return {
      authenticated: context.authenticated,
      cookies: context.cookies,
      user: context.user || null
    };
  }

  async function signOut(request) {
    const cookies = parseCookies(request?.headers?.cookie);
    const accessToken = cookies.get(ACCESS_COOKIE) || '';
    if (accessToken) {
      try {
        await callSupabase('/auth/v1/logout?scope=local', { method: 'POST', accessToken });
      } catch { /* local cookies are cleared even when remote revocation is unavailable */ }
    }
    return clearSessionCookies();
  }

  async function status() {
    const ready = await checkSchemaReady();
    return {
      enabled: ready,
      provider: ready ? 'supabase-auth' : null,
      database: ready ? 'supabase-postgresql' : null,
      secureCookies,
      emailPassword: true,
      confirmationManagedByProvider: true,
      serverSideSessionCookies: true,
      roleChecks: 'database-row-level-security',
      missingRequirements: [
        !(config?.authEnabled === true) ? 'AUTH_ENABLED' : null,
        !validSupabaseUrl ? 'SUPABASE_URL' : null,
        publishableKey.length < 10 ? 'SUPABASE_PUBLISHABLE_KEY' : null,
        Buffer.byteLength(csrfSecret, 'utf8') < 32 ? 'AUTH_CSRF_SECRET' : null,
        !expectedOrigin ? 'APP_ORIGIN' : null,
        nodeEnv === 'production' && !secureCookies ? 'AUTH_COOKIE_SECURE=true' : null,
        configured && !ready ? (schemaReadyCache.unreachable ? 'SUPABASE_CONNECTION' : 'PHASE_11A_MIGRATION') : null
      ].filter(Boolean)
    };
  }

  return Object.freeze({
    status,
    isConfigured: () => checkSchemaReady(),
    originIsAllowed,
    issueCsrf,
    verifyCsrf,
    signUp,
    signIn,
    signOut,
    getCurrentUser,
    getSessionContext
  });
}
