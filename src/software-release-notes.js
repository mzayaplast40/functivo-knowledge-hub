(() => {
  "use strict";
  const P4 = window.FUNCTIVO_PHASE4;
  const NOTES = window.FUNCTIVO_SOFTWARE_RELEASE_NOTES;
  const I18N = window.FUNCTIVO_I18N;
  const root = document.getElementById("softwareReleaseNotesContent");
  if (!P4?.software || !NOTES?.programs || !root) return;
  const params = new URLSearchParams(location.search);
  const langKey = "functivo-knowledge-hub:language-v1";
  let lang = params.get("lang") || "ar";
  try { if (!params.has("lang")) lang = localStorage.getItem(langKey) || "ar"; } catch { /* Arabic fallback. */ }
  if (!I18N?.[lang]) lang = "ar";
  const words = {
    ar: {
      kicker:"SOFTWARE · RELEASE NOTES · VERSION HISTORY", title:"ملاحظات إصدار", lead:"سجل زمني لملاحظات إصدارات البرنامج، مع ملخصات عربية وإنجليزية ومصادر الناشر الرسمية.",
      currentSnapshot:"الإصدار المسجل في دليل Functivo", publisher:"المطور / الناشر", releaseDate:"تاريخ الإصدار المسجل", platform:"المنصات", architecture:"المعماريات", license:"الترخيص", verified:"آخر تحقق من المصادر", noteCount:"إصدارات لها ملخصات محلية", current:"الإصدار المسجل", allNotes:"السجل الكامل لدى الناشر", officialSite:"موقع البرنامج الرسمي", officialDownload:"صفحة التنزيل الرسمية", downloadPanel:"الموقع الرسمي والتنزيل", downloadStays:"تُفتح صفحة الناشر في تبويب جديد، وتظل صفحة Functivo مفتوحة هنا. لا نستضيف ملفات التثبيت.", follow:"تابع تحديثات البرنامج", unfollow:"إلغاء متابعة البرنامج", myUpdates:"مركز تحديثاتي", back:"العودة إلى دليل البرامج", historyTitle:"السجل الزمني للإصدارات", historyIntro:"ابحث في الإصدارات الملخصة داخل Functivo أو صفِّها حسب السنة ونوع التغيير.", search:"ابحث في رقم الإصدار أو تفاصيل التغيير...", year:"السنة", category:"نوع التغيير", allYears:"كل السنوات", allCategories:"كل التغييرات", results:"إصدار مطابق", noMatches:"لا توجد إصدارات تطابق عوامل التصفية.", noCurated:"لم تُنقل ملاحظات هذا البرنامج إلى ملخصات Functivo المحلية بعد. يمكنك فتح سجل الناشر الرسمي؛ ولن نعرض تغييرات غير متحقق منها.", sinceTitle:"ماذا تغير منذ آخر مراجعة؟", sinceLead:"تم تسجيل إصدار أحدث من الإصدار الذي راجعته سابقًا.", sinceCompare:"قارن منذ آخر مراجعة", markReviewed:"اعتبار الإصدار الحالي تمت مراجعته", noLocalDiff:"الإصدار السابق أو الحالي ليس له ملخص محلي كافٍ للمقارنة بعد.", explanation:"شرح Functivo المبسط", relatedAlternatives:"بدائل من المكتبة", coverageTitle:"نطاق التغطية ومصدرها", coverage:"توضيح التغطية", officialSource:"فتح ملاحظات الإصدار لدى الناشر", noSource:"لا يتوفر رابط رسمي مسجل لملاحظات هذا البرنامج.", sourceChecked:"آخر تحقق", source:"المصدر", currentBadge:"الإصدار المسجل", latestBadge:"أحدث إدخال في هذا السجل", stable:"Stable", features:"ميزات جديدة", improvements:"تحسينات", fixes:"إصلاحات", security:"الأمان", compatibility:"التوافق والقيود", knownIssues:"المشكلات المعروفة", deprecations:"إيقاف ميزات", details:"التغييرات المسجلة", noIndexNote:"هذه الصفحة تبقى خارج فهرسة محركات البحث حتى تتوفر تغطية تاريخية محلية كافية.", otherPrograms:"استكشف ملاحظات برامج أخرى", chooseProgram:"اختر البرنامج", overview:"ملخص البرنامج", allHistoryNote:"قد يحتوي موقع الناشر على تفاصيل أو إصدارات أقدم من الملخصات الموجودة في Functivo.", compareTitle:"قارن بين إصدارين", compareIntro:"اختر إصدارين من السجل المحلي واعرض الفروق المصنفة بين ملاحظاتهما.", compareOlder:"الإصدار الأول", compareNewer:"الإصدار الثاني", compareAction:"مقارنة التغييرات", compareHint:"اختر إصدارين مختلفين لعرض التغييرات جنبًا إلى جنب.", compareSame:"اختر إصدارين مختلفين.", compareLeft:"التغييرات في الإصدار الأول", compareRight:"التغييرات في الإصدار الثاني", compareNoItems:"لا توجد ملاحظات مسجلة ضمن هذا التصنيف."
    },
    en: {
      kicker:"SOFTWARE · RELEASE NOTES · VERSION HISTORY", title:"Release notes", lead:"A chronological release history with bilingual summaries and official publisher sources.",
      currentSnapshot:"Version recorded in Functivo", publisher:"Developer / publisher", releaseDate:"Recorded release date", platform:"Platforms", architecture:"Architectures", license:"License", verified:"Sources last checked", noteCount:"Locally summarized releases", current:"Recorded version", allNotes:"Complete publisher history", officialSite:"Official software website", officialDownload:"Official download page", downloadPanel:"Official website and download", downloadStays:"The publisher opens in a new tab, keeping this Functivo page open. Installers are not hosted here.", follow:"Follow this software", unfollow:"Stop following", myUpdates:"My updates", back:"Back to software library", historyTitle:"Release timeline", historyIntro:"Search the release summaries curated in Functivo or filter them by year and change type.", search:"Search version or change details...", year:"Year", category:"Change type", allYears:"All years", allCategories:"All changes", results:"matching releases", noMatches:"No releases match these filters.", noCurated:"Release details for this program have not yet been curated into Functivo. Open the official publisher history; unverified changes are not displayed.", sinceTitle:"What changed since your last review?", sinceLead:"A newer release snapshot has been recorded since the version you reviewed.", sinceCompare:"Compare since last review", markReviewed:"Mark current version as reviewed", noLocalDiff:"The earlier or current release does not yet have enough local notes for a comparison.", explanation:"Functivo plain-language explanation", relatedAlternatives:"Alternatives in the library", coverageTitle:"Coverage and sources", coverage:"Coverage note", officialSource:"Open publisher release notes", noSource:"No official release-notes URL is recorded for this program.", sourceChecked:"Last checked", source:"Source", currentBadge:"Recorded version", latestBadge:"Latest entry in this timeline", stable:"Stable", features:"New features", improvements:"Improvements", fixes:"Fixes", security:"Security", compatibility:"Compatibility & limitations", knownIssues:"Known issues", deprecations:"Deprecations", details:"Recorded changes", noIndexNote:"This page remains excluded from search indexing until sufficient local release-history coverage is available.", otherPrograms:"Explore other software release notes", chooseProgram:"Choose software", overview:"Program overview", allHistoryNote:"The publisher’s website may include more detail or older releases than the summaries currently available in Functivo.", compareTitle:"Compare two releases", compareIntro:"Choose two locally curated releases and compare their categorized notes side by side.", compareOlder:"First release", compareNewer:"Second release", compareAction:"Compare changes", compareHint:"Choose two different releases to see their changes side by side.", compareSame:"Choose two different releases.", compareLeft:"Changes in the first release", compareRight:"Changes in the second release", compareNoItems:"No notes are recorded for this category."
    }
  };
  const t = key => words[lang][key] || key;
  const SOURCE = window.FUNCTIVO_SOURCE_POLICY;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const local = (obj, ar, en) => lang === "en" ? (obj?.[en] || obj?.[ar] || "") : (obj?.[ar] || obj?.[en] || "");
  const date = value => {
    if (!value) return lang === "en" ? "Not listed" : "غير مدرج";
    const d = new Date(`${value}T12:00:00`);
    return Number.isNaN(d.getTime()) ? esc(value) : new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ar-EG", {day:"numeric",month:"long",year:"numeric"}).format(d);
  };
  const safeHttps = value => /^https:\/\//i.test(String(value || "")) ? (() => {
    try { const parsed = new URL(String(value)); return parsed.protocol === "https:" && !parsed.username && !parsed.password ? parsed.href : ""; }
    catch { return ""; }
  })() : "";
  const externalLink = (url,label,className="rn-source-link",context="") => {
    const href = safeHttps(url);
    if (!href) return "";
    if (SOURCE?.link) return SOURCE.link(href,label,className,context);
    return `<a class="${esc(className)}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" referrerpolicy="strict-origin-when-cross-origin" aria-label="${esc(`${label}: ${context || ""} opens in a new tab`)}">${esc(label)} ↗</a>`;
  };
  const id = params.get("id") || "";
  const app = P4.software.find(item => item.id === id);
  const curated = NOTES.programs[id];
  const pageTitleName = local(app, "title", "titleEn");
  if (!app || !curated) {
    root.innerHTML = `<section class="rn-error"><h1>${esc(lang === "en" ? "Software record not found" : "لم يتم العثور على البرنامج")}</h1><p>${esc(lang === "en" ? "Choose a software record from the software directory." : "اختر برنامجًا من دليل البرامج والتطبيقات.")}</p><a class="rn-action primary" href="software.html?lang=${encodeURIComponent(lang)}">${esc(t("back"))}</a></section>`;
    return;
  }
  const releases = [...(curated.releases || [])].sort((a,b) => (b.releaseDate || "").localeCompare(a.releaseDate || ""));
  const categories = ["features","improvements","fixes","security","compatibility","knownIssues","deprecations"];
  const categoryLabel = key => t(key);
  const langName = I18N[lang]?.langName || (lang === "en" ? "English" : "العربية");
  const currentRelease = app.version || "—";
  const fullHistoryUrl = safeHttps(curated.officialHistoryUrl || app.releaseNotesUrl);
  const officialUrl = safeHttps(app.officialUrl);
  const WATCH = window.FUNCTIVO_RELEASE_WATCHLIST;
  const watchEntry = WATCH?.read().find(entry => entry.type === "software" && entry.id === id) || null;
  const watching = Boolean(watchEntry);
  const versionCore = value => String(value || "").split(" | ")[0].split("/")[0].trim();
  const reviewedVersion = versionCore(watchEntry?.seenVersion);
  const currentVersionSnapshot = WATCH?.currentVersion("software", app) || [app.version, app.releaseDate].filter(Boolean).join(" | ");
  const changedSinceReview = Boolean(watchEntry && currentVersionSnapshot !== (watchEntry.seenVersion || ""));
  const priorReviewedRelease = reviewedVersion ? releases.find(release => versionCore(release.version) === reviewedVersion) : null;
  const currentCuratedRelease = releases.find(release => versionCore(release.version) === versionCore(app.version)) || releases[0] || null;
  const sinceReviewCanCompare = Boolean(changedSinceReview && priorReviewedRelease && currentCuratedRelease && priorReviewedRelease.id !== currentCuratedRelease.id);
  const sourceRows = (app.sources || []).filter(s => safeHttps(s.url)).map(s => `<article class="rn-source-card"><strong>${esc(s.title)}</strong><span>${esc(s.publisher || "")}${s.verifiedAt ? ` · ${esc(t("sourceChecked"))}: ${esc(date(s.verifiedAt))}` : ""}</span><span>${esc(s.usedFor || "")}</span>${externalLink(s.url, SOURCE?.sourceLabel?.(s,lang,true) || (lang === "en" ? "Official source" : "المصدر الرسمي"), "rn-source-link", s.title)}</article>`).join("");
  let filterState = { q:"", year:"all", category:"all" };
  let comparisonState = sinceReviewCanCompare
    ? { first: priorReviewedRelease.id, second: currentCuratedRelease.id }
    : { first: releases[0]?.id || "", second: releases[1]?.id || "" };
  function releaseSearchText(r) {
    const chunks = [r.version,r.channel,r.releaseDate];
    for (const section of r.sections || []) chunks.push(section.type, ...(section.itemsAr || []), ...(section.itemsEn || []));
    return chunks.join(" ").toLocaleLowerCase();
  }
  function renderChanges(release) {
    return (release.sections || []).filter(section => categories.includes(section.type)).map(section => {
      const items = local(section, "itemsAr", "itemsEn");
      const list = Array.isArray(items) ? items : [];
      if (!list.length) return "";
      const explanation = local(section,"explanationAr","explanationEn");
      return `<section class="rn-change-group ${section.type === "security" ? "security" : ""}"><h4>${esc(categoryLabel(section.type))}</h4><ul>${list.map(item => `<li>${esc(item)}</li>`).join("")}</ul>${explanation?`<p class="rn-change-explainer"><strong>${esc(t("explanation"))}:</strong> ${esc(explanation)}</p>`:""}</section>`;
    }).join("");
  }
  function renderRelease(release, index) {
    const groups = renderChanges(release);
    const labels = [...new Set((release.sections || []).map(s => s.type).filter(x => categories.includes(x)))];
    return `<article class="rn-release" data-release-entry data-release-search="${esc(releaseSearchText(release))}" data-release-year="${esc(String(release.releaseDate || "").slice(0,4))}" data-release-categories="${esc(labels.join(" "))}">
      <div class="rn-release-rail" aria-hidden="true"><span class="rn-timeline-dot"></span></div>
      <div class="rn-release-card">
        <div class="rn-release-head"><div><h3>${esc(lang === "en" ? "Version" : "الإصدار " )}${esc(release.version)}</h3><div class="rn-release-date"><time datetime="${esc(release.releaseDate || "")}">${esc(date(release.releaseDate))}</time> · ${esc(release.channel || t("stable"))}</div></div>
          <div class="rn-badges">${index === 0 ? `<span class="rn-badge latest">${esc(t("latestBadge"))}</span>` : ""}${labels.map(label => `<span class="rn-badge">${esc(categoryLabel(label))}</span>`).join("")}</div></div>
        <div class="rn-change-groups">${groups}</div>
        <div class="rn-release-foot"><small>${esc(t("sourceChecked"))}: ${esc(date(release.verifiedAt || curated.verifiedAt))}</small>${safeHttps(release.sourceUrl) ? externalLink(release.sourceUrl,lang==="en"?"Official source":"المصدر الرسمي","rn-source-link",`${pageTitleName} ${release.version}`) : ""}</div>
      </div></article>`;
  }
  function renderComparison() {
    const host = document.getElementById("rnCompareResults");
    if (!host) return;
    const first = releases.find(r => r.id === comparisonState.first);
    const second = releases.find(r => r.id === comparisonState.second);
    if (!first || !second || first.id === second.id) {
      host.innerHTML = `<div class="rn-empty">${esc(t(first && second ? "compareSame" : "compareHint"))}</div>`;
      return;
    }
    const sectionsFor = (release, type) => (release.sections || []).filter(section => section.type === type).flatMap(section => local(section,"itemsAr","itemsEn") || []);
    const groups = categories.map(type => {
      const left = sectionsFor(first,type), right = sectionsFor(second,type);
      if (!left.length && !right.length) return "";
      const column = (heading, items) => `<div class="rn-compare-column"><h5>${esc(heading)}</h5>${items.length ? `<ul>${items.map(item=>`<li>${esc(item)}</li>`).join("")}</ul>` : `<p class="rn-compare-empty">${esc(t("compareNoItems"))}</p>`}</div>`;
      return `<section class="rn-compare-group"><h4>${esc(t(type))}</h4><div class="rn-compare-grid">${column(`${t("compareLeft")} · ${first.version}`,left)}${column(`${t("compareRight")} · ${second.version}`,right)}</div></section>`;
    }).join("");
    host.innerHTML = `<div class="rn-compare-summary"><span>${esc(first.version)} · ${esc(date(first.releaseDate))}</span><b>↔</b><span>${esc(second.version)} · ${esc(date(second.releaseDate))}</span></div>${groups || `<div class="rn-empty">${esc(t("compareNoItems"))}</div>`}`;
  }
  function renderList() {
    const host = document.getElementById("releaseTimeline");
    if (!host) return;
    const visible = releases.filter(r => {
      const q = filterState.q.trim().toLocaleLowerCase();
      const hitText = !q || releaseSearchText(r).includes(q);
      const hitYear = filterState.year === "all" || String(r.releaseDate || "").startsWith(filterState.year);
      const hitCategory = filterState.category === "all" || (r.sections || []).some(s => s.type === filterState.category);
      return hitText && hitYear && hitCategory;
    });
    const count = document.getElementById("rnResultsCount");
    if (count) count.innerHTML = `<strong>${visible.length}</strong> ${esc(t("results"))}`;
    host.innerHTML = visible.length ? visible.map(renderRelease).join("") : `<div class="rn-empty">${esc(releases.length ? t("noMatches") : t("noCurated"))}</div>`;
  }
  function render() {
    const title = `${t("title")}: ${local(app,"title","titleEn")}`;
    document.title = `${title} | Functivo Knowledge Hub`;
    document.documentElement.lang = lang;
    document.documentElement.dir = I18N[lang].direction;
    document.body.classList.toggle("page-en", lang === "en");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = `${local(app,"title","titleEn")} — ${local(app,"summary","summaryEn")}`.slice(0,155);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `software-release-notes.html?id=${encodeURIComponent(id)}`;
    const indexable = releases.length >= 2;
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.content = indexable ? "index,follow" : "noindex,follow";
    const schema = document.getElementById("pageSchema");
    if (schema) schema.textContent = JSON.stringify({"@context":"https://schema.org","@type":"SoftwareApplication","name":local(app,"title","titleEn"),"applicationCategory":"UtilitiesApplication","operatingSystem":(app.platforms||[]).join(", "),"softwareVersion":app.version,"publisher":{"@type":"Organization","name":local(app,"publisher","publisherEn")},"url":`software-release-notes.html?id=${encodeURIComponent(id)}`,"inLanguage":lang});
    const titleName = local(app,"title","titleEn");
    const platformText = (app.platforms || []).join(" · ");
    const archText = (app.architectures || []).join(" · ");
    const picker = P4.software.map(item => `<option value="${esc(item.id)}" ${item.id === id ? "selected" : ""}>${esc(local(item,"title","titleEn"))}</option>`).join("");
    const hero = `<section class="rn-hero"><div><div class="rn-kicker">${esc(t("kicker"))}</div><h1>${esc(t("title"))} — ${esc(titleName)}</h1><p>${esc(t("lead"))}</p><div class="rn-hero-meta"><span class="rn-pill">${esc(t("currentSnapshot"))}: ${esc(currentRelease)}</span><span class="rn-pill">${esc(app.publisher || "")}</span><span class="rn-pill">${releases.length} ${esc(t("noteCount"))}</span><span class="rn-pill">${esc(t("verified"))}: ${esc(date(curated.verifiedAt))}</span></div><div class="rn-program-select"><label for="rnProgramSelect">${esc(t("chooseProgram"))}</label><select id="rnProgramSelect">${picker}</select></div></div><div class="rn-hero-mark" aria-hidden="true">${esc(titleName.split(/\s+/).map(x=>x[0]).join("").slice(0,4).toUpperCase())}</div></section>`;
    const summary = `<section class="rn-summary-grid" aria-label="${esc(t("overview"))}"><div class="rn-stat"><span>${esc(t("current"))}</span><strong>${esc(currentRelease)}</strong></div><div class="rn-stat"><span>${esc(t("releaseDate"))}</span><strong>${esc(date(app.releaseDate))}</strong></div><div class="rn-stat"><span>${esc(t("publisher"))}</span><strong>${esc(local(app,"publisher","publisherEn"))}</strong></div><div class="rn-stat"><span>${esc(t("platform"))}</span><strong>${esc(platformText || (lang === "en" ? "Not listed" : "غير مدرج"))}</strong></div><div class="rn-stat"><span>${esc(t("architecture"))}</span><strong>${esc(archText || (lang === "en" ? "Not listed" : "غير مدرج"))}</strong></div><div class="rn-stat"><span>${esc(t("license"))}</span><strong>${esc(local(app,"license","licenseEn"))}</strong></div></section>`;
    const actions = `<div class="rn-action-row"><a class="rn-action primary" href="software.html?lang=${encodeURIComponent(lang)}">← ${esc(t("back"))}</a>${fullHistoryUrl ? externalLink(fullHistoryUrl,t("allNotes"),"rn-action",titleName) : ""}<button id="rnWatchToggle" class="rn-action" type="button" aria-pressed="${watching}">${esc(watching?t("unfollow"):t("follow"))}</button>${watching?`<button id="rnMarkSeen" class="rn-action" type="button">${esc(t("markReviewed"))}</button>`:""}<a class="rn-action" href="my-updates.html?lang=${encodeURIComponent(lang)}">${esc(t("myUpdates"))} →</a></div>`;
    const downloadPanel = `<section class="tc-official-panel"><div class="rn-section-heading"><div><div class="rn-kicker">OFFICIAL WEBSITE · DOWNLOAD</div><h2>${esc(t("downloadPanel"))}</h2><p>${esc(t("downloadStays"))}</p></div></div><div class="tc-official-actions">${officialUrl?externalLink(officialUrl,lang === "en" ? "Official website & download options" : "الموقع الرسمي وخيارات التنزيل","rn-action primary",titleName):""}${fullHistoryUrl?externalLink(fullHistoryUrl,t("allNotes"),"rn-action",titleName):""}</div><small>${esc(t("downloadStays"))}</small></section>`;
    const coverage = `<aside class="rn-coverage-note"><strong>${esc(t("coverageTitle"))}</strong><br>${esc(local(curated,"coverageAr","coverageEn"))}<br>${esc(t("allHistoryNote"))}</aside>`;
    const sinceReview = changedSinceReview ? `<section class="rn-since-review"><div><strong>${esc(t("sinceTitle"))}</strong><p>${esc(t("sinceLead"))} ${esc(reviewedVersion||"—")} → ${esc(currentRelease)}.</p>${sinceReviewCanCompare?`<button id="rnSinceReviewCompare" class="rn-action primary" type="button">${esc(t("sinceCompare"))}</button>`:`<p class="rn-compare-empty">${esc(t("noLocalDiff"))}</p>`}</div></section>` : "";
    const filters = releases.length ? `<form id="rnFilterForm" class="rn-filterbar"><label>${esc(t("search"))}<input id="rnSearch" type="search" placeholder="${esc(t("search"))}" autocomplete="off"></label><label>${esc(t("year"))}<select id="rnYear"><option value="all">${esc(t("allYears"))}</option>${[...new Set(releases.map(r=>String(r.releaseDate||"").slice(0,4)).filter(Boolean))].sort().reverse().map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join("")}</select></label><label>${esc(t("category"))}<select id="rnCategory"><option value="all">${esc(t("allCategories"))}</option>${categories.filter(c=>releases.some(r=>(r.sections||[]).some(s=>s.type===c))).map(c=>`<option value="${esc(c)}">${esc(t(c))}</option>`).join("")}</select></label></form>` : "";
    const compareOptions = selectedId => releases.map(release=>`<option value="${esc(release.id)}" ${release.id===selectedId?"selected":""}>${esc(release.version)} · ${esc(date(release.releaseDate))}</option>`).join("");
    const comparison = releases.length >= 2 ? `<section class="rn-compare-panel"><div class="rn-section-heading"><div><div class="rn-kicker">VERSION COMPARISON</div><h2>${esc(t("compareTitle"))}</h2><p>${esc(t("compareIntro"))}</p></div></div><div class="rn-compare-controls"><label>${esc(t("compareOlder"))}<select id="rnCompareFirst">${compareOptions(comparisonState.first)}</select></label><label>${esc(t("compareNewer"))}<select id="rnCompareSecond">${compareOptions(comparisonState.second)}</select></label><button id="rnCompareButton" class="rn-action primary" type="button">${esc(t("compareAction"))}</button></div><div id="rnCompareResults" aria-live="polite"></div></section>` : "";
    const history = `<section><div class="rn-section-heading"><div><div class="rn-kicker">VERSION HISTORY</div><h2>${esc(t("historyTitle"))}</h2><p>${esc(t("historyIntro"))}</p></div></div>${sinceReview}${filters}${comparison}<div id="rnResultsCount" class="rn-results-count"></div><div id="releaseTimeline" class="rn-timeline"></div></section>`;
    const sourceSection = `<section><div class="rn-section-heading"><div><div class="rn-kicker">OFFICIAL REFERENCES</div><h2>${esc(t("coverageTitle"))}</h2></div></div><div class="rn-source-list">${sourceRows || `<div class="rn-empty">${esc(t("noSource"))}</div>`}</div></section>`;
    const relatedSoftwareIds = {"google-chrome-159":["mozilla-firefox-162"],"mozilla-firefox-162":["google-chrome-159"]};
    const alternatives = (relatedSoftwareIds[id]||[]).map(relatedId=>P4.software.find(item=>item.id===relatedId)).filter(Boolean);
    const alternativeSection = alternatives.length ? `<section><div class="rn-section-heading"><div><div class="rn-kicker">RELATED SOFTWARE</div><h2>${esc(t("relatedAlternatives"))}</h2></div></div><div class="rn-other-programs">${alternatives.map(item=>`<a href="software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(local(item,"title","titleEn"))}</a>`).join("")}</div></section>` : "";
    const otherPrograms = `<section><div class="rn-section-heading"><div><div class="rn-kicker">SOFTWARE LIBRARY</div><h2>${esc(t("otherPrograms"))}</h2></div></div><div class="rn-other-programs">${P4.software.map(item=>`<a href="software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}" ${item.id===id?'aria-current="page"':''}>${esc(local(item,"title","titleEn"))}</a>`).join("")}</div></section>`;
    root.innerHTML = `<div class="release-notes-page">${hero}${summary}${actions}${downloadPanel}${coverage}${history}${sourceSection}${alternativeSection}${otherPrograms}</div>`;
    const breadcrumb = document.getElementById("releaseBreadcrumb"); if (breadcrumb) breadcrumb.textContent = titleName;
    const label = document.getElementById("languageLabel"); if (label) label.textContent = langName;
    document.querySelectorAll("[data-lang]").forEach(button=>button.classList.toggle("selected",button.dataset.lang===lang));
    document.querySelectorAll("[data-t]").forEach(node=>{const value=I18N[lang][node.dataset.t];if(typeof value==="string")node.textContent=value;});
    const year = document.getElementById("currentYear"); if (year) year.textContent=String(new Date().getFullYear());
    const count = document.getElementById("savedCount");
    if (count) { try { const keys=["functivo-knowledge-hub:saved-v1","functivo-knowledge-hub:saved-topics-v2","functivo-knowledge-hub:saved-records-v1","functivo-knowledge-hub:saved-phase4-v1","functivo-knowledge-hub:saved-device-sections-v1"]; count.textContent=String(keys.reduce((sum,key)=>{try{const a=JSON.parse(localStorage.getItem(key)||"[]");return sum+(Array.isArray(a)?new Set(a).size:0);}catch{return sum;}},0)); } catch { count.textContent="0"; } }
    renderList();
    renderComparison();
    window.FUNCTIVO_UPDATE_SEO?.({lang,title:document.title,description:meta?.content||""});
    document.getElementById("rnWatchToggle")?.addEventListener("click",()=>{const result=WATCH?.toggle("software",id);if(!result?.ok){window.alert(lang==="en"?"Browser storage is unavailable.":"تعذر حفظ المتابعة في هذا المتصفح.");return;}const button=document.getElementById("rnWatchToggle");if(button){button.textContent=result.watching?t("unfollow"):t("follow");button.setAttribute("aria-pressed",String(result.watching));}});
    document.getElementById("rnMarkSeen")?.addEventListener("click",()=>{if(WATCH?.markSeen("software",id)){const button=document.getElementById("rnMarkSeen");if(button){button.disabled=true;button.textContent=t("markReviewed");}}});
    document.getElementById("rnSinceReviewCompare")?.addEventListener("click",()=>{comparisonState={first:priorReviewedRelease.id,second:currentCuratedRelease.id};const first=document.getElementById("rnCompareFirst"),second=document.getElementById("rnCompareSecond");if(first)first.value=comparisonState.first;if(second)second.value=comparisonState.second;renderComparison();document.getElementById("rnCompareResults")?.scrollIntoView?.({behavior:"smooth",block:"start"});});
    document.getElementById("rnProgramSelect")?.addEventListener("change",event=>{const url=new URL(location.href);url.searchParams.set("id",event.target.value);url.searchParams.set("lang",lang);location.href=url.toString();});
    document.getElementById("rnSearch")?.addEventListener("input",event=>{filterState.q=event.target.value.toLocaleLowerCase();renderList();});
    document.getElementById("rnYear")?.addEventListener("change",event=>{filterState.year=event.target.value;renderList();});
    document.getElementById("rnCategory")?.addEventListener("change",event=>{filterState.category=event.target.value;renderList();});
    document.getElementById("rnFilterForm")?.addEventListener("submit",event=>event.preventDefault());
    document.getElementById("rnCompareFirst")?.addEventListener("change",event=>{comparisonState.first=event.target.value;renderComparison();});
    document.getElementById("rnCompareSecond")?.addEventListener("change",event=>{comparisonState.second=event.target.value;renderComparison();});
    document.getElementById("rnCompareButton")?.addEventListener("click",renderComparison);
  }
  function bindHeader() {
    const langButton=document.getElementById("languageButton"), popover=document.getElementById("languagePopover"), menuButton=document.getElementById("mobileMenuButton"), menu=document.getElementById("mainNavigation");
    langButton?.addEventListener("click",()=>{popover.hidden=!popover.hidden;langButton.setAttribute("aria-expanded",String(!popover.hidden));});
    popover?.addEventListener("click",event=>{const button=event.target.closest("[data-lang]");if(!button)return;lang=button.dataset.lang;if(!I18N[lang])return;try{localStorage.setItem(langKey,lang);}catch{}const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState({},"",url);popover.hidden=true;langButton?.setAttribute("aria-expanded","false");filterState={q:"",year:"all",category:"all"};render();});
    menuButton?.addEventListener("click",()=>{const open=!menu.classList.contains("is-open");menu.classList.toggle("is-open",open);menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",I18N[lang][open?"menuClose":"menuOpen"]);});
    menu?.addEventListener("click",event=>{if(event.target.closest("a")){menu.classList.remove("is-open");menuButton?.setAttribute("aria-expanded","false");}});
    document.addEventListener("click",event=>{if(!event.target.closest(".language-menu-wrap")&&popover){popover.hidden=true;langButton?.setAttribute("aria-expanded","false");}});
  }
  bindHeader();
  render();
})();
