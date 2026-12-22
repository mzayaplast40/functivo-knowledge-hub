const REQUEST_TIMEOUT_MS = 12000;

function makeError(status, payload) {
  const error = new Error('The platform database request could not be completed.');
  error.statusCode = status >= 500 ? 503 : status === 401 || status === 403 ? status : 400;
  error.code = payload?.code || payload?.error || (status >= 500 ? 'DATA_PROVIDER_UNAVAILABLE' : 'DATA_REQUEST_REJECTED');
  error.providerStatus = status;
  return error;
}

export function createSupabaseData({ config, fetchImpl = fetch } = {}) {
  const baseUrl = String(config?.supabaseUrl || '').replace(/\/+$/, '');
  const apiKey = String(config?.supabasePublishableKey || '');
  const configured = /^https:\/\//i.test(baseUrl) && apiKey.length >= 10;

  async function request(path, { method = 'GET', accessToken = '', query, body, prefer, headers = {} } = {}) {
    if (!configured) {
      const error = new Error('Supabase data service is not configured.');
      error.statusCode = 503;
      error.code = 'DATA_NOT_CONFIGURED';
      throw error;
    }
    const url = new URL(`${baseUrl}/rest/v1/${path.replace(/^\/+/, '')}`);
    if (query && typeof query === 'object') {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
      }
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const requestHeaders = {
      apikey: apiKey,
      authorization: `Bearer ${accessToken || apiKey}`,
      accept: 'application/json',
      ...headers
    };
    if (body !== undefined) requestHeaders['content-type'] = 'application/json';
    if (prefer) requestHeaders.prefer = prefer;
    try {
      const response = await fetchImpl(url, {
        method,
        headers: requestHeaders,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal
      });
      const text = response.status === 204 ? '' : await response.text();
      let payload = null;
      if (text) {
        try { payload = JSON.parse(text); }
        catch { payload = null; }
      }
      if (!response.ok) throw makeError(response.status, payload);
      return payload;
    } catch (cause) {
      if (cause?.statusCode) throw cause;
      const error = new Error('Supabase database is temporarily unavailable.');
      error.statusCode = 503;
      error.code = 'DATA_PROVIDER_UNAVAILABLE';
      error.cause = cause;
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  const tablePath = (table) => {
    if (!/^[a-z][a-z0-9_]{1,62}$/.test(String(table))) throw new TypeError('Invalid table name.');
    return table;
  };

  return Object.freeze({
    isConfigured: () => configured,
    select: (table, query, accessToken = '') => request(tablePath(table), { query, accessToken }),
    insert: (table, rows, accessToken, { returning = 'representation' } = {}) => request(tablePath(table), { method: 'POST', body: rows, accessToken, prefer: `return=${returning}` }),
    upsert: (table, rows, accessToken, { onConflict = '', returning = 'representation', resolution = 'merge-duplicates' } = {}) => {
      if (!['merge-duplicates','ignore-duplicates'].includes(resolution)) throw new TypeError('Invalid upsert resolution.');
      const query = onConflict ? { on_conflict: onConflict } : undefined;
      return request(tablePath(table), { method: 'POST', body: rows, accessToken, query, prefer: `resolution=${resolution},return=${returning}` });
    },
    update: (table, query, patch, accessToken, { returning = 'representation' } = {}) => request(tablePath(table), { method: 'PATCH', query, body: patch, accessToken, prefer: `return=${returning}` }),
    remove: (table, query, accessToken) => request(tablePath(table), { method: 'DELETE', query, accessToken, prefer: 'return=minimal' }),
    rpc: (functionName, body = {}, accessToken = '') => {
      if (!/^fkh_[a-z0-9_]{2,80}$/.test(String(functionName))) throw new TypeError('Invalid RPC name.');
      return request(`rpc/${functionName}`, { method: 'POST', body, accessToken });
    }
  });
}
