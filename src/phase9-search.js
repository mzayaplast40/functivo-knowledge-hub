/* Phase 09 — unified local search and discovery. No external service or user data transmission. */
(() => {
  "use strict";

  const DATA = window.FUNCTIVO_DATA || { categories: [] };
  const TAX = window.FUNCTIVO_TAXONOMY || { topics: [] };
  const RECORDS = (window.FUNCTIVO_RECORDS?.records || []).filter(record => window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record) === true);
  const PHASE4 = window.FUNCTIVO_PHASE4 || { software: [], drivers: [], operatingSystems: [], osUpdates: [] };
  const DEVICES = window.FUNCTIVO_DEVICE_SECTIONS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const MAX_QUERY_LENGTH = 120;
  const CACHE_LIMIT = 160;
  const cache = new Map();
  const normalizedVocabulary = new Set();
  const language = () => document.documentElement.lang === "en" ? "en" : "ar";

  function normalize(value) {
    return String(value ?? "")
      .toLocaleLowerCase()
      .normalize("NFKD")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ـ]/g, "")
      .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
      .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[^\p{L}\p{N}\s._+-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function flatten(values) {
    const out = [];
    const visit = (value) => {
      if (value == null) return;
      if (typeof value === "string" || typeof value === "number") {
        const text = String(value).trim();
        if (text) out.push(text);
        return;
      }
      if (Array.isArray(value)) value.forEach(visit);
      else if (typeof value === "object") Object.values(value).forEach(visit);
    };
    visit(values);
    return out;
  }

  const hasArabicScript = (value) => /\p{Script=Arabic}/u.test(String(value ?? ""));
  function splitKeywords(values) {
    const unique = [...new Set(flatten(values))];
    return {
      arabic: unique.filter(hasArabicScript),
      common: unique.filter((value) => !hasArabicScript(value))
    };
  }

  const categoryById = new Map(DATA.categories.map((item) => [item.id, item]));
  const recordById = new Map(RECORDS.map((item) => [item.id, item]));
  const topicById = new Map((TAX.topics || []).map((item) => [item.id, item]));

  function routeFor(item) {
    if (item.kind === "category") return `category.html?id=${encodeURIComponent(item.id)}`;
    if (item.kind === "topic") return `topic.html?id=${encodeURIComponent(item.id)}`;
    if (item.kind === "record") return `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(item.slug || item.id)}`;
    if (item.kind === "deviceSection") return `devices.html#device-${encodeURIComponent(item.id)}`;
    if (item.kind === "osUpdate") return `os-updates.html?id=${encodeURIComponent(item.id)}`;
    return `${item.page}.html?id=${encodeURIComponent(item.id)}`;
  }

  function categoryFields(item) {
    const category = categoryById.get(item.category);
    return category ? [category.name, category.en, category.description, category.descriptionEn] : [];
  }

  function createIndex() {
    const items = [];
    for (const category of DATA.categories) {
      items.push({
        id: category.id, kind: "category", type: "category", category: category.id,
        titleAr: category.name, titleEn: category.en,
        summaryAr: category.description, summaryEn: category.descriptionEn,
        bodyAr: [category.detail, category.sample, ...(category.topics || [])].join(" "),
        bodyEn: [category.detailEn, category.sampleEn, ...(category.topicsEn || [])].join(" "),
        keywords: [...(category.topics || []), ...(category.topicsEn || [])], tags: [...(category.topics || []), ...(category.topicsEn || [])],
        date: "", publisher: "", authors: [], icon: category.icon || "⌕"
      });
    }
    for (const topic of TAX.topics || []) {
      items.push({
        id: topic.id, kind: "topic", type: topic.type, category: topic.category,
        titleAr: topic.title, titleEn: topic.titleEn,
        summaryAr: topic.summary, summaryEn: topic.summaryEn,
        bodyAr: [topic.content, topic.group].join(" "), bodyEn: [topic.contentEn, topic.groupEn].join(" "),
        keywords: [...(topic.keywords || []), ...(topic.tags || []), topic.group, topic.groupEn], tags: topic.tags || [],
        date: "", publisher: "", authors: [], icon: categoryById.get(topic.category)?.icon || "⌕"
      });
    }
    for (const record of RECORDS) {
      const fieldsAr = flatten((record.fields || []).map((field) => [field.label, field.value]));
      const fieldsEn = flatten((record.fields || []).map((field) => [field.labelEn, field.valueEn]));
      const sectionsAr = flatten((record.sections || []).map((section) => [section.title, section.body]));
      const sectionsEn = flatten((record.sections || []).map((section) => [section.titleEn, section.bodyEn]));
      const domainFactsAr = flatten((record.domainProfile?.facts || []).map((fact) => [fact.label, fact.value]));
      const domainFactsEn = flatten((record.domainProfile?.facts || []).map((fact) => [fact.labelEn, fact.valueEn]));
      const domainMeta = flatten([record.domainProfile?.domain, record.domainProfile?.subdomain, record.domainProfile?.authority, record.domainProfile?.version]);
      const sourceNames = flatten((record.sources || []).map((source) => [source.title, source.publisher, source.usedFor]));
      const sourcePublishers = [...new Set((record.sources || []).map((source) => source.publisher).filter(Boolean))];
      items.push({
        id: record.id, slug: record.slug || record.id, kind: "record", type: record.type, category: record.category,
        titleAr: record.title, titleEn: record.titleEn,
        summaryAr: record.summary, summaryEn: record.summaryEn,
        bodyAr: [record.description, ...sectionsAr, ...fieldsAr, ...domainFactsAr, record.domainProfile?.limitations?.ar].join(" "),
        bodyEn: [record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn, record.domainProfile?.scope, record.domainProfile?.limitations?.en].join(" "),
        keywords: [...(record.aliases || []), ...(record.tags || []), ...sourceNames, ...domainMeta, ...domainFactsAr, ...domainFactsEn, record.primaryUrl], tags: record.tags || [],
        date: record.lastVerified || "", publisher: sourcePublishers.join(" · "), sourcePublishers,
        authors: flatten(record.authors || record.author || record.authorName), icon: record.icon || "⌕",
        imageCreator: record.image?.creator || ""
      });
    }
    const phaseItems = [
      ...(PHASE4.software || []).map((item) => ({ ...item, kind: "phase4", page: "software", type: "software", category: item.category || "software", keywords: [...(item.tags || []), item.publisher, item.publisherEn, item.version, item.model, item.modelNumber, item.partNumber, item.partNumbers, item.sku, item.mpn, item.productCode, item.hardwareId, item.hardwareIds, ...(item.platforms || []), ...(item.architectures || [])] })),
      ...(PHASE4.drivers || []).map((item) => ({ ...item, kind: "phase4", page: "drivers", type: "driver", category: item.category || "drivers", keywords: [...(item.tags || []), item.manufacturer, item.manufacturerEn, item.device, item.deviceEn, item.driverName, item.driverNameEn, item.version, item.model, item.modelNumber, item.partNumber, item.partNumbers, item.sku, item.mpn, item.productCode, item.hardwareId, item.hardwareIds, ...(item.operatingSystems || []), ...(item.architectures || [])] })),
      ...(PHASE4.operatingSystems || []).map((item) => ({ ...item, kind: "phase4", page: "operating-systems", type: "os", category: item.category || "operating-systems", keywords: [...(item.tags || []), item.family, item.familyEn, item.version, item.build, ...(item.architecture || [])] })),
      ...(PHASE4.osUpdates || []).map((item) => ({ ...item, kind: "osUpdate", page: "os-updates", type: "os-update", category: "operating-systems", keywords: [item.updateId, item.family, item.familyEn, item.updateType, item.classification, ...(item.affectedBuilds || []), ...(item.osReleaseIds || []), ...(item.tags || [])] }))
    ];
    for (const section of DEVICES) {
      items.push({
        id: section.id, kind: "deviceSection", type: "device", page: "devices", category: "devices",
        titleAr: section.title, titleEn: section.titleEn,
        summaryAr: section.summary, summaryEn: section.summaryEn,
        bodyAr: (section.categories || []).map((entry) => entry[0]).join(" "),
        bodyEn: (section.categories || []).map((entry) => entry[1]).join(" "),
        keywords: section.keywords || [], tags: (section.categories || []).flat(), date: "", publisher: "", authors: [], icon: section.icon || "▣"
      });
    }
    for (const item of phaseItems) {
      const sourceNames = flatten((item.sources || []).map((source) => [source.title, source.publisher, source.usedFor]));
      const sourcePublishers = [...new Set((item.sources || []).map((source) => source.publisher).filter(Boolean))];
      const phaseBodyAr = [item.notes, item.requirements, item.compatibility, item.device, item.driverName, item.manufacturer, item.family, item.license, ...(item.changes || []).map(change => change.text), ...(item.knownIssues || []).map(issue => issue.text)].filter(Boolean).join(" ");
      const phaseBodyEn = [item.notesEn, item.requirementsEn, item.compatibilityEn, item.deviceEn, item.driverNameEn, item.manufacturerEn, item.familyEn, item.licenseEn, ...(item.changes || []).map(change => change.textEn), ...(item.knownIssues || []).map(issue => issue.textEn)].filter(Boolean).join(" ");
      items.push({
        id: item.id, kind: item.kind || "phase4", page: item.page, type: item.type, category: item.category,
        titleAr: item.title, titleEn: item.titleEn,
        summaryAr: item.summary, summaryEn: item.summaryEn,
        bodyAr: phaseBodyAr, bodyEn: phaseBodyEn,
        keywords: [...(item.keywords || []), ...(item.tags || []), ...sourceNames, item.publisher, item.publisherEn, item.manufacturer, item.manufacturerEn, item.device, item.deviceEn, item.driverName, item.driverNameEn, item.version, item.build, ...(item.platforms || []), ...(item.architectures || []), ...(item.operatingSystems || [])],
        tags: item.tags || [], date: item.releaseDate || item.lastVerified || "",
        publisher: item.publisher || item.manufacturer || sourcePublishers.join(" · "),
        sourcePublishers, authors: flatten(item.authors || item.author || item.authorName),
        icon: item.type === "software" ? "APP" : item.type === "driver" ? "DRV" : item.type === "os-update" ? "UPD" : "OS"
      });
    }
    for (const item of items) {
      item.title = item.titleAr || item.titleEn || "";
      item.titleEn = item.titleEn || item.titleAr || "";
      item.summaryAr = item.summaryAr || "";
      item.summaryEn = item.summaryEn || "";
      item.titleNormAr = normalize(item.titleAr);
      item.titleNormEn = normalize(item.titleEn);
      const localizedKeywords = splitKeywords([...(item.keywords || []), ...(item.tags || [])]);
      const category = categoryById.get(item.category);
      const categoryKeywordsAr = [category?.name, category?.description, category?.detail, ...(category?.topics || [])];
      const categoryKeywordsEn = [category?.en, category?.descriptionEn, category?.detailEn, ...(category?.topicsEn || [])];
      // Keep Arabic aliases inside the Arabic corpus. Official Latin names, model numbers,
      // versions and publisher names remain searchable in both locales.
      const sharedKeywords = localizedKeywords.common;
      item.searchAr = normalize([
        item.titleAr, item.summaryAr, item.bodyAr, localizedKeywords.arabic,
        sharedKeywords, categoryKeywordsAr
      ].join(" "));
      item.searchEn = normalize([
        item.titleEn, item.summaryEn, item.bodyEn,
        sharedKeywords, categoryKeywordsEn
      ].join(" "));
      item.tokensAr = [...new Set(item.searchAr.split(" ").filter((word) => word.length >= 2))];
      item.tokensEn = [...new Set(item.searchEn.split(" ").filter((word) => word.length >= 2))];
      item.tokens = [...new Set([...item.tokensAr, ...item.tokensEn])];
      item.href = routeFor(item);
      item.availableLanguages = [item.titleAr && item.summaryAr ? "ar" : "", item.titleEn && item.summaryEn ? "en" : ""].filter(Boolean);
      if (item.date) item.timestamp = Date.parse(`${item.date}T00:00:00Z`) || 0;
      else item.timestamp = 0;
      for (const word of item.tokens) normalizedVocabulary.add(word);
    }
    return items;
  }

  const INDEX = createIndex();
  const SYNONYMS = new Map();
  function addSynonyms(words) {
    for (const word of words) {
      const key = normalize(word);
      const values = words.map(normalize).filter((value) => value && value !== key);
      SYNONYMS.set(key, values);
    }
  }
  [
    ["حاسب", "كمبيوتر", "computer", "pc"],
    ["حاسوب", "كمبيوتر", "computer", "pc"],
    ["لابتوب", "محمول", "laptop", "notebook"],
    ["طابعة", "printer", "طابعه"],
    ["ذكاء اصطناعي", "artificial intelligence", "ai"],
    ["ويندوز", "windows"],
    ["شبكة", "network", "شبكات"],
    ["موبايل", "هاتف", "smartphone", "phone"],
    ["تطبيق", "app", "application"],
    ["تعريف", "driver", "device driver"],
    ["شركة", "company", "corporation"],
    ["برنامج", "software", "application"]
  ].forEach(addSynonyms);

  function levenshteinWithinOne(left, right) {
    if (left === right) return true;
    if (Math.abs(left.length - right.length) > 1 || Math.min(left.length, right.length) < 4) return false;
    let i = 0, j = 0, edits = 0;
    while (i < left.length && j < right.length) {
      if (left[i] === right[j]) { i += 1; j += 1; continue; }
      edits += 1;
      if (edits > 1) return false;
      if (left.length > right.length) i += 1;
      else if (right.length > left.length) j += 1;
      else { i += 1; j += 1; }
    }
    if (i < left.length || j < right.length) edits += 1;
    return edits <= 1;
  }

  function expandTerms(query) {
    // Split Arabic conjunction واو when users attach it directly to Latin model names/acronyms (e.g. وSSD).
    const words = normalize(query).replace(/(^|\s)و(?=[a-z0-9])/g, "$1").split(" ").filter(Boolean);
    const phraseAlternatives = SYNONYMS.get(normalize(query)) || [];
    const expanded = words.map((word) => ({ word, alternatives: [...(SYNONYMS.get(word) || []), ...phraseAlternatives] }));
    return { words, expanded };
  }

  function scoreEntry(item, query, options = {}) {
    const { words, expanded } = expandTerms(query);
    if (!words.length) return 0;
    const lang = options.language === "en" ? "en" : "ar";
    const searchLanguage = options.languageFilter === "en" || options.languageFilter === "ar" ? options.languageFilter : lang;
    const title = searchLanguage === "en" ? item.titleNormEn : item.titleNormAr;
    const summary = normalize(searchLanguage === "en" ? item.summaryEn : item.summaryAr);
    const body = normalize(searchLanguage === "en" ? item.bodyEn : item.bodyAr);
    const all = searchLanguage === "en" ? item.searchEn : item.searchAr;
    const availableTokens = searchLanguage === "en" ? item.tokensEn : item.tokensAr;
    let score = 0;
    let matchedCount = 0;
    for (const part of expanded) {
      const candidates = [part.word, ...part.alternatives];
      let best = 0;
      for (const term of candidates) {
        if (title === term) best = Math.max(best, 120);
        else if (title.startsWith(term)) best = Math.max(best, 85);
        else if (title.includes(term)) best = Math.max(best, 72);
        else if (availableTokens.some((token) => token.startsWith(term))) best = Math.max(best, 52);
        else if (all.includes(term)) best = Math.max(best, 35);
        else if (summary.includes(term)) best = Math.max(best, 24);
        else if (body.includes(term)) best = Math.max(best, 12);
      }
      if (!best && part.word.length >= 4) {
        const near = availableTokens.some((token) => levenshteinWithinOne(part.word, token));
        if (near) best = 8;
      }
      if (!best) return 0;
      matchedCount += 1;
      score += best;
    }
    if (words.length > 1 && title.includes(normalize(query))) score += 35;
    if (item.kind === "record" || item.kind === "phase4") score += 2;
    return score + matchedCount;
  }

  function search(query, options = {}) {
    const safeQuery = String(query ?? "").slice(0, MAX_QUERY_LENGTH).trim();
    const lang = options.language === "en" ? "en" : "ar";
    const key = JSON.stringify({ q: normalize(safeQuery), lang, languageFilter: options.languageFilter || "all", category: options.category || "all", type: options.type || "all", date: options.date || "all", publisher: options.publisher || "all", sort: options.sort || "relevance", limit: options.limit || 1000 });
    if (cache.has(key)) return cache.get(key).slice();
    let results = INDEX.filter((item) => {
      if (options.category && options.category !== "all" && item.category !== options.category) return false;
      if (options.type && options.type !== "all" && item.type !== options.type && item.kind !== options.type) return false;
      if (options.languageFilter && options.languageFilter !== "all" && !item.availableLanguages.includes(options.languageFilter)) return false;
      if (options.publisher && options.publisher !== "all" && ![item.publisher, ...(item.sourcePublishers || [])].includes(options.publisher)) return false;
      if (options.date && options.date !== "all") {
        if (!item.timestamp) return false;
        const ageDays = (Date.now() - item.timestamp) / 86400000;
        if (options.date === "dated") return true;
        if (ageDays < 0) return false;
        if (options.date === "90d" && ageDays > 90) return false;
        if (options.date === "365d" && ageDays > 365) return false;
        if (options.date === "older" && ageDays <= 365) return false;
      }
      return true;
    }).map((item) => ({
      ...item,
      displayTitle: lang === "en" ? item.titleEn : item.titleAr,
      displaySummary: lang === "en" ? item.summaryEn : item.summaryAr,
      score: safeQuery ? scoreEntry(item, safeQuery, { language: lang, languageFilter: options.languageFilter }) : 0
    })).filter((item) => !safeQuery || item.score > 0);
    const sort = options.sort || "relevance";
    if (sort === "az") results.sort((a, b) => a.displayTitle.localeCompare(b.displayTitle, lang));
    else if (sort === "za") results.sort((a, b) => b.displayTitle.localeCompare(a.displayTitle, lang));
    else if (sort === "newest") results.sort((a, b) => b.timestamp - a.timestamp || b.score - a.score || a.displayTitle.localeCompare(b.displayTitle, lang));
    else results.sort((a, b) => b.score - a.score || b.timestamp - a.timestamp || a.displayTitle.localeCompare(b.displayTitle, lang));
    const result = results.slice(0, Math.max(1, Math.min(Number(options.limit) || 1000, INDEX.length)));
    cache.set(key, result);
    if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value);
    return result.slice();
  }

  function suggestCorrection(query) {
    const words = normalize(query).split(" ").filter((word) => word.length >= 4);
    if (!words.length) return "";
    const corrected = words.map((word) => {
      if ([...INDEX].some((item) => item.tokens.includes(word))) return word;
      let closest = "", shortest = 2;
      for (const candidate of normalizedVocabulary) {
        if (Math.abs(candidate.length - word.length) > 1) continue;
        if (levenshteinWithinOne(word, candidate)) {
          const distance = word.length === candidate.length ? 1 : 1;
          if (distance < shortest) { closest = candidate; shortest = distance; }
        }
      }
      return closest || word;
    });
    if (corrected.every((word, index) => word === words[index])) return "";
    return corrected.join(" ");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function highlight(value, query) {
    const original = String(value ?? "");
    const terms = [...new Set(String(query || "").trim().split(/\s+/).filter((term) => term.length >= 2))].sort((a, b) => b.length - a.length);
    if (!terms.length) return escapeHtml(original);
    const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    try {
      const regex = new RegExp(`(${pattern})`, "giu");
      return original.split(regex).map((part, index) => index % 2 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)).join("");
    } catch { return escapeHtml(original); }
  }

  window.FUNCTIVO_SEARCH = Object.freeze({
    version: 9,
    index: INDEX,
    normalize,
    search,
    suggestCorrection,
    highlight,
    get count() { return INDEX.length; }
  });

  function injectGlobalSearch() {
    const actions = $(".header-actions");
    if (!actions || $("#phase9SearchTrigger")) return;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = "phase9SearchTrigger";
    trigger.className = "phase9-search-trigger icon-button";
    trigger.setAttribute("aria-label", language() === "en" ? "Open search (Ctrl or Command + K)" : "فتح البحث (Ctrl أو Command + K)");
    trigger.title = language() === "en" ? "Search · Ctrl K" : "بحث · Ctrl K";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg>';
    const lang = $(".language-menu-wrap", actions);
    if (lang) lang.after(trigger); else actions.prepend(trigger);

    const overlay = document.createElement("div");
    overlay.className = "phase9-search-overlay";
    overlay.id = "phase9SearchOverlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <section class="phase9-search-dialog" role="dialog" aria-modal="true" aria-labelledby="phase9SearchTitle">
        <div class="phase9-search-topline"><span class="phase9-search-kicker">FUNCTIVO · DISCOVERY</span><button type="button" class="phase9-search-close" id="phase9SearchClose" aria-label="${language() === "en" ? "Close search" : "إغلاق البحث"}">×</button></div>
        <h2 id="phase9SearchTitle">${language() === "en" ? "What would you like to discover?" : "ما الذي تريد اكتشافه؟"}</h2>
        <label class="phase9-search-input-wrap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg><input id="phase9GlobalSearchInput" type="search" maxlength="${MAX_QUERY_LENGTH}" autocomplete="off" placeholder="${language() === "en" ? "Search topics, companies, devices and software..." : "ابحث عن موضوع أو شركة أو جهاز أو برنامج..."}" aria-label="${language() === "en" ? "Search the knowledge hub" : "ابحث في الموسوعة"}" role="combobox" aria-autocomplete="list" aria-controls="phase9GlobalSearchResults" aria-expanded="false"><kbd>ESC</kbd></label>
        <div class="phase9-search-meta"><span>${language() === "en" ? "Search across the entire knowledge index" : "بحث شامل في فهرس الموسوعة"}</span><span>${language() === "en" ? "↑ ↓ Navigate · Enter Open" : "↑ ↓ للتنقل · Enter للفتح"}</span></div>
        <div class="phase9-search-results" id="phase9GlobalSearchResults" role="listbox" aria-label="${language() === "en" ? "Search suggestions" : "اقتراحات البحث"}"><div class="phase9-search-empty">${language() === "en" ? "Start typing to explore the knowledge hub." : "ابدأ الكتابة لاستكشاف الموسوعة."}</div></div>
        <div class="phase9-search-footer"><span>${language() === "en" ? `${INDEX.length} knowledge entries` : `${INDEX.length} عنصرًا معرفيًا`}</span><a id="phase9ViewAll" href="search.html">${language() === "en" ? "Advanced search ↗" : "البحث المتقدم ←"}</a></div>
      </section>`;
    document.body.append(overlay);

    const input = $("#phase9GlobalSearchInput", overlay);
    const results = $("#phase9GlobalSearchResults", overlay);
    const close = $("#phase9SearchClose", overlay);
    const viewAll = $("#phase9ViewAll", overlay);
    const refreshLabels = () => {
      const english = language() === "en";
      trigger.setAttribute("aria-label", english ? "Open search (Ctrl or Command + K)" : "فتح البحث (Ctrl أو Command + K)");
      trigger.title = english ? "Search · Ctrl K" : "بحث · Ctrl K";
      close.setAttribute("aria-label", english ? "Close search" : "إغلاق البحث");
      $("#phase9SearchTitle", overlay).textContent = english ? "What would you like to discover?" : "ما الذي تريد اكتشافه؟";
      input.placeholder = english ? "Search topics, companies, devices and software..." : "ابحث عن موضوع أو شركة أو جهاز أو برنامج...";
      input.setAttribute("aria-label", english ? "Search the knowledge hub" : "ابحث في الموسوعة");
      $(".phase9-search-meta", overlay).innerHTML = `<span>${english ? "Search across the entire knowledge index" : "بحث شامل في فهرس الموسوعة"}</span><span>${english ? "↑ ↓ Navigate · Enter Open" : "↑ ↓ للتنقل · Enter للفتح"}</span>`;
      $(".phase9-search-results", overlay).setAttribute("aria-label", english ? "Search suggestions" : "اقتراحات البحث");
      viewAll.textContent = english ? "Advanced search ↗" : "البحث المتقدم ←";
      $(".phase9-search-footer > span", overlay).textContent = english ? `${INDEX.length} knowledge entries` : `${INDEX.length} عنصرًا معرفيًا`;
      if (input.value.trim()) renderGlobalResults(input.value);
      else showEmpty(english ? "Start typing to explore the knowledge hub." : "ابدأ الكتابة لاستكشاف الموسوعة.");
    };
    const languageObserver = new MutationObserver(() => refreshLabels());
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    let timer = 0;
    let activeIndex = -1;
    let lastFocus = null;
    let currentResults = [];

    function showEmpty(text) {
      results.innerHTML = `<div class="phase9-search-empty">${escapeHtml(text)}</div>`;
      input.setAttribute("aria-expanded", "false");
      currentResults = [];
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
    }

    function updateViewAll() {
      const url = new URL("search.html", location.href);
      const query = input.value.trim();
      if (query) url.searchParams.set("q", query);
      else url.searchParams.delete("q");
      url.searchParams.set("lang", language());
      viewAll.href = url.href;
    }

    function renderGlobalResults(query) {
      const value = String(query || "").slice(0, MAX_QUERY_LENGTH).trim();
      updateViewAll();
      if (!value) {
        showEmpty(language() === "en" ? "Start typing to explore the knowledge hub." : "ابدأ الكتابة لاستكشاف الموسوعة.");
        return;
      }
      const found = search(value, { language: language(), limit: 7 });
      currentResults = found;
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
      if (!found.length) {
        const correction = suggestCorrection(value);
        showEmpty(correction
          ? (language() === "en" ? `No exact matches. Try “${correction}”.` : `لم نجد تطابقًا. جرّب «${correction}».`)
          : (language() === "en" ? "No matches. Try another keyword or open advanced search." : "لا توجد نتائج مطابقة. جرّب كلمة أخرى أو افتح البحث المتقدم."));
        updateViewAll();
        return;
      }
      const correction = found[0]?.score < 20 ? suggestCorrection(value) : "";
      results.innerHTML = `${correction ? `<button type="button" class="phase9-search-correction" id="phase9ApplyCorrection">${language() === "en" ? `Search instead for “${escapeHtml(correction)}”` : `ابحث بدلًا من ذلك عن «${escapeHtml(correction)}»`}</button>` : ""}` + found.map((item, index) => {
        const category = categoryById.get(item.category);
        const group = item.kind === "category" ? (language() === "en" ? "Knowledge field" : "مجال معرفي")
          : item.kind === "topic" ? (language() === "en" ? "Topic" : "موضوع")
          : item.kind === "record" ? (language() === "en" ? "Reference profile" : "ملف مرجعي")
          : (language() === "en" ? "Technical directory" : "دليل تقني");
        return `<a id="phase9SearchResult-${index}" class="phase9-search-result" role="option" aria-selected="false" data-result-index="${index}" href="${escapeHtml(item.href)}"><span class="phase9-search-result-icon">${escapeHtml(item.icon || category?.icon || "⌕")}</span><span class="phase9-search-result-copy"><strong>${highlight(item.displayTitle, value)}</strong><small>${escapeHtml(group)}${category ? ` · ${escapeHtml(language() === "en" ? category.en : category.name)}` : ""}</small></span><span class="phase9-search-result-arrow">↗</span></a>`;
      }).join("");
      input.setAttribute("aria-expanded", "true");
      $("#phase9ApplyCorrection", results)?.addEventListener("click", () => {
        input.value = correction;
        renderGlobalResults(correction);
        input.focus();
      });
      updateViewAll();
    }

    function scheduleSearch(query) {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => renderGlobalResults(query), 110);
    }

    function setActive(index) {
      const nodes = $$("[data-result-index]", results);
      if (!nodes.length) return;
      activeIndex = Math.max(0, Math.min(nodes.length - 1, index));
      nodes.forEach((node, current) => {
        node.setAttribute("aria-selected", String(current === activeIndex));
        node.classList.toggle("is-active", current === activeIndex);
      });
      input.setAttribute("aria-activedescendant", `phase9SearchResult-${activeIndex}`);
      nodes[activeIndex].scrollIntoView({ block: "nearest" });
    }

    function open() {
      if (overlay.hidden) {
        lastFocus = document.activeElement;
        overlay.hidden = false;
        document.body.classList.add("phase9-search-open");
        trigger.setAttribute("aria-expanded", "true");
        input.value = "";
        renderGlobalResults("");
        window.requestAnimationFrame(() => input.focus());
      }
    }

    function dismiss() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("phase9-search-open");
      trigger.setAttribute("aria-expanded", "false");
      if (lastFocus?.isConnected) lastFocus.focus();
    }

    trigger.addEventListener("click", open);
    close.addEventListener("click", dismiss);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) dismiss(); });
    input.addEventListener("input", () => scheduleSearch(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && currentResults.length) { event.preventDefault(); setActive(activeIndex + 1); }
      else if (event.key === "ArrowUp" && currentResults.length) { event.preventDefault(); setActive(activeIndex < 0 ? currentResults.length - 1 : activeIndex - 1); }
      else if (event.key === "Enter") {
        event.preventDefault();
        const selected = results.querySelector(`[data-result-index="${activeIndex}"]`);
        if (selected) location.href = selected.href;
        else location.href = viewAll.href;
      } else if (event.key === "Escape") { event.preventDefault(); dismiss(); }
    });
    overlay.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const focusable = $$('button:not([disabled]), input:not([disabled]), a[href]', overlay).filter((node) => node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); open(); return; }
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); open(); return; }
      if (event.key === "Escape" && !overlay.hidden) dismiss();
    });


  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectGlobalSearch, { once: true });
  else injectGlobalSearch();
})();
