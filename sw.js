/* Functivo Knowledge Hub — Offline-Ready Service Worker (Phase 5)
   Caches app shell, active locale overlays, and explicitly saved records for offline reading. */
const SHELL_CACHE = "fkh-shell-v11";
const RUNTIME_CACHE = "fkh-runtime-v11";
const SAVED_CACHE = "fkh-saved-v1";
const KEEP_CACHES = new Set([SHELL_CACHE, RUNTIME_CACHE, SAVED_CACHE]);

const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/saved.html",
  "/record.html",
  "/topic.html",
  "/manifest.json",
  "/assets/favicon.svg",
  "/assets/icon-maskable.svg",
  "/assets/og-cover.svg",
  "/src/styles.css",
  "/src/pages.css",
  "/src/theme.css",
  "/src/theme-fonts.js",
  "/src/record-reader.css",
  "/src/record-reader.js",
  "/src/discovery.css",
  "/src/discovery.js",
  "/src/pwa.css",
  "/src/pwa.js",
  "/src/data.js",
  "/src/i18n.js",
  "/src/taxonomy.js",
  "/src/lang-loader.js",
  "/src/content-policy.js",
  "/src/site-config.js"
];

const BYPASS_PREFIXES = ["/api/auth/", "/api/assistant", "/api/analytics/", "/api/community/"];
const BYPASS_PATHS = new Set(["/admin.html", "/cms.html", "/assistant-admin.html"]);

function shouldBypass(url) {
  if (url.origin !== self.location.origin) return true;
  if (BYPASS_PATHS.has(url.pathname)) return true;
  return BYPASS_PREFIXES.some((prefix) => url.pathname.startsWith(prefix));
}

async function precacheShell() {
  const cache = await caches.open(SHELL_CACHE);
  await Promise.allSettled(
    SHELL_ASSETS.map(async (asset) => {
      try {
        const res = await fetch(asset, { cache: "no-cache" });
        if (res && res.ok) await cache.put(asset, res.clone());
      } catch { /* ignore individual asset failure */ }
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => !KEEP_CACHES.has(name)).map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

async function matchFallback(request) {
  const savedMatch = await caches.match(request, { cacheName: SAVED_CACHE });
  if (savedMatch) return savedMatch;
  const shellMatch = await caches.match(request, { cacheName: SHELL_CACHE });
  if (shellMatch) return shellMatch;
  const runtimeMatch = await caches.match(request, { cacheName: RUNTIME_CACHE });
  if (runtimeMatch) return runtimeMatch;
  const url = new URL(request.url);
  // Fall back to base HTML shell for parameterized record/topic pages when offline
  if (url.pathname.endsWith(".html")) {
    const baseMatch = await caches.match(url.pathname, { cacheName: SHELL_CACHE })
      || await caches.match(url.pathname, { cacheName: SAVED_CACHE });
    if (baseMatch) return baseMatch;
  }
  return caches.match("/saved.html", { cacheName: SHELL_CACHE })
    || caches.match("/index.html", { cacheName: SHELL_CACHE });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  let url;
  try { url = new URL(request.url); } catch { return; }
  if (shouldBypass(url)) return;

  // Dynamic OG images: cache-first / stale-while-revalidate
  if (url.pathname === "/api/og") {
    event.respondWith((async () => {
      const cache = await caches.open(RUNTIME_CACHE);
      const cached = await cache.match(request);
      const fetchPromise = fetch(request).then((res) => {
        if (res && res.ok) cache.put(request, res.clone());
        return res;
      }).catch(() => null);
      return cached || (await fetchPromise) || new Response("", { status: 504 });
    })());
    return;
  }

  // Other API calls: network-only
  if (url.pathname.startsWith("/api/")) return;

  // Navigation requests (HTML pages including record.html?id=...): network-first with saved/shell fallback
  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith((async () => {
      try {
        const res = await fetch(request);
        if (res && res.ok) {
          const cache = await caches.open(RUNTIME_CACHE);
          cache.put(request, res.clone());
        }
        return res;
      } catch {
        const fallback = await matchFallback(request);
        return fallback || new Response("Offline", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } });
      }
    })());
    return;
  }

  // Static JS/CSS/SVG/data overlays: stale-while-revalidate (check saved cache first)
  event.respondWith((async () => {
    const saved = await caches.match(request, { cacheName: SAVED_CACHE });
    const shell = await caches.match(request, { cacheName: SHELL_CACHE });
    const runtime = await caches.match(request, { cacheName: RUNTIME_CACHE });
    const cached = saved || shell || runtime;
    const networkPromise = fetch(request).then((res) => {
      if (res && res.ok) {
        caches.open(RUNTIME_CACHE).then((c) => c.put(request, res.clone())).catch(() => {});
      }
      return res;
    }).catch(() => null);
    return cached || (await networkPromise) || new Response("", { status: 504 });
  })());
});

async function cacheSavedUrls(rawUrls) {
  const urls = Array.isArray(rawUrls) ? rawUrls.slice(0, 120) : [];
  const cache = await caches.open(SAVED_CACHE);
  let cached = 0;
  let failed = 0;
  for (const raw of urls) {
    try {
      const target = new URL(String(raw), self.location.origin);
      if (target.origin !== self.location.origin || shouldBypass(target)) {
        failed += 1;
        continue;
      }
      const res = await fetch(target.href, { credentials: "same-origin" });
      if (res && res.ok) {
        await cache.put(target.href, res.clone());
        cached += 1;
      } else {
        failed += 1;
      }
    } catch {
      failed += 1;
    }
  }
  const keys = await cache.keys();
  return { cached, failed, total: keys.length };
}

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  const replyPort = event.ports && event.ports[0];

  if (data.type === "CACHE_SAVED_URLS") {
    event.waitUntil(
      cacheSavedUrls(data.urls).then((summary) => {
        if (replyPort) replyPort.postMessage({ type: "SAVED_CACHE_DONE", ...summary });
        return self.clients.matchAll({ type: "window" }).then((clients) => {
          clients.forEach((client) => client.postMessage({ type: "SAVED_CACHE_DONE", ...summary }));
        });
      })
    );
  } else if (data.type === "REMOVE_SAVED_URL" && data.url) {
    event.waitUntil(
      caches.open(SAVED_CACHE).then(async (cache) => {
        const target = new URL(String(data.url), self.location.origin);
        if (target.origin === self.location.origin) {
          await cache.delete(target.href);
        }
        const keys = await cache.keys();
        if (replyPort) replyPort.postMessage({ type: "SAVED_CACHE_COUNT", total: keys.length });
      })
    );
  } else if (data.type === "GET_SAVED_CACHE_COUNT") {
    event.waitUntil(
      caches.open(SAVED_CACHE).then(async (cache) => {
        const keys = await cache.keys();
        if (replyPort) replyPort.postMessage({ type: "SAVED_CACHE_COUNT", total: keys.length });
      })
    );
  } else if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
