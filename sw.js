/* Functivo Knowledge Hub — Offline-Ready Service Worker (Phase 5)
   Caches app shell, active locale overlays, and explicitly saved records for offline reading. */
const BASE_PATH = "/hub";
const SHELL_CACHE = "fkh-shell-v29";
const RUNTIME_CACHE = "fkh-runtime-v29";
const SAVED_CACHE = "fkh-saved-v1";
const KEEP_CACHES = new Set([SHELL_CACHE, RUNTIME_CACHE, SAVED_CACHE]);

const SHELL_ASSETS = [
  `${BASE_PATH}/`,
  `${BASE_PATH}/index.html`,
  `${BASE_PATH}/catalog.html`,
  `${BASE_PATH}/category.html`,
  `${BASE_PATH}/search.html`,
  `${BASE_PATH}/saved.html`,
  `${BASE_PATH}/record.html`,
  `${BASE_PATH}/topic.html`,
  `${BASE_PATH}/software.html`,
  `${BASE_PATH}/drivers.html`,
  `${BASE_PATH}/operating-systems.html`,
  `${BASE_PATH}/devices.html`,
  `${BASE_PATH}/os-updates.html`,
  `${BASE_PATH}/policies.html`,
  `${BASE_PATH}/manifest.json`,
  `${BASE_PATH}/assets/favicon.svg`,
  `${BASE_PATH}/assets/icon-maskable.svg`,
  `${BASE_PATH}/assets/og-cover.svg`,
  `${BASE_PATH}/src/styles.css`,
  `${BASE_PATH}/src/pages.css`,
  `${BASE_PATH}/src/theme.css`,
  `${BASE_PATH}/src/theme-fonts.js`,
  `${BASE_PATH}/src/nav-transitions.css`,
  `${BASE_PATH}/src/nav-transitions.js`,
  `${BASE_PATH}/src/record-reader.css`,
  `${BASE_PATH}/src/record-reader.js`,
  `${BASE_PATH}/src/discovery.css`,
  `${BASE_PATH}/src/discovery.js`,
  `${BASE_PATH}/src/phase8.css`,
  `${BASE_PATH}/src/phase8.js`,
  `${BASE_PATH}/src/phase9-search.css`,
  `${BASE_PATH}/src/phase9-search.js`,
  `${BASE_PATH}/src/compare.css`,
  `${BASE_PATH}/src/compare.js`,
  `${BASE_PATH}/src/pwa.css`,
  `${BASE_PATH}/src/pwa.js`,
  `${BASE_PATH}/src/data.js`,
  `${BASE_PATH}/src/i18n.js`,
  `${BASE_PATH}/src/taxonomy.js`,
  `${BASE_PATH}/src/records-data.js`,
  `${BASE_PATH}/src/phase4-data.js`,
  `${BASE_PATH}/src/phase4-i18n.js`,
  `${BASE_PATH}/src/pages.js`,
  `${BASE_PATH}/src/app.js`,
  `${BASE_PATH}/src/phase4.js`,
  `${BASE_PATH}/src/lang-loader.js`,
  `${BASE_PATH}/src/content-policy.js`,
  `${BASE_PATH}/src/site-config.js`
];

const BYPASS_PREFIXES = ["/api/auth/", "/api/assistant", "/api/analytics/", "/api/community/"];
const BYPASS_PATHS = new Set(["/admin.html", "/cms.html", "/assistant-admin.html"]);

function stripBasePath(pathname) {
  if (pathname === BASE_PATH) return "/";
  if (pathname.startsWith(`${BASE_PATH}/`)) return pathname.slice(BASE_PATH.length);
  return pathname;
}

function shouldBypass(url) {
  if (url.origin !== self.location.origin) return true;
  const appPath = stripBasePath(url.pathname);
  if (BYPASS_PATHS.has(appPath)) return true;
  return BYPASS_PREFIXES.some((prefix) => appPath.startsWith(prefix));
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
  return caches.match(`${BASE_PATH}/saved.html`, { cacheName: SHELL_CACHE })
    || caches.match(`${BASE_PATH}/index.html`, { cacheName: SHELL_CACHE });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  let url;
  try { url = new URL(request.url); } catch { return; }
  if (shouldBypass(url)) return;
  const appPath = stripBasePath(url.pathname);

  // Dynamic OG images: cache-first / stale-while-revalidate
  if (appPath === "/api/og") {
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
  if (appPath.startsWith("/api/")) return;

  // Navigation requests (HTML pages including record.html?id=...): fast network-first with 900ms cache fallback
  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith((async () => {
      const networkPromise = fetch(request).then(async (res) => {
        if (res && res.ok) {
          try {
            const cache = await caches.open(RUNTIME_CACHE);
            await cache.put(request, res.clone());
          } catch { /* ignore */ }
        }
        return res;
      });
      try {
        const fastTimeout = new Promise((resolve) => setTimeout(() => resolve(null), 900));
        const res = await Promise.race([networkPromise.catch(() => null), fastTimeout]);
        if (res) return res;
        const fallback = await matchFallback(request);
        if (fallback) {
          event.waitUntil(networkPromise.catch(() => null));
          return fallback;
        }
        const waited = await networkPromise;
        return waited || new Response("Offline", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } });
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
