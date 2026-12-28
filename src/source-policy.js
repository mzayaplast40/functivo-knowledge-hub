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
    const key = SOURCE_LABELS.official[lang] ? lang : "ar";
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
    if (lang === "ru") return `${n} ${n === 1 ? "документированный источник" : "документированных источников"} · откройте эту карточку для просмотра первоисточников. Сайт издателя откроется в новой вкладке.`;
    if (lang === "pt") return `${n} ${n === 1 ? "fonte documentada" : "fontes documentadas"} · abra esta ficha para consultar as fontes originais. O site do editor abre num novo separador.`;
    if (lang === "it") return `${n} ${n === 1 ? "fonte documentata" : "fonti documentate"} · apri questa scheda per consultare le fonti originali. Il sito dell'editore si apre in una nuova scheda.`;
    if (lang === "de") return `${n} dokumentierte ${n === 1 ? "Quelle" : "Quellen"} · öffnen Sie diesen Eintrag, um die Originalquellen einzusehen. Die Anbieterseite öffnet in einem neuen Tab.`;
    if (lang === "fr") return `${n} référence${n === 1 ? "" : "s"} documentée${n === 1 ? "" : "s"} · ouvrez cette fiche pour consulter les sources originales. Le site de l'éditeur s'ouvre dans un nouvel onglet.`;
    if (lang === "es") return `${n} referencia${n === 1 ? "" : "s"} documental${n === 1 ? "" : "es"} · abre este registro para consultar las fuentes originales. El sitio del editor se abre en una nueva pestaña.`;
    if (lang === "en") return `${n} source reference${n === 1 ? "" : "s"} · open this record to view and follow the original sources. The publisher opens in a new tab.`;
    return `${n} ${n === 1 ? "مرجع موثق" : "مراجع موثقة"} · افتح صفحة التفاصيل لعرض المصادر الأصلية. يفتح موقع الناشر في تبويب جديد.`;
  }
  window.FUNCTIVO_SOURCE_POLICY = Object.freeze({ safeHttps, link, sourceLabel, sourceLink, indexNote });
})();
