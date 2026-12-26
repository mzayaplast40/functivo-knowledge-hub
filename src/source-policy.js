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
  function sourceLabel(source, lang = "ar", assumeOfficial = false) {
    const status = String(source?.status || source?.sourceType || "").toLowerCase();
    if (status.includes("academic")) return lang === "ko" ? "학술 출처" : (lang === "ja" ? "学術ソース" : (lang === "zh" ? "学术来源" : (lang === "ru" ? "Академический источник" : (lang === "pt" ? "Fonte académica" : (lang === "it" ? "Fonte accademica" : (lang === "de" ? "Wissenschaftliche Quelle" : (lang === "fr" ? "Référence académique" : (lang === "es" ? "Referencia académica" : (lang === "en" ? "Academic reference" : "المرجع الأكاديمي")))))))));
    if (status.includes("partner")) return lang === "ko" ? "파트너 출처" : (lang === "ja" ? "パートナー情報源" : (lang === "zh" ? "合作来源" : (lang === "ru" ? "Партнёрский источник" : (lang === "pt" ? "Fonte parceira" : (lang === "it" ? "Fonte partner" : (lang === "de" ? "Partnerquelle" : (lang === "fr" ? "Référence partenaire" : (lang === "es" ? "Referencia de socio" : (lang === "en" ? "Partner reference" : "مرجع الشريك")))))))));
    if (assumeOfficial || status === "official" || status === "official-source" || source?.isOfficial === true) {
      return lang === "ko" ? "공식 출처" : (lang === "ja" ? "公式ソース" : (lang === "zh" ? "官方来源" : (lang === "ru" ? "Официальный источник" : (lang === "pt" ? "Fonte oficial" : (lang === "it" ? "Fonte ufficiale" : (lang === "de" ? "Offizielle Quelle" : (lang === "fr" ? "Source officielle" : (lang === "es" ? "Fuente oficial" : (lang === "en" ? "Official source" : "المصدر الرسمي")))))))));
    }
    return lang === "ko" ? "출처 열기" : (lang === "ja" ? "ソースを開く" : (lang === "zh" ? "打开来源" : (lang === "ru" ? "Открыть источник" : (lang === "pt" ? "Abrir referência" : (lang === "it" ? "Apri riferimento" : (lang === "de" ? "Quelle öffnen" : (lang === "fr" ? "Ouvrir la référence" : (lang === "es" ? "Abrir referencia" : (lang === "en" ? "Open reference" : "فتح المرجع")))))))));
  }
  function sourceLink(source, lang = "ar", className = "fkh-source-link", assumeOfficial = false) {
    if (!source || !safeHttps(source.url)) return "";
    return link(source.url, sourceLabel(source, lang, assumeOfficial), className, source.title || source.publisher || "");
  }
  function indexNote(lang = "ar", count = 0) {
    const n = Number.isFinite(Number(count)) ? Number(count) : 0;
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
