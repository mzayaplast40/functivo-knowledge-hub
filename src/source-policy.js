/* Shared external-source presentation policy.
 * Public indexes should link to Functivo detail pages first. External references
 * belong on the relevant detail page and always open in a separate tab.
 */
(() => {
  "use strict";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const safeHttps = value => {
    try {
      const url = new URL(String(value || ""));
      if (url.protocol !== "https:" || url.username || url.password) return "";
      return url.href;
    } catch {
      return "";
    }
  };
  function link(url, label, className = "fkh-source-link", context = "") {
    const href = safeHttps(url);
    if (!href) return "";
    const accessible = [label, context, "opens in a new tab"].filter(Boolean).join(": ");
    return `<a class="${esc(className)}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" referrerpolicy="strict-origin-when-cross-origin" data-external-source="true" aria-label="${esc(accessible)}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
  }
  const SOURCE_LABELS = {
    academic: { ar: "المرجع الأكاديمي", en: "Academic reference", es: "Referencia académica", fr: "Référence académique", de: "Wissenschaftliche Quelle", it: "Fonte accademica", pt: "Fonte académica", ru: "Академический источник", zh: "学术来源", ja: "学術ソース", ko: "학술 출처", hi: "अकादमिक संदर्भ", bn: "একাডেমিক রেফারেন্স", tr: "Akademik kaynak", id: "Referensi akademis" },
    partner: { ar: "مرجع الشريك", en: "Partner reference", es: "Referencia de socio", fr: "Référence partenaire", de: "Partnerquelle", it: "Fonte partner", pt: "Fonte parceira", ru: "Партнёрский источник", zh: "合作来源", ja: "パートナー情報源", ko: "파트너 출처", hi: "भागीदार संदर्भ", bn: "অংশীদার রেফারেন্স", tr: "İş ortağı kaynağı", id: "Referensi mitra", ur: "شریک حوالہ" },
    official: { ar: "المصدر الرسمي", en: "Official source", es: "Fuente oficial", fr: "Source officielle", de: "Offizielle Quelle", it: "Fonte ufficiale", pt: "Fonte oficial", ru: "Официальный источник", zh: "官方来源", ja: "公式ソース", ko: "공식 출처", hi: "आधिकारिक स्रोत", bn: "প্রাতিষ্ঠানিক উৎস", tr: "Resmî kaynak", id: "Sumber resmi", ur: "سرکاری ماخذ" },
    open: { ar: "فتح المرجع", en: "Open reference", es: "Abrir referencia", fr: "Ouvrir la référence", de: "Quelle öffnen", it: "Apri riferimento", pt: "Abrir referência", ru: "Открыть источник", zh: "打开来源", ja: "ソースを開く", ko: "출처 열기", hi: "संदर्भ खोलें", bn: "রেফারেন্স খুলুন", tr: "Kaynağı aç", id: "Buka referensi", ur: "حوالہ کھولیں" }
  };
  function sourceLabel(source, lang = "ar", assumeOfficial = false) {
    const status = String(source?.status || source?.sourceType || "").toLowerCase();
    const key = SOURCE_LABELS.official[lang] ? lang : (lang === "ar" ? "ar" : "en");
    if (status.includes("academic")) return SOURCE_LABELS.academic[key];
    if (status.includes("partner")) return SOURCE_LABELS.partner[key];
    if (assumeOfficial || status === "official" || status === "official-source" || source?.isOfficial === true) {
      return SOURCE_LABELS.official[key];
    }
    return SOURCE_LABELS.open[key];
  }
  function sourceLink(source, lang = "ar", className = "fkh-source-link", assumeOfficial = false) {
    if (!source || !safeHttps(source.url)) return "";
    return link(source.url, sourceLabel(source, lang, assumeOfficial), className, source.title || source.publisher || "");
  }
  function indexNote(lang = "ar", count = 0) {
    const n = Number.isFinite(Number(count)) ? Number(count) : 0;
    if (lang === "ur") return `${n} مصدقہ ذرائع · اصل حوالہ جات دیکھنے کے لیے یہ ریکارڈ کھولیں۔ ناشر کی سائٹ نئے ٹیب میں کھلتی ہے۔`;
    if (lang === "id") return `${n} sumber terdokumentasi · Buka catatan ini untuk melihat referensi aslinya. Situs penerbit akan terbuka di tab baru.`;
    if (lang === "tr") return `${n} belgelenmiş kaynak · Özgün kaynakları görüntülemek için bu kaydı açın. Yayıncı sitesi yeni sekmede açılır.`;
    if (lang === "bn") return `${n}টি নথিভুক্ত উৎস · মূল রেফারেন্স দেখতে এই এন্ট্রিটি খুলুন। প্রকাশকের ওয়েবসাইট নতুন ট্যাবে খুলবে।`;
    if (lang === "hi") return `${n} दस्तावेज़ित स्रोत · मूल संदर्भ देखने के लिए इस प्रविष्टि को खोलें। प्रकाशक की वेबसाइट नए टैब में खुलेगी।`;
    if (lang === "ko") return `기록된 출처 ${n}건 · 이 항목을 열어 원본 참고 자료를 확인하세요. 게시자 사이트는 새 탭에서 열립니다.`;
    if (lang === "ja") return `${n} 件の記録済みソース · この項目を開くと元の参考資料を確認できます。発行元サイトは新しいタブで開きます。`;
    if (lang === "zh") return `${n} 条已记录来源 · 打开此条目即可查看原始参考资料。出版方站点将在新标签页中打开。`;
    if (lang === "ru") {
      const ruForm = (n % 10 === 1 && n % 100 !== 11) ? "документированный источник" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? "документированных источника" : "документированных источников";
      return `${n} ${ruForm} · откройте эту карточку для просмотра первоисточников. Сайт издателя откроется в новой вкладке.`;
    }
    if (lang === "pt") return `${n} ${n === 1 ? "fonte documentada" : "fontes documentadas"} · abra este registro para consultar as fontes originais. O site oficial abre em uma nova aba.`;
    if (lang === "it") return `${n} ${n === 1 ? "fonte documentata" : "fonti documentate"} · apri questa scheda per consultare le fonti originali. Il sito dell'editore si apre in una nuova scheda.`;
    if (lang === "de") return `${n} dokumentierte ${n === 1 ? "Quelle" : "Quellen"} · öffnen Sie diesen Eintrag, um die Originalquellen einzusehen. Die Anbieterseite öffnet in einem neuen Tab.`;
    if (lang === "fr") return `${n} référence${n === 1 ? "" : "s"} documentée${n === 1 ? "" : "s"} · ouvrez cette fiche pour consulter les sources originales. Le site de l'éditeur s'ouvre dans un nouvel onglet.`;
    if (lang === "es") return `${n} referencia${n === 1 ? "" : "s"} documental${n === 1 ? "" : "es"} · abre este registro para consultar las fuentes originales. El sitio del editor se abre en una nueva pestaña.`;
    if (lang === "en") return `${n} source reference${n === 1 ? "" : "s"} · open this record to view and follow the original sources. The publisher opens in a new tab.`;
    return `${n} ${n === 1 ? "مرجع موثق" : "مراجع موثقة"} · افتح صفحة التفاصيل لعرض المصادر الأصلية. يفتح موقع الناشر في تبويب جديد.`;
  }
  const VERSION_HISTORY_I18N = Object.freeze({
    ar: Object.freeze({ kicker: "أرشيف الإصدارات", heading: "سجل الإصدارات السابقة", version: "الإصدار", releaseDate: "تاريخ الإصدار", source: "المرجع الرسمي", openSource: "فتح المرجع", notListed: "غير مدرج" }),
    en: Object.freeze({ kicker: "VERSION ARCHIVE", heading: "Previous Versions", version: "Version", releaseDate: "Release date", source: "Official reference", openSource: "View reference", notListed: "Not listed" }),
    es: Object.freeze({ kicker: "ARCHIVO DE VERSIONES", heading: "Versiones anteriores", version: "Versión", releaseDate: "Fecha de lanzamiento", source: "Referencia oficial", openSource: "Ver referencia", notListed: "No indicado" }),
    fr: Object.freeze({ kicker: "ARCHIVE DES VERSIONS", heading: "Versions précédentes", version: "Version", releaseDate: "Date de sortie", source: "Référence officielle", openSource: "Voir la référence", notListed: "Non précisé" }),
    de: Object.freeze({ kicker: "VERSIONSARCHIV", heading: "Vorherige Versionen", version: "Version", releaseDate: "Veröffentlichungsdatum", source: "Offizielle Quelle", openSource: "Quelle ansehen", notListed: "Nicht angegeben" }),
    it: Object.freeze({ kicker: "ARCHIVIO VERSIONI", heading: "Versioni precedenti", version: "Versione", releaseDate: "Data di rilascio", source: "Riferimento ufficiale", openSource: "Vedi riferimento", notListed: "Non indicato" }),
    pt: Object.freeze({ kicker: "ARQUIVO DE VERSÕES", heading: "Versões anteriores", version: "Versão", releaseDate: "Data de lançamento", source: "Referência oficial", openSource: "Ver referência", notListed: "Não indicado" }),
    ru: Object.freeze({ kicker: "АРХИВ ВЕРСИЙ", heading: "Предыдущие версии", version: "Версия", releaseDate: "Дата выпуска", source: "Официальный источник", openSource: "Открыть источник", notListed: "Не указано" }),
    zh: Object.freeze({ kicker: "版本归档", heading: "历史版本", version: "版本", releaseDate: "发布日期", source: "官方来源", openSource: "查看来源", notListed: "未列出" }),
    ja: Object.freeze({ kicker: "バージョン履歴", heading: "以前のバージョン", version: "バージョン", releaseDate: "リリース日", source: "公式ソース", openSource: "ソースを見る", notListed: "未記載" }),
    ko: Object.freeze({ kicker: "버전 아카이브", heading: "이전 버전", version: "버전", releaseDate: "출시일", source: "공식 참조", openSource: "참조 보기", notListed: "미기재" }),
    hi: Object.freeze({ kicker: "संस्करण संग्रह", heading: "पिछले संस्करण", version: "संस्करण", releaseDate: "रिलीज़ तिथि", source: "आधिकारिक संदर्भ", openSource: "संदर्भ देखें", notListed: "सूचीबद्ध नहीं" }),
    bn: Object.freeze({ kicker: "সংস্করণ সংরক্ষণাগার", heading: "পূর্ববর্তী সংস্করণ", version: "সংস্করণ", releaseDate: "প্রকাশের তারিখ", source: "দাপ্তরিক রেফারেন্স", openSource: "রেফারেন্স দেখুন", notListed: "তালিকাভুক্ত নয়" }),
    tr: Object.freeze({ kicker: "SÜRÜM ARŞİVİ", heading: "Önceki sürümler", version: "Sürüm", releaseDate: "Yayın tarihi", source: "Resmî kaynak", openSource: "Kaynağı gör", notListed: "Listelenmemiş" }),
    id: Object.freeze({ kicker: "ARSIP VERSI", heading: "Versi sebelumnya", version: "Versi", releaseDate: "Tanggal rilis", source: "Referensi resmi", openSource: "Lihat referensi", notListed: "Tidak tercantum" }),
    ur: Object.freeze({ kicker: "ورژن آرکائیو", heading: "پچھلے ورژنز", version: "ورژن", releaseDate: "ریلیز کی تاریخ", source: "سرکاری حوالہ", openSource: "حوالہ دیکھیں", notListed: "درج نہیں" })
  });
  function renderVersionHistory(item, lang = "ar", options = {}) {
    const history = Array.isArray(item?.versionHistory)
      ? item.versionHistory.filter((entry) => entry && typeof entry === "object" && String(entry.version || "").trim())
      : [];
    if (!history.length) return "";
    const labels = VERSION_HISTORY_I18N[lang] || (lang === "ar" ? VERSION_HISTORY_I18N.ar : VERSION_HISTORY_I18N.en);
    const linkClass = typeof options.linkClass === "string" && options.linkClass ? options.linkClass : "fkh-version-history-link";
    const sectionClass = typeof options.sectionClass === "string" && options.sectionClass ? ` ${options.sectionClass}` : "";
    const rows = history.map((entry) => {
      const verHtml = `<span class="fkh-bidi-ltr" dir="ltr">${esc(entry.version)}</span>`;
      const dateText = String(entry.releaseDate || "").trim();
      const dateHtml = dateText
        ? `<span class="fkh-bidi-ltr" dir="ltr">${esc(dateText)}</span>`
        : esc(labels.notListed);
      const href = safeHttps(entry.sourceUrl || entry.url);
      const sourceCell = href
        ? link(href, labels.openSource, linkClass, `${entry.version}`)
        : esc(labels.notListed);
      return `<tr><td>${verHtml}</td><td>${dateHtml}</td><td>${sourceCell}</td></tr>`;
    }).join("");
    return `<section class="fkh-version-history${sectionClass}" data-version-history="true" aria-label="${esc(labels.heading)}"><div class="fkh-version-history-head"><span class="fkh-version-history-kicker">${esc(labels.kicker)}</span><h2>${esc(labels.heading)}</h2></div><div class="fkh-version-history-wrap"><table class="fkh-version-history-table"><thead><tr><th scope="col">${esc(labels.version)}</th><th scope="col">${esc(labels.releaseDate)}</th><th scope="col">${esc(labels.source)}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }
  window.FUNCTIVO_SOURCE_POLICY = Object.freeze({
    safeHttps,
    link,
    sourceLabel,
    sourceLink,
    indexNote,
    versionHistoryLabels: VERSION_HISTORY_I18N,
    renderVersionHistory
  });
})();
