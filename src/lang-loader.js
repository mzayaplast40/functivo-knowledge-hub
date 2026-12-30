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

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve(src);
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(script);
    });
  }

  function ensureLocaleLoaded(lang, options = {}) {
    if (!OVERLAY_LOCALES.includes(lang)) return Promise.resolve(true);
    const wantsTax = options.taxonomy !== false && Boolean(window.FUNCTIVO_TAXONOMY) && hasOverlay("taxonomy", lang);
    const wantsRec = options.records !== false && Boolean(window.FUNCTIVO_RECORDS) && hasOverlay("records", lang);
    const tasks = [];
    if (wantsTax && !isOverlayLoaded(lang, "taxonomy")) tasks.push(loadScript(overlayPath("taxonomy", lang)));
    if (wantsRec && !isOverlayLoaded(lang, "records")) tasks.push(loadScript(overlayPath("records", lang)));
    return Promise.all(tasks).then(() => true);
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
      ensureLocaleLoaded
    };

    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("click", (event) => {
        const btn = event.target?.closest?.("[data-lang]");
        if (!btn) return;
        const lang = btn.dataset?.lang || btn.getAttribute?.("data-lang");
        if (!lang || !SUPPORTED_LOCALES.includes(lang) || isOverlayLoaded(lang)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        try { window.localStorage?.setItem(LANG_KEY, lang); } catch { /* ignore */ }
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("lang", lang);
        window.location.assign(nextUrl.toString());
      }, true);
    }
  }
})();
