(() => {
  "use strict";
  const DATA = window.FUNCTIVO_PHASE4;
  const I18N = window.FUNCTIVO_I18N;
  const PAGE = document.body.dataset.phase4Page;
  const params = new URLSearchParams(location.search);
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const SAVED_PHASE4_KEY = "functivo-knowledge-hub:saved-phase4-v1";
  let savedItems = new Set();
  try { const parsed = JSON.parse(localStorage.getItem(SAVED_PHASE4_KEY) || "[]"); if (Array.isArray(parsed)) savedItems = new Set(parsed.filter(value => typeof value === "string")); } catch { savedItems = new Set(); }
  let lang = new URLSearchParams(location.search).get("lang") || "ar";
  try { if (!new URLSearchParams(location.search).has("lang")) lang = localStorage.getItem(LANG_KEY) || "ar"; } catch { /* Arabic fallback. */ }
  if (!I18N[lang]) lang = "ar";
  const state = { query: params.get("q") || "", platform: "all", license: "all", manufacturer: "all", os: "all", arch: "all", family: "all", selectedId: params.get("id") || "" };

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const local = (item, ar, en) => lang === "en" ? (item[en] || item[ar] || "") : (item[ar] || item[en] || "");
  const normalize = (value) => String(value ?? "").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}\s._-]/gu, " ").replace(/\s+/g, " ").trim();
  const fmtDate = (value) => {
    if (!value) return lang === "en" ? "Not listed" : "غير مدرج";
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? esc(value) : new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ar-EG", { day: "numeric", month: "short", year: "numeric" }).format(date);
  };
  const list = (items) => (items || []).map(esc).join(" · ");
  const phase4SavedKey = (page, id) => `${page}:${id}`;
  function readSavedCount() {
    const keys = ["functivo-knowledge-hub:saved-v1", "functivo-knowledge-hub:saved-topics-v2", "functivo-knowledge-hub:saved-records-v1", SAVED_PHASE4_KEY, "functivo-knowledge-hub:saved-device-sections-v1"];
    return keys.reduce((sum, key) => { try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return sum + (Array.isArray(value) ? new Set(value).size : 0); } catch { return sum; } }, 0);
  }
  function updateSavedCount() { const node = $("#savedCount"); if (node) node.textContent = String(readSavedCount()); }
  function saveAction(item) {
    const key = phase4SavedKey(PAGE, item.id), isSaved = savedItems.has(key);
    const label = lang === "en" ? (isSaved ? "Remove from saved" : "Save entry") : (isSaved ? "إزالة من المحفوظات" : "حفظ السجل");
    return `<button class="action-button p4-bookmark-button${isSaved ? " is-active" : ""}" type="button" data-phase4-save="${esc(key)}" aria-pressed="${isSaved}">▣ ${esc(label)}</button>`;
  }
  const verifiedText = (date) => lang === "en" ? `Source checked ${fmtDate(date)}` : `آخر تحقق من المصدر ${fmtDate(date)}`;
  const labels = {
    ar: {
      software: { kicker: "SOFTWARE · VERSIONS · OFFICIAL SOURCES", title: "البرامج <em>والتطبيقات</em>", lead: "دليل منظم للبرامج وإصداراتها ومنصاتها وتراخيصها ومتطلبات تشغيلها، مع إتاحة روابط المطورين الرسمية داخل صفحة تفاصيل كل برنامج وفتحها في تبويب جديد.", count: "برامج مفهرسة", query: "ابحث باسم البرنامج أو المطور أو الإصدار...", platform: "نظام التشغيل", license: "الترخيص", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد برامج تطابق خيارات البحث الحالية.", version: "الإصدار", release: "تاريخ الإصدار", publisher: "المطور / الناشر", platforms: "المنصات", architectures: "المعمارية", licenseLabel: "الترخيص", requirements: "المنصات والمتطلبات", notes: "ملاحظات التحقق", official: "الموقع والتنزيل الرسمي", releaseNotes: "ملاحظات الإصدار", noReleaseNotes: "لا تتوفر صفحة ملاحظات مستقلة في السجل.", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", downloadNote: "يتم فتح موقع المطور في تبويب جديد. لا يخزن Functivo ملفات التثبيت.", helpTitle: "قبل التثبيت", helpBody: "طابق نظام التشغيل والمعمارية واللغة مع جهازك، واقرأ شروط الترخيص. نزّل من موقع المطور أو الجهة المالكة فقط.", saved: "محفوظات المتصفح لا تنشئ نسخة تنزيل؛ رابط الموقع الرسمي يظل المرجع.", allPlatforms: "كل الأنظمة", allLicenses: "كل التراخيص", results: "نتيجة", emptyField: "غير محدد"
      },
      drivers: { kicker: "DEVICE SUPPORT · DRIVERS · COMPATIBILITY", title: "مركز تعريفات <em>الأجهزة</em>", lead: "ابحث عن تعريفات الطابعات والرسوميات ومكونات الكمبيوتر حسب الشركة والطراز ونظام التشغيل والمعمارية. تظهر روابط الشركة الرسمية داخل صفحة تفاصيل سجل التعريف، وتفتح في تبويب جديد.", count: "سجلات تعريفات", query: "ابحث باسم الشركة أو الطراز أو نوع التعريف...", manufacturer: "الشركة المصنعة", os: "نظام التشغيل", arch: "المعمارية", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد تعريفات تطابق خيارات البحث الحالية.", device: "الجهاز / الطراز", driver: "اسم التعريف", version: "الإصدار", release: "تاريخ الإصدار", size: "حجم الملف", fileName: "اسم الملف", compatibility: "التوافق المسجل", systems: "أنظمة التشغيل", architectures: "المعمارية", notes: "ملاحظات مهمة", official: "صفحة الدعم والتنزيل الرسمية", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", selector: "يتطلب اختيار الطراز والنظام", versioned: "إصدار محدد في المصدر", tableTitle: "ملخص توافق الأجهزة والأنظمة", deviceCol: "الجهاز", osCol: "النظام", archCol: "المعمارية", statusCol: "حالة التوافق", sourceCol: "مرجع الشركة", listed: "مذكور في صفحة الشركة", select: "محدد الشركة", safetyTitle: "تنبيه قبل التنزيل", safetyBody: "لا تثبّت تعريفًا لمجرد تشابه اسم الجهاز. تحقق من رقم الطراز الكامل، وإصدار Windows، والمعمارية، ومصدر الملف. لا توجد ملفات تعريف مخزنة على خوادم Functivo.", results: "نتيجة", allManufacturers: "كل الشركات", allSystems: "كل الأنظمة", allArchitectures: "كل المعماريات", noVersion: "لا يوجد رقم ثابت في المصدر", noSize: "غير ثابت"
      },
      "operating-systems": { kicker: "OPERATING SYSTEMS · RELEASES · LIFECYCLE", title: "أنظمة التشغيل <em>وإصداراتها</em>", lead: "تابع إصدارات أنظمة التشغيل ومعلومات البناء والمعمارية والتوافق وفترات الدعم، وتجد روابط التحديث والتنزيل الرسمية داخل صفحة تفاصيل كل إصدار قبل اتخاذ قرار الترقية.", count: "إصدارات مفهرسة", query: "ابحث باسم النظام أو رقم الإصدار أو البناء...", family: "عائلة النظام", channel: "نوع الإصدار", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد إصدارات تطابق خيارات البحث الحالية.", version: "الإصدار", build: "البناء", release: "تاريخ الإتاحة", familyLabel: "العائلة", channelLabel: "القناة", support: "الدعم حتى", architecture: "المعمارية", latestUpdate: "آخر تحديث موثق", updateDetails: "تفاصيل التحديث الرسمية", requirements: "المتطلبات والتوافق", notes: "ملاحظات مهمة", official: "صفحة التنزيل / التحديث الرسمية", information: "معلومات الإصدار والدعم", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", windowsNoticeTitle: "تنبيه حول إصدارات Windows", windowsNoticeBody: "تختلف مدة الدعم حسب إصدار Windows (مثل Home/Pro أو Enterprise/Education). كما لا يُفترض أن يظهر كل تحديث ميزات لكل جهاز فورًا؛ راجع صفحة Microsoft وحالة جهازك قبل التحديث.", supportNote: "التواريخ هنا لقطة تحقق مصدرية وليست تحديثًا مباشرًا من الشركة.", results: "نتيجة", allFamilies: "كل العائلات", allChannels: "كل أنواع الإصدارات", emptyField: "غير محدد"
      }
    },
    en: {
      software: { kicker: "SOFTWARE · VERSIONS · OFFICIAL SOURCES", title: "Software <em>& applications</em>", lead: "A structured directory of software versions, platforms, licenses and requirements, linking to official developer websites for downloads.", count: "indexed software", query: "Search software, publisher or version...", platform: "Operating system", license: "License", any: "All", reset: "Reset", noResults: "No software matches the current filters.", version: "Version", release: "Release date", publisher: "Developer / publisher", platforms: "Platforms", architectures: "Architecture", licenseLabel: "License", requirements: "Platforms & requirements", notes: "Verification notes", official: "Official website & download", releaseNotes: "Release notes", noReleaseNotes: "No separate release-notes page is listed.", sources: "Source & verification date", verified: "Source review", downloadNote: "The developer website opens in a new tab. Functivo does not host installers.", helpTitle: "Before installing", helpBody: "Match the operating system, architecture and language to your device, and review the license. Download only from the developer or rights holder.", saved: "Browser bookmarks do not create an installer copy; the official website remains the reference.", allPlatforms: "All platforms", allLicenses: "All licenses", results: "results", emptyField: "Not specified"
      },
      drivers: { kicker: "DEVICE SUPPORT · DRIVERS · COMPATIBILITY", title: "Device <em>driver center</em>", lead: "Find printer, graphics and computer-component drivers by manufacturer, model, OS and architecture. Download links lead to the manufacturer's official source.", count: "driver records", query: "Search manufacturer, model or driver name...", manufacturer: "Manufacturer", os: "Operating system", arch: "Architecture", any: "All", reset: "Reset", noResults: "No drivers match the current filters.", device: "Device / model", driver: "Driver name", version: "Version", release: "Release date", size: "File size", fileName: "File name", compatibility: "Recorded compatibility", systems: "Operating systems", architectures: "Architecture", notes: "Important notes", official: "Official support & download page", sources: "Source & verification date", verified: "Source review", selector: "Requires model and OS selection", versioned: "Version listed by source", tableTitle: "Device and OS compatibility summary", deviceCol: "Device", osCol: "OS", archCol: "Architecture", statusCol: "Compatibility status", sourceCol: "Vendor reference", listed: "Listed by vendor", select: "Vendor selector", safetyTitle: "Before downloading", safetyBody: "Do not install a driver based only on a similar device name. Verify the full model number, Windows edition, architecture and source. Functivo does not host driver files.", results: "results", allManufacturers: "All manufacturers", allSystems: "All systems", allArchitectures: "All architectures", noVersion: "No fixed version in source", noSize: "Not fixed"
      },
      "operating-systems": { kicker: "OPERATING SYSTEMS · RELEASES · LIFECYCLE", title: "Operating systems <em>& releases</em>", lead: "Review operating-system releases, build information, architectures, compatibility and support lifecycle, then open official update and download pages before upgrading.", count: "indexed releases", query: "Search OS, version or build...", family: "System family", channel: "Release type", any: "All", reset: "Reset", noResults: "No releases match the current filters.", version: "Version", build: "Build", release: "Availability date", familyLabel: "Family", channelLabel: "Channel", support: "Support until", architecture: "Architecture", latestUpdate: "Latest verified update", updateDetails: "Official update details", requirements: "Requirements & compatibility", notes: "Important notes", official: "Official download / update page", information: "Release & support information", sources: "Source & verification date", verified: "Source review", windowsNoticeTitle: "Windows release note", windowsNoticeBody: "Support duration differs by Windows edition (such as Home/Pro or Enterprise/Education). Feature updates may not be offered to every device at once; check Microsoft's release-health page and your device eligibility before updating.", supportNote: "These dates are a source snapshot, not a live vendor feed.", results: "results", allFamilies: "All families", allChannels: "All release types", emptyField: "Not specified"
      }
    }
  };
  const text = (key) => labels[lang][PAGE][key] || key;
  function sourceLinks(item) {
    return (item.sources || []).map((source) => `<li><strong>${esc(source.title)}</strong><span>${esc(source.publisher)} · ${esc(source.verifiedAt)}</span><small>${esc(source.usedFor)}</small></li>`).join("");
  }
  function sourceCount(item) {
    return (item.sources || []).filter(source => /^https:\/\//i.test(String(source.url || ""))).length;
  }
  function sourceInDetailNote(item) {
    const count = sourceCount(item);
    const policy = window.FUNCTIVO_SOURCE_POLICY;
    const note = lang === "en"
      ? `${count} source references. Open the detail page to review them; the publisher opens in a new tab.`
      : `عدد المراجع: ${count}. افتح صفحة التفاصيل لمراجعتها؛ يفتح موقع الناشر في تبويب جديد.`;
    return `<small class="p4-source-note">${esc(note)}</small>`;
  }
  function meta(label, value) { return `<div class="p4-meta-item"><span>${esc(label)}</span><strong>${esc(value || text("emptyField") || "—")}</strong></div>`; }
  function renderSoftwareCard(item) {
    const title = local(item, "title", "titleEn"), summary = local(item, "summary", "summaryEn");
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(item.publisher)}</span><h2>${esc(title)}</h2><p>${esc(summary)}</p></div><div class="p4-monogram" aria-hidden="true">APP</div></div>
      <div class="p4-meta-grid">${meta(text("version"), item.version)}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("licenseLabel"), local(item,"license","licenseEn"))}${meta(text("publisher"), local(item,"publisher","publisherEn"))}</div>
      <div class="p4-detail-block"><h3>${esc(text("requirements"))}</h3><p>${esc(local(item,"requirements","requirementsEn"))}</p><div class="p4-chip-row">${(item.platforms||[]).map(x=>`<span class="p4-chip">${esc(x)}</span>`).join("")}${(item.architectures||[]).map(x=>`<span class="p4-chip muted">${esc(x)}</span>`).join("")}</div></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(text("releaseNotes"))} <span aria-hidden="true">↗</span></a></div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function renderDriverCard(item) {
    const title = local(item, "title", "titleEn");
    const status = item.status === "versioned" ? text("versioned") : text("selector");
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(local(item,"manufacturer","manufacturerEn"))} · ${esc(status)}</span><h2>${esc(title)}</h2><p>${esc(local(item,"summary","summaryEn"))}</p></div><div class="p4-monogram" aria-hidden="true">DRV</div></div>
      <div class="p4-meta-grid">${meta(text("device"), local(item,"device","deviceEn"))}${meta(text("driver"), local(item,"driverName","driverNameEn"))}${meta(text("version"), item.version || text("noVersion"))}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("size"), item.fileSize || text("noSize"))}${item.fileName ? meta(text("fileName"), item.fileName) : ""}</div>
      <div class="p4-detail-block"><h3>${esc(text("compatibility"))}</h3><p>${esc(local(item,"compatibility","compatibilityEn"))}</p><div class="p4-chip-row">${(item.operatingSystems||[]).map(x=>`<span class="p4-chip">${esc(x)}</span>`).join("")}${(item.architectures||[]).map(x=>`<span class="p4-chip muted">${esc(x)}</span>`).join("")}</div></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="technical-update-center.html?type=driver&id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "Driver details & official download" : "تفاصيل التعريف والتنزيل الرسمي")} ↗</a></div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function renderOsCard(item) {
    const title = local(item, "title", "titleEn");
    const updateCount = (DATA.osUpdates || []).filter(update => (update.osReleaseIds || []).includes(item.id)).length;
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(local(item,"family","familyEn"))} · ${esc(local(item,"channel","channelEn"))}</span><h2>${esc(title)}</h2><p>${esc(local(item,"summary","summaryEn"))}</p></div><div class="p4-monogram os" aria-hidden="true">OS</div></div>
      <div class="p4-version-band"><strong>${esc(item.version)}</strong><span>${esc(local(item,"channel","channelEn"))}</span></div>
      <div class="p4-meta-grid">${meta(text("build"), local(item,"build","buildEn"))}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("support"), local(item,"supportUntil","supportUntilEn"))}${meta(text("architecture"), list(item.architecture))}${item.latestUpdate ? meta(text("latestUpdate"), local(item,"latestUpdate","latestUpdateEn")) : ""}</div>
      <div class="p4-detail-block"><h3>${esc(text("requirements"))}</h3><p>${esc(local(item,"requirements","requirementsEn"))}</p></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="technical-update-center.html?type=os&id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "Release, support & official download" : "الإصدار والدعم والتنزيل الرسمي")} ↗</a>${updateCount ? `<a class="action-button" href="os-updates.html?release=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? `${updateCount} update records` : `${updateCount} سجلات تحديث`)} →</a>` : `<a class="action-button" href="os-updates.html?release=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "Update history" : "سجل التحديثات")} →</a>`}</div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function filterBar() {
    if (PAGE === "software") {
      const platforms = [...new Set(DATA.software.flatMap(x => x.platforms || []))].sort();
      const licenses = [...new Set(DATA.software.map(x => local(x,"license","licenseEn")))].sort();
      return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("platform"))}</span><select id="p4Platform"><option value="all">${esc(text("allPlatforms"))}</option>${platforms.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("license"))}</span><select id="p4License"><option value="all">${esc(text("allLicenses"))}</option>${licenses.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
    }
    if (PAGE === "drivers") {
      const manufacturers = [...new Set(DATA.drivers.map(x => local(x,"manufacturer","manufacturerEn")))].sort();
      const systems = [...new Set(DATA.drivers.flatMap(x => x.operatingSystems || []))].sort();
      const architectures = [...new Set(DATA.drivers.flatMap(x => x.architectures || []))].sort();
      return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("manufacturer"))}</span><select id="p4Manufacturer"><option value="all">${esc(text("allManufacturers"))}</option>${manufacturers.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("os"))}</span><select id="p4OS"><option value="all">${esc(text("allSystems"))}</option>${systems.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("arch"))}</span><select id="p4Arch"><option value="all">${esc(text("allArchitectures"))}</option>${architectures.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
    }
    const families = [...new Set(DATA.operatingSystems.map(x => local(x,"family","familyEn")))].sort();
    const channels = [...new Set(DATA.operatingSystems.map(x => local(x,"channel","channelEn")))].sort();
    return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("family"))}</span><select id="p4Family"><option value="all">${esc(text("allFamilies"))}</option>${families.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("channel"))}</span><select id="p4Channel"><option value="all">${esc(text("allChannels"))}</option>${channels.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
  }
  function matches(item) {
    const query = normalize(state.query);
    let values = [];
    if (PAGE === "software") {
      values = [item.title,item.titleEn,item.summary,item.summaryEn,item.publisher,item.publisherEn,item.version,item.license,item.licenseEn,...(item.platforms||[]),...(item.architectures||[]),...(item.tags||[])];
      if (state.platform !== "all" && !(item.platforms||[]).includes(state.platform)) return false;
      if (state.license !== "all" && local(item,"license","licenseEn") !== state.license) return false;
    } else if (PAGE === "drivers") {
      values = [item.title,item.titleEn,item.summary,item.summaryEn,item.manufacturer,item.manufacturerEn,item.device,item.deviceEn,item.driverName,item.driverNameEn,item.version,...(item.operatingSystems||[]),...(item.architectures||[]),...(item.tags||[])];
      if (state.manufacturer !== "all" && local(item,"manufacturer","manufacturerEn") !== state.manufacturer) return false;
      if (state.os !== "all" && !(item.operatingSystems||[]).includes(state.os)) return false;
      if (state.arch !== "all" && !(item.architectures||[]).includes(state.arch)) return false;
    } else {
      values = [item.title,item.titleEn,item.family,item.familyEn,item.version,item.build,item.buildEn,item.channel,item.channelEn,item.summary,item.summaryEn,...(item.architecture||[]),...(item.tags||[])];
      if (state.family !== "all" && local(item,"family","familyEn") !== state.family) return false;
      if (state.channel !== "all" && local(item,"channel","channelEn") !== state.channel) return false;
    }
    if (!query) return true;
    const haystack = normalize(values.join(" "));
    return query.split(" ").every(word => haystack.includes(word) || haystack.split(" ").some(token => token.startsWith(word)));
  }
  function renderCards() {
    const source = PAGE === "software" ? DATA.software : PAGE === "drivers" ? DATA.drivers : DATA.operatingSystems;
    const rows = source.filter(matches);
    const container = $("#p4Cards");
    container.innerHTML = rows.length ? rows.map(PAGE === "software" ? renderSoftwareCard : PAGE === "drivers" ? renderDriverCard : renderOsCard).join("") : `<div class="empty-state p4-empty"><div class="empty-symbol">⌕</div><h2>${esc(text("noResults"))}</h2><p>${esc(text("reset"))}</p></div>`;
    $("#p4ResultCount").textContent = `${rows.length} ${text("results")}`;
    if (state.selectedId) {
      const selected = $(`[data-item-id="${CSS.escape(state.selectedId)}"]`);
      if (selected) window.setTimeout(() => selected.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    }
    updateSavedCount();
  }
  function compatibilityTable() {
    if (!DATA.compatibility?.length) return "";
    return `<section class="p4-compat-section"><div class="section-heading-row"><div><div class="section-kicker">COMPATIBILITY MATRIX</div><h2>${esc(text("tableTitle"))}</h2><p>${lang === "en" ? "Only compatibility backed by the listed vendor source is shown." : "نعرض فقط حالات التوافق المرتبطة بالمصدر الرسمي المدرج."}</p></div></div><div class="p4-table-wrap"><table class="p4-table"><thead><tr><th>${esc(text("deviceCol"))}</th><th>${esc(text("osCol"))}</th><th>${esc(text("archCol"))}</th><th>${esc(text("statusCol"))}</th><th>${esc(text("sourceCol"))}</th></tr></thead><tbody>${DATA.compatibility.map(x=>`<tr><td>${esc(x.device)}</td><td>${esc(x.operatingSystem)}</td><td>${esc(x.architecture)}</td><td><span class="p4-status ${x.status === "listed-by-vendor" ? "verified" : "selector"}">${esc(x.status === "listed-by-vendor" ? text("listed") : text("select"))}</span></td><td><a href="technical-update-center.html?type=driver&amp;id=${encodeURIComponent(x.driverId)}&amp;lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "Open Functivo details" : "تفاصيل السجل داخل Functivo")} →</a></td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function render() {
    const titles = {
      software: lang === "en" ? "Software library" : "دليل البرامج والتطبيقات",
      drivers: lang === "en" ? "Device driver center" : "مركز تعريفات الأجهزة",
      "operating-systems": lang === "en" ? "Operating systems" : "أنظمة التشغيل"
    };
    const title = titles[PAGE] || "Functivo Knowledge Hub";
    document.title = `${title} | Functivo Knowledge Hub`;
    document.documentElement.lang = lang; document.documentElement.dir = I18N[lang].direction;
    document.body.classList.toggle("page-en", lang === "en");
    const description = labels[lang][PAGE].lead;
    const meta = $("meta[name=description]"); if (meta) meta.content = description.slice(0,155);
    const schema = $("#pageSchema"); if (schema) schema.textContent = JSON.stringify({ "@context":"https://schema.org", "@type":"CollectionPage", name:title, description, inLanguage:lang });
    const titleHtml = text("title");
    const rows = PAGE === "software" ? DATA.software : PAGE === "drivers" ? DATA.drivers : DATA.operatingSystems;
    const intro = `<section class="page-hero p4-hero"><div><div class="page-kicker">${esc(text("kicker"))}</div><h1>${titleHtml}</h1><p class="page-lead">${esc(text("lead"))}</p><div class="p4-card-actions"><a class="action-button" href="my-updates.html?lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "My updates" : "مركز تحديثاتي")} →</a>${PAGE === "operating-systems" ? `<a class="action-button primary" href="os-updates.html?lang=${encodeURIComponent(lang)}">${esc(lang === "en" ? "OS update encyclopedia" : "موسوعة تحديثات الأنظمة")} →</a>` : ""}</div><div class="page-hero-meta"><span class="meta-pill">${rows.length} ${esc(text("count"))}</span><span class="meta-pill">${esc(lang === "en" ? "Official-source records" : "سجلات مرتبطة بمصادر رسمية")}</span><span class="meta-pill">${esc(lang === "en" ? `Checked ${fmtDate(DATA.verifiedAt)}` : `آخر مراجعة ${fmtDate(DATA.verifiedAt)}`)}</span></div></div><div class="hero-mark" aria-hidden="true">${PAGE === "software" ? "APP" : PAGE === "drivers" ? "DRV" : "OS"}</div></section>`;
    const notice = PAGE === "software"
      ? `<aside class="p4-notice"><strong>${esc(text("helpTitle"))}</strong><p>${esc(text("helpBody"))}</p><small>${esc(text("downloadNote"))}</small></aside>`
      : PAGE === "drivers"
        ? `<aside class="p4-notice warning"><strong>${esc(text("safetyTitle"))}</strong><p>${esc(text("safetyBody"))}</p></aside>`
        : `<aside class="p4-notice"><strong>${esc(text("windowsNoticeTitle"))}</strong><p>${esc(text("windowsNoticeBody"))}</p><small>${esc(text("supportNote"))}</small></aside>`;
    const extra = PAGE === "drivers" ? compatibilityTable() : "";
    $("#phase4Content").innerHTML = intro + notice + filterBar() + `<div class="p4-results-head"><strong id="p4ResultCount">${rows.length} ${esc(text("results"))}</strong><span>${esc(lang === "en" ? "Filter results by the fields above." : "خصّص النتائج باستخدام عوامل التصفية أعلاه.")}</span></div><div class="p4-grid" id="p4Cards"></div>` + extra;
    if (PAGE === "software") {
      $("#p4Platform").value = state.platform; $("#p4License").value = state.license;
    } else if (PAGE === "drivers") {
      $("#p4Manufacturer").value = state.manufacturer; $("#p4OS").value = state.os; $("#p4Arch").value = state.arch;
    } else {
      $("#p4Family").value = state.family; $("#p4Channel").value = state.channel;
    }
    renderCards(); bindFilterEvents();
    const label = $("#languageLabel"); if (label) label.textContent = I18N[lang].langName;
    $$('[data-lang]').forEach(button => button.classList.toggle("selected", button.dataset.lang === lang));
    $$('[data-t]').forEach(node => { const val = I18N[lang][node.dataset.t]; if (typeof val === "string") node.textContent = val; });
    $$('[data-t-aria]').forEach(node => { const val = I18N[lang][node.dataset.tAria]; if (typeof val === "string") node.setAttribute("aria-label", val); });
    const currentYear = $("#currentYear"); if (currentYear) currentYear.textContent = String(new Date().getFullYear());
    updateSavedCount();
    window.FUNCTIVO_UPDATE_SEO?.({ lang, title: document.title, description: description.slice(0, 155) });
  }
  function bindFilterEvents() {
    const form = $("#p4FilterForm");
    form.addEventListener("submit", event => { event.preventDefault(); state.query = $("#p4Query").value; renderCards(); });
    $("#p4Query").addEventListener("input", event => { state.query = event.target.value; renderCards(); });
    const ids = PAGE === "software" ? ["p4Platform","p4License"] : PAGE === "drivers" ? ["p4Manufacturer","p4OS","p4Arch"] : ["p4Family","p4Channel"];
    ids.forEach(id => $("#"+id).addEventListener("change", () => {
      if (id === "p4Platform") state.platform = $("#p4Platform").value;
      if (id === "p4License") state.license = $("#p4License").value;
      if (id === "p4Manufacturer") state.manufacturer = $("#p4Manufacturer").value;
      if (id === "p4OS") state.os = $("#p4OS").value;
      if (id === "p4Arch") state.arch = $("#p4Arch").value;
      if (id === "p4Family") state.family = $("#p4Family").value;
      if (id === "p4Channel") state.channel = $("#p4Channel").value;
      renderCards();
    }));
    $("#p4Reset").addEventListener("click", () => {
      state.query=""; state.platform=state.license=state.manufacturer=state.os=state.arch=state.family=state.channel="all";
      render();
    });
  }
  function bindHeader() {
    const langButton = $("#languageButton"), popover = $("#languagePopover"), menuButton = $("#mobileMenuButton"), menu = $("#mainNavigation");
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-phase4-save]");
      if (!button) return;
      const key = button.dataset.phase4Save;
      if (!key.startsWith(`${PAGE}:`)) return;
      const remove = savedItems.has(key);
      if (remove) savedItems.delete(key); else savedItems.add(key);
      try { localStorage.setItem(SAVED_PHASE4_KEY, JSON.stringify([...savedItems])); }
      catch { window.alert(lang === "en" ? "Browser storage is unavailable." : "التخزين المحلي غير متاح."); return; }
      updateSavedCount();
      renderCards();
    });
    langButton?.addEventListener("click", () => { popover.hidden = !popover.hidden; langButton.setAttribute("aria-expanded", String(!popover.hidden)); });
    popover?.addEventListener("click", event => { const button=event.target.closest("[data-lang]"); if(!button)return; lang=button.dataset.lang; const localeUrl=new URL(location.href); localeUrl.searchParams.set("lang",lang); history.replaceState({},"",localeUrl); state.license="all"; state.channel="all"; try{localStorage.setItem(LANG_KEY,lang);}catch{} popover.hidden=true; langButton?.setAttribute("aria-expanded","false"); render(); });
    menuButton?.addEventListener("click", () => { const open=!menu.classList.contains("is-open"); menu.classList.toggle("is-open",open); menuButton.setAttribute("aria-expanded",String(open)); menuButton.setAttribute("aria-label",I18N[lang][open?"menuClose":"menuOpen"]); });
    menu?.addEventListener("click", event => { if(event.target.closest("a")){menu.classList.remove("is-open");menuButton?.setAttribute("aria-expanded","false");} });
    document.addEventListener("click", event => { if(!event.target.closest(".language-menu-wrap")&&popover){popover.hidden=true;langButton?.setAttribute("aria-expanded","false");} });
  }
  if (!DATA || !PAGE || !DATA[PAGE === "software" ? "software" : PAGE === "drivers" ? "drivers" : "operatingSystems"]) {
    $("#phase4Content").innerHTML = `<div class="empty-state"><h2>تعذر تحميل بيانات المرحلة الرابعة</h2></div>`;
    return;
  }
  bindHeader(); render();
})();
