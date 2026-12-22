/**
 * Bounded in-process fixed-window rate limiter shared by every HTTP API route.
 * Client identity is supplied by the caller and should not trust proxy headers
 * unless the deployment explicitly validates its reverse-proxy boundary.
 */
export function createRateLimiter({ maxEntries = 20000, clock = Date.now } = {}) {
  if (!Number.isInteger(maxEntries) || maxEntries < 100) {
    throw new TypeError('maxEntries must be an integer greater than or equal to 100.');
  }
  if (typeof clock !== 'function') throw new TypeError('clock must be a function.');

  const buckets = new Map();

  function prune(now) {
    for (const [key, value] of buckets) {
      if (value.resetAt <= now) buckets.delete(key);
    }
    while (buckets.size >= maxEntries) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey === undefined) break;
      buckets.delete(oldestKey);
    }
  }

  function take(key, limit, windowMs) {
    if (typeof key !== 'string' || !key || key.length > 512) {
      throw new TypeError('A non-empty rate-limit key of at most 512 characters is required.');
    }
    if (!Number.isInteger(limit) || limit < 1) throw new TypeError('limit must be a positive integer.');
    if (!Number.isInteger(windowMs) || windowMs < 1000) throw new TypeError('windowMs must be an integer of at least 1000.');

    const now = Number(clock());
    if (!Number.isFinite(now)) throw new TypeError('The rate-limiter clock must return a finite timestamp.');

    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now || bucket.windowMs !== windowMs || bucket.limit !== limit) {
      if (!bucket) prune(now);
      bucket = { count: 0, resetAt: now + windowMs, windowMs, limit };
    }

    bucket.count += 1;
    buckets.delete(key);
    buckets.set(key, bucket);

    const allowed = bucket.count <= limit;
    return Object.freeze({
      allowed,
      limit,
      remaining: Math.max(0, limit - bucket.count),
      retryAfter: allowed ? 0 : Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
      resetAfter: Math.max(0, Math.ceil((bucket.resetAt - now) / 1000))
    });
  }

  return Object.freeze({
    take,
    get size() { return buckets.size; },
    clear() { buckets.clear(); }
  });
}

export function getApiRatePolicy(pathname, method = 'GET') {
  const verb = String(method || 'GET').toUpperCase();
  const write = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(verb);

  if (pathname.startsWith('/api/auth/')) {
    return Object.freeze({ scope: write ? 'auth:write' : 'auth:read', limit: write ? 10 : 120, windowMs: 60000 });
  }
  if (pathname === '/api/assistant') {
    return Object.freeze({ scope: 'assistant:request', limit: 6, windowMs: 60000 });
  }
  if (pathname.startsWith('/api/assistant/admin/')) {
    return Object.freeze({ scope: 'assistant:admin', limit: 10, windowMs: 60000 });
  }
  if (pathname === '/api/analytics/event') {
    return Object.freeze({ scope: 'analytics:event', limit: 60, windowMs: 60000 });
  }
  if (pathname.startsWith('/api/analytics/admin/')) {
    return Object.freeze({ scope: 'analytics:admin', limit: 10, windowMs: 60000 });
  }
  if (pathname.startsWith('/api/cms/') || pathname.startsWith('/api/community/')) {
    return Object.freeze({ scope: write ? 'platform:write' : 'platform:read', limit: write ? 20 : 120, windowMs: 60000 });
  }
  return Object.freeze({ scope: write ? 'api:write' : 'api:read', limit: write ? 30 : 120, windowMs: 60000 });
}
