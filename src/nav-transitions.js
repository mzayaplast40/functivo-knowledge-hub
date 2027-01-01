/* Functivo Knowledge Hub — Hover Preloading, Speculation Rules & Smooth Soft Navigation */
(() => {
  "use strict";

  const SOFT_PAGES = new Set([
    "catalog.html",
    "category.html",
    "topic.html",
    "record.html",
    "search.html",
    "saved.html"
  ]);

  const READER_PAGES = new Set(["record.html", "topic.html"]);
  const NO_PREFETCH_PAGES = new Set(["admin.html", "cms.html", "assistant-admin.html", "account.html", "profile.html"]);

  const prefetchedUrls = new Set();
  const htmlPrefetchCache = new Map();
  const loadedDynamicCss = new Set();
  const loadedDynamicScripts = new Map();

  const prefersReducedMotion = () =>
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isLowDataMode = () => Boolean(typeof navigator !== "undefined" && navigator.connection?.saveData);

  function activeBasePath() {
    const raw = String(window.FUNCTIVO_SITE_CONFIG?.basePath || "").trim();
    const normalized = raw && raw !== "/" ? `/${raw.replace(/^\/+|\/+$/g, "")}` : "";
    const pathname = String(window.location?.pathname || "");
    if (normalized && (pathname === normalized || pathname.startsWith(`${normalized}/`))) return normalized;
    return "";
  }

  function withBasePath(rel) {
    const prefix = activeBasePath();
    const clean = String(rel || "").replace(/^\/+/, "");
    return prefix ? `${prefix}/${clean}` : clean;
  }

  function pageFileName(urlObj) {
    const clean = String(urlObj?.pathname || "").toLowerCase().replace(/\/+$/, "");
    const idx = clean.lastIndexOf("/");
    return idx >= 0 ? clean.slice(idx + 1) : clean;
  }

  function ensureProgressBar() {
    let bar = document.getElementById("fkhNavProgress");
    if (!bar && document.body) {
      bar = document.createElement("div");
      bar.id = "fkhNavProgress";
      bar.className = "fkh-nav-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    return bar;
  }

  let progressTimer = 0;
  function startProgress() {
    window.clearTimeout(progressTimer);
    progressTimer = window.setTimeout(() => {
      const bar = ensureProgressBar();
      if (!bar) return;
      bar.style.transform = "scaleX(0.35)";
      bar.classList.add("is-active");
      window.requestAnimationFrame(() => {
        bar.style.transform = "scaleX(0.78)";
      });
    }, 85);
  }

  function finishProgress() {
    window.clearTimeout(progressTimer);
    const bar = document.getElementById("fkhNavProgress");
    if (!bar) return;
    if (bar.classList.contains("is-active")) {
      bar.style.transform = "scaleX(1)";
      window.setTimeout(() => {
        bar.classList.remove("is-active");
        bar.style.transform = "scaleX(0)";
      }, 150);
    } else {
      bar.style.transform = "scaleX(0)";
    }
  }

  function shouldPrefetch(urlObj) {
    if (!urlObj || urlObj.origin !== window.location.origin) return false;
    const prefix = activeBasePath();
    const isRoot = urlObj.pathname === "/" || (prefix && (urlObj.pathname === prefix || urlObj.pathname === `${prefix}/`));
    if (!/\.html$/i.test(urlObj.pathname) && !isRoot) return false;
    const file = pageFileName(urlObj);
    if (NO_PREFETCH_PAGES.has(file)) return false;
    return true;
  }

  function warmUrl(rawHref) {
    if (!rawHref || isLowDataMode()) return;
    let urlObj;
    try {
      urlObj = new URL(rawHref, window.location.href);
    } catch {
      return;
    }
    if (!shouldPrefetch(urlObj)) return;

    const cleanHref = urlObj.href.split("#")[0];
    if (cleanHref === window.location.href.split("#")[0]) return;
    if (prefetchedUrls.has(cleanHref)) return;
    prefetchedUrls.add(cleanHref);

    if (htmlPrefetchCache.size > 40) {
      const firstKey = htmlPrefetchCache.keys().next().value;
      if (firstKey) htmlPrefetchCache.delete(firstKey);
    }

    const page = pageFileName(urlObj);
    // Warm reader assets in advance when hovering record/topic cards from catalog/search
    if (READER_PAGES.has(page) && window.FUNCTIVO_PAGES_API) {
      ensureStylesheet(withBasePath("src/community.css"));
      ensureStylesheet(withBasePath("src/record-reader.css?v=20270101-rtl1"));
      ensureScript(withBasePath("src/record-reader.js?v=20270101-rtl1")).catch(() => {});
    }

    // For pages sharing the live pages.js shell, no HTML fetch needed unless browser cross-nav happens
    if (SOFT_PAGES.has(page) && window.FUNCTIVO_PAGES_API) return;

    const runFetch = () => {
      fetch(cleanHref, { credentials: "same-origin", priority: "low" })
        .then((res) => (res.ok ? htmlPrefetchCache.set(cleanHref, Date.now()) : null))
        .catch(() => {});
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(runFetch, { timeout: 600 });
    } else {
      window.setTimeout(runFetch, 20);
    }
  }

  function ensureStylesheet(href) {
    const base = href.split("?")[0];
    if (loadedDynamicCss.has(base)) return;
    if (document.querySelector(`link[rel="stylesheet"][href*="${base}"]`)) {
      loadedDynamicCss.add(base);
      return;
    }
    loadedDynamicCss.add(base);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head?.appendChild(link);
  }

  function ensureScript(src) {
    const base = src.split("?")[0];
    if (loadedDynamicScripts.has(base)) return loadedDynamicScripts.get(base);
    if (document.querySelector(`script[src*="${base}"]`)) {
      const done = Promise.resolve(true);
      loadedDynamicScripts.set(base, done);
      return done;
    }
    const promise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head?.appendChild(s);
    });
    loadedDynamicScripts.set(base, promise);
    return promise;
  }

  function injectSpeculationRules() {
    if (isLowDataMode()) return;
    if (typeof HTMLScriptElement === "undefined" || typeof HTMLScriptElement.supports !== "function") return;
    if (!HTMLScriptElement.supports("speculationrules")) return;
    if (document.querySelector('script[type="speculationrules"][data-fkh="1"]')) return;

    const prefix = activeBasePath();
    const script = document.createElement("script");
    script.type = "speculationrules";
    script.dataset.fkh = "1";
    script.textContent = JSON.stringify({
      prefetch: [
        {
          where: {
            and: [
              { href_matches: `${prefix}/*.html*` },
              { not: { href_matches: `${prefix}/admin.html*` } },
              { not: { href_matches: `${prefix}/cms.html*` } },
              { not: { href_matches: `${prefix}/assistant-admin.html*` } },
              { not: { href_matches: `${prefix}/account.html*` } },
              { not: { href_matches: `${prefix}/profile.html*` } }
            ]
          },
          eagerness: "moderate"
        }
      ]
    });
    document.head?.appendChild(script);
  }

  function highlightSection(target) {
    if (!target || prefersReducedMotion()) return;
    target.classList.remove("fkh-section-highlight");
    void target.offsetWidth;
    target.classList.add("fkh-section-highlight");
    window.setTimeout(() => target.classList.remove("fkh-section-highlight"), 760);
  }

  function scrollToHashOrTop(hash) {
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (hash && hash.length > 1) {
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior, block: "start" });
        highlightSection(target);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function applySoftNavigation(nextUrl, options = {}) {
    if (!window.FUNCTIVO_PAGES_API?.renderForLocation) {
      window.location.assign(nextUrl.href);
      return;
    }

    startProgress();
    const targetFile = pageFileName(nextUrl);

    try {
      if (READER_PAGES.has(targetFile)) {
        ensureStylesheet(withBasePath("src/community.css"));
        ensureStylesheet(withBasePath("src/record-reader.css?v=20270101-rtl1"));
        await ensureScript(withBasePath("src/record-reader.js?v=20270101-rtl1"));
      }

      if (!options.fromPopState) {
        window.history.pushState({ fkhSoft: true, url: nextUrl.href }, "", nextUrl.href);
      }

      const runRender = async () => {
        await window.FUNCTIVO_PAGES_API.renderForLocation(nextUrl.href);
        if (READER_PAGES.has(targetFile)) {
          window.FUNCTIVO_READER?.enhance?.();
        }
        scrollToHashOrTop(nextUrl.hash);
      };

      const mainEl = document.getElementById("pageMain") || document.querySelector("main");
      if (!prefersReducedMotion() && typeof document.startViewTransition === "function") {
        const vt = document.startViewTransition(() => runRender());
        await vt.finished.catch(() => {});
      } else {
        await runRender();
        if (mainEl && !prefersReducedMotion()) {
          mainEl.classList.remove("fkh-soft-entering");
          void mainEl.offsetWidth;
          mainEl.classList.add("fkh-soft-entering");
        }
      }
    } finally {
      finishProgress();
    }
  }

  function handleAnchorClick(event) {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target?.closest?.("a[href]");
    if (!anchor) return;
    if (anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;

    const raw = anchor.getAttribute("href");
    if (!raw || /^(mailto:|tel:|javascript:)/i.test(raw)) return;

    // Smooth same-page hash scrolling (#knowledge-sections, #about, etc.)
    if (raw.startsWith("#")) {
      const target = raw.length > 1 ? document.getElementById(decodeURIComponent(raw.slice(1))) : document.documentElement;
      if (target) {
        event.preventDefault();
        history.pushState(null, "", raw);
        target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        if (raw.length > 1) highlightSection(target);
      }
      return;
    }

    let nextUrl;
    try {
      nextUrl = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }
    if (nextUrl.origin !== window.location.origin) return;

    const currentFile = pageFileName(new URL(window.location.href));
    const targetFile = pageFileName(nextUrl);

    // Same document + hash jump (e.g. index.html#knowledge-sections while on index.html)
    if (nextUrl.pathname === window.location.pathname && nextUrl.search === window.location.search && nextUrl.hash) {
      const hashTarget = document.getElementById(decodeURIComponent(nextUrl.hash.slice(1)));
      if (hashTarget) {
        event.preventDefault();
        history.pushState(null, "", nextUrl.href);
        hashTarget.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        highlightSection(hashTarget);
      }
      return;
    }

    // Zero-reload soft SPA transition across shared pages.js knowledge views
    if (window.FUNCTIVO_PAGES_API && SOFT_PAGES.has(currentFile) && SOFT_PAGES.has(targetFile)) {
      event.preventDefault();
      // Close mobile menu cleanly if open
      const nav = document.getElementById("mainNavigation");
      const menuBtn = document.getElementById("mobileMenuButton");
      if (nav?.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuBtn?.setAttribute("aria-expanded", "false");
      }
      applySoftNavigation(nextUrl, { fromPopState: false });
      return;
    }

    // Cross-document transition progress feedback
    if (nextUrl.href !== window.location.href) {
      startProgress();
    }
  }

  function init() {
    injectSpeculationRules();

    const prefetchFromEvent = (event) => {
      const anchor = event.target?.closest?.("a[href]");
      if (anchor) warmUrl(anchor.href);
    };

    document.addEventListener("pointerenter", prefetchFromEvent, { capture: true, passive: true });
    document.addEventListener("focusin", prefetchFromEvent, { capture: true, passive: true });
    document.addEventListener("touchstart", prefetchFromEvent, { capture: true, passive: true });
    document.addEventListener("click", handleAnchorClick, false);

    window.addEventListener("popstate", () => {
      if (!window.FUNCTIVO_PAGES_API) return;
      const targetFile = pageFileName(new URL(window.location.href));
      if (SOFT_PAGES.has(targetFile)) {
        applySoftNavigation(new URL(window.location.href), { fromPopState: true });
      }
    });

    window.addEventListener("pageshow", () => finishProgress());

    // Pre-warm primary catalog/search/index links gently when idle
    if (!isLowDataMode()) {
      const warmPrimary = () => {
        for (const href of ["catalog.html", "search.html", "software.html", "devices.html"]) {
          warmUrl(href);
        }
      };
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(warmPrimary, { timeout: 1500 });
      } else {
        window.setTimeout(warmPrimary, 900);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.FUNCTIVO_NAV = {
    warmUrl,
    applySoftNavigation,
    version: 1
  };
})();
