/* Phase 05: SEO metadata and structured data helpers. */
(() => {
  "use strict";

  const config = window.FUNCTIVO_SITE_CONFIG || {};
  const origin = String((config.origin !== undefined ? config.origin : config.hubOrigin) || "").trim().replace(/\/+$/, "");
  const rawBasePath = String(config.basePath || "").trim();
  const basePath = rawBasePath && rawBasePath !== "/" ? (`/${rawBasePath.replace(/^\/+|\/+$/g, "")}`) : "";
  const implementedContentLocales = new Set(["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"]);
  const availableUiLocales = new Set(Object.keys(window.FUNCTIVO_I18N || {}));
  const configuredLocales = Array.isArray(config.supportedLocales) && config.supportedLocales.length
    ? config.supportedLocales.map(String)
    : ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const supportedLocales = [...new Set(configuredLocales)].filter(locale =>
    implementedContentLocales.has(locale) && availableUiLocales.has(locale)
  );
  if (!supportedLocales.length) supportedLocales.push("ar");
  const requestedDefaultLocale = String(config.defaultLocale || "ar");
  const defaultLocale = supportedLocales.includes(requestedDefaultLocale)
    ? requestedDefaultLocale
    : (supportedLocales.includes("ar") ? "ar" : supportedLocales[0]);
  const validOrigin = /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin);
  const routeParameters = {
    "category.html": ["id"],
    "topic.html": ["id"],
    "record.html": ["type", "id"],
    "software-release-notes.html": ["id"],
    "technical-update-center.html": ["type", "id"],
    "os-updates.html": ["id"]
  };

  const pageFile = (pathname) => String(pathname || "/").split("/").filter(Boolean).pop() || "";
  const canonicalPath = (pathname) => {
    const raw = String(pathname || "/");
    const cleaned = raw === "/index.html" || raw.endsWith("/index.html") ? raw.slice(0, -"index.html".length) : (raw || "/");
    const withLeading = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
    if (!basePath) return withLeading;
    if (withLeading === basePath) return `${basePath}/`;
    if (withLeading.startsWith(`${basePath}/`)) return withLeading;
    return `${basePath}${withLeading}`;
  };

  function currentLocale(preferred) {
    const requested = String(preferred || new URLSearchParams(location.search).get("lang") || document.documentElement.lang || defaultLocale);
    return supportedLocales.includes(requested) ? requested : defaultLocale;
  }

  function routeQuery(locale) {
    const source = new URLSearchParams(location.search);
    const allowed = routeParameters[pageFile(location.pathname)] || [];
    const result = new URLSearchParams();

    // Record pages are identified by both type and ID. An incomplete pair is not
    // emitted as a distinct canonical route.
    if (allowed.includes("type") && (!source.get("type") || !source.get("id"))) {
      // Keep neither identifier when the pair is incomplete.
    } else {
      for (const key of allowed) {
        const value = source.get(key);
        if (value) result.set(key, value);
      }
    }

    if (locale !== defaultLocale) result.set("lang", locale);
    return result;
  }

  function localizedUrl(locale) {
    const target = new URL(canonicalPath(location.pathname), origin);
    target.search = routeQuery(locale).toString();
    return target;
  }

  function removeGeneratedLinks() {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.remove();
  }

  function refreshLinks(locale) {
    removeGeneratedLinks();
    if (!validOrigin) {
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.content = "";
      return;
    }

    const canonicalUrl = localizedUrl(locale);
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = canonicalUrl.href;
    document.head.append(canonical);

    supportedLocales.forEach((code) => {
      const alternate = document.createElement("link");
      alternate.rel = "alternate";
      alternate.hreflang = code;
      alternate.href = localizedUrl(code).href;
      document.head.append(alternate);
    });

    const xDefault = document.createElement("link");
    xDefault.rel = "alternate";
    xDefault.hreflang = "x-default";
    xDefault.href = localizedUrl(defaultLocale).href;
    document.head.append(xDefault);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.append(ogUrl);
    }
    ogUrl.content = canonicalUrl.href;
  }

  const addMeta = (key, value, attr = "name") => {
    if (!value) return;
    let node = document.querySelector(`meta[${attr}="${key}"]`);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute(attr, key);
      document.head.append(node);
    }
    node.content = value;
  };

  window.FUNCTIVO_UPDATE_SEO = (options = {}) => {
    const locale = currentLocale(options.lang);
    const description = String(options.description ?? document.querySelector('meta[name="description"]')?.content ?? "");
    const pageTitle = String(options.title ?? document.title ?? "");

    if (options.title && pageTitle) document.title = pageTitle;
    if (options.description && description) addMeta("description", description.slice(0, 155));

    document.documentElement.lang = locale;
    document.documentElement.dir = (locale === "ar" || locale === "ur") ? "rtl" : "ltr";
    refreshLinks(locale);

    addMeta("og:type", "website", "property");
    addMeta("og:site_name", "Functivo Knowledge Hub", "property");
    const ogLocales = { ar: "ar_AR", en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_PT", it: "it_IT", ru: "ru_RU", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", hi: "hi_IN", bn: "bn_BD", tr: "tr_TR", id: "id_ID", ur: "ur_PK" };
    addMeta("og:locale", ogLocales[locale] || "ar_AR", "property");
    addMeta("og:title", pageTitle, "property");
    addMeta("og:description", description, "property");
    const buildDynamicOgPath = () => {
      const params = new URLSearchParams();
      params.set("lang", locale);
      const currentFile = pageFile(location.pathname);
      const searchParams = new URLSearchParams(location.search);
      const safeId = (raw) => (/^[a-z0-9][a-z0-9._-]{0,119}$/i.test(String(raw || "")) ? String(raw) : "");
      if (currentFile === "record.html") {
        const recId = safeId(searchParams.get("id"));
        const recType = safeId(searchParams.get("type"));
        if (recId) params.set("id", recId);
        if (recType) params.set("type", recType);
      } else if (currentFile === "topic.html") {
        const topicId = safeId(searchParams.get("id"));
        if (topicId) {
          params.set("kind", "topic");
          params.set("id", topicId);
        }
      }
      return `${basePath}/api/og?${params.toString()}`;
    };
    const explicitImage = options.image ? String(options.image) : "";
    const existingImage = explicitImage || buildDynamicOgPath();
    let shareImage = existingImage;
    if (validOrigin) {
      try {
        const target = existingImage.startsWith("/") || /^https?:\/\//i.test(existingImage)
          ? existingImage
          : `${basePath}/${existingImage}`;
        shareImage = new URL(target, `${origin}${basePath}/`).href;
      } catch {
        shareImage = `${origin}${basePath}/api/og?lang=${encodeURIComponent(locale)}`;
      }
    }
    addMeta("og:image", shareImage, "property");
    addMeta("og:image:type", "image/svg+xml", "property");
    addMeta("og:image:width", "1200", "property");
    addMeta("og:image:height", "630", "property");
    addMeta("og:image:alt", pageTitle || "Functivo Knowledge Hub", "property");
    addMeta("twitter:card", "summary_large_image");
    addMeta("twitter:title", pageTitle);
    addMeta("twitter:description", description);
    addMeta("twitter:image", shareImage);

    const existingSchema = document.querySelector("#pageSchema, script[type=\"application/ld+json\"]");
    if (existingSchema && existingSchema.id === "pageSchema") {
      try {
        const parsed = JSON.parse(existingSchema.textContent || "{}");
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          parsed.inLanguage = locale;
          if (pageTitle) parsed.name = pageTitle;
          if (description) parsed.description = description;
          existingSchema.textContent = JSON.stringify(parsed);
        }
      } catch { /* keep valid existing schema */ }
    }

    const robots = document.querySelector('meta[name="robots"]');
    if (robots && /(^|\/)(saved|search)\.html$/.test(location.pathname)) robots.content = "noindex,follow";
  };

  const initialLocale = currentLocale();
  const pageName = document.body.dataset.seoName || document.title;
  const description = document.querySelector('meta[name="description"]')?.content || "";
  const schemaNode = document.querySelector('script[type="application/ld+json"]');
  if (!schemaNode) {
    const schema = { "@context": "https://schema.org", "@type": "WebPage", name: pageName, description, inLanguage: initialLocale };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.append(script);
  }

  window.FUNCTIVO_UPDATE_SEO({ lang: initialLocale, description, title: document.title });
})();
