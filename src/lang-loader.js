/* Active-language overlay loader for Functivo Knowledge Hub.
   Downloads only the active language's taxonomy/records overlay instead of all 12 non-default overlays. */
(() => {
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const SUPPORTED_LOCALES = ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const TAXONOMY_OVERLAY_LOCALES = ["es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const RECORDS_OVERLAY_LOCALES = ["es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const OVERLAY_LOCALES = SUPPORTED_LOCALES.filter(l => l !== "ar");
  const OVERLAY_VERSIONS = {
    es: "20261230-b11a",
    fr: "20261230-b11a",
    de: "20261230-b11a",
    pt: "20261230-b11a",
    it: "20261230-b11a",
    ru: "20261230-b11a",
    zh: "20261230-b11a",
    ja: "20261230-b11a",
    ko: "20261230-b11a",
    hi: "20261230-b11a",
    bn: "20261230-b11a",
    tr: "20261230-b11a",
    id: "20261230-b11a",
    ur: "20261230-b11a"
  };

  function hasOverlay(kind, lang) {
    return kind === "taxonomy"
      ? TAXONOMY_OVERLAY_LOCALES.includes(lang)
      : RECORDS_OVERLAY_LOCALES.includes(lang);
  }

  function detectLanguage() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (fromUrl && SUPPORTED_LOCALES.includes(fromUrl)) return fromUrl;
    } catch { /* ignore */ }
    try {
      const stored = window.localStorage?.getItem(LANG_KEY);
      if (stored && SUPPORTED_LOCALES.includes(stored)) return stored;
    } catch { /* ignore */ }
    try {
      const navLangs = Array.isArray(window.navigator?.languages) && window.navigator.languages.length
        ? window.navigator.languages
        : (window.navigator?.language ? [window.navigator.language] : []);
      for (const raw of navLangs) {
        if (!raw || typeof raw !== "string") continue;
        const clean = raw.trim().toLowerCase();
        if (SUPPORTED_LOCALES.includes(clean)) return clean;
        const prefix = clean.split("-")[0];
        if (SUPPORTED_LOCALES.includes(prefix)) return prefix;
      }
    } catch { /* ignore */ }
    return "ar";
  }

  function overlayGlobalName(kind, lang) {
    const upper = String(lang || "").toUpperCase();
    return kind === "taxonomy" ? `FUNCTIVO_TAXONOMY_${upper}` : `FUNCTIVO_RECORDS_${upper}`;
  }

  function isOverlayLoaded(lang, kind) {
    if (!lang || !OVERLAY_LOCALES.includes(lang)) return true;
    const kinds = kind ? [kind] : ["taxonomy", "records"];
    return kinds.every((k) => !hasOverlay(k, lang) || Boolean(window[overlayGlobalName(k, lang)]));
  }

  function overlayPath(kind, lang) {
    const version = OVERLAY_VERSIONS[lang] || "20261227-perf1";
    const file = kind === "taxonomy" ? `src/taxonomy-${lang}.js` : `src/records-${lang}.js`;
    return `${file}?v=${version}`;
  }

  function emitSyncOverlay(kind) {
    const lang = detectLanguage();
    if (!hasOverlay(kind, lang)) return;
    if (window[overlayGlobalName(kind, lang)]) return;
    const src = overlayPath(kind, lang);
    // Synchronous write during initial HTML parse prevents FOUC and keeps downstream globals consistent.
    if (typeof document !== "undefined" && document.readyState === "loading") {
      document.write(`<script src="${src}"><\/script>`);
    }
  }

  const inflightScripts = new Map();
  const prefetchedPaths = new Set();

  function loadScript(src) {
    if (inflightScripts.has(src)) return inflightScripts.get(src);
    const promise = new Promise((resolve, reject) => {
      const existing = typeof document !== "undefined" ? document.querySelector(`script[src="${src}"]`) : null;
      if (existing && existing.dataset.loaded === "1") {
        resolve(src);
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        script.dataset.loaded = "1";
        resolve(src);
      };
      script.onerror = () => {
        inflightScripts.delete(src);
        reject(new Error(`Failed to load ${src}`));
      };
      document.head.appendChild(script);
    });
    inflightScripts.set(src, promise);
    return promise;
  }

  function prefetchPath(src) {
    if (typeof document === "undefined" || prefetchedPaths.has(src)) return;
    if (typeof navigator !== "undefined" && navigator.connection?.saveData) return;
    prefetchedPaths.add(src);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "script";
    link.href = src;
    document.head?.appendChild(link);
  }

  function prefetchLocale(lang) {
    if (!lang || !OVERLAY_LOCALES.includes(lang)) return;
    if (window.FUNCTIVO_TAXONOMY && hasOverlay("taxonomy", lang) && !isOverlayLoaded(lang, "taxonomy")) {
      prefetchPath(overlayPath("taxonomy", lang));
    }
    if (window.FUNCTIVO_RECORDS && hasOverlay("records", lang) && !isOverlayLoaded(lang, "records")) {
      prefetchPath(overlayPath("records", lang));
    }
  }

  function ensureLocaleLoaded(lang, options = {}) {
    if (!OVERLAY_LOCALES.includes(lang)) {
      window.FUNCTIVO_SEARCH?.refreshLocale?.(lang);
      return Promise.resolve(true);
    }
    const wantsTax = options.taxonomy !== false && Boolean(window.FUNCTIVO_TAXONOMY) && hasOverlay("taxonomy", lang);
    const wantsRec = options.records !== false && Boolean(window.FUNCTIVO_RECORDS) && hasOverlay("records", lang);
    const tasks = [];
    if (wantsTax && !isOverlayLoaded(lang, "taxonomy")) tasks.push(loadScript(overlayPath("taxonomy", lang)));
    if (wantsRec && !isOverlayLoaded(lang, "records")) tasks.push(loadScript(overlayPath("records", lang)));
    return Promise.all(tasks).then(() => {
      try { window.FUNCTIVO_SEARCH?.refreshLocale?.(lang); } catch { /* ignore */ }
      return true;
    });
  }

  const currentScript = typeof document !== "undefined" ? document.currentScript : null;
  const loadMode = currentScript?.getAttribute("data-load") || "";
  if (loadMode === "taxonomy") {
    emitSyncOverlay("taxonomy");
  } else if (loadMode === "records") {
    emitSyncOverlay("records");
  }

  const existing = window.FUNCTIVO_LANG_LOADER;
  if (!existing) {
    window.FUNCTIVO_LANG_LOADER = {
      supportedLocales: SUPPORTED_LOCALES,
      overlayLocales: OVERLAY_LOCALES,
      overlayVersions: OVERLAY_VERSIONS,
      detect: detectLanguage,
      overlayPath,
      isOverlayLoaded,
      ensureLocaleLoaded,
      prefetchLocale
    };

    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      const warmFromEvent = (event) => {
        const btn = event.target?.closest?.("[data-lang]");
        if (!btn) return;
        const lang = btn.dataset?.lang || btn.getAttribute?.("data-lang");
        if (lang && SUPPORTED_LOCALES.includes(lang)) prefetchLocale(lang);
      };
      document.addEventListener("pointerenter", warmFromEvent, true);
      document.addEventListener("focusin", warmFromEvent, true);
    }
  }
})();

