(() => {
  "use strict";
  const records = (window.FUNCTIVO_RECORDS?.records || []).filter(record => window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record) === true);
  const dictionaries = {
    ar: {
      langName: "العربية", direction: "rtl", home: "الرئيسية", fields: "الأقسام", library: "دليل المحتوى", models: "نماذج البطاقات",
      eyebrow: "تجارب تصميم داخل Functivo", title: "بطاقات متراكبة، <em>بحركة انسيابية</em>", intro: "ثلاثة مواضع مقترحة داخل الموقع، باستخدام بيانات فعلية من الموسوعة وروابط تفتح صفحاتها. مرّر المؤشر على البطاقات أو اسحبها أفقيًا على الهاتف.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "الصفحة الرئيسية · النموذج المقترح", homeTitle: "أحدث ما أضيف إلى المعرفة", homeDesc: "يوضع بعد البنرات الرئيسية الـ13، في مكان قسم «أحدث المحتويات» الحالي. هذا هو الموضع الأنسب لعرض الجديد دون مقاطعة استكشاف المجالات.", openHome: "معاينة موضعه في الرئيسية ↗",
      deckHint: "مرّر المؤشر أو اسحب البطاقات أفقيًا", categoryKicker: "داخل صفحات الأقسام", categoryTitle: "ملفات مرجعية في مجال الأجهزة", categoryDesc: "يظهر أسفل مقدمة القسم وقبل قائمة الموضوعات أو بعدها، ويعرض الأجهزة والمنتجات التابعة للمجال فقط.", openCategory: "فتح صفحة الأجهزة ↗", categoryHint: "نموذج أصغر يناسب الصفحات الداخلية",
      relatedKicker: "داخل صفحة الملف المرجعي", relatedTitle: "سجلات مرتبطة تكمل الموضوع", relatedDesc: "يوضع في نهاية صفحة الجهاز أو الشركة، بعد المعلومات والمصادر، ليقود الزائر إلى كيانات مرتبطة مباشرة بالسجل.", openRecord: "معاينة صفحة الجهاز ↗", relatedHint: "يربط كل بطاقة بسجل موجود فعلًا",
      recommendKicker: "توصية التوزيع", recommendTitle: "أين أنصح باستخدام التأثير؟", recommendHome: "الرئيسية", recommendHomeDesc: "استخدم الحجم الكبير في «أحدث المحتويات» بعد البنرات؛ هذا هو الاستخدام الرئيسي والأكثر وضوحًا.", recommendCategory: "صفحات الأقسام", recommendCategoryDesc: "استخدم نسخة أقصر وأهدأ لعرض الملفات المرتبطة بالمجال، من دون أن تطغى على قائمة الموضوعات.", recommendRecord: "صفحات السجلات", recommendRecordDesc: "استخدمها في نهاية الصفحة فقط، حتى تبقى المعلومات والمراجع هي محور القراءة.", recommendNote: "كل البطاقات تفتح صفحات Functivo الحقيقية؛ أسماء المصادر معروضة بدل صور كتّاب غير موجودة في بيانات المشروع.", backHome: "العودة إلى الموقع", footer: "جميع الحقوق محفوظة.", top: "العودة للأعلى ↑", verified: "آخر تحقق", source: "مصدر التوثيق", openCard: "افتح السجل المعرفي",
      type: {definition:"تعريف",company:"شركة",brand:"علامة تجارية",device:"جهاز",product:"منتج"}
    },
    en: {
      langName: "English", direction: "ltr", home: "Home", fields: "Fields", library: "Knowledge library", models: "Card models",
      eyebrow: "Design explorations inside Functivo", title: "Layered cards, <em>with fluid motion</em>", intro: "Three proposed placements using real encyclopedia records and working internal links. Hover over cards or swipe horizontally on touch screens.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Homepage · Recommended model", homeTitle: "Recently added to the knowledge hub", homeDesc: "Place this after the 13 main banners, replacing the current Latest Content location. It highlights new material without interrupting field discovery.", openHome: "Preview homepage placement ↗",
      deckHint: "Hover or drag the cards horizontally", categoryKicker: "Inside category pages", categoryTitle: "Reference profiles in Devices", categoryDesc: "Place below the category introduction, before or after the topic list. It only shows devices and products belonging to this field.", openCategory: "Open Devices field ↗", categoryHint: "A smaller treatment for inner pages",
      relatedKicker: "Inside a reference profile", relatedTitle: "Related records that extend the topic", relatedDesc: "Place at the bottom of a device or company page, after the information and sources, to guide readers to directly connected entities.", openRecord: "Preview device profile ↗", relatedHint: "Every card links to an existing record",
      recommendKicker: "Placement recommendation", recommendTitle: "Where should this effect be used?", recommendHome: "Homepage", recommendHomeDesc: "Use the large treatment in Latest Content after the banners. This is the primary and most visible placement.", recommendCategory: "Category pages", recommendCategoryDesc: "Use a shorter, calmer version for profiles related to the current field without overpowering the topic list.", recommendRecord: "Record pages", recommendRecordDesc: "Use it only near the bottom so the facts and references remain the focus.", recommendNote: "Every card opens a real Functivo page. Source names are used instead of author portraits, which are not available in the project data.", backHome: "Back to the website", footer: "All rights reserved.", top: "Back to top ↑", verified: "Verified", source: "Source", openCard: "Open knowledge record",
      type: {definition:"Definition",company:"Company",brand:"Brand",device:"Device",product:"Product"}
    }
  };
  const $ = (s, root=document) => root.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let lang = "ar";
  try { lang = localStorage.getItem("functivo-knowledge-hub:language-v1") || "ar"; } catch {}
  if (!dictionaries[lang]) lang = "ar";
  const t = () => dictionaries[lang];
  function dateLabel(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "ar-EG", {day:"numeric",month:"short",year:"numeric"}).format(date);
  }
  function card(record) {
    const title = lang === "en" ? record.titleEn : record.title;
    const source = record.sources?.[0]?.publisher || (lang === "en" ? "Documented source" : "مصدر موثق");
    const date = dateLabel(record.lastVerified);
    const label = t().type[record.type] || (lang === "en" ? "Record" : "سجل");
    const href = `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(record.id)}`;
    return `<a class="stack-card" href="${href}" aria-label="${esc(t().openCard)}: ${esc(title)}"><span class="stack-card-header"><span class="card-badge">${esc(label)}</span><time class="card-date" datetime="${esc(record.lastVerified||"")}">${esc(t().verified)}${date ? ` · ${esc(date)}` : ""}</time></span><h3 class="card-title">${esc(title)}</h3><span class="card-author"><span class="source-avatar" aria-hidden="true">↗</span><span class="source-copy"><small>${esc(t().source)}</small><strong class="author-name">${esc(source)}</strong></span><svg class="card-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>`;
  }
  function render() {
    const get = ids => ids.map(id => records.find(r => r.id === id)).filter(Boolean);
    const home = get(["javascript-language","apple-inc","device-hp-laserjet-4103fdw","product-apple-m4-chip","brand-canon","operating-system","hp-inc"]);
    const devices = records.filter(r => r.category === "devices");
    const base = records.find(r => r.id === "device-hp-laserjet-4103fdw");
    const related = (base?.relatedIds || []).map(id => records.find(r => r.id === id)).filter(Boolean);
    $("#homeDeck").innerHTML = home.map(card).join("");
    $("#categoryDeck").innerHTML = devices.map(card).join("");
    $("#relatedDeck").innerHTML = related.map(card).join("");
  }
  function setLanguage(next) {
    if (!dictionaries[next]) return;
    lang = next;
    try { localStorage.setItem("functivo-knowledge-hub:language-v1", lang); } catch {}
    const dict = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.direction;
    document.body.classList.toggle("page-en", lang === "en");
    $("#languageLabel").textContent = dict.langName;
    document.querySelectorAll("[data-label]").forEach(node => {
      const value = dict[node.dataset.label];
      if (typeof value === "string") node.innerHTML = value;
    });
    document.querySelectorAll("[data-lang]").forEach(button => button.classList.toggle("selected", button.dataset.lang === lang));
    document.querySelectorAll("[data-deck][data-step]").forEach(button => button.setAttribute("aria-label", lang === "en" ? (button.dataset.step === "1" ? "Next cards" : "Previous cards") : (button.dataset.step === "1" ? "البطاقات التالية" : "البطاقات السابقة")));
    render();
  }
  document.querySelectorAll("[data-deck][data-step]").forEach(button => button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.deck);
    const step = Number(button.dataset.step);
    if (!track) return;
    const cards = [...track.querySelectorAll(".stack-card")];
    if (!cards.length) return;
    const bounds = track.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    let index = 0, closest = Number.POSITIVE_INFINITY;
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closest) { closest = distance; index = i; }
    });
    index = Math.min(cards.length - 1, Math.max(0, index + step));
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cards[index].scrollIntoView({behavior:reduced ? "auto" : "smooth", block:"nearest", inline:"center"});
  }));
  const langButton = $("#languageButton"), popover = $("#languagePopover");
  langButton.addEventListener("click", () => { popover.hidden = !popover.hidden; langButton.setAttribute("aria-expanded", String(!popover.hidden)); });
  popover.addEventListener("click", event => {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    setLanguage(button.dataset.lang); popover.hidden = true; langButton.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("click", event => { if (!event.target.closest(".language-menu-wrap")) { popover.hidden = true; langButton.setAttribute("aria-expanded", "false"); } });
  const menu = $("#mobileMenuButton"), navigation = $("#mainNavigation");
  menu.addEventListener("click", () => { const open = !navigation.classList.contains("is-open"); navigation.classList.toggle("is-open", open); menu.setAttribute("aria-expanded", String(open)); });
  navigation.addEventListener("click", event => { if (event.target.closest("a")) { navigation.classList.remove("is-open"); menu.setAttribute("aria-expanded", "false"); } });
  $("#currentYear").textContent = String(new Date().getFullYear());
  setLanguage(lang);
})();
