/* Functivo Knowledge Hub — Early Zero-Flash Theme Init & On-Demand Script Fonts */
(() => {
  "use strict";

  const PREFS_KEY = "functivo-knowledge-hub:phase08:preferences-v1";
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const LIGHT_BG = "#F7F4ED";
  const DARK_BG = "#0A0A0D";

  const SCRIPT_FONT_URLS = Object.freeze({
    ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap",
    ko: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap",
    zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap",
    hi: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap",
    bn: "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap",
    ur: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap"
  });

  const SUPPORTED_LANGS = new Set([
    "ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"
  ]);

  function readStoredTheme() {
    try {
      const raw = window.localStorage?.getItem(PREFS_KEY);
      if (!raw) return "dark";
      const parsed = JSON.parse(raw);
      return parsed?.theme === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  }

  function writeStoredTheme(theme) {
    try {
      const raw = window.localStorage?.getItem(PREFS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const next = { ...(parsed && typeof parsed === "object" ? parsed : {}), theme: theme === "light" ? "light" : "dark" };
      window.localStorage?.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      /* ignore storage errors */
    }
  }

  function updateThemeMeta(isLight) {
    const color = isLight ? LIGHT_BG : DARK_BG;
    let meta = document.querySelector?.('meta[name="theme-color"]');
    if (!meta && document.head && document.createElement) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    if (meta && meta.getAttribute("content") !== color) {
      meta.setAttribute("content", color);
    }
  }

  function applyThemeClasses(theme) {
    const isLight = theme === "light";
    const root = document.documentElement;
    if (root) {
      root.classList?.toggle?.("phase8-light", isLight);
      if (root.dataset) root.dataset.theme = isLight ? "light" : "dark";
      else root.setAttribute?.("data-theme", isLight ? "light" : "dark");
    }
    if (document.body) {
      document.body.classList?.toggle?.("phase8-light", isLight);
    }
    updateThemeMeta(isLight);
    return isLight ? "light" : "dark";
  }

  function resolveActiveLang() {
    try {
      const param = new URLSearchParams(window.location?.search || "").get("lang");
      if (param && SUPPORTED_LANGS.has(param)) return param;
    } catch {
      /* ignore URL errors */
    }
    try {
      const stored = window.localStorage?.getItem(LANG_KEY);
      if (stored && SUPPORTED_LANGS.has(stored)) return stored;
    } catch {
      /* ignore storage errors */
    }
    const htmlLang = String(document.documentElement?.lang || "ar").split("-")[0].toLowerCase();
    return SUPPORTED_LANGS.has(htmlLang) ? htmlLang : "ar";
  }

  function getScriptFontUrl(lang) {
    const code = String(lang || "").split("-")[0].toLowerCase();
    return SCRIPT_FONT_URLS[code] || null;
  }

  function ensureLocaleFont(lang) {
    const code = String(lang || resolveActiveLang()).split("-")[0].toLowerCase();
    const url = SCRIPT_FONT_URLS[code];
    if (!url || !document.head) return false;
    const existing = document.querySelector?.(`link[data-fkh-script-font="${code}"]`);
    if (existing) return false;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.setAttribute("data-fkh-script-font", code);
    document.head.appendChild(link);
    return true;
  }

  // Run immediately in <head> for zero flash of wrong theme and instant script font request.
  const initialTheme = readStoredTheme();
  applyThemeClasses(initialTheme);
  ensureLocaleFont(resolveActiveLang());

  // Keep data-theme, theme-color, and on-demand script fonts synced with dynamic changes.
  if (typeof MutationObserver === "function" && document.documentElement) {
    let syncingTheme = false;
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "lang") {
          ensureLocaleFont(document.documentElement.lang);
        } else if (m.attributeName === "class" && !syncingTheme) {
          syncingTheme = true;
          const isLight = Boolean(document.documentElement.classList?.contains("phase8-light"));
          if (document.documentElement.dataset) {
            const desired = isLight ? "light" : "dark";
            if (document.documentElement.dataset.theme !== desired) {
              document.documentElement.dataset.theme = desired;
            }
          }
          updateThemeMeta(isLight);
          syncingTheme = false;
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "class"] });
  }

  // Sync body class as soon as body is available in case phase8.js hasn't executed yet.
  if (document.addEventListener) {
    document.addEventListener("DOMContentLoaded", () => {
      applyThemeClasses(readStoredTheme());
      ensureLocaleFont(document.documentElement?.lang || resolveActiveLang());
    }, { once: true });
  }

  window.FUNCTIVO_THEME = {
    PREFS_KEY,
    LANG_KEY,
    SCRIPT_FONT_URLS,
    getTheme: () => (document.documentElement?.classList?.contains("phase8-light") ? "light" : readStoredTheme()),
    setTheme: (theme) => {
      const next = theme === "light" ? "light" : "dark";
      writeStoredTheme(next);
      return applyThemeClasses(next);
    },
    toggleTheme: () => {
      const current = document.documentElement?.classList?.contains("phase8-light") ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      writeStoredTheme(next);
      return applyThemeClasses(next);
    },
    ensureLocaleFont,
    getScriptFontUrl
  };
})();
