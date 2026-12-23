/* Phase 06 — local editorial operations. This is not a production authentication or publishing service. */
(() => {
  "use strict";
  const DB_NAME = "functivo-knowledge-admin", DB_VERSION = 2, STORE = "workspace", KEY = "workspace-v1";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (v = "") => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const VALID_TYPES = new Set(["definition", "company", "brand", "device", "product", "software", "driver", "os"]);
  const VALID_STATUSES = new Set(["published", "draft", "review"]);
  const LIFECYCLE_STATUSES = new Set(["Draft", "In Review", "Approved", "Published", "Needs Update", "Archived"]);
  const SOURCE_STATUSES = new Set(["needs-review", "verified", "broken", "retired"]);
  const LINK_STATUSES = new Set(["unreviewed", "reachable", "broken", "needs-followup"]);
  const getSchemas = () => window.FUNCTIVO_DATA_SCHEMAS || null;
  const safeStatus = value => VALID_STATUSES.has(value) ? value : "review";
  const safeContentStatus = (value, fallbackStatus = "draft") => LIFECYCLE_STATUSES.has(value) ? value : (fallbackStatus === "published" ? "Published" : fallbackStatus === "draft" ? "Draft" : "In Review");
  const safeType = value => VALID_TYPES.has(value) ? value : "definition";
  const safeText = (value, max = 4000) => typeof value === "string" ? value.slice(0, max) : "";
  const safeHttps = value => { const schemas = getSchemas(); if (schemas && typeof schemas.isHttpsUrl === "function") { const raw = String(value || "").trim(); if (!schemas.isHttpsUrl(raw)) return ""; } try { const url = new URL(String(value || "")); return url.protocol === "https:" && !!url.hostname && !url.username && !url.password ? url.href : ""; } catch { return ""; } };
  const today = () => new Date().toISOString().slice(0, 10);
  const makeId = prefix => `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`}`;
  let language = "ar", db = null, state = emptyState();

  function validateAdminRecord(record) {
    const schemas = getSchemas();
    if (!schemas || typeof schemas.validateRecord !== "function") {
      return { valid: false, errors: [{ code: "SCHEMA_UNAVAILABLE", field: "schema", message: "Central data schemas (src/data-schemas.js) are not loaded." }], warnings: [] };
    }
    const candidate = {
      ...record,
      slug: record.slug || record.id,
      contentStatus: safeContentStatus(record.contentStatus, record.status),
      lastVerified: record.lastVerified || record.verifiedAt || ""
    };
    return schemas.validateRecord(candidate, candidate.type);
  }
  function emptyState() { return { records: [], activity: [], versions: [], sourceMeta: {}, linkReviews: {}, updates: [], updatedAt: null }; }
  function normalizeRecord(r) {
    if (!r || typeof r !== "object" || Array.isArray(r) || typeof r.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(r.id)) return null;
    const status = safeStatus(r.status);
    const record = { ...r, id: r.id, type: safeType(r.type), status, contentStatus: safeContentStatus(r.contentStatus, status), title: safeText(r.title, 500), titleEn: safeText(r.titleEn, 500), summary: safeText(r.summary, 6000), summaryEn: safeText(r.summaryEn, 6000), category: safeText(r.category, 240), publisher: safeText(r.publisher, 240), lastVerified: safeText(r.lastVerified, 30), verifiedAt: safeText(r.verifiedAt, 30), officialUrl: safeHttps(r.officialUrl), primaryUrl: safeHttps(r.primaryUrl) };
    record.sources = Array.isArray(r.sources) ? r.sources.filter(x => x && typeof x === "object" && !Array.isArray(x) && safeHttps(x.url)).map(x => ({ ...x, title: safeText(x.title, 500), publisher: safeText(x.publisher, 240), url: safeHttps(x.url), verifiedAt: safeText(x.verifiedAt, 30), status: safeText(x.status, 40) })) : [];
    return record;
  }
  function normalizeWorkspace(value) {
    if (!value || typeof value !== "object" || !Array.isArray(value.records)) return null;
    const seenRecordIds = new Set();
    const records = value.records.map(normalizeRecord).filter(r => { if (!r || seenRecordIds.has(r.id)) return false; seenRecordIds.add(r.id); return true; });
    const activity = Array.isArray(value.activity) ? value.activity.filter(a => a && typeof a === "object").slice(0, 500).map(a => ({ id: safeText(a.id, 100), actionAr: safeText(a.actionAr, 240), actionEn: safeText(a.actionEn, 240), recordId: safeText(a.recordId, 120), at: Number.isFinite(Date.parse(a.at)) ? new Date(a.at).toISOString() : new Date().toISOString() })) : [];
    const versions = Array.isArray(value.versions) ? value.versions.filter(v => v && typeof v === "object" && typeof v.recordId === "string" && Number.isInteger(v.versionNumber) && v.versionNumber > 0).map(v => ({ id: safeText(v.id, 140) || makeId("version"), recordId: safeText(v.recordId, 120), versionNumber: v.versionNumber, snapshot: normalizeRecord(v.snapshot), note: safeText(v.note, 500), createdAt: Number.isFinite(Date.parse(v.createdAt)) ? new Date(v.createdAt).toISOString() : new Date().toISOString() })).filter(v => v.snapshot && v.snapshot.id === v.recordId).slice(0, 500) : [];
    const sourceMeta = {};
    if (value.sourceMeta && typeof value.sourceMeta === "object") Object.entries(value.sourceMeta).slice(0, 20000).forEach(([url, meta]) => { const safe = safeHttps(url); if (safe && meta && typeof meta === "object") sourceMeta[safe] = { status: SOURCE_STATUSES.has(meta.status) ? meta.status : "needs-review", verifiedAt: safeText(meta.verifiedAt, 30), note: safeText(meta.note, 500), updatedAt: safeText(meta.updatedAt, 40) }; });
    const linkReviews = {};
    if (value.linkReviews && typeof value.linkReviews === "object") Object.entries(value.linkReviews).slice(0, 20000).forEach(([url, meta]) => { const safe = safeHttps(url); if (safe && meta && typeof meta === "object") linkReviews[safe] = { status: LINK_STATUSES.has(meta.status) ? meta.status : "unreviewed", checkedAt: safeText(meta.checkedAt, 40), note: safeText(meta.note, 500) }; });
    const updates = Array.isArray(value.updates) ? value.updates.filter(u => u && typeof u === "object" && typeof u.recordId === "string").map(u => ({ id: safeText(u.id, 140) || makeId("update"), recordId: safeText(u.recordId, 120), version: safeText(u.version, 100), releaseDate: safeText(u.releaseDate, 30), titleAr: safeText(u.titleAr, 300), titleEn: safeText(u.titleEn, 300), notesAr: safeText(u.notesAr, 3000), notesEn: safeText(u.notesEn, 3000), sourceUrl: safeHttps(u.sourceUrl), verifiedAt: safeText(u.verifiedAt, 30), createdAt: Number.isFinite(Date.parse(u.createdAt)) ? new Date(u.createdAt).toISOString() : new Date().toISOString(), origin: u.origin === "bundle" ? "bundle" : "local" })).slice(0, 5000) : [];
    return { records, activity, versions, sourceMeta, linkReviews, updates, updatedAt: safeText(value.updatedAt, 40) || null };
  }

  const typeNames = { definition: ["تعريف", "Definition"], company: ["شركة", "Company"], brand: ["علامة تجارية", "Brand"], device: ["جهاز", "Device"], product: ["منتج", "Product"], software: ["برنامج", "Software"], driver: ["تعريف جهاز", "Driver"], os: ["نظام تشغيل", "Operating system"] };
  const statusNames = { published: ["موثق بالمصدر", "Source documented"], draft: ["مسودة محلية", "Local draft"], review: ["يحتاج مراجعة", "Needs review"] };
  const lifecycleNames = { Draft: ["مسودة", "Draft"], "In Review": ["قيد المراجعة", "In Review"], Approved: ["معتمد", "Approved"], Published: ["منشور", "Published"], "Needs Update": ["يحتاج تحديثًا", "Needs Update"], Archived: ["مؤرشف", "Archived"] };
  const sourceStatusNames = { "needs-review": ["يحتاج مراجعة", "Needs review"], verified: ["تم التحقق", "Verified"], broken: ["رابط معطّل", "Broken"], retired: ["متوقف / قديم", "Retired"] };
  const linkStatusNames = { unreviewed: ["لم يراجع", "Not reviewed"], reachable: ["تم فتحه يدويًا", "Opened manually"], broken: ["مشكلة مؤكدة", "Confirmed issue"], "needs-followup": ["يحتاج متابعة", "Needs follow-up"] };
  const words = (ar, en) => language === "ar" ? ar : en;

  function openDb() {
    return new Promise(resolve => {
      if (!("indexedDB" in window)) return resolve(null);
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE); };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    });
  }
  async function persist() {
    state.updatedAt = new Date().toISOString();
    if (db) await new Promise(resolve => { try { const tx = db.transaction(STORE, "readwrite"); tx.objectStore(STORE).put(state, KEY); tx.oncomplete = tx.onerror = tx.onabort = resolve; } catch { resolve(); } });
    else { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast(words("تعذر الحفظ: مساحة المتصفح ممتلئة.", "Could not save: browser storage is full.")); } }
  }
  async function load() {
    db = await openDb();
    if (db) state = await new Promise(resolve => { try { const req = db.transaction(STORE).objectStore(STORE).get(KEY); req.onsuccess = () => resolve(req.result || null); req.onerror = () => resolve(null); } catch { resolve(null); } }) || null;
    if (!state) { try { state = JSON.parse(localStorage.getItem(KEY) || "null"); } catch { state = null; } }
    state = normalizeWorkspace(state);
    if (!state) { state = { ...emptyState(), records: seedRecords(), updates: seedUpdates() }; log("تهيئة مساحة العمل", "Workspace initialized", "system"); await persist(); }
    else if (!state.updates.length) state.updates = seedUpdates();
  }
  function seedRecords() {
    const base = (window.FUNCTIVO_RECORDS?.records || []).map(r => ({ ...r, status: r.contentStatus === "Published" ? "published" : "review", origin: "bundle" }));
    const p4 = window.FUNCTIVO_PHASE4 || {};
    for (const [key, type] of [["software", "software"], ["drivers", "driver"], ["operatingSystems", "os"]]) (p4[key] || []).forEach(r => base.push({ ...r, type, status: r.status === "verified" || r.status === "current-snapshot" ? "published" : "review", origin: "bundle" }));
    return base.map(r => normalizeRecord(r)).filter(Boolean);
  }
  function seedUpdates() {
    const p4 = window.FUNCTIVO_PHASE4 || {}, rows = [];
    for (const key of ["software", "drivers", "operatingSystems"]) (p4[key] || []).forEach(r => {
      if (!r.version && !r.latestUpdate && !r.releaseDate) return;
      const titleAr = safeText(r.latestUpdate || `إصدار ${r.version || ""}`.trim(), 300);
      const titleEn = safeText(r.latestUpdateEn || `Release ${r.version || ""}`.trim(), 300);
      rows.push({ id: `bundle-${r.id}`, recordId: r.id, version: safeText(r.version, 100), releaseDate: safeText(r.releaseDate, 30), titleAr, titleEn, notesAr: safeText(r.notes || r.summary, 3000), notesEn: safeText(r.notesEn || r.summaryEn, 3000), sourceUrl: safeHttps(r.latestUpdateUrl || r.releaseNotesUrl || r.officialUrl), verifiedAt: safeText(r.verifiedAt || r.lastVerified, 30), createdAt: new Date(`${r.releaseDate || "2026-01-01"}T12:00:00.000Z`).toISOString(), origin: "bundle" });
    });
    return rows.sort((a, b) => (b.releaseDate || "").localeCompare(a.releaseDate || ""));
  }
  function log(actionAr, actionEn, recordId = "") { state.activity.unshift({ id: makeId("activity"), actionAr, actionEn, recordId, at: new Date().toISOString() }); state.activity = state.activity.slice(0, 500); }
  function toast(message) { const node = $("#adminToast"); node.textContent = message; node.classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove("show"), 2800); }
  function setLanguage(next) {
    language = next; document.documentElement.lang = next; document.documentElement.dir = next === "ar" ? "rtl" : "ltr"; document.title = next === "ar" ? "إدارة المحتوى — Functivo Knowledge Hub" : "Content administration — Functivo Knowledge Hub"; $("#adminLang").textContent = next === "ar" ? "EN" : "AR";
    $$('[data-ar][data-en]').forEach(n => { n.textContent = n.dataset[next]; });
    $$('[data-ar-placeholder][data-en-placeholder]').forEach(n => { n.placeholder = n.dataset[next === "ar" ? "arPlaceholder" : "enPlaceholder"]; });
    renderAll();
  }
  function countByType() { return state.records.reduce((acc, r) => (acc[r.type] = (acc[r.type] || 0) + 1, acc), {}); }
  function isNeedsReview(r) {
    const lifecycle = safeContentStatus(r.contentStatus, r.status);
    if (r.status === "review" || lifecycle === "In Review" || lifecycle === "Needs Update") return true;
    if ((!r.lastVerified && !r.verifiedAt) || !(r.sources?.length || r.officialUrl || r.primaryUrl)) return true;
    return !validateAdminRecord(r).valid;
  }
  function renderOverview() {
    const records = state.records, sources = new Set(collectSources().map(s => s.url));
    const review = records.filter(isNeedsReview).length, bilingual = records.filter(r => r.title && r.titleEn).length;
    const stats = [["إجمالي السجلات", "Total records", records.length, "▤", "من بيانات المشروع الأصلية والتعديلات المحلية", "Bundled content and local edits"], ["تحتاج مراجعة", "Needs review", review, "◷", "مصادر أو بيانات تحتاج استكمالًا", "Sources or fields need attention"], ["المصادر المسجلة", "Indexed sources", sources.size, "↗", "روابط مميزة مستخدمة في السجلات", "Unique reference URLs"], ["تغطية العناوين", "Title coverage", `${records.length ? Math.round(bilingual / records.length * 100) : 0}%`, "文", "توفر عنوان عربي وإنجليزي", "Arabic and English titles"]];
    $("#statsGrid").innerHTML = stats.map(s => `<article class="stat-card"><div class="stat-top"><span>${words(s[0], s[1])}</span><i>${s[3]}</i></div><strong>${s[2]}</strong><small>${words(s[4], s[5])}</small></article>`).join("");
    const types = countByType(), max = Math.max(1, ...Object.values(types));
    $("#typeDistribution").innerHTML = Object.entries(types).sort((a, b) => b[1] - a[1]).map(([type, n]) => `<div class="distribution-row"><div><span>${words(...(typeNames[type] || [type, type]))}</span><b>${n}</b></div><div class="bar-track"><i style="width:${n / max * 100}%"></i></div></div>`).join("") || `<p class="empty-state">${words("لا توجد سجلات بعد.", "No records yet.")}</p>`;
    const checks = [["وجود عنوان باللغتين", records.filter(r => r.title && r.titleEn).length, records.length], ["وجود وصف أو ملخص", records.filter(r => r.summary || r.summaryEn || r.description).length, records.length], ["وجود مصدر قابل للفتح", records.filter(r => (r.sources || []).some(s => safeHttps(s.url)) || safeHttps(r.officialUrl || r.primaryUrl)).length, records.length], ["وجود تاريخ تحقق", records.filter(r => r.lastVerified || r.verifiedAt).length, records.length]];
    $("#healthMetrics").innerHTML = checks.map(([label, n, total]) => `<div class="health-row"><div><span>${words(label, ({ "وجود عنوان باللغتين": "Bilingual titles", "وجود وصف أو ملخص": "Description available", "وجود مصدر قابل للفتح": "HTTPS source available", "وجود تاريخ تحقق": "Verification date" })[label])}</span><b>${n}/${total}</b></div><div class="bar-track"><i style="width:${total ? n / total * 100 : 0}%"></i></div></div>`).join("");
    $("#recentActivity").innerHTML = activityMarkup(state.activity.slice(0, 5));
  }
  function renderContent() {
    const q = $("#recordSearch").value.trim().toLowerCase(), type = $("#typeFilter").value, status = $("#statusFilter").value;
    const lifecycleFilter = status.startsWith("lifecycle:") ? status.slice("lifecycle:".length) : "";
    const filtered = state.records.filter(r => {
      const lifecycle = safeContentStatus(r.contentStatus, r.status);
      const matchStatus = status === "all" || (lifecycleFilter ? lifecycle === lifecycleFilter : (status === "published" ? r.status === "published" : status === "draft" ? r.status === "draft" : isNeedsReview(r)));
      return (type === "all" || r.type === type) && matchStatus && (!q || [r.id, r.title, r.titleEn, r.summary, r.summaryEn, r.publisher, lifecycle].join(" ").toLowerCase().includes(q));
    });
    $("#recordsTable").innerHTML = filtered.map(r => {
      const lifecycle = safeContentStatus(r.contentStatus, r.status);
      const lcLabel = words(...(lifecycleNames[lifecycle] || [lifecycle, lifecycle]));
      return `<tr><td><div class="record-cell"><span class="record-avatar">${esc((r.titleEn || r.title || "?").slice(0, 1).toUpperCase())}</span><span><b>${esc(language === "ar" ? (r.title || r.titleEn) : (r.titleEn || r.title))}</b><small>${esc(r.id)}</small></span></div></td><td>${esc(words(...(typeNames[r.type] || [r.type, r.type])))}</td><td><span class="status-pill ${safeStatus(r.status)}" title="${esc(lifecycle)}">${esc(words(...(statusNames[r.status] || statusNames.review)))} · ${esc(lcLabel)}</span></td><td>${esc(r.lastVerified || r.verifiedAt || "—")}</td><td>${(r.sources || []).length || (r.officialUrl || r.primaryUrl ? 1 : 0)}</td><td><span class="row-actions"><button class="row-action" data-edit="${esc(r.id)}">${words("تحرير", "Edit")}</button><button class="row-action danger-link" data-delete="${esc(r.id)}">${words("حذف محلي", "Remove")}</button></span></td></tr>`;
    }).join("") || `<tr><td colspan="6"><div class="empty-state">${words("لا توجد نتائج مطابقة.", "No matching records.")}</div></td></tr>`;
    $("#tableCount").textContent = words(`عرض ${filtered.length} من ${state.records.length} سجلًا`, `Showing ${filtered.length} of ${state.records.length} records`); $("#contentNavCount").textContent = state.records.length;
  }
  function renderReview() {
    const items = state.records.filter(isNeedsReview); $("#reviewNavCount").textContent = items.length;
    $("#reviewList").innerHTML = items.map(r => {
      const validation = validateAdminRecord(r);
      const lifecycle = safeContentStatus(r.contentStatus, r.status);
      const missing = [];
      if (!r.title || !r.titleEn) missing.push(words("عنوان ثنائي اللغة", "Bilingual title"));
      if (!(r.summary || r.summaryEn || r.description)) missing.push(words("وصف", "Description"));
      if (!(r.sources || []).length && !r.officialUrl && !r.primaryUrl) missing.push(words("مصدر", "Source"));
      if (!r.lastVerified && !r.verifiedAt) missing.push(words("تاريخ تحقق", "Verification date"));
      for (const err of validation.errors.slice(0, 4)) missing.push(`${err.field}: ${err.code}`);
      const uniqueIssues = [...new Set(missing)];
      return `<article class="review-item panel-card"><div class="review-item-main"><span class="review-avatar">${esc((r.titleEn || r.title || "?").slice(0, 1))}</span><div><b>${esc(language === "ar" ? (r.title || r.titleEn) : (r.titleEn || r.title))}</b><small>${esc(r.id)} · ${esc(words(...(typeNames[r.type] || [r.type, r.type])))} · ${esc(lifecycle)}</small><div class="issue-tags">${uniqueIssues.map(m => `<span>${esc(m)}</span>`).join("") || `<span>${esc(lifecycle)}</span>`}</div></div></div><button class="button-quiet" data-edit="${esc(r.id)}">${words("فتح للمراجعة", "Review record")}</button></article>`;
    }).join("") || `<div class="empty-state panel-card"><b>${words("ممتاز! لا توجد سجلات معلقة حسب الفحوص الأساسية.", "All clear. No records are pending based on the basic checks.")}</b><p>${words("استمر في مراجعة حداثة المصادر وصحة المحتوى يدويًا.", "Continue manually checking source freshness and factual accuracy.")}</p></div>`;
  }
  function collectSources() {
    const map = new Map();
    state.records.forEach(r => (r.sources || []).forEach(s => { const url = safeHttps(s.url); if (url) { const item = map.get(url) || { ...s, url, usedBy: [], title: s.title || r.titleEn || r.title, publisher: s.publisher || r.publisher || r.manufacturer || "—", verifiedAt: s.verifiedAt || r.lastVerified || r.verifiedAt }; item.usedBy.push(r.id); map.set(url, item); } }));
    state.records.forEach(r => { const url = safeHttps(r.officialUrl || r.primaryUrl); if (url && !map.has(url)) map.set(url, { url, title: r.titleEn || r.title, publisher: r.publisher || r.manufacturer || "—", usedBy: [r.id], verifiedAt: r.lastVerified || r.verifiedAt }); });
    return [...map.values()].map(s => ({ ...s, ...(state.sourceMeta[s.url] || {}) }));
  }
  function renderSources() {
    const q = $("#sourceSearch").value.trim().toLowerCase(), sources = collectSources().filter(s => [s.title, s.publisher, s.url].join(" ").toLowerCase().includes(q));
    const schemas = getSchemas();
    $("#sourceCount").textContent = `${sources.length} SOURCES`;
    $("#sourceList").innerHTML = sources.map(s => {
      const href = safeHttps(s.url), status = SOURCE_STATUSES.has(s.status) ? s.status : "needs-review";
      const srcCheck = schemas && typeof schemas.validateSource === "function" ? schemas.validateSource(s) : { valid: true, errors: [] };
      const issueLabel = srcCheck.valid ? "" : ` · ${words("حقول مصدر ناقصة", "Incomplete source metadata")}: ${srcCheck.errors.map(e => e.field).join(", ")}`;
      return `<article class="source-item panel-card"><div class="source-icon">↗</div><div class="source-details"><b>${esc(s.title || s.publisher || s.url)}</b><small>${esc(s.publisher || "Publisher not specified")} · ${s.usedBy.length} ${words("سجل", "records")}${esc(issueLabel)}</small><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(href)}</a><div class="source-meta-row"><span>${esc(words(...(sourceStatusNames[status] || sourceStatusNames["needs-review"])))}</span><small>${esc(s.verifiedAt || "—")}</small></div></div><label class="compact-control"><span class="sr-only">${words("حالة المصدر", "Source status")}</span><select data-source-status="${esc(href)}" aria-label="${words("حالة المصدر", "Source status")}"><option value="needs-review" ${status === "needs-review" ? "selected" : ""}>${words("يحتاج مراجعة", "Needs review")}</option><option value="verified" ${status === "verified" ? "selected" : ""}>${words("تم التحقق", "Verified")}</option><option value="broken" ${status === "broken" ? "selected" : ""}>${words("معطّل", "Broken")}</option><option value="retired" ${status === "retired" ? "selected" : ""}>${words("متوقف", "Retired")}</option></select></label></article>`;
    }).join("") || `<div class="empty-state panel-card">${words("لا توجد مصادر مطابقة.", "No matching sources.")}</div>`;
  }
  function renderLinks() {
    const q = $("#linkSearch").value.trim().toLowerCase(), statusFilter = $("#linkStatusFilter").value;
    const links = collectSources().map(s => ({ ...s, review: state.linkReviews[s.url] || { status: "unreviewed" } })).filter(s => (statusFilter === "all" || s.review.status === statusFilter) && [s.title, s.publisher, s.url, s.usedBy.join(" ")].join(" ").toLowerCase().includes(q));
    $("#linkCount").textContent = `${links.length} LINKS`; $("#linkNavCount").textContent = links.filter(s => s.review.status === "unreviewed" || s.review.status === "needs-followup").length;
    $("#linksList").innerHTML = links.map(s => { const href = safeHttps(s.url), status = LINK_STATUSES.has(s.review.status) ? s.review.status : "unreviewed"; return `<article class="link-item panel-card"><div class="link-item-main"><b>${esc(s.title || s.publisher || s.url)}</b><small>${esc(s.usedBy.join(", "))}</small><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(href)}</a><small>${words("آخر مراجعة يدوية", "Last manual review")}: ${esc(s.review.checkedAt ? new Date(s.review.checkedAt).toLocaleString(language === "ar" ? "ar-EG" : "en-US") : "—")}</small></div><label class="compact-control"><span class="sr-only">${words("حالة الرابط", "Link status")}</span><select data-link-status="${esc(href)}" aria-label="${words("حالة الرابط", "Link status")}">${Object.entries(linkStatusNames).map(([v, labels]) => `<option value="${v}" ${status === v ? "selected" : ""}>${words(...labels)}</option>`).join("")}</select></label></article>`; }).join("") || `<div class="empty-state panel-card">${words("لا توجد روابط مطابقة.", "No matching links.")}</div>`;
  }
  function renderTranslations() {
    const rows = state.records.map(r => { const ar = !!(r.title && r.summary), en = !!(r.titleEn && r.summaryEn), pct = Math.round(([!!r.title, !!r.summary, !!r.titleEn, !!r.summaryEn].filter(Boolean).length / 4) * 100); return { r, ar, en, pct }; });
    const avg = rows.length ? Math.round(rows.reduce((s, x) => s + x.pct, 0) / rows.length) : 0;
    $("#translationSummary").innerHTML = `<div><small>${words("متوسط اكتمال الحقول الثنائية", "Average bilingual field coverage")}</small><strong>${avg}%</strong></div><div class="translation-progress"><i style="width:${avg}%"></i></div><p>${words("يُقاس وجود العنوان والملخص باللغتين؛ لا يعني ذلك اكتمال ترجمة كل التفاصيل الداخلية.", "Measures title and summary presence in both languages; it does not imply every detailed field is translated.")}</p>`;
    $("#translationTable").innerHTML = rows.map(({ r, ar, en, pct }) => `<tr><td><b>${esc(language === "ar" ? (r.title || r.titleEn) : (r.titleEn || r.title))}</b><small>${esc(r.id)}</small></td><td><span class="coverage-dot ${ar ? "ok" : "missing"}"></span>${ar ? words("موجود", "Present") : words("ناقص", "Missing")}</td><td><span class="coverage-dot ${en ? "ok" : "missing"}"></span>${en ? words("موجود", "Present") : words("ناقص", "Missing")}</td><td><div class="mini-coverage"><i style="width:${pct}%"></i></div><small>${pct}%</small></td><td><button class="row-action" data-translation-edit="${esc(r.id)}">${words("تحرير النصين", "Edit translations")}</button></td></tr>`).join("") || `<tr><td colspan="5"><div class="empty-state">${words("لا توجد سجلات.", "No records.")}</div></td></tr>`;
  }
  function renderVersions() {
    const q = $("#versionSearch").value.trim().toLowerCase(), items = state.versions.filter(v => { const r = v.snapshot; return [v.recordId, r?.title, r?.titleEn, v.note].join(" ").toLowerCase().includes(q); });
    $("#versionCount").textContent = `${items.length} VERSIONS`; $("#versionNavCount").textContent = state.versions.length;
    $("#versionsList").innerHTML = items.map(v => `<article class="version-item panel-card"><div class="version-number">v${v.versionNumber}</div><div class="version-info"><b>${esc(language === "ar" ? (v.snapshot.title || v.snapshot.titleEn) : (v.snapshot.titleEn || v.snapshot.title))}</b><small>${esc(v.recordId)} · ${esc(new Date(v.createdAt).toLocaleString(language === "ar" ? "ar-EG" : "en-US"))}</small><p>${esc(v.note || words("لقطة قبل التعديل", "Snapshot before edit"))}</p></div><button class="button-quiet" data-restore-version="${esc(v.id)}">${words("استعادة النسخة", "Restore version")}</button></article>`).join("") || `<div class="empty-state panel-card">${words("لا توجد نسخ محفوظة بعد. تُنشأ النسخة عند تعديل سجل أو حذفه.", "No versions yet. A snapshot is created when a record is edited or deleted.")}</div>`;
  }
  function renderUpdates() {
    const q = $("#updateSearch").value.trim().toLowerCase(), items = state.updates.filter(u => { const r = state.records.find(x => x.id === u.recordId); return [u.titleAr, u.titleEn, u.version, u.recordId, r?.title, r?.titleEn].join(" ").toLowerCase().includes(q); });
    $("#updateCount").textContent = `${items.length} UPDATES`; $("#updateNavCount").textContent = state.updates.length;
    $("#updatesList").innerHTML = items.map(u => { const r = state.records.find(x => x.id === u.recordId); return `<article class="update-item panel-card"><div class="update-date">${esc(u.releaseDate || "—")}</div><div class="update-info"><b>${esc(language === "ar" ? (u.titleAr || r?.title || u.titleEn) : (u.titleEn || r?.titleEn || u.titleAr))}</b><small>${esc(r?.title || r?.titleEn || u.recordId)} · ${words("الإصدار", "Version")} ${esc(u.version || "—")} · ${u.origin === "bundle" ? words("بيانات الحزمة", "Bundled snapshot") : words("إضافة محلية", "Local entry")}</small><p>${esc(language === "ar" ? (u.notesAr || u.notesEn) : (u.notesEn || u.notesAr))}</p>${u.sourceUrl ? `<a href="${esc(u.sourceUrl)}" target="_blank" rel="noopener noreferrer">${words("المصدر الرسمي", "Official source")}</a>` : ""}</div>${u.origin === "local" ? `<button class="row-action danger-link" data-delete-update="${esc(u.id)}">${words("حذف محلي", "Remove")}</button>` : `<span class="subtle-chip">${words("للقراءة", "Read only")}</span>`}</article>`; }).join("") || `<div class="empty-state panel-card">${words("لا توجد تحديثات مطابقة.", "No matching updates.")}</div>`;
  }
  function renderMetrics() {
    const sources = collectSources(), pending = state.records.filter(isNeedsReview).length, verifiedSources = sources.filter(s => (state.sourceMeta[s.url]?.status || "needs-review") === "verified").length;
    const localActions = state.activity.filter(a => a.recordId && a.recordId !== "system").length;
    const cards = [["السجلات", state.records.length], ["المراجعات المعلقة", pending], ["المصادر", sources.length], ["المصادر المتحقق منها", verifiedSources], ["نسخ الإصدارات", state.versions.length], ["تحديثات الإصدارات", state.updates.length], ["إجراءات التحرير", localActions]];
    $("#metricsGrid").innerHTML = cards.map(([label, n]) => `<article class="admin-metric panel-card"><small>${words(label, ({ "السجلات": "Records", "المراجعات المعلقة": "Pending review", "المصادر": "Sources", "المصادر المتحقق منها": "Verified sources", "نسخ الإصدارات": "Version snapshots", "تحديثات الإصدارات": "Release updates", "إجراءات التحرير": "Editorial actions" })[label])}</small><strong>${n}</strong></article>`).join("");
    const localDateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i)); const key = localDateKey(d); return { key, count: state.activity.filter(a => localDateKey(new Date(a.at)) === key).length }; });
    const max = Math.max(1, ...days.map(d => d.count));
    $("#activityChart").innerHTML = days.map(d => `<div class="chart-day"><div class="chart-bar-wrap"><i style="height:${Math.max(4, d.count / max * 100)}%" title="${d.count}"></i></div><b>${d.count}</b><small>${new Date(`${d.key}T12:00:00`).toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", { weekday: "short" })}</small></div>`).join("");
  }
  function activityMarkup(items) { return items.map(a => `<div class="activity-row"><span class="activity-dot"></span><div><b>${esc(language === "ar" ? a.actionAr : a.actionEn)}</b><small>${esc(a.recordId || "Workspace")} · ${new Date(a.at).toLocaleString(language === "ar" ? "ar-EG" : "en-US")}</small></div></div>`).join("") || `<div class="empty-state">${words("لا يوجد نشاط مسجل حتى الآن.", "No activity recorded yet.")}</div>`; }
  function renderActivity() { $("#activityList").innerHTML = `<div class="activity-list">${activityMarkup(state.activity)}</div>`; }
  function renderAll() { renderOverview(); renderContent(); renderReview(); renderSources(); renderLinks(); renderTranslations(); renderVersions(); renderUpdates(); renderMetrics(); renderActivity(); }
  function showView(name) { $$(".admin-nav [data-view]").forEach(n => n.classList.toggle("active", n.dataset.view === name)); $$(".view-panel").forEach(v => v.classList.toggle("active", v.id === `view-${name}`)); const active = $(`[data-view="${name}"] span:last-child`); $("#crumbCurrent").textContent = active?.textContent || name; $("#adminSidebar").classList.remove("mobile-open"); }

  function addVersion(record, note) {
    const previous = state.versions.filter(v => v.recordId === record.id).reduce((n, v) => Math.max(n, v.versionNumber), 0);
    state.versions.unshift({ id: makeId("version"), recordId: record.id, versionNumber: previous + 1, snapshot: clone(record), note: safeText(note, 500), createdAt: new Date().toISOString() });
    state.versions = state.versions.slice(0, 500);
  }
  function renderEditorValidation(validation, blocked = false) {
    const box = $("#editorValidation");
    if (!box) return;
    if (!validation || (validation.valid && !validation.warnings?.length)) {
      box.hidden = true;
      box.textContent = "";
      return;
    }
    const lines = [];
    if (blocked) lines.push(`<b>${esc(words("تم منع النشر حتى معالجة أخطاء الجودة التالية:", "Publishing is blocked until these quality errors are resolved:"))}</b>`);
    if (validation.errors?.length) lines.push(`<ul>${validation.errors.map(err => `<li>${esc(`${err.field}: ${err.message}`)}</li>`).join("")}</ul>`);
    box.innerHTML = lines.join("");
    box.hidden = lines.length === 0;
  }
  function openEditor(record = null) {
    $("#recordForm").reset(); $("#editId").value = record?.id || ""; $("#fieldId").value = record?.id || ""; $("#fieldId").readOnly = !!record;
    $("#fieldType").value = record?.type || "definition"; $("#fieldCategory").value = record?.category || "definitions"; $("#fieldTitle").value = record?.title || ""; $("#fieldTitleEn").value = record?.titleEn || ""; $("#fieldSummary").value = record?.summary || ""; $("#fieldSummaryEn").value = record?.summaryEn || ""; $("#fieldUrl").value = record?.officialUrl || record?.primaryUrl || ""; $("#fieldVerified").value = record?.lastVerified || record?.verifiedAt || today(); $("#fieldStatus").value = record?.status || "draft";
    if ($("#fieldContentStatus")) $("#fieldContentStatus").value = safeContentStatus(record?.contentStatus, record?.status || "draft");
    renderEditorValidation(record ? validateAdminRecord(record) : null, false);
    $("#editorTitle").textContent = record ? words("تحرير السجل المعرفي", "Edit knowledge record") : words("إنشاء سجل معرفي", "Create knowledge record"); $("#editorBackdrop").hidden = false; $("#fieldTitle").focus();
  }
  function closeEditor() { $("#editorBackdrop").hidden = true; }
  async function saveRecord(event) {
    event.preventDefault(); const id = $("#fieldId").value.trim().toLowerCase(); if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return toast(words("استخدم حروفًا لاتينية صغيرة وأرقامًا وشرطة فقط للمعرّف.", "Use lowercase letters, numbers and hyphens for the ID."));
    const rawUrl = $("#fieldUrl").value.trim(), url = rawUrl ? safeHttps(rawUrl) : ""; if (rawUrl && !url) return toast(words("أدخل رابط HTTPS صحيحًا للمصدر.", "Enter a valid HTTPS source URL."));
    const editingId = $("#editId").value, existing = editingId ? state.records.find(r => r.id === editingId) : null; if (!editingId && state.records.some(r => r.id === id)) return toast(words("هذا المعرّف مستخدم بالفعل.", "This ID is already in use."));
    const status = safeStatus($("#fieldStatus").value);
    const contentStatus = safeContentStatus($("#fieldContentStatus")?.value, status);
    const candidate = { ...(existing || {}), id, slug: existing?.slug || id, type: $("#fieldType").value, category: $("#fieldCategory").value.trim(), title: $("#fieldTitle").value.trim(), titleEn: $("#fieldTitleEn").value.trim(), summary: $("#fieldSummary").value.trim(), summaryEn: $("#fieldSummaryEn").value.trim(), lastVerified: $("#fieldVerified").value, status, contentStatus, origin: existing?.origin || "local", updatedAt: new Date().toISOString() };
    if (url) { candidate.officialUrl = url; candidate.sources = [...(candidate.sources || []).filter(s => s.url !== url), { id: `src-${id}-admin`, title: candidate.titleEn || candidate.title, publisher: candidate.publisher || "Added in admin workspace", url, usedFor: "Primary reference added through local editor", verifiedAt: candidate.lastVerified, status: "reference" }]; }
    const validation = validateAdminRecord(candidate);
    const attemptingPublish = status === "published" || contentStatus === "Published";
    if (attemptingPublish && !validation.valid) {
      renderEditorValidation(validation, true);
      return toast(words("لا يمكن وضع السجل كمنشور قبل استيفاء جميع شروط مخطط البيانات والمصادر.", "Cannot mark this record as Published until all schema and source checks pass."));
    }
    if (existing) addVersion(existing, "لقطة قبل تعديل بيانات السجل");
    if (existing) { state.records = state.records.map(r => r.id === id ? candidate : r); log("تعديل السجل وإنشاء نسخة سابقة", "Record updated; previous version saved", id); }
    else { state.records.unshift(candidate); addVersion(candidate, "النسخة الأولى بعد إنشاء السجل"); log("إضافة سجل جديد", "New record added", id); }
    await persist(); closeEditor(); renderAll(); toast(words("تم حفظ التغييرات محليًا وإنشاء سجل للإصدار.", "Changes saved locally and version history updated."));
  }

  function openUpdateForm() {
    const eligible = state.records.filter(r => ["software", "driver", "os"].includes(r.type));
    $("#updateRecordId").innerHTML = eligible.map(r => `<option value="${esc(r.id)}">${esc(r.title || r.titleEn || r.id)} (${esc(r.id)})</option>`).join("");
    if (!eligible.length) return toast(words("لا توجد سجلات برامج أو تعريفات أو أنظمة تشغيل لإضافة تحديث لها.", "No software, driver or operating-system records are available."));
    $("#updateForm").reset(); $("#updateVerifiedAt").value = today(); $("#updateBackdrop").hidden = false;
  }
  function closeUpdateForm() { $("#updateBackdrop").hidden = true; }
  async function saveUpdate(event) {
    event.preventDefault(); const record = state.records.find(r => r.id === $("#updateRecordId").value); if (!record) return toast(words("اختر سجلًا صحيحًا.", "Choose a valid record."));
    const rawUrl = $("#updateSourceUrl").value.trim(), sourceUrl = rawUrl ? safeHttps(rawUrl) : ""; if (rawUrl && !sourceUrl) return toast(words("يجب أن يكون رابط المصدر HTTPS صحيحًا.", "The source URL must be valid HTTPS."));
    addVersion(record, "لقطة قبل تسجيل تحديث إصدار");
    const update = { id: makeId("update"), recordId: record.id, version: $("#updateVersion").value.trim(), releaseDate: $("#updateReleaseDate").value, titleAr: $("#updateTitleAr").value.trim(), titleEn: $("#updateTitleEn").value.trim(), notesAr: $("#updateNotesAr").value.trim(), notesEn: $("#updateNotesEn").value.trim(), sourceUrl, verifiedAt: $("#updateVerifiedAt").value || "", createdAt: new Date().toISOString(), origin: "local" };
    state.updates.unshift(update); record.version = update.version; record.releaseDate = update.releaseDate; record.latestUpdate = update.titleAr; record.latestUpdateEn = update.titleEn; record.latestUpdateUrl = sourceUrl; record.lastVerified = update.verifiedAt; record.updatedAt = new Date().toISOString();
    if (sourceUrl) record.sources = [...(record.sources || []).filter(s => s.url !== sourceUrl), { title: update.titleEn, publisher: record.publisher || record.manufacturer || "Source entered locally", url: sourceUrl, usedFor: update.titleAr, verifiedAt: update.verifiedAt, status: "needs-review" }];
    log("إضافة تحديث إصدار", "Release update added", record.id); await persist(); closeUpdateForm(); renderAll(); toast(words("تم تسجيل التحديث محليًا وحفظ نسخة سابقة من السجل.", "Update recorded locally and a previous record version was saved."));
  }
  async function exportBackup() {
    const payload = { app: "Functivo Knowledge Hub", schemaVersion: 2, exportedAt: new Date().toISOString(), ...state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = `functivo-knowledge-backup-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    log("تصدير نسخة احتياطية", "Backup exported"); await persist(); renderAll();
  }
  async function importBackup(file) {
    try {
      if (!file || file.size > 10 * 1024 * 1024) throw new Error("size");
      const data = JSON.parse(await file.text()); if (data.app !== "Functivo Knowledge Hub" || ![1, 2].includes(data.schemaVersion) || !Array.isArray(data.records) || data.records.length > 50000) throw new Error("schema");
      const incoming = normalizeWorkspace({ ...data, records: data.records, activity: data.activity || [] }); if (!incoming || incoming.records.length !== data.records.length) throw new Error("records");
      const map = new Map(state.records.map(r => [r.id, r])); incoming.records.forEach(r => map.set(r.id, r)); state.records = [...map.values()];
      const versions = new Map(state.versions.map(v => [v.id, v])); incoming.versions.forEach(v => versions.set(v.id, v)); state.versions = [...versions.values()].slice(0, 500);
      state.sourceMeta = { ...state.sourceMeta, ...incoming.sourceMeta }; state.linkReviews = { ...state.linkReviews, ...incoming.linkReviews };
      const updates = new Map(state.updates.map(u => [u.id, u])); incoming.updates.forEach(u => updates.set(u.id, u)); state.updates = [...updates.values()].slice(0, 5000);
      state.activity = [...incoming.activity, ...state.activity].slice(0, 500); log("استيراد نسخة احتياطية", "Backup imported"); await persist(); renderAll();
      toast(words("تم استيراد النسخة بعد التحقق من بنيتها وروابطها.", "Backup imported after validating its structure and links."));
    } catch { toast(words("تعذر استيراد الملف. اختر نسخة Functivo JSON سليمة لا تتجاوز 10 ميجابايت.", "Import failed. Choose a valid Functivo JSON backup under 10 MB.")); }
  }
  async function resetWorkspace() { if (!confirm(words("سيتم حذف جميع التعديلات والنسخ والبيانات المحلية. هل تريد المتابعة؟", "This removes all local edits, versions and workspace data. Continue?"))) return; state = { ...emptyState(), records: seedRecords(), updates: seedUpdates() }; log("إعادة مساحة العمل", "Workspace reset", "system"); await persist(); renderAll(); toast(words("عادت مساحة العمل إلى بيانات الحزمة.", "Workspace restored to bundled data.")); }
  async function changeSourceStatus(url, status) { if (!safeHttps(url) || !SOURCE_STATUSES.has(status)) return; state.sourceMeta[url] = { ...(state.sourceMeta[url] || {}), status, verifiedAt: status === "verified" ? today() : (state.sourceMeta[url]?.verifiedAt || ""), updatedAt: new Date().toISOString() }; log("تحديث حالة مصدر", "Source status updated", url); await persist(); renderSources(); renderMetrics(); }
  async function changeLinkStatus(url, status) { if (!safeHttps(url) || !LINK_STATUSES.has(status)) return; state.linkReviews[url] = { ...(state.linkReviews[url] || {}), status, checkedAt: status === "unreviewed" ? "" : new Date().toISOString() }; log("تحديث حالة مراجعة رابط", "Link review status updated", url); await persist(); renderLinks(); renderMetrics(); }
  async function restoreVersion(id) {
    const version = state.versions.find(v => v.id === id); if (!version) return;
    const current = state.records.find(r => r.id === version.recordId);
    if (!confirm(words(`استعادة ${version.snapshot.title || version.recordId} من النسخة v${version.versionNumber}؟ سيتم حفظ الحالة الحالية أولًا إن كانت موجودة.`, `Restore ${version.snapshot.titleEn || version.recordId} from v${version.versionNumber}? The current state will be saved first when available.`))) return;
    if (current) addVersion(current, "لقطة قبل استعادة إصدار أقدم");
    const restored = { ...clone(version.snapshot), updatedAt: new Date().toISOString() };
    state.records = current ? state.records.map(r => r.id === version.recordId ? restored : r) : [restored, ...state.records];
    log(current ? "استعادة إصدار سابق" : "استعادة سجل محذوف من نسخة سابقة", current ? "Previous version restored" : "Deleted record restored from a previous version", version.recordId);
    await persist(); renderAll(); toast(words("تمت الاستعادة محليًا.", "Version restored locally."));
  }
  async function deleteRecord(id) { const record = state.records.find(r => r.id === id); if (!record) return; if (!confirm(words(`حذف السجل ${record.title || record.id} من مساحة العمل المحلية؟ لن يتغير الموقع العام.`, `Remove ${record.titleEn || record.id} from this local workspace? The public site will not change.`))) return; addVersion(record, "لقطة قبل حذف السجل"); state.records = state.records.filter(r => r.id !== id); log("حذف سجل من مساحة العمل مع حفظ نسخته", "Record removed after snapshot was saved", id); await persist(); renderAll(); toast(words("تمت الإزالة محليًا مع الاحتفاظ بالنسخة السابقة.", "Removed locally; a previous version was retained.")); }
  async function deleteUpdate(id) { const update = state.updates.find(u => u.id === id); if (!update || update.origin !== "local") return; if (!confirm(words("حذف سجل التحديث المحلي؟ لن يعاد ضبط بيانات السجل المرتبط تلقائيًا.", "Remove this local update entry? The related record will not be reverted automatically."))) return; state.updates = state.updates.filter(u => u.id !== id); log("حذف إدخال تحديث محلي", "Local update entry removed", update.recordId); await persist(); renderAll(); }

  document.addEventListener("click", async event => {
    const nav = event.target.closest("[data-view]"); if (nav) { showView(nav.dataset.view); return; }
    const go = event.target.closest("[data-go]"); if (go) { showView(go.dataset.go); return; }
    const edit = event.target.closest("[data-edit], [data-translation-edit]"); if (edit) { openEditor(state.records.find(r => r.id === (edit.dataset.edit || edit.dataset.translationEdit))); return; }
    const remove = event.target.closest("[data-delete]"); if (remove) { await deleteRecord(remove.dataset.delete); return; }
    const restore = event.target.closest("[data-restore-version]"); if (restore) { await restoreVersion(restore.dataset.restoreVersion); return; }
    const deleteUpdateButton = event.target.closest("[data-delete-update]"); if (deleteUpdateButton) { await deleteUpdate(deleteUpdateButton.dataset.deleteUpdate); return; }
  });
  document.addEventListener("change", async event => {
    const source = event.target.closest("[data-source-status]"); if (source) { await changeSourceStatus(source.dataset.sourceStatus, source.value); return; }
    const link = event.target.closest("[data-link-status]"); if (link) { await changeLinkStatus(link.dataset.linkStatus, link.value); return; }
  });
  $("#adminLang").addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));
  $("#mobileSideToggle").addEventListener("click", () => $("#adminSidebar").classList.toggle("mobile-open"));
  $("#quickAdd").addEventListener("click", () => openEditor()); $("#addRecord").addEventListener("click", () => openEditor());
  $("#closeEditor").addEventListener("click", () => { $("#editorBackdrop").hidden = true; }); $("#cancelEditor").addEventListener("click", () => { $("#editorBackdrop").hidden = true; }); $("#editorBackdrop").addEventListener("click", e => { if (e.target.id === "editorBackdrop") $("#editorBackdrop").hidden = true; }); $("#recordForm").addEventListener("submit", saveRecord);
  $("#addUpdate").addEventListener("click", openUpdateForm); $("#closeUpdate").addEventListener("click", closeUpdateForm); $("#cancelUpdate").addEventListener("click", closeUpdateForm); $("#updateBackdrop").addEventListener("click", e => { if (e.target.id === "updateBackdrop") closeUpdateForm(); }); $("#updateForm").addEventListener("submit", saveUpdate);
  ["#recordSearch", "#typeFilter", "#statusFilter"].forEach(s => $(s).addEventListener("input", renderContent)); $("#sourceSearch").addEventListener("input", renderSources); $("#linkSearch").addEventListener("input", renderLinks); $("#linkStatusFilter").addEventListener("change", renderLinks); $("#versionSearch").addEventListener("input", renderVersions); $("#updateSearch").addEventListener("input", renderUpdates);
  $("#exportBackup").addEventListener("click", exportBackup); $("#importBackup").addEventListener("change", e => { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ""; }); $("#resetWorkspace").addEventListener("click", resetWorkspace);
  $("#clearActivity").addEventListener("click", async () => { if (confirm(words("مسح سجل النشاط المحلي؟", "Clear local activity log?"))) { state.activity = []; await persist(); renderActivity(); renderOverview(); renderMetrics(); } });
  load().then(() => renderAll()).catch(() => toast("تعذر تحميل مساحة الإدارة المحلية."));
})();
