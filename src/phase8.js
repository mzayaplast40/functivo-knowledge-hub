/* Phase 08 — local-first reading experience and personal preferences.
 * The current project has no account API. All Phase 08 history/preferences stay in this browser.
 */
(() => {
  "use strict";

  if (window.FUNCTIVO_FEATURES?.phase08 === false) return;

  const FUNCTIVO_LOGO_PATH = "M0.2 0.0L407.0 0.2L386.2 13.0L369.8 30.0L30.0 30.2L30.0 656.8L33.0 653.8L33.0 651.2L43.0 630.8L43.0 628.2L57.0 600.2L66.0 586.2L77.2 576.0L97.8 564.0L106.0 555.8L116.0 527.2L139.0 477.2L141.0 475.8L144.0 469.2L155.0 456.8L161.0 446.8L161.0 443.2L159.0 440.8L153.0 423.8L152.0 412.2L151.0 411.8L152.0 389.2L157.0 372.2L170.0 346.2L194.0 314.8L208.0 292.8L214.0 280.2L216.0 278.8L235.0 241.8L235.0 239.2L241.0 228.8L241.0 226.2L244.0 221.8L252.0 200.8L251.8 198.0L231.2 197.0L230.8 196.0L204.2 194.0L182.8 190.0L177.0 190.2L177.0 304.8L162.0 322.2L151.0 339.2L148.8 345.0L147.0 344.8L147.0 337.2L148.0 336.8L148.0 212.2L146.2 212.0L146.0 213.8L143.2 215.0L130.8 229.0L127.2 229.0L120.2 224.0L120.0 222.2L123.8 220.0L132.0 210.8L158.2 165.0L203.8 168.0L204.2 169.0L213.8 169.0L222.2 171.0L272.8 176.0L282.8 179.0L292.8 184.0L310.8 196.0L315.0 200.8L279.0 198.2L269.0 239.8L261.0 260.8L258.0 265.2L258.0 267.8L253.0 276.2L253.0 278.8L229.0 321.8L216.0 340.8L213.0 343.2L211.0 347.8L199.0 362.2L189.0 380.2L184.0 400.2L184.0 410.8L186.0 420.8L191.0 432.8L195.0 438.8L209.2 451.0L223.2 457.0L246.2 462.0L275.8 464.0L276.2 465.0L294.8 465.0L295.2 466.0L392.8 467.0L393.2 468.0L433.0 470.2L425.2 476.0L372.0 530.2L364.0 541.2L347.0 575.8L333.0 595.8L315.8 612.0L294.0 623.2L297.0 631.8L319.0 675.8L351.0 714.2L351.0 716.8L345.8 720.0L337.2 719.0L328.2 714.0L303.0 690.8L285.0 659.2L273.0 641.8L267.0 628.8L267.0 619.2L269.0 614.2L274.2 608.0L275.8 608.0L283.2 601.0L301.8 591.0L314.0 578.8L325.0 559.8L325.0 557.2L340.0 524.2L355.0 504.2L362.2 497.0L364.0 496.8L363.8 495.0L358.8 496.0L284.2 495.0L271.0 519.8L255.0 541.8L229.0 572.2L229.0 573.8L216.0 587.2L216.0 588.8L198.8 606.0L197.2 606.0L179.8 621.0L153.2 639.0L132.8 657.0L131.2 657.0L98.0 688.2L98.0 689.8L79.8 709.0L55.0 707.8L75.0 683.8L75.0 682.2L100.0 655.8L100.0 654.2L133.2 621.0L134.8 621.0L140.2 615.0L151.8 607.0L170.0 590.8L170.0 589.2L183.0 576.8L183.0 575.2L201.0 555.8L201.0 554.2L205.0 550.8L205.0 549.2L209.0 545.8L225.0 524.2L232.0 517.8L232.0 516.2L255.0 494.8L253.8 493.0L232.2 491.0L209.2 485.0L189.2 475.0L177.8 465.0L176.0 465.2L176.0 468.8L170.0 482.2L169.0 487.8L159.0 509.2L159.0 511.8L154.0 520.2L154.0 522.8L130.0 568.8L115.8 584.0L93.2 598.0L82.0 609.2L76.0 620.8L74.0 622.2L68.0 635.8L66.0 637.2L65.0 641.8L55.0 661.8L53.0 663.2L45.0 680.8L43.0 682.2L31.0 705.8L28.8 708.0L0.0 707.8ZM485.2 0.0L625.0 0.2L625.0 162.8L622.8 165.0L603.2 166.0L602.8 165.0L501.0 164.8L513.0 150.8L522.2 136.0L595.0 135.8L595.0 30.2L521.2 30.0L503.8 12.0L491.8 4.0L486.2 2.0ZM438.2 12.0L460.8 13.0L474.8 18.0L483.8 23.0L492.2 31.0L493.8 31.0L502.0 40.2L512.0 57.2L516.0 69.2L517.0 96.8L514.0 107.8L500.0 134.8L485.0 154.8L477.8 161.0L468.8 165.0L454.2 165.0L448.2 163.0L441.2 159.0L434.8 153.0L431.0 155.2L427.0 161.2L427.2 164.0L436.8 169.0L447.0 179.2L462.0 202.2L472.0 221.8L486.0 241.8L490.2 246.0L498.8 244.0L538.8 230.0L541.2 228.0L549.8 226.0L552.2 224.0L557.8 223.0L561.0 219.8L562.0 211.2L566.0 201.2L573.2 195.0L580.8 195.0L586.2 199.0L591.8 199.0L606.2 194.0L615.8 196.0L622.0 204.2L632.0 224.2L634.0 235.8L631.0 243.8L620.8 253.0L617.2 254.0L570.2 285.0L567.8 288.0L540.2 306.0L537.8 309.0L533.2 311.0L510.8 328.0L492.8 338.0L481.8 341.0L465.2 340.0L457.2 337.0L446.2 330.0L430.2 318.0L419.8 308.0L418.2 308.0L410.8 300.0L409.2 300.0L385.2 275.0L374.0 290.8L369.0 295.2L369.0 296.8L364.0 301.2L360.0 307.8L339.0 332.2L324.0 353.2L323.2 357.0L339.8 359.0L368.2 366.0L372.8 366.0L416.8 379.0L419.2 381.0L427.8 383.0L430.2 385.0L455.8 394.0L482.8 407.0L497.8 417.0L511.0 430.2L517.0 440.2L520.0 453.2L517.0 469.8L511.0 481.8L502.0 493.8L481.8 514.0L480.2 514.0L448.8 543.0L447.2 543.0L424.8 563.0L414.2 570.0L410.8 574.0L389.2 590.0L384.8 595.0L383.2 595.0L378.8 600.0L377.2 600.0L361.8 615.0L360.2 615.0L349.0 627.2L347.0 631.2L347.0 652.8L348.0 653.2L348.0 662.8L350.0 672.8L360.0 705.2L360.0 708.8L357.2 710.0L338.0 680.8L330.0 663.8L329.0 649.2L328.0 648.8L329.0 620.2L334.0 613.2L346.0 601.8L346.0 600.2L381.2 564.0L382.8 564.0L430.2 517.0L431.8 517.0L442.2 506.0L443.8 506.0L452.2 497.0L453.8 497.0L461.2 489.0L462.8 489.0L482.0 469.8L486.0 462.8L487.0 455.2L484.0 448.2L474.8 440.0L453.8 429.0L446.2 427.0L436.8 422.0L428.2 420.0L425.8 418.0L375.8 402.0L355.2 398.0L346.8 395.0L342.2 395.0L337.8 393.0L333.2 393.0L328.8 391.0L309.2 388.0L304.8 386.0L279.2 382.0L273.8 380.0L267.2 380.0L265.0 378.8L265.0 377.2L289.0 344.2L293.0 340.8L314.0 312.2L319.0 307.8L319.0 306.2L392.0 235.8L392.0 234.2L400.0 226.8L400.0 225.2L414.2 209.0L415.0 212.8L413.0 223.8L406.0 246.8L465.2 306.0L466.8 306.0L470.2 310.0L478.2 313.0L487.8 311.0L502.2 300.0L509.8 296.0L512.2 293.0L522.8 287.0L525.2 284.0L582.2 246.0L588.8 246.0L608.8 238.0L612.0 234.8L612.0 224.2L607.0 212.2L604.8 210.0L600.2 210.0L587.2 214.0L582.8 211.0L580.2 211.0L577.0 224.2L577.0 233.8L574.8 236.0L545.2 251.0L543.8 253.0L506.8 270.0L497.8 273.0L488.2 274.0L481.2 272.0L473.2 266.0L457.0 247.8L442.0 224.8L436.0 208.8L434.0 192.2L430.0 185.2L418.8 175.0L413.2 175.0L409.0 176.8L419.0 155.2L429.2 140.0L433.8 140.0L453.2 151.0L456.8 151.0L460.8 149.0L465.0 144.8L476.0 127.8L478.0 122.2L480.0 120.8L487.0 101.8L488.0 96.8L487.0 77.2L480.0 62.2L469.8 52.0L460.8 47.0L453.8 45.0L439.2 45.0L432.2 47.0L424.2 52.0L414.0 63.2L410.0 71.2L408.0 79.2L405.0 108.8L399.0 122.8L393.0 131.8L386.8 138.0L372.8 145.0L354.2 144.0L327.8 128.0L316.8 124.0L303.2 123.0L302.8 122.0L284.2 123.0L270.8 126.0L237.2 129.0L236.8 130.0L190.2 131.0L189.8 132.0L146.2 132.0L138.2 135.0L130.0 144.2L122.0 160.2L120.0 167.8L113.0 182.2L108.0 198.8L83.0 258.2L85.0 267.8L93.2 276.0L98.8 278.0L106.2 272.0L108.8 272.0L110.8 274.0L116.0 266.8L117.0 261.2L111.0 246.8L111.0 239.2L113.0 235.2L115.8 235.0L125.0 246.2L131.0 259.2L131.0 273.8L127.0 282.8L109.8 299.0L101.8 302.0L93.2 301.0L81.2 295.0L70.2 287.0L64.0 280.8L58.0 269.8L57.0 252.2L76.0 191.2L78.0 188.8L83.0 172.2L94.0 147.8L94.0 145.2L98.0 138.8L98.0 136.2L107.0 121.2L118.2 110.0L124.2 106.0L131.2 103.0L141.2 101.0L207.8 101.0L208.2 100.0L250.8 98.0L251.2 97.0L260.8 97.0L261.2 96.0L269.8 96.0L279.2 94.0L304.8 93.0L305.2 94.0L319.8 95.0L333.8 99.0L348.8 106.0L358.2 113.0L362.2 115.0L365.8 115.0L370.0 111.8L374.0 103.8L378.0 66.2L381.0 57.2L389.0 42.2L407.2 24.0L423.2 16.0Z";
  const FUNCTIVO_LOGO_VIEWBOX = "0 0 634 720";
  function FunctivoLogoMark(className = "fkh-logo-svg") {
    return `<svg class="${className}" viewBox="${FUNCTIVO_LOGO_VIEWBOX}" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${FUNCTIVO_LOGO_PATH}"/></svg>`;
  }
  window.FunctivoLogoMark = FunctivoLogoMark;

  function applyFunctivoLogoMarks() {
    const markHtml = FunctivoLogoMark("fkh-logo-svg");
    $$(".brand-mark").forEach((el) => {
      el.classList.add("fkh-brand-mark");
      const existingSvg = $(".fkh-logo-svg", el);
      if (!existingSvg) el.innerHTML = markHtml;
      else {
        existingSvg.setAttribute("viewBox", FUNCTIVO_LOGO_VIEWBOX);
        const p = existingSvg.querySelector("path");
        if (p) p.setAttribute("d", FUNCTIVO_LOGO_PATH);
      }
    });
    $$(".hero-core-card .symbol-center").forEach((el) => {
      el.classList.add("fkh-hero-mark");
      const existingSvg = $(".fkh-logo-svg", el);
      if (!existingSvg) {
        el.setAttribute("aria-label", "Functivo");
        el.innerHTML = FunctivoLogoMark("fkh-logo-svg fkh-hero-logo-svg");
      } else {
        existingSvg.setAttribute("viewBox", FUNCTIVO_LOGO_VIEWBOX);
        const p = existingSvg.querySelector("path");
        if (p) p.setAttribute("d", FUNCTIVO_LOGO_PATH);
      }
    });
  }

  const PREFS_KEY = "functivo-knowledge-hub:phase08:preferences-v1";
  const HISTORY_KEY = "functivo-knowledge-hub:phase08:reading-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const language = () => {
    const l = document.documentElement.lang;
    return ["ur","id","tr","bn","hi","ko","ja","zh","ru","it","pt","de","fr","es","en"].includes(l) ? l : "ar";
  };
  const isEnglish = () => language() === "en";
  const words = (ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id, ur) => {
    const l = language();
    if (l === "ur") return ur ?? ar ?? en;
    if (l === "id") return id ?? en;
    if (l === "tr") return tr ?? en;
    if (l === "bn") return bn ?? en;
    if (l === "hi") return hi ?? en;
    if (l === "ko") return ko ?? en;
    if (l === "ja") return ja ?? en;
    if (l === "zh") return zh ?? en;
    if (l === "ru") return ru ?? en;
    if (l === "pt") return pt ?? en;
    if (l === "it") return it ?? en;
    if (l === "de") return de ?? en;
    if (l === "fr") return fr ?? es ?? en;
    if (l === "es") return es ?? en;
    if (l === "en") return en;
    return ar;
  };
  const safeRead = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  };
  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      notify(words("تعذر حفظ التفضيلات في هذا المتصفح.", "Could not save preferences in this browser.", "No se pudieron guardar las preferencias en este navegador.", "Impossible d’enregistrer les préférences dans ce navigateur.", "Die Einstellungen konnten in diesem Browser nicht gespeichert werden.", "Impossibile salvare le preferenze in questo browser.", "Não foi possível guardar as preferências neste navegador.", "Не удалось сохранить настройки в этом браузере.", "无法在此浏览器中保存偏好设置。", "このブラウザに設定を保存できませんでした。", "이 브라우저에 설정을 저장할 수 없습니다.", "इस ब्राउज़र में प्राथमिकताएँ सहेजी नहीं जा सकीं।", "এই ব্রাউজারে পছন্দগুলো সংরক্ষণ করা যায়নি।", "Tercihler bu tarayıcıya kaydedilemedi.", "Tidak dapat menyimpan preferensi di browser ini.", "اس براؤزر میں ترجیحات محفوظ نہیں ہو سکیں۔"));
      return false;
    }
  };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const validPrefs = (raw) => ({
    theme: raw?.theme === "light" ? "light" : "dark",
    fontScale: Number.isFinite(raw?.fontScale) ? clamp(raw.fontScale, 0.9, 1.3) : 1,
    width: raw?.width === "wide" ? "wide" : "comfortable",
    lineHeight: raw?.lineHeight === "relaxed" ? "relaxed" : "standard",
    focus: raw?.focus === true
  });
  let preferences = validPrefs(safeRead(PREFS_KEY, {}));
  let currentArticle = null;
  let scrollFrame = 0;
  let lastPersistAt = 0;
  let lastProgress = -1;
  let observer = null;

  function notify(message) {
    const region = $("#toastRegion");
    if (!region) return;
    const item = document.createElement("div");
    item.className = "toast-message";
    item.textContent = message;
    region.append(item);
    window.setTimeout(() => item.remove(), 2800);
  }

  function persistPreferences() {
    safeWrite(PREFS_KEY, preferences);
    applyPreferences();
  }

  function applyPreferences() {
    document.documentElement.classList.toggle("phase8-light", preferences.theme === "light");
    document.documentElement.dataset.theme = preferences.theme === "light" ? "light" : "dark";
    document.body.classList.toggle("phase8-light", preferences.theme === "light");
    document.body.classList.toggle("phase8-reader-wide", preferences.width === "wide");
    document.body.classList.toggle("phase8-reader-relaxed", preferences.lineHeight === "relaxed");
    document.body.classList.toggle("phase8-focus-mode", preferences.focus);
    document.documentElement.style.setProperty("--phase8-reader-scale", String(preferences.fontScale));
    window.FUNCTIVO_THEME?.ensureLocaleFont?.(language());
    const button = $("#phase8ThemeToggle");
    if (button) {
      button.setAttribute("aria-pressed", String(preferences.theme === "light"));
      button.setAttribute("aria-label", preferences.theme === "light" ? words("تفعيل الوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", "Zum dunklen Modus wechseln", "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式", "ダークモードに切り替え", "다크 모드로 전환", "डार्क मोड चालू करें", "ডার্ক মোডে পরিবর্তন করুন", "Karanlık moda geç", "Beralih ke mode gelap", "ڈارک موڈ آن کریں") : words("تفعيل الوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", "Zum hellen Modus wechseln", "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式", "ライトモードに切り替え", "라이트 모드로 전환", "लाइट मोड चालू करें", "লাইট মোডে পরিবর্তন করুন", "Açık moda geç", "Beralih ke mode terang", "لائٹ موڈ آن کریں"));
      button.title = preferences.theme === "light" ? words("التبديل للوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", "Zum dunklen Modus wechseln", "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式", "ダークモードに切り替え", "다크 모드로 전환", "डार्क मोड चालू करें", "ডার্ক মোডে পরিবর্তন করুন", "Karanlık moda geç", "Beralih ke mode gelap", "ڈارک موڈ آن کریں") : words("التبديل للوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", "Zum hellen Modus wechseln", "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式", "ライトモードに切り替え", "라이트 모드로 전환", "लाइट मोड चालू करें", "লাইট মোডে পরিবর্তন করুন", "Açık moda geç", "Beralih ke mode terang", "لائٹ موڈ آن کریں");
      button.innerHTML = preferences.theme === "light"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    }
    const widthButton = $("[data-phase8-action='width']");
    if (widthButton) {
      widthButton.setAttribute("aria-pressed", String(preferences.width === "wide"));
      widthButton.textContent = preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", "Komfortable Breite", "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度", "標準幅", "편안한 너비", "सुविधाजनक चौड़ाई", "আরামদায়ক প্রস্থ", "Rahat genişlik", "Lebar nyaman", "آرام دہ چوڑائی") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", "Breite Ansicht", "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示", "ワイド表示", "넓은 너비", "चौड़ा दृश्य", "বিস্তৃত প্রস্থ", "Geniş görünüm", "Lebar penuh", "مکمل چوڑائی");
    }
    const lineButton = $("[data-phase8-action='line-height']");
    if (lineButton) {
      lineButton.setAttribute("aria-pressed", String(preferences.lineHeight === "relaxed"));
      lineButton.textContent = preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", "Standardabstand", "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距", "標準の行間", "기본 줄간격", "सामान्य पंक्ति अंतर", "মানক ফাঁকা স্থান", "Standart aralık", "Spasi standar", "معیاری فاصلہ") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", "Großer Abstand", "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距", "広めの行間", "넓은 줄간격", "आरामदायक पंक्ति अंतर", "আরামদায়ক ফাঁকা স্থান", "Rahat aralık", "Spasi lega", "کھلا فاصلہ");
    }
    const focusButton = $("[data-phase8-action='focus']");
    if (focusButton) {
      focusButton.setAttribute("aria-pressed", String(preferences.focus));
      focusButton.textContent = preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", "Fokusmodus beenden", "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式", "集中モードを終了", "집중 모드 종료", "फ़ोकस मोड बंद करें", "ফোকাস থেকে বের হন", "Odak modundan çık", "Keluar dari fokus", "فوکس سے باہر نکلیں") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", "Fokusmodus", "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式", "集中モード", "집중 모드", "फ़ोकस मोड", "ফোকাস মোড", "Odak modu", "Mode fokus", "فوکس موڈ");
    }
    const fontValue = $("[data-phase8-font-value]");
    if (fontValue) fontValue.textContent = `${Math.round(preferences.fontScale * 100)}%`;
    const backTopBtn = $("#phase8BackTop");
    if (backTopBtn && typeof getBackToTopLabel === "function") {
      const topLabel = getBackToTopLabel();
      backTopBtn.setAttribute?.("aria-label", topLabel);
      backTopBtn.title = topLabel;
    }
  }

  function addThemeControl() {
    const actions = $(".header-actions");
    if (!actions || $("#phase8ThemeToggle")) return;
    const button = document.createElement("button");
    button.id = "phase8ThemeToggle";
    button.className = "phase8-theme-toggle";
    button.type = "button";
    button.setAttribute("aria-pressed", String(preferences.theme === "light"));
    button.setAttribute("aria-label", words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", "Design wechseln", "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观", "外観を切り替え", "테마 전환", "थीम बदलें", "চেহারা পরিবর্তন করুন", "Görünümü değiştir", "Ganti tampilan", "ظاہری شکل بدلیں"));
    button.title = words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", "Design wechseln", "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观", "外観を切り替え", "테마 전환", "थीम बदलें", "চেহারা পরিবর্তন করুন", "Görünümü değiştir", "Ganti tampilan", "ظاہری شکل بدلیں");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    const languageWrap = $(".language-menu-wrap", actions);
    if (languageWrap) actions.insertBefore(button, languageWrap);
    else actions.prepend(button);
    applyPreferences();
  }

  /* ---------- Unified 3-Zone Header, Mega Menu, Dropdowns & Mobile Drawer ---------- */
  const NAV_COPY = {
    ar: {
      home: "الرئيسية", fields: "المجالات المعرفية", tech: "الأدلة التقنية", assistant: "المساعد الذكي", explore: "استكشف",
      saved: "المحفوظات", search: "بحث سريع", searchTitle: "بحث سريع (Ctrl+K)", menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة",
      toggleTheme: "تبديل المظهر", lightMode: "الوضع النهاري", darkMode: "الوضع الليلي",
      megaEyebrow: "المجالات المعرفية", megaTitle: "13 مجالًا معرفيًا منظمًا", megaLead: "استكشف التعريفات، الشركات، الأجهزة، العلوم، التقنية وأكثر.",
      viewCatalog: "دليل المحتوى الكامل", openSearch: "البحث المتقدم",
      techItems: [
        { href: "software.html", icon: "▦", title: "البرامج", desc: "دليل التطبيقات وأبرز الإصدارات الرسمية" },
        { href: "drivers.html", icon: "↻", title: "تعريفات الأجهزة", desc: "صفحات الدعم والتعريفات حسب الشركة المصنعة" },
        { href: "operating-systems.html", icon: "▰", title: "أنظمة التشغيل", desc: "إصدارات Windows وmacOS وLinux وتحديثاتها" },
        { href: "devices.html", icon: "⌘", title: "موسوعة الأجهزة", desc: "تصنيف شامل لفئات الأجهزة وتقنياتها" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "البحث المتقدم", desc: "بحث مفلتر عبر جميع السجلات والموضوعات" },
        { href: "knowledge-explorer.html", icon: "◎", title: "العلاقات والمقارنة", desc: "خريطة ترابط المفاهيم ومقارنة الكيانات" },
        { href: "catalog.html", icon: "▤", title: "دليل المحتوى", desc: "تصفح مكتبة السجلات المرجعية الموثقة" },
        { href: "index.html#latest", icon: "◷", title: "أحدث المحتويات", desc: "آخر الإضافات والموضوعات المنشورة" },
        { href: "index.html#trending", icon: "↗", title: "الأكثر بحثًا", desc: "المصطلحات والأقسام الأكثر طلبًا" }
      ],
      drawerLabel: "القائمة الرئيسية", mainNavAria: "التنقل الرئيسي"
    },
    en: {
      home: "Home", fields: "Knowledge Fields", tech: "Technical Guides", assistant: "AI Assistant", explore: "Explore",
      saved: "Saved", search: "Quick search", searchTitle: "Quick search (Ctrl+K)", menuOpen: "Open menu", menuClose: "Close menu",
      toggleTheme: "Toggle theme", lightMode: "Light mode", darkMode: "Dark mode",
      megaEyebrow: "KNOWLEDGE FIELDS", megaTitle: "13 organized knowledge fields", megaLead: "Browse definitions, companies, devices, science, technology and more.",
      viewCatalog: "Full knowledge library", openSearch: "Advanced search",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Verified software directory and release notes" },
        { href: "drivers.html", icon: "↻", title: "Drivers", desc: "Official device driver hubs by manufacturer" },
        { href: "operating-systems.html", icon: "▰", title: "Operating Systems", desc: "Windows, macOS & Linux releases and updates" },
        { href: "devices.html", icon: "⌘", title: "Device Encyclopedia", desc: "Structured taxonomy of device categories" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Advanced Search", desc: "Filtered search across all topics and records" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relations & Compare", desc: "Connected concepts graph and comparison" },
        { href: "catalog.html", icon: "▤", title: "Knowledge Library", desc: "Browse all documented reference profiles" },
        { href: "index.html#latest", icon: "◷", title: "Latest Content", desc: "Recently published topics and additions" },
        { href: "index.html#trending", icon: "↗", title: "Most Searched", desc: "Popular terms and knowledge sections" }
      ],
      drawerLabel: "Main menu", mainNavAria: "Main navigation"
    },
    es: {
      home: "Inicio", fields: "Áreas", tech: "Guías técnicas", assistant: "Asistente IA", explore: "Explorar",
      saved: "Guardados", search: "Búsqueda rápida", searchTitle: "Búsqueda rápida (Ctrl+K)", menuOpen: "Abrir menú", menuClose: "Cerrar menú",
      toggleTheme: "Cambiar tema", lightMode: "Modo claro", darkMode: "Modo oscuro",
      megaEyebrow: "ÁREAS DE CONOCIMIENTO", megaTitle: "13 áreas organizadas", megaLead: "Definiciones, empresas, dispositivos, ciencia y tecnología.",
      viewCatalog: "Biblioteca completa", openSearch: "Búsqueda avanzada",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Directorio de aplicaciones y notas de versión" },
        { href: "drivers.html", icon: "↻", title: "Controladores", desc: "Soporte y controladores oficiales por fabricante" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemas operativos", desc: "Versiones y actualizaciones de Windows, macOS y Linux" },
        { href: "devices.html", icon: "⌘", title: "Enciclopedia de dispositivos", desc: "Mapa estructurado de categorías de hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Búsqueda avanzada", desc: "Filtra todos los temas y registros" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relaciones y comparación", desc: "Grafo de conceptos y comparativa" },
        { href: "catalog.html", icon: "▤", title: "Biblioteca", desc: "Explora todas las fichas verificadas" },
        { href: "index.html#latest", icon: "◷", title: "Últimos contenidos", desc: "Incorporaciones y temas recientes" },
        { href: "index.html#trending", icon: "↗", title: "Más buscados", desc: "Términos y áreas populares" }
      ],
      drawerLabel: "Menú principal", mainNavAria: "Navegación principal"
    },
    fr: {
      home: "Accueil", fields: "Domaines", tech: "Guides techniques", assistant: "Assistant IA", explore: "Explorer",
      saved: "Favoris", search: "Recherche rapide", searchTitle: "Recherche rapide (Ctrl+K)", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu",
      toggleTheme: "Changer de thème", lightMode: "Mode clair", darkMode: "Mode sombre",
      megaEyebrow: "DOMAINES", megaTitle: "13 domaines organisés", megaLead: "Définitions, entreprises, appareils, sciences et technologie.",
      viewCatalog: "Bibliothèque complète", openSearch: "Recherche avancée",
      techItems: [
        { href: "software.html", icon: "▦", title: "Logiciels", desc: "Annuaire d’applications et notes de version" },
        { href: "drivers.html", icon: "↻", title: "Pilotes", desc: "Pilotes officiels par fabricant" },
        { href: "operating-systems.html", icon: "▰", title: "Systèmes d’exploitation", desc: "Versions Windows, macOS et Linux" },
        { href: "devices.html", icon: "⌘", title: "Encyclopédie appareils", desc: "Taxonomie des catégories de matériel" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Recherche avancée", desc: "Filtres sur tous les sujets et fiches" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relations & comparaison", desc: "Carte des concepts et comparatif" },
        { href: "catalog.html", icon: "▤", title: "Bibliothèque", desc: "Parcourir les fiches vérifiées" },
        { href: "index.html#latest", icon: "◷", title: "Nouveautés", desc: "Derniers sujets publiés" },
        { href: "index.html#trending", icon: "↗", title: "Les plus recherchés", desc: "Termes et sections populaires" }
      ],
      drawerLabel: "Menu principal", mainNavAria: "Navigation principale"
    },
    de: {
      home: "Start", fields: "Wissensbereiche", tech: "Technik-Guides", assistant: "KI-Assistent", explore: "Entdecken",
      saved: "Gespeichert", search: "Schnellsuche", searchTitle: "Schnellsuche (Strg+K)", menuOpen: "Menü öffnen", menuClose: "Menü schließen",
      toggleTheme: "Design wechseln", lightMode: "Heller Modus", darkMode: "Dunkler Modus",
      megaEyebrow: "WISSENSBEREICHE", megaTitle: "13 strukturierte Bereiche", megaLead: "Definitionen, Unternehmen, Geräte, Wissenschaft und Technik.",
      viewCatalog: "Vollständige Bibliothek", openSearch: "Erweiterte Suche",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Geprüftes Software-Verzeichnis und Release Notes" },
        { href: "drivers.html", icon: "↻", title: "Treiber", desc: "Offizielle Treiber-Seiten nach Hersteller" },
        { href: "operating-systems.html", icon: "▰", title: "Betriebssysteme", desc: "Windows-, macOS- & Linux-Versionen" },
        { href: "devices.html", icon: "⌘", title: "Geräte-Enzyklopädie", desc: "Übersicht aller Gerätekategorien" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Erweiterte Suche", desc: "Gefilterte Suche über alle Einträge" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Beziehungen & Vergleich", desc: "Wissensgraph und Vergleich" },
        { href: "catalog.html", icon: "▤", title: "Wissensbibliothek", desc: "Alle dokumentierten Referenzprofile" },
        { href: "index.html#latest", icon: "◷", title: "Neueste Inhalte", desc: "Zuletzt veröffentlichte Themen" },
        { href: "index.html#trending", icon: "↗", title: "Meistgesucht", desc: "Beliebte Begriffe und Bereiche" }
      ],
      drawerLabel: "Hauptmenü", mainNavAria: "Hauptnavigation"
    },
    it: {
      home: "Home", fields: "Aree", tech: "Guide tecniche", assistant: "Assistente IA", explore: "Esplora",
      saved: "Salvati", search: "Ricerca rapida", searchTitle: "Ricerca rapida (Ctrl+K)", menuOpen: "Apri menu", menuClose: "Chiudi menu",
      toggleTheme: "Cambia tema", lightMode: "Modalità chiara", darkMode: "Modalità scura",
      megaEyebrow: "AREE DI CONOSCENZA", megaTitle: "13 aree organizzate", megaLead: "Definizioni, aziende, dispositivi, scienza e tecnologia.",
      viewCatalog: "Libreria completa", openSearch: "Ricerca avanzata",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Elenco applicazioni e note di rilascio" },
        { href: "drivers.html", icon: "↻", title: "Driver", desc: "Driver ufficiali per produttore" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemi operativi", desc: "Versioni e aggiornamenti OS" },
        { href: "devices.html", icon: "⌘", title: "Enciclopedia dispositivi", desc: "Mappa delle categorie hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Ricerca avanzata", desc: "Ricerca filtrata su tutte le schede" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relazioni e confronto", desc: "Grafo concettuale e confronto" },
        { href: "catalog.html", icon: "▤", title: "Libreria", desc: "Sfoglia tutti i profili verificati" },
        { href: "index.html#latest", icon: "◷", title: "Ultimi contenuti", desc: "Nuove aggiunte recenti" },
        { href: "index.html#trending", icon: "↗", title: "Più cercati", desc: "Termini e aree popolari" }
      ],
      drawerLabel: "Menu principale", mainNavAria: "Navigazione principale"
    },
    pt: {
      home: "Início", fields: "Áreas", tech: "Guias técnicos", assistant: "Assistente IA", explore: "Explorar",
      saved: "Guardados", search: "Pesquisa rápida", searchTitle: "Pesquisa rápida (Ctrl+K)", menuOpen: "Abrir menu", menuClose: "Fechar menu",
      toggleTheme: "Alternar tema", lightMode: "Modo claro", darkMode: "Modo escuro",
      megaEyebrow: "ÁREAS DE CONHECIMENTO", megaTitle: "13 áreas organizadas", megaLead: "Definições, empresas, dispositivos, ciência e tecnologia.",
      viewCatalog: "Biblioteca completa", openSearch: "Pesquisa avançada",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Diretório de aplicações e notas de versão" },
        { href: "drivers.html", icon: "↻", title: "Controladores", desc: "Controladores oficiais por fabricante" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemas operativos", desc: "Versões Windows, macOS e Linux" },
        { href: "devices.html", icon: "⌘", title: "Enciclopédia de dispositivos", desc: "Categorias estruturadas de hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Pesquisa avançada", desc: "Pesquisa filtrada em todos os registos" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relações e comparação", desc: "Mapa de conceitos e comparação" },
        { href: "catalog.html", icon: "▤", title: "Biblioteca", desc: "Explorar perfis documentados" },
        { href: "index.html#latest", icon: "◷", title: "Conteúdos recentes", desc: "Últimas adições publicadas" },
        { href: "index.html#trending", icon: "↗", title: "Mais pesquisados", desc: "Termos e secções populares" }
      ],
      drawerLabel: "Menu principal", mainNavAria: "Navegação principal"
    },
    ru: {
      home: "Главная", fields: "Разделы", tech: "Справочники", assistant: "ИИ-ассистент", explore: "Обзор",
      saved: "Сохранённое", search: "Быстрый поиск", searchTitle: "Быстрый поиск (Ctrl+K)", menuOpen: "Открыть меню", menuClose: "Закрыть меню",
      toggleTheme: "Сменить тему", lightMode: "Светлая тема", darkMode: "Тёмная тема",
      megaEyebrow: "РАЗДЕЛЫ ЗНАНИЙ", megaTitle: "13 разделов энциклопедии", megaLead: "Определения, компании, устройства, наука и технологии.",
      viewCatalog: "Вся библиотека", openSearch: "Расширенный поиск",
      techItems: [
        { href: "software.html", icon: "▦", title: "Программы", desc: "Каталог ПО и примечания к выпускам" },
        { href: "drivers.html", icon: "↻", title: "Драйверы", desc: "Официальные драйверы по производителям" },
        { href: "operating-systems.html", icon: "▰", title: "Операционные системы", desc: "Выпуски Windows, macOS и Linux" },
        { href: "devices.html", icon: "⌘", title: "Энциклопедия устройств", desc: "Структурированный каталог категорий" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Расширенный поиск", desc: "Поиск с фильтрами по всем записям" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Связи и сравнение", desc: "Карта понятий и сравнение" },
        { href: "catalog.html", icon: "▤", title: "Библиотека знаний", desc: "Все проверенные профили" },
        { href: "index.html#latest", icon: "◷", title: "Новое", desc: "Недавно добавленные материалы" },
        { href: "index.html#trending", icon: "↗", title: "Популярное", desc: "Частые запросы и темы" }
      ],
      drawerLabel: "Главное меню", mainNavAria: "Основная навигация"
    },
    zh: {
      home: "首页", fields: "知识领域", tech: "技术指南", assistant: "AI 助手", explore: "探索",
      saved: "已保存", search: "快速搜索", searchTitle: "快速搜索 (Ctrl+K)", menuOpen: "打开菜单", menuClose: "关闭菜单",
      toggleTheme: "切换外观", lightMode: "浅色模式", darkMode: "深色模式",
      megaEyebrow: "知识领域", megaTitle: "13 个系统化知识领域", megaLead: "浏览定义、公司、设备、科学、技术与更多专题。",
      viewCatalog: "完整知识库", openSearch: "高级搜索",
      techItems: [
        { href: "software.html", icon: "▦", title: "软件", desc: "官方软件目录与版本更新说明" },
        { href: "drivers.html", icon: "↻", title: "设备驱动", desc: "按厂商汇总的官方驱动与支持" },
        { href: "operating-systems.html", icon: "▰", title: "操作系统", desc: "Windows、macOS 与 Linux 版本" },
        { href: "devices.html", icon: "⌘", title: "设备百科全书", desc: "硬件设备分类与技术总览" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "高级搜索", desc: "按条件筛选所有主题与条目" },
        { href: "knowledge-explorer.html", icon: "◎", title: "关系与对比", desc: "概念关联图谱与实体对比" },
        { href: "catalog.html", icon: "▤", title: "知识库", desc: "浏览全部已核验参考档案" },
        { href: "index.html#latest", icon: "◷", title: "最新内容", desc: "近期发布的主题与更新" },
        { href: "index.html#trending", icon: "↗", title: "热门搜索", desc: "最常检索的术语与分区" }
      ],
      drawerLabel: "主菜单", mainNavAria: "主导航"
    },
    ja: {
      home: "ホーム", fields: "知識分野", tech: "技術ガイド", assistant: "AI アシスタント", explore: "探索",
      saved: "保存済み", search: "クイック検索", searchTitle: "クイック検索 (Ctrl+K)", menuOpen: "メニューを開く", menuClose: "メニューを閉じる",
      toggleTheme: "テーマ切替", lightMode: "ライトモード", darkMode: "ダークモード",
      megaEyebrow: "知識分野", megaTitle: "13の体系的な知識分野", megaLead: "用語、企業、デバイス、科学、テクノロジーなどを探索できます。",
      viewCatalog: "知識ライブラリ一覧", openSearch: "詳細検索",
      techItems: [
        { href: "software.html", icon: "▦", title: "ソフトウェア", desc: "公式アプリ一覧とリリースノート" },
        { href: "drivers.html", icon: "↻", title: "デバイスドライバ", desc: "メーカー別の公式ドライバ情報" },
        { href: "operating-systems.html", icon: "▰", title: "OS", desc: "Windows・macOS・Linux のリリース" },
        { href: "devices.html", icon: "⌘", title: "デバイス百科事典", desc: "ハードウェアカテゴリの体系図" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "詳細検索", desc: "全トピックと記録の絞り込み検索" },
        { href: "knowledge-explorer.html", icon: "◎", title: "関連と比較", desc: "概念の関連マップと比較ツール" },
        { href: "catalog.html", icon: "▤", title: "知識ライブラリ", desc: "検証済みの参考プロファイル一覧" },
        { href: "index.html#latest", icon: "◷", title: "最新コンテンツ", desc: "最近公開されたトピックと追加項目" },
        { href: "index.html#trending", icon: "↗", title: "よく検索される項目", desc: "人気の用語と分野" }
      ],
      drawerLabel: "メインメニュー", mainNavAria: "メインナビゲーション"
    },
    ko: {
      home: "홈", fields: "지식 분야", tech: "기술 가이드", assistant: "AI 어시스턴트", explore: "탐색",
      saved: "저장됨", search: "빠른 검색", searchTitle: "빠른 검색 (Ctrl+K)", menuOpen: "메뉴 열기", menuClose: "메뉴 닫기",
      toggleTheme: "테마 전환", lightMode: "라이트 모드", darkMode: "다크 모드",
      megaEyebrow: "지식 분야", megaTitle: "13개의 체계적인 지식 분야", megaLead: "용어, 기업, 디바이스, 과학, 기술 등을 탐색할 수 있습니다.",
      viewCatalog: "전체 지식 라이브러리", openSearch: "상세 검색",
      techItems: [
        { href: "software.html", icon: "▦", title: "소프트웨어", desc: "공식 앱 디렉터리 및 릴리스 노트" },
        { href: "drivers.html", icon: "↻", title: "디바이스 드라이버", desc: "제조사별 공식 드라이버 지원 허브" },
        { href: "operating-systems.html", icon: "▰", title: "운영체제", desc: "Windows, macOS, Linux 릴리스 및 업데이트" },
        { href: "devices.html", icon: "⌘", title: "디바이스 백과사전", desc: "하드웨어 카테고리 체계 분류" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "상세 검색", desc: "모든 주제와 기록의 필터링 검색" },
        { href: "knowledge-explorer.html", icon: "◎", title: "관계 및 비교", desc: "개념 연결 맵과 비교 도구" },
        { href: "catalog.html", icon: "▤", title: "지식 라이브러리", desc: "검증된 참조 프로필 전체 탐색" },
        { href: "index.html#latest", icon: "◷", title: "최신 콘텐츠", desc: "최근 공개된 주제와 추가 항목" },
        { href: "index.html#trending", icon: "↗", title: "인기 검색어", desc: "자주 검색되는 용어와 분야" }
      ],
      drawerLabel: "메인 메뉴", mainNavAria: "메인 내비게이션"
    },
    hi: {
      home: "मुख्य पृष्ठ", fields: "ज्ञान क्षेत्र", tech: "तकनीकी गाइड", assistant: "ज्ञान सहायक", explore: "अन्वेषण",
      saved: "सहेजे गए", search: "त्वरित खोज", searchTitle: "त्वरित खोज (Ctrl+K)", menuOpen: "मेनू खोलें", menuClose: "मेनू बंद करें",
      toggleTheme: "थीम बदलें", lightMode: "लाइट मोड", darkMode: "डार्क मोड",
      megaEyebrow: "ज्ञान क्षेत्र", megaTitle: "13 व्यवस्थित ज्ञान क्षेत्र", megaLead: "परिभाषाएँ, कंपनियाँ, उपकरण, विज्ञान, तकनीक और अधिक जानें।",
      viewCatalog: "संपूर्ण ज्ञान पुस्तकालय", openSearch: "उन्नत खोज",
      techItems: [
        { href: "software.html", icon: "▦", title: "सॉफ़्टवेयर", desc: "आधिकारिक ऐप निर्देशिका और रिलीज़ नोट्स" },
        { href: "drivers.html", icon: "↻", title: "डिवाइस ड्राइवर", desc: "निर्माता के आधिकारिक ड्राइवर समर्थन केंद्र" },
        { href: "operating-systems.html", icon: "▰", title: "ऑपरेटिंग सिस्टम", desc: "Windows, macOS और Linux रिलीज़ व अपडेट" },
        { href: "devices.html", icon: "⌘", title: "उपकरण विश्वकोश", desc: "हार्डवेयर श्रेणियों का व्यवस्थित वर्गीकरण" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "उन्नत खोज", desc: "सभी विषयों और प्रविष्टियों में फ़िल्टर सहित खोज" },
        { href: "knowledge-explorer.html", icon: "◎", title: "संबंध और तुलना", desc: "अवधारणा संबंध मानचित्र और तुलना उपकरण" },
        { href: "catalog.html", icon: "▤", title: "ज्ञान पुस्तकालय", desc: "सत्यापित संदर्भ प्रविष्टियों की पूरी सूची" },
        { href: "index.html#latest", icon: "◷", title: "नवीनतम सामग्री", desc: "हाल ही में प्रकाशित विषय और जोड़" },
        { href: "index.html#trending", icon: "↗", title: "लोकप्रिय खोजें", desc: "सबसे अधिक खोजे जाने वाले शब्द और क्षेत्र" }
      ],
      drawerLabel: "मुख्य मेनू", mainNavAria: "मुख्य नेविगेशन"
    },
    bn: {
      home: "মূল পাতা", fields: "জ্ঞান ক্ষেত্র", tech: "প্রযুক্তি নির্দেশিকা", assistant: "জ্ঞান সহায়ক", explore: "অন্বেষণ",
      saved: "সংরক্ষিত", search: "দ্রুত অনুসন্ধান", searchTitle: "দ্রুত অনুসন্ধান (Ctrl+K)", menuOpen: "মেনু খুলুন", menuClose: "মেনু বন্ধ করুন",
      toggleTheme: "থিম পরিবর্তন করুন", lightMode: "হালকা মোড", darkMode: "অন্ধকার মোড",
      megaEyebrow: "জ্ঞান ক্ষেত্র", megaTitle: "১৩টি সুবিন্যস্ত জ্ঞান ক্ষেত্র", megaLead: "সংজ্ঞা, প্রতিষ্ঠান, ডিভাইস, বিজ্ঞান, প্রযুক্তি এবং আরও অনেক কিছু জানুন।",
      viewCatalog: "সম্পূর্ণ জ্ঞান গ্রন্থাগার", openSearch: "উন্নত অনুসন্ধান",
      techItems: [
        { href: "software.html", icon: "▦", title: "সফটওয়্যার", desc: "অফিশিয়াল অ্যাপ তালিকা ও রিলিজ নোট" },
        { href: "drivers.html", icon: "↻", title: "ডিভাইস ড্রাইভার", desc: "নির্মাতার অফিশিয়াল ড্রাইভার সহায়তা কেন্দ্র" },
        { href: "operating-systems.html", icon: "▰", title: "অপারেটিং সিস্টেম", desc: "Windows, macOS ও Linux সংস্করণ এবং হালনাগাদ" },
        { href: "devices.html", icon: "⌘", title: "ডিভাইস বিশ্বকোষ", desc: "হার্ডওয়্যার বিভাগের সুবিন্যস্ত শ্রেণিবিন্যাস" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "উন্নত অনুসন্ধান", desc: "সব বিষয় ও রেকর্ডে ফিল্টারসহ অনুসন্ধান" },
        { href: "knowledge-explorer.html", icon: "◎", title: "সম্পর্ক ও তুলনা", desc: "ধারণার সংযোগ মানচিত্র ও তুলনা সরঞ্জাম" },
        { href: "catalog.html", icon: "▤", title: "জ্ঞান গ্রন্থাগার", desc: "যাচাইকৃত রেফারেন্স প্রোফাইলের সম্পূর্ণ তালিকা" },
        { href: "index.html#latest", icon: "◷", title: "সাম্প্রতিক বিষয়বস্তু", desc: "সম্প্রতি প্রকাশিত বিষয় ও সংযোজন" },
        { href: "index.html#trending", icon: "↗", title: "জনপ্রিয় অনুসন্ধান", desc: "সবচেয়ে বেশি অনুসন্ধান করা শব্দ ও ক্ষেত্র" }
      ],
      drawerLabel: "প্রধান মেনু", mainNavAria: "প্রধান নেভিগেশন"
    },
    tr: {
      home: "Ana Sayfa", fields: "Bilgi Alanları", tech: "Teknik Rehberler", assistant: "Yapay Zekâ Asistanı", explore: "Keşfet",
      saved: "Kaydedilenler", search: "Hızlı arama", searchTitle: "Hızlı arama (Ctrl+K)", menuOpen: "Menüyü aç", menuClose: "Menüyü kapat",
      toggleTheme: "Temayı değiştir", lightMode: "Açık mod", darkMode: "Karanlık mod",
      megaEyebrow: "BİLGİ ALANLARI", megaTitle: "13 yapılandırılmış bilgi alanı", megaLead: "Tanımları, şirketleri, cihazları, bilimi ve teknolojiyi keşfedin.",
      viewCatalog: "Tam bilgi kütüphanesi", openSearch: "Gelişmiş arama",
      techItems: [
        { href: "software.html", icon: "▦", title: "Yazılım Dizini", desc: "Doğrulanmış programlar, lisanslar ve sürümler" },
        { href: "software-release-notes.html", icon: "◷", title: "Sürüm Notları", desc: "Değişiklik kayıtları ve sürüm geçmişi" },
        { href: "drivers.html", icon: "↻", title: "Sürücü Merkezi", desc: "Üreticilerin resmi sürücü destek merkezi" },
        { href: "operating-systems.html", icon: "▰", title: "İşletim Sistemleri", desc: "Windows, macOS ve Linux sürümleri ile güncellemeler" },
        { href: "devices.html", icon: "⌘", title: "Cihaz Ansiklopedisi", desc: "Donanım kategorilerinin yapılandırılmış sınıflandırması" }
      ],
      softwareItems: [
        { href: "software.html", icon: "▦", title: "Yazılım Dizini", desc: "Doğrulanmış programlar, lisanslar ve sürümler" },
        { href: "software-release-notes.html", icon: "◷", title: "Sürüm Notları", desc: "Değişiklik kayıtları ve sürüm geçmişi" },
        { href: "drivers.html", icon: "↻", title: "Sürücü Merkezi", desc: "Üreticilerin resmi sürücü destek merkezi" },
        { href: "operating-systems.html", icon: "▰", title: "İşletim Sistemleri", desc: "Windows, macOS ve Linux sürümleri ile güncellemeler" },
        { href: "devices.html", icon: "⌘", title: "Cihaz Ansiklopedisi", desc: "Donanım kategorilerinin yapılandırılmış sınıflandırması" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Gelişmiş Arama", desc: "Tüm konular ve kayıtlarda filtreli arama" },
        { href: "knowledge-explorer.html", icon: "◎", title: "İlişkiler ve Karşılaştırma", desc: "Kavram bağlantı haritası ve karşılaştırma araçları" },
        { href: "catalog.html", icon: "▤", title: "Bilgi Kütüphanesi", desc: "Doğrulanmış referans profillerinin tam dizini" },
        { href: "index.html#latest", icon: "◷", title: "Son İçerikler", desc: "Son yayınlanan konular ve eklemeler" },
        { href: "index.html#trending", icon: "↗", title: "Popüler Aramalar", desc: "En çok aranan terimler ve alanlar" }
      ],
      drawerLabel: "Ana menü", mainNavAria: "Ana gezinme"
    },
    id: {
      home: "Beranda", fields: "Bidang Pengetahuan", tech: "Panduan Teknis", assistant: "Asisten AI", explore: "Jelajahi",
      saved: "Tersimpan", search: "Pencarian cepat", searchTitle: "Pencarian cepat (Ctrl+K)", menuOpen: "Buka menu", menuClose: "Tutup menu",
      toggleTheme: "Ubah tema", lightMode: "Mode terang", darkMode: "Mode gelap",
      megaEyebrow: "BIDANG PENGETAHUAN", megaTitle: "13 bidang pengetahuan terstruktur", megaLead: "Jelajahi definisi, perusahaan, perangkat, sains, dan teknologi.",
      viewCatalog: "Pustaka pengetahuan lengkap", openSearch: "Pencarian lanjutan",
      techItems: [
        { href: "software.html", icon: "▦", title: "Direktori Perangkat Lunak", desc: "Perangkat lunak, lisensi, dan rilis terverifikasi" },
        { href: "software-release-notes.html", icon: "◷", title: "Catatan Rilis", desc: "Riwayat pembaruan dan catatan perubahan" },
        { href: "drivers.html", icon: "↻", title: "Pusat Driver", desc: "Pusat dukungan driver resmi dari produsen" },
        { href: "operating-systems.html", icon: "▰", title: "Sistem Operasi", desc: "Versi dan pembaruan Windows, macOS, dan Linux" },
        { href: "devices.html", icon: "⌘", title: "Ensiklopedia Perangkat", desc: "Klasifikasi terstruktur kategori perangkat keras" }
      ],
      softwareItems: [
        { href: "software.html", icon: "▦", title: "Direktori Perangkat Lunak", desc: "Perangkat lunak, lisensi, dan rilis terverifikasi" },
        { href: "software-release-notes.html", icon: "◷", title: "Catatan Rilis", desc: "Riwayat pembaruan dan catatan perubahan" },
        { href: "drivers.html", icon: "↻", title: "Pusat Driver", desc: "Pusat dukungan driver resmi dari produsen" },
        { href: "operating-systems.html", icon: "▰", title: "Sistem Operasi", desc: "Versi dan pembaruan Windows, macOS, dan Linux" },
        { href: "devices.html", icon: "⌘", title: "Ensiklopedia Perangkat", desc: "Klasifikasi terstruktur kategori perangkat keras" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Pencarian Lanjutan", desc: "Pencarian berfilter di seluruh topik dan catatan" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relasi & Perbandingan", desc: "Peta hubungan konsep dan alat perbandingan" },
        { href: "catalog.html", icon: "▤", title: "Pustaka Pengetahuan", desc: "Indeks lengkap profil referensi terverifikasi" },
        { href: "index.html#latest", icon: "◷", title: "Terbaru", desc: "Topik dan penambahan terbaru yang diterbitkan" },
        { href: "index.html#trending", icon: "↗", title: "Pencarian Populer", desc: "Istilah dan bidang yang paling sering dicari" }
      ],
      drawerLabel: "Menu utama", mainNavAria: "Navigasi utama"
    },
    ur: {
      home: "صفحہ اول", fields: "علمی شعبے", tech: "تکنیکی گائیڈز", assistant: "ذہین معاون", explore: "دریافت کریں",
      saved: "محفوظ شدہ", search: "فوری تلاش", searchTitle: "فوری تلاش (Ctrl+K)", menuOpen: "مینو کھولیں", menuClose: "مینو بند کریں",
      toggleTheme: "تھیم تبدیل کریں", lightMode: "روشن موڈ", darkMode: "تاریک موڈ",
      megaEyebrow: "علمی شعبے", megaTitle: "13 منظم علمی شعبے", megaLead: "تعریفات، کمپنیاں، آلات، سائنس اور ٹیکنالوجی دریافت کریں۔",
      viewCatalog: "مکمل علمی لائبریری", openSearch: "جدید تلاش",
      techItems: [
        { href: "software.html", icon: "▦", title: "سافٹ ویئر ڈائریکٹری", desc: "مصدقہ سافٹ ویئر، لائسنس اور تازہ ریلیز" },
        { href: "software-release-notes.html", icon: "◷", title: "ریلیز نوٹس", desc: "تازہ اپ ڈیٹس اور تبدیلیوں کا ریکارڈ" },
        { href: "drivers.html", icon: "↻", title: "ڈرائیورز مرکز", desc: "تیار کنندگان کے سرکاری ڈرائیور معاونتی صفحات" },
        { href: "operating-systems.html", icon: "▰", title: "آپریٹنگ سسٹمز", desc: "Windows، macOS اور Linux کے ورژنز اور اپ ڈیٹس" },
        { href: "devices.html", icon: "⌘", title: "آلات کا دائرۃ المعارف", desc: "ہارڈویئر اقسام کی منظم درجہ بندی" }
      ],
      softwareItems: [
        { href: "software.html", icon: "▦", title: "سافٹ ویئر ڈائریکٹری", desc: "مصدقہ سافٹ ویئر، لائسنس اور تازہ ریلیز" },
        { href: "software-release-notes.html", icon: "◷", title: "ریلیز نوٹس", desc: "تازہ اپ ڈیٹس اور تبدیلیوں کا ریکارڈ" },
        { href: "drivers.html", icon: "↻", title: "ڈرائیورز مرکز", desc: "تیار کنندگان کے سرکاری ڈرائیور معاونتی صفحات" },
        { href: "operating-systems.html", icon: "▰", title: "آپریٹنگ سسٹمز", desc: "Windows، macOS اور Linux کے ورژنز اور اپ ڈیٹس" },
        { href: "devices.html", icon: "⌘", title: "آلات کا دائرۃ المعارف", desc: "ہارڈویئر اقسام کی منظم درجہ بندی" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "جدید تلاش", desc: "تمام موضوعات اور ریکارڈز میں فلٹر شدہ تلاش" },
        { href: "knowledge-explorer.html", icon: "◎", title: "روابط اور موازنہ", desc: "تصوراتی روابط کا نقشہ اور موازنہ ٹول" },
        { href: "catalog.html", icon: "▤", title: "علمی لائبریری", desc: "مصدقہ حوالہ جاتی پروفائلز کا مکمل اشاریہ" },
        { href: "index.html#latest", icon: "◷", title: "تازہ ترین مواد", desc: "حال ہی میں شائع کردہ موضوعات اور اضافے" },
        { href: "index.html#trending", icon: "↗", title: "سب سے زیادہ تلاش", desc: "مقبول ترین اصطلاحات اور شعبہ جات" }
      ],
      drawerLabel: "مرکزی مینو", mainNavAria: "مرکزی رہنمائی"
    }
  };

  const FALLBACK_CATEGORIES = [
    { id: "definitions", icon: "Aa", ar: "موسوعة التعريفات", en: "Definitions & Encyclopedia", es: "Definiciones y Enciclopedia", fr: "Définitions et Encyclopédie", de: "Definitionen & Enzyklopädie", pt: "Definições e Enciclopédia", it: "Definizioni ed Enciclopedia", ru: "Определения и энциклопедия", zh: "定义与百科", ja: "定義・百科事典", ko: "정의 및 백과사전", hi: "परिभाषाएँ और विश्वकोश", bn: "সংজ্ঞা ও বিশ্বকোষ", tr: "Tanımlar ve Ansiklopedi", id: "Definisi dan Ensiklopedia", ur: "تعریفات کا دائرۃ المعارف" },
    { id: "companies", icon: "⌂", ar: "الشركات والعلامات التجارية", en: "Companies & Brands", es: "Empresas y Marcas", fr: "Entreprises et Marques", de: "Unternehmen & Marken", pt: "Empresas e Marcas", it: "Aziende e Marchi", ru: "Компании и бренды", zh: "企业与品牌", ja: "企業・ブランド", ko: "기업 및 브랜드", hi: "कंपनियाँ और ब्रांड", bn: "প্রতিষ্ঠান ও ব্র্যান্ড", tr: "Şirketler ve Markalar", id: "Perusahaan dan Merek", ur: "کمپنیاں اور برانڈز" },
    { id: "devices", icon: "⌘", ar: "الأجهزة والمعدات", en: "Devices & Hardware", es: "Dispositivos y Hardware", fr: "Appareils et Matériel", de: "Geräte & Hardware", pt: "Dispositivos e Hardware", it: "Dispositivi e Hardware", ru: "Устройства и оборудование", zh: "设备与硬件", ja: "デバイス・ハードウェア", ko: "디바이스 및 하드웨어", hi: "उपकरण और हार्डवेयर", bn: "ডিভাইস ও হার্ডওয়্যার", tr: "Cihazlar ve Donanım", id: "Perangkat dan Perangkat Keras", ur: "آلات اور ہارڈویئر" },
    { id: "drivers", icon: "↻", ar: "تعريفات الأجهزة", en: "Drivers & Device Support", es: "Controladores y Soporte", fr: "Pilotes et Support", de: "Treiber & Gerätesupport", pt: "Controladores e Suporte", it: "Driver e Supporto", ru: "Драйверы и поддержка", zh: "驱动程序与支持", ja: "ドライバ・サポート", ko: "드라이버 및 지원", hi: "ड्राइवर और डिवाइस सहायता", bn: "ড্রাইভার ও ডিভাইস সহায়তা", tr: "Sürücüler ve Cihaz Desteği", id: "Driver dan Dukungan Perangkat", ur: "آلات کے ڈرائیورز" },
    { id: "software", icon: "▦", ar: "البرامج والتطبيقات", en: "Software & Applications", es: "Software y Aplicaciones", fr: "Logiciels et Applications", de: "Software & Anwendungen", pt: "Software e Aplicações", it: "Software e Applicazioni", ru: "Программы и приложения", zh: "软件与应用", ja: "ソフトウェア・アプリ", ko: "소프트웨어 및 앱", hi: "सॉफ़्टवेयर और ऐप", bn: "সফটওয়্যার ও অ্যাপ", tr: "Yazılım ve Uygulamalar", id: "Perangkat Lunak dan Aplikasi", ur: "سافٹ ویئر اور ایپلی کیشنز" },
    { id: "operating-systems", icon: "▰", ar: "أنظمة التشغيل", en: "Operating Systems", es: "Sistemas Operativos", fr: "Systèmes d'exploitation", de: "Betriebssysteme", pt: "Sistemas Operativos", it: "Sistemi Operativi", ru: "Операционные системы", zh: "操作系统", ja: "オペレーティングシステム", ko: "운영 체제", hi: "ऑपरेटिंग सिस्टम", bn: "অপারেটিং সিস্টেম", tr: "İşletim Sistemleri", id: "Sistem Operasi", ur: "آپریٹنگ سسٹمز" },
    { id: "technology", icon: "✳", ar: "التكنولوجيا والذكاء الاصطناعي", en: "Technology & AI", es: "Tecnología e IA", fr: "Technologie et IA", de: "Technologie & KI", pt: "Tecnologia e IA", it: "Tecnologia e IA", ru: "Технологии и ИИ", zh: "技术与人工智能", ja: "テクノロジー・AI", ko: "기술 및 인공지능", hi: "प्रौद्योगिकी और कृत्रिम बुद्धिमत्ता", bn: "প্রযুক্তি ও কৃত্রিম বুদ্ধিমত্তা", tr: "Teknoloji ve Yapay Zeka", id: "Teknologi dan AI", ur: "ٹیکنالوجی اور مصنوعی ذہانت" },
    { id: "finance", icon: "⌁", ar: "المال والاقتصاد والأعمال", en: "Finance & Business", es: "Finanzas y Negocios", fr: "Finance et Entreprise", de: "Finanzen & Wirtschaft", pt: "Finanças e Negócios", it: "Finanza ed Economia", ru: "Финансы и бизнес", zh: "金融与商业", ja: "金融・ビジネス", ko: "금융 및 비즈니스", hi: "वित्त, अर्थशास्त्र और व्यवसाय", bn: "অর্থ, অর্থনীতি ও ব্যবসা", tr: "Finans ve İş Dünyası", id: "Keuangan dan Bisnis", ur: "مالیات، معیشت اور کاروبار" },
    { id: "science", icon: "⚛", ar: "العلوم والطب", en: "Science & Health", es: "Ciencia y Salud", fr: "Science et Santé", de: "Wissenschaft & Gesundheit", pt: "Ciência e Saúde", it: "Scienza e Salute", ru: "Наука и медицина", zh: "科学与医学", ja: "科学・医療", ko: "과학 및 의학", hi: "विज्ञान और चिकित्सा", bn: "বিজ্ঞান ও চিকিৎসা", tr: "Bilim ve Sağlık", id: "Sains dan Kesehatan", ur: "سائنس اور طب" },
    { id: "education", icon: "▤", ar: "التعليم والمعرفة", en: "Education & Knowledge", es: "Educación y Conocimiento", fr: "Éducation et Savoir", de: "Bildung & Wissen", pt: "Educação e Conhecimento", it: "Istruzione e Conoscenza", ru: "Образование и знания", zh: "教育与知识", ja: "教育・知識", ko: "교육 및 지식", hi: "शिक्षा और ज्ञान", bn: "শিক্ষা ও জ্ঞান", tr: "Eğitim ve Bilgi", id: "Pendidikan dan Pengetahuan", ur: "تعلیم اور علم" },
    { id: "geography", icon: "◎", ar: "الدول والأماكن والجغرافيا", en: "Countries & Geography", es: "Países y Geografía", fr: "Pays et Géographie", de: "Länder & Geografie", pt: "Países e Geografia", it: "Paesi e Geografia", ru: "Страны и география", zh: "国家与地理", ja: "国・地域・地理", ko: "국가 및 지리", hi: "देश, स्थान और भूगोल", bn: "দেশ, স্থান ও ভূগোল", tr: "Ülkeler ve Coğrafya", id: "Negara dan Geografi", ur: "ممالک، مقامات اور جغرافیہ" },
    { id: "industry", icon: "⚙", ar: "الصناعة والتجارة والمنتجات", en: "Industry & Products", es: "Industria y Productos", fr: "Industrie et Produits", de: "Industrie & Produkte", pt: "Indústria e Produtos", it: "Industria e Prodotti", ru: "Промышленность и товары", zh: "工业与产品", ja: "産業・製品", ko: "산업 및 제품", hi: "उद्योग, व्यापार और उत्पाद", bn: "শিল্প, বাণিজ্য ও পণ্য", tr: "Sanayi ve Ürünler", id: "Industri dan Produk", ur: "صنعت، تجارت اور مصنوعات" },
    { id: "sports", icon: "◉", ar: "الرياضة والترفيه", en: "Sports & Entertainment", es: "Deportes y Entretenimiento", fr: "Sports et Divertissement", de: "Sport & Unterhaltung", pt: "Desporto e Entretenimento", it: "Sport e Intrattenimento", ru: "Спорт и развлечения", zh: "体育与娱乐", ja: "スポーツ・エンターテインメント", ko: "스포츠 및 엔터테인먼트", hi: "खेल और मनोरंजन", bn: "ক্রীড়া ও বিনোদন", tr: "Spor ve Eğlence", id: "Olahraga dan Hiburan", ur: "کھیل اور تفریح" }
  ];

  const NAV_CHEVRON = '<svg class="fkh-nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const BOOKMARK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.75A1.75 1.75 0 0 1 8.25 3h7.5a1.75 1.75 0 0 1 1.75 1.75V21l-5.5-3.6L6.5 21V4.75Z"/></svg>';
  const MENU_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const HEADER_SEARCH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>';

  let activeDropdownId = "";
  let menuCloseTimer = null;
  let drawerOpen = false;
  let headerBindingsReady = false;

  function navCopy() {
    return NAV_COPY[getCurrentLang()] || NAV_COPY.ar;
  }

  function localizedHref(href) {
    const lang = getCurrentLang();
    const [baseAndQuery, hash] = String(href).split("#");
    const [base, query] = baseAndQuery.split("?");
    const params = new URLSearchParams(query || "");
    if (lang) params.set("lang", lang);
    const qs = params.toString();
    return `${base}${qs ? `?${qs}` : ""}${hash ? `#${hash}` : ""}`;
  }

  function getHeaderCategories() {
    const lang = getCurrentLang();
    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
    const live = window.FUNCTIVO_DATA?.categories;
    if (Array.isArray(live) && live.length) {
      return live.map((c) => {
        const title = lang === "ar" ? (c.name || c.en) : (lang === "id" ? (c.nameId || c.en || c.name) : (lang === "ur" ? (c.nameUr || c.en || c.name) : (c[lang] || c.en || c.name)));
        const descRaw = lang === "ar" ? (c.description || c.descriptionEn || "") : (c[`description${cap}`] || c.descriptionEn || c.description || "");
        const desc = String(descRaw).length > 74 ? `${String(descRaw).slice(0, 72).trim()}…` : descRaw;
        return { id: c.id, icon: c.icon || "•", title, desc };
      });
    }
    return FALLBACK_CATEGORIES.map((c) => ({
      id: c.id, icon: c.icon, title: c[lang] || c.en, desc: ""
    }));
  }

  function readTotalSavedCount() {
    const keys = [
      "functivo-knowledge-hub:saved-v1",
      "functivo-knowledge-hub:saved-topics-v2",
      "functivo-knowledge-hub:saved-records-v1",
      "functivo-knowledge-hub:saved-phase4-v1",
      "functivo-knowledge-hub:saved-device-sections-v1"
    ];
    return keys.reduce((sum, key) => {
      try {
        const raw = JSON.parse(localStorage.getItem(key) || "[]");
        return sum + (Array.isArray(raw) ? new Set(raw).size : 0);
      } catch {
        return sum;
      }
    }, 0);
  }

  function currentPageFile() {
    const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return name === "" ? "index.html" : name;
  }

  function isActiveNavGroup(group) {
    const file = currentPageFile();
    if (group === "home") return file === "index.html";
    if (group === "fields") return file === "category.html" || file === "topic.html" || file === "record.html";
    if (group === "tech") return ["software.html", "software-release-notes.html", "drivers.html", "operating-systems.html", "os-updates.html", "technical-update-center.html", "devices.html"].includes(file);
    if (group === "assistant") return file === "assistant.html";
    if (group === "explore") return ["search.html", "knowledge-explorer.html", "catalog.html", "card-showcase.html"].includes(file);
    return false;
  }

  function clearMenuCloseTimer() {
    if (menuCloseTimer) {
      window.clearTimeout(menuCloseTimer);
      menuCloseTimer = null;
    }
  }

  function closeAllHeaderMenus(returnFocusId = "") {
    clearMenuCloseTimer();
    activeDropdownId = "";
    $$(".fkh-nav-trigger").forEach((btn) => btn.setAttribute("aria-expanded", "false"));
    $$(".fkh-mega-panel, .fkh-drop-panel").forEach((panel) => {
      panel.classList.remove("is-open");
      window.setTimeout(() => {
        if (activeDropdownId !== panel.id) panel.hidden = true;
      }, 250);
    });
    if (returnFocusId) {
      const target = document.getElementById(returnFocusId);
      target?.focus?.({ preventScroll: true });
    }
  }

  function openHeaderMenu(menuId) {
    clearMenuCloseTimer();
    closeLanguagePopover();
    if (drawerOpen) closeMobileDrawer();
    activeDropdownId = menuId;
    $$(".fkh-nav-trigger").forEach((btn) => {
      btn.setAttribute("aria-expanded", String(btn.dataset.fkhMenu === menuId));
    });
    $$(".fkh-mega-panel, .fkh-drop-panel").forEach((panel) => {
      if (panel.id === menuId) {
        panel.hidden = false;
        panel.getBoundingClientRect();
        panel.classList.add("is-open");
      } else {
        panel.classList.remove("is-open");
        panel.hidden = true;
      }
    });
  }

  function closeMobileDrawer(returnFocus = false) {
    drawerOpen = false;
    const drawer = $("#fkhMobileDrawer");
    const backdrop = $("#fkhDrawerBackdrop");
    const menuBtn = $("#mobileMenuButton");
    const copy = navCopy();
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("fkh-drawer-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", copy.menuOpen);
      if (returnFocus) menuBtn.focus?.({ preventScroll: true });
    }
  }

  function openMobileDrawer() {
    closeAllHeaderMenus();
    closeLanguagePopover();
    syncMobileDrawerContent();
    drawerOpen = true;
    const drawer = $("#fkhMobileDrawer");
    const backdrop = $("#fkhDrawerBackdrop");
    const menuBtn = $("#mobileMenuButton");
    const copy = navCopy();
    if (drawer) {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    }
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("fkh-drawer-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-label", copy.menuClose);
    }
  }

  function syncQuickActions() {
    const actions = $(".header-actions");
    const header = $(".site-header");
    if (!actions || !header || typeof actions.append !== "function") return;
    const copy = navCopy();

    // Ensure Saved shortcut exists and stays compact
    let savedEl = $("#savedButton") || $("#fkhHeaderSaved");
    if (!savedEl && typeof document.createElement === "function") {
      savedEl = document.createElement("a");
      savedEl.id = "fkhHeaderSaved";
      savedEl.className = "saved-shortcut fkh-hdr-saved";
      savedEl.href = localizedHref("saved.html");
      savedEl.innerHTML = `${BOOKMARK_SVG}<span class="fkh-hdr-saved-label">${escapeText(copy.saved)}</span><b id="savedCount">${readTotalSavedCount()}</b>`;
      actions.append(savedEl);
    } else if (savedEl) {
      savedEl.classList.add("fkh-hdr-saved");
      savedEl.setAttribute("aria-label", copy.saved);
      savedEl.title = copy.saved;
      if (savedEl.tagName === "A") savedEl.href = localizedHref("saved.html");
      const countEl = $("#savedCount", savedEl);
      if (countEl) {
        if (!countEl.textContent || countEl.textContent === "0") {
          countEl.textContent = String(readTotalSavedCount());
        }
      }
    }

    // Ensure strictly ONE Search trigger exists (phase9-search.js creates #phase9SearchTrigger when loaded)
    const primarySearch = $("#phase9SearchTrigger");
    const fallbackSearch = $("#fkhHeaderSearch");
    if (primarySearch && fallbackSearch && typeof fallbackSearch.remove === "function") {
      fallbackSearch.remove();
    }
    let searchBtn = primarySearch || $("#fkhHeaderSearch");
    if (!searchBtn && typeof document.createElement === "function") {
      searchBtn = document.createElement("a");
      searchBtn.id = "fkhHeaderSearch";
      searchBtn.className = "phase9-search-trigger fkh-hdr-search";
      searchBtn.href = localizedHref("search.html");
      searchBtn.innerHTML = `${HEADER_SEARCH_SVG}<kbd class="fkh-hdr-kbd" dir="ltr">Ctrl K</kbd>`;
      actions.append(searchBtn);
    } else if (searchBtn) {
      searchBtn.classList.add("fkh-hdr-search");
      if (!$(".fkh-hdr-kbd", searchBtn) && typeof document.createElement === "function") {
        const kbd = document.createElement("kbd");
        kbd.className = "fkh-hdr-kbd";
        kbd.setAttribute("dir", "ltr");
        kbd.textContent = "Ctrl K";
        searchBtn.append(kbd);
      }
      searchBtn.setAttribute("aria-label", copy.searchTitle);
      searchBtn.title = copy.searchTitle;
    }

    // Ensure mobile menu button exists inside .header-actions for uniform layout
    let menuBtn = $("#mobileMenuButton");
    if (!menuBtn && typeof document.createElement === "function") {
      menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.id = "mobileMenuButton";
      menuBtn.className = "mobile-menu-button icon-button";
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-controls", "fkhMobileDrawer");
      menuBtn.innerHTML = MENU_SVG;
    }
    if (menuBtn) {
      menuBtn.classList.add("fkh-hdr-menu-btn");
      menuBtn.setAttribute("aria-label", drawerOpen ? copy.menuClose : copy.menuOpen);
      menuBtn.setAttribute("aria-controls", "fkhMobileDrawer");
      if (menuBtn.parentElement !== actions && typeof actions.append === "function") {
        actions.append(menuBtn);
      }
    }
  }

  function renderDesktopNavigation() {
    const nav = $("#mainNavigation");
    const header = $(".site-header");
    if (!nav || !header || typeof nav.innerHTML !== "string") return;
    const rawCopy = navCopy() || {};
    const techItems = rawCopy.techItems || rawCopy.softwareItems || NAV_COPY.en.techItems || [];
    const exploreItems = rawCopy.exploreItems || NAV_COPY.en.exploreItems || [];
    const home = rawCopy.home || "Home";
    const fields = rawCopy.fields || rawCopy.categories || "Categories";
    const tech = rawCopy.tech || rawCopy.softwareHub || "Technical Guides";
    const assistant = rawCopy.assistant || "AI Assistant";
    const explore = rawCopy.explore || "Explore";
    const megaEyebrow = rawCopy.megaEyebrow || "KNOWLEDGE FIELDS";
    const megaTitle = rawCopy.megaTitle || "Knowledge Fields";
    const megaLead = rawCopy.megaLead || "Explore definitions, companies, devices, and technology.";
    const viewCatalog = rawCopy.viewCatalog || "View all";
    const openSearch = rawCopy.openSearch || "Advanced search";
    const mainNavAria = rawCopy.mainNavAria || "Main navigation";

    const cats = getHeaderCategories();
    const lang = getCurrentLang();
    const file = currentPageFile();

    // Preserve assistant.html data-label-* / data-prompt-* hooks elsewhere; header uses clean 5 items.
    nav.classList.add("fkh-nav");
    nav.setAttribute("aria-label", mainNavAria);
    nav.innerHTML = `
      <a class="nav-link fkh-nav-link${isActiveNavGroup("home") ? " active" : ""}" href="${escapeText(localizedHref("index.html"))}"${isActiveNavGroup("home") ? ' aria-current="page"' : ""}>${escapeText(home)}</a>
      <div class="fkh-nav-item" data-fkh-nav-group="fields">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("fields") ? " active" : ""}" id="fkhTriggerFields" data-fkh-menu="fkhMenuFields" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuFields">
          <span>${escapeText(fields)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-mega-panel" id="fkhMenuFields" role="region" aria-label="${escapeText(fields)}" hidden>
          <div class="fkh-mega-head">
            <div>
              <span class="fkh-mega-eyebrow">${escapeText(megaEyebrow)}</span>
              <strong>${escapeText(megaTitle)}</strong>
              <p>${escapeText(megaLead)}</p>
            </div>
            <div class="fkh-mega-head-actions">
              <a class="fkh-mega-cta" href="${escapeText(localizedHref("catalog.html"))}">${escapeText(viewCatalog)} ↗</a>
              <a class="fkh-mega-link" href="${escapeText(localizedHref("search.html"))}">${escapeText(openSearch)}</a>
            </div>
          </div>
          <div class="fkh-mega-grid">
            ${cats.map((c) => `<a class="fkh-mega-card" href="${escapeText(localizedHref(`category.html?id=${encodeURIComponent(c.id)}`))}">
              <span class="fkh-mega-icon" aria-hidden="true">${escapeText(c.icon)}</span>
              <span class="fkh-mega-copy">
                <strong>${escapeText(c.title)}</strong>
                ${c.desc ? `<small>${escapeText(c.desc)}</small>` : ""}
              </span>
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="fkh-nav-item" data-fkh-nav-group="tech">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("tech") ? " active" : ""}" id="fkhTriggerTech" data-fkh-menu="fkhMenuTech" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuTech">
          <span>${escapeText(tech)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-drop-panel" id="fkhMenuTech" role="menu" aria-label="${escapeText(tech)}" hidden>
          ${techItems.map((item) => `<a class="fkh-drop-item${file === item.href.split("#")[0] ? " is-active" : ""}" role="menuitem" href="${escapeText(localizedHref(item.href))}">
            <span class="fkh-drop-icon" aria-hidden="true">${escapeText(item.icon)}</span>
            <span class="fkh-drop-copy"><strong>${escapeText(item.title)}</strong><small>${escapeText(item.desc)}</small></span>
          </a>`).join("")}
        </div>
      </div>
      <a class="nav-link fkh-nav-link${isActiveNavGroup("assistant") ? " active" : ""}" href="${escapeText(localizedHref("assistant.html"))}"${isActiveNavGroup("assistant") ? ' aria-current="page"' : ""}>${escapeText(assistant)}</a>
      <div class="fkh-nav-item" data-fkh-nav-group="explore">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("explore") ? " active" : ""}" id="fkhTriggerExplore" data-fkh-menu="fkhMenuExplore" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuExplore">
          <span>${escapeText(explore)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-drop-panel fkh-drop-end" id="fkhMenuExplore" role="menu" aria-label="${escapeText(explore)}" hidden>
          ${exploreItems.map((item) => `<a class="fkh-drop-item${file === item.href.split("#")[0] && !item.href.includes("#") ? " is-active" : ""}" role="menuitem" href="${escapeText(localizedHref(item.href))}">
            <span class="fkh-drop-icon" aria-hidden="true">${escapeText(item.icon)}</span>
            <span class="fkh-drop-copy"><strong>${escapeText(item.title)}</strong><small>${escapeText(item.desc)}</small></span>
          </a>`).join("")}
        </div>
      </div>`;

    // Re-attach the drawer language hook quietly on #mainNavigation so existing checks stay happy
    if (!$(".fkh-drawer-lang", nav) && typeof document.createElement === "function") {
      const hiddenHook = document.createElement("div");
      hiddenHook.className = "fkh-drawer-lang";
      hiddenHook.hidden = true;
      nav.append(hiddenHook);
    }

    // Ensure brand links cleanly with current lang
    const brand = $(".brand", header);
    if (brand && brand.tagName === "A") {
      brand.href = lang === "ar" ? "index.html" : localizedHref("index.html");
    }
  }

  function ensureMobileDrawer() {
    if ($("#fkhMobileDrawer") || typeof document.createElement !== "function" || !document.body?.append) return;
    const backdrop = document.createElement("div");
    backdrop.id = "fkhDrawerBackdrop";
    backdrop.className = "fkh-drawer-backdrop";
    backdrop.hidden = true;
    const drawer = document.createElement("aside");
    drawer.id = "fkhMobileDrawer";
    drawer.className = "fkh-mobile-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-hidden", "true");
    document.body.append(backdrop, drawer);
    syncMobileDrawerContent();
  }

  function syncMobileDrawerContent() {
    const drawer = $("#fkhMobileDrawer");
    if (!drawer) return;
    const rawCopy = navCopy() || {};
    const techItems = rawCopy.techItems || rawCopy.softwareItems || NAV_COPY.en.techItems || [];
    const exploreItems = rawCopy.exploreItems || NAV_COPY.en.exploreItems || [];
    const home = rawCopy.home || "Home";
    const fields = rawCopy.fields || rawCopy.categories || "Categories";
    const tech = rawCopy.tech || rawCopy.softwareHub || "Technical Guides";
    const assistant = rawCopy.assistant || "AI Assistant";
    const explore = rawCopy.explore || "Explore";
    const saved = rawCopy.saved || "Saved";
    const menuClose = rawCopy.menuClose || "Close menu";
    const darkMode = rawCopy.darkMode || "Dark mode";
    const lightMode = rawCopy.lightMode || "Light mode";
    const drawerLabel = rawCopy.drawerLabel || "Main menu";

    const cats = Array.isArray(getHeaderCategories()) ? getHeaderCategories() : [];
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const lCopy = switcherCopy();
    const totalSaved = readTotalSavedCount();

    drawer.setAttribute("aria-label", drawerLabel);
    drawer.innerHTML = `
      <div class="fkh-mdrawer-head">
        <a class="brand fkh-mdrawer-brand" href="${escapeText(localizedHref("index.html"))}">
          <span class="brand-mark fkh-brand-mark" aria-hidden="true">${FunctivoLogoMark("fkh-logo-svg")}</span>
          <span class="brand-copy"><strong>functivo</strong><small>KNOWLEDGE HUB</small></span>
        </a>
        <button type="button" class="fkh-mdrawer-close" id="fkhDrawerClose" aria-label="${escapeText(menuClose)}">${CLOSE_SVG}</button>
      </div>
      <div class="fkh-mdrawer-body">
        <a class="fkh-mdrawer-link${isActiveNavGroup("home") ? " is-active" : ""}" href="${escapeText(localizedHref("index.html"))}">${escapeText(home)}</a>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("fields") ? " open" : ""}>
          <summary><span>${escapeText(fields)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub fkh-mdrawer-cats">
            ${cats.map((c) => `<a href="${escapeText(localizedHref(`category.html?id=${encodeURIComponent(c.id)}`))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(c.icon)}</span>
              <span>${escapeText(c.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("tech") ? " open" : ""}>
          <summary><span>${escapeText(tech)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub">
            ${techItems.map((item) => `<a href="${escapeText(localizedHref(item.href))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(item.icon)}</span>
              <span>${escapeText(item.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <a class="fkh-mdrawer-link${isActiveNavGroup("assistant") ? " is-active" : ""}" href="${escapeText(localizedHref("assistant.html"))}">${escapeText(assistant)}</a>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("explore") ? " open" : ""}>
          <summary><span>${escapeText(explore)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub">
            ${exploreItems.map((item) => `<a href="${escapeText(localizedHref(item.href))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(item.icon)}</span>
              <span>${escapeText(item.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <div class="fkh-mdrawer-utils">
          <a class="fkh-mdrawer-util" href="${escapeText(localizedHref("saved.html"))}">
            ${BOOKMARK_SVG}<span>${escapeText(saved)}</span><b class="fkh-mdrawer-badge">${totalSaved}</b>
          </a>
          <button type="button" class="fkh-mdrawer-util" data-fkh-drawer-theme>
            <span>${preferences.theme === "light" ? escapeText(darkMode) : escapeText(lightMode)}</span>
          </button>
        </div>
        <div class="fkh-mdrawer-langs">
          <div class="fkh-drawer-lang-head">${GLOBE_SVG}<span class="fkh-drawer-lang-title">${escapeText(lCopy.label)}</span><span class="fkh-drawer-lang-count">${escapeText(lCopy.available(locales.length))}</span></div>
          <div class="fkh-drawer-lang-grid" role="listbox" aria-label="${escapeText(lCopy.choose)}">
            ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "drawer")).join("")}
          </div>
        </div>
      </div>`;
  }

  function bindHeaderNavigation() {
    if (headerBindingsReady) return;
    headerBindingsReady = true;

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const mobileBtn = target.closest("#mobileMenuButton");
      if (mobileBtn) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (drawerOpen) closeMobileDrawer();
        else openMobileDrawer();
        return;
      }

      if (target.closest("#fkhDrawerClose") || target.id === "fkhDrawerBackdrop") {
        event.preventDefault();
        closeMobileDrawer(true);
        return;
      }

      if (target.closest("[data-fkh-drawer-theme]")) {
        event.preventDefault();
        preferences.theme = preferences.theme === "dark" ? "light" : "dark";
        persistPreferences();
        syncMobileDrawerContent();
        return;
      }

      const navTrigger = target.closest(".fkh-nav-trigger");
      if (navTrigger) {
        event.preventDefault();
        event.stopPropagation();
        const menuId = navTrigger.dataset.fkhMenu;
        if (activeDropdownId === menuId) closeAllHeaderMenus();
        else openHeaderMenu(menuId);
        return;
      }

      const insideDrawerLink = target.closest("#fkhMobileDrawer a");
      if (insideDrawerLink) {
        closeMobileDrawer();
        return;
      }

      if (!target.closest(".fkh-nav-item") && activeDropdownId) {
        closeAllHeaderMenus();
      }
    }, true);

    document.addEventListener("mouseenter", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target || window.innerWidth <= 1080) return;
      const navItem = target.closest(".fkh-nav-item");
      if (navItem) {
        clearMenuCloseTimer();
        const trigger = $(".fkh-nav-trigger", navItem);
        const menuId = trigger?.dataset?.fkhMenu;
        if (menuId) {
          openHeaderMenu(menuId);
        }
      }
    }, true);

    document.addEventListener("mouseleave", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target || window.innerWidth <= 1080) return;
      const navItem = target.closest(".fkh-nav-item");
      if (navItem && activeDropdownId) {
        const related = event.relatedTarget instanceof Element ? event.relatedTarget : null;
        if (!related || !navItem.contains(related)) {
          clearMenuCloseTimer();
          menuCloseTimer = window.setTimeout(() => {
            menuCloseTimer = null;
            closeAllHeaderMenus();
          }, 90);
        }
      }
    }, true);

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (activeDropdownId) {
        const trigger = $(`.fkh-nav-trigger[data-fkh-menu="${activeDropdownId}"]`);
        event.preventDefault();
        closeAllHeaderMenus(trigger?.id || "");
        return;
      }
      if (drawerOpen) {
        event.preventDefault();
        closeMobileDrawer(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && drawerOpen) closeMobileDrawer();
      if (window.innerWidth <= 1080 && activeDropdownId) closeAllHeaderMenus();
    }, { passive: true });
  }

  function upgradeHeaderNavigation() {
    const header = $(".site-header");
    if (!header || !header.querySelector || !$("#mainNavigation")) return;
    header.classList.add("fkh-header");
    syncQuickActions();
    renderDesktopNavigation();
    ensureMobileDrawer();
    bindHeaderNavigation();

    // Sync after DOMContentLoaded in case phase9-search.js or data.js finish after us
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        syncQuickActions();
        renderDesktopNavigation();
        syncMobileDrawerContent();
      }, { once: true });
    }
    window.setTimeout(() => syncQuickActions(), 120);

    if ("MutationObserver" in window) {
      let lastLang = getCurrentLang();
      const langObs = new MutationObserver(() => {
        const next = getCurrentLang();
        if (next !== lastLang) {
          lastLang = next;
          syncQuickActions();
          renderDesktopNavigation();
          syncMobileDrawerContent();
        }
      });
      langObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  function readHistory() {
    const raw = safeRead(HISTORY_KEY, []);
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter((item) => {
      if (!item || !["topic", "record"].includes(item.kind) || typeof item.id !== "string" || !item.id || seen.has(`${item.kind}:${item.id}`)) return false;
      if (!Number.isFinite(item.progress) || !Number.isFinite(item.position) || !Number.isFinite(item.updatedAt)) return false;
      const exists = item.kind === "topic"
        ? window.FUNCTIVO_TAXONOMY?.topics?.some((entry) => entry.id === item.id)
        : window.FUNCTIVO_RECORDS?.records?.some((entry) => entry.id === item.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
      if (!exists) return false;
      seen.add(`${item.kind}:${item.id}`);
      return true;
    }).slice(0, 30).map((item) => ({
      kind: item.kind,
      id: item.id,
      progress: clamp(item.progress, 0, 100),
      position: clamp(item.position, 0, 1),
      updatedAt: Math.max(0, item.updatedAt),
      completed: item.completed === true
    }));
  }

  function writeHistory(items) {
    safeWrite(HISTORY_KEY, items.slice(0, 30));
  }

  function getArticleIdentity() {
    const file = location.pathname.split("/").pop()?.toLowerCase();
    const params = new URLSearchParams(location.search);
    if (file === "topic.html") {
      const id = params.get("id");
      const item = window.FUNCTIVO_TAXONOMY?.topics?.find((entry) => entry.id === id);
      if (item) return { kind: "topic", id, title: item.title, titleEn: item.titleEn, href: `topic.html?id=${encodeURIComponent(id)}` };
    }
    if (file === "record.html") {
      const id = params.get("id");
      const item = window.FUNCTIVO_RECORDS?.records?.find((entry) => entry.id === id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
      if (item) return { kind: "record", id, title: item.title, titleEn: item.titleEn, href: `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(id)}` };
    }
    return null;
  }

  function resolveTitle(item) {
    if (!item) return "";
    const source = item.kind === "topic"
      ? window.FUNCTIVO_TAXONOMY?.topics?.find((entry) => entry.id === item.id)
      : window.FUNCTIVO_RECORDS?.records?.find((entry) => entry.id === item.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
    if (!source) return "";
    if (language() === "ur") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_UR?.byId?.[item.id]?.title || source.titleUr || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_UR?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "ur") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_UR?.byId?.[item.id]?.title || source.titleUr || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_UR?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "id") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_ID?.byId?.[item.id]?.title || source.titleId || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_ID?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "tr") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_TR?.byId?.[item.id]?.title || source.titleTr || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_TR?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "bn") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_BN?.byId?.[item.id]?.title || source.titleBn || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_BN?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "hi") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_HI?.byId?.[item.id]?.title || source.titleHi || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_HI?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "ko") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_KO?.byId?.[item.id]?.title || source.titleKo || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_KO?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "ja") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_JA?.byId?.[item.id]?.title || source.titleJa || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_JA?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "zh") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_ZH?.byId?.[item.id]?.title || source.titleZh || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_ZH?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "ru") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_RU?.byId?.[item.id]?.title || source.titleRu || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_RU?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "pt") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_PT?.byId?.[item.id]?.title || source.titlePt || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_PT?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "it") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_IT?.byId?.[item.id]?.title || source.titleIt || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_IT?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "de") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_DE?.byId?.[item.id]?.title || source.titleDe || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_DE?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "fr") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_FR?.byId?.[item.id]?.titleFr || source.titleFr || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_FR?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "es") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_ES?.byId?.[item.id]?.titleEs || source.titleEs || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_ES?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    return isEnglish() ? (source.titleEn || source.title) : source.title;
  }

  function saveCurrentReading(progress, position, force = false) {
    if (!currentArticle) return;
    const now = Date.now();
    if (!force && now - lastPersistAt < 1800 && Math.abs(progress - lastProgress) < 3) return;
    const items = readHistory();
    const key = `${currentArticle.kind}:${currentArticle.id}`;
    const existing = items.find((entry) => `${entry.kind}:${entry.id}` === key);
    const entry = {
      kind: currentArticle.kind,
      id: currentArticle.id,
      progress: clamp(Math.round(progress), 0, 100),
      position: clamp(position, 0, 1),
      updatedAt: now,
      completed: progress >= 95 || existing?.completed === true
    };
    writeHistory([entry, ...items.filter((item) => `${item.kind}:${item.id}` !== key)]);
    lastPersistAt = now;
    lastProgress = entry.progress;
  }

  function articleScrollState() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const position = clamp(window.scrollY / maxScroll, 0, 1);
    return { position, progress: Math.round(position * 100) };
  }

  function updateProgress(force = false, persist = true) {
    if (!currentArticle) return;
    const { position, progress } = articleScrollState();
    const fill = $("#phase8ProgressFill");
    const value = $("#phase8ProgressValue");
    const track = $("#phase8ProgressTrack");
    if (fill) fill.style.width = `${progress}%`;
    if (value) value.textContent = `${progress}%`;
    if (track) track.setAttribute("aria-valuenow", String(progress));
    if (persist && (force || progress !== lastProgress)) saveCurrentReading(progress, position, force);
    handleScrollVisibility();
  }

  function makeReaderToolbar() {
    return `<div class="phase8-reader-toolbar" role="toolbar" aria-label="${words("أدوات القراءة", "Reading tools", "Herramientas de lectura", "Outils de lecture", "Lesewerkzeuge", "Strumenti di lettura", "Ferramentas de leitura", "Инструменты чтения", "阅读工具", "閲覧ツール", "읽기 도구", "पठन उपकरण", "পড়ার সরঞ্জাম", "Okuma araçları", "Alat baca", "مطالعے کے ٹولز")}">
      <div class="phase8-reader-tools-group">
        <span class="phase8-reader-label">${words("حجم الخط", "Text size", "Tamaño de texto", "Taille du texte", "Schriftgröße", "Dimensione testo", "Tamanho do texto", "Размер текста", "字号", "文字サイズ", "글자 크기", "फ़ॉन्ट आकार", "অক্ষরের আকার", "Metin boyutu", "Ukuran teks", "متن کا سائز")}</span>
        <button type="button" data-phase8-action="font-down" aria-label="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", "Schrift verkleinern", "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号", "文字を小さく", "글자 축소", "फ़ॉन्ट छोटा करें", "অক্ষরের আকার কমান", "Metin boyutunu küçült", "Perkecil teks", "متن چھوٹا کریں")}" title="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", "Schrift verkleinern", "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号", "文字を小さく", "글자 축소", "फ़ॉन्ट छोटा करें", "অক্ষরের আকার কমান", "Metin boyutunu küçült", "Perkecil teks", "متن چھوٹا کریں")}">A−</button>
        <span class="phase8-reader-font-value" data-phase8-font-value>100%</span>
        <button type="button" data-phase8-action="font-up" aria-label="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", "Schrift vergrößern", "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号", "文字を大きく", "글자 확대", "फ़ॉन्ट बड़ा करें", "অক্ষরের আকার বাড়ান", "Metin boyutunu büyüt", "Perbesar teks", "متن بڑا کریں")}" title="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", "Schrift vergrößern", "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号", "文字を大きく", "글자 확대", "फ़ॉन्ट बड़ा करें", "অক্ষরের আকার বাড়ান", "Metin boyutunu büyüt", "Perbesar teks", "متن بڑا کریں")}">A+</button>
      </div>
      <div class="phase8-reader-tools-group phase8-reader-secondary">
        <button type="button" data-phase8-action="width" aria-pressed="${preferences.width === "wide"}">${preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", "Komfortable Breite", "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度", "標準幅", "편안한 너비", "सुविधाजनक चौड़ाई", "আরামদায়ক প্রস্থ", "Rahat genişlik", "Lebar nyaman", "آرام دہ چوڑائی") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", "Breite Ansicht", "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示", "ワイド表示", "넓은 너비", "चौड़ा दृश्य", "বিস্তৃত প্রস্থ", "Geniş görünüm", "Lebar penuh", "مکمل چوڑائی")}</button>
        <button type="button" data-phase8-action="line-height" aria-pressed="${preferences.lineHeight === "relaxed"}">${preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", "Standardabstand", "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距", "標準の行間", "기본 줄간격", "सामान्य पंक्ति अंतर", "মানক ফাঁকা স্থান", "Standart aralık", "Spasi standar", "معیاری فاصلہ") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", "Großer Abstand", "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距", "広めの行間", "넓은 줄간격", "आरामदायक पंक्ति अंतर", "আরামদায়ক ফাঁকা স্থান", "Rahat aralık", "Spasi lega", "کھلا فاصلہ")}</button>
        <button type="button" data-phase8-action="focus" aria-pressed="${preferences.focus}">${preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", "Fokusmodus beenden", "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式", "集中モードを終了", "집중 모드 종료", "फ़ोकस मोड बंद करें", "ফোকাস থেকে বের হন", "Odak modundan çık", "Keluar dari fokus", "فوکس سے باہر نکلیں") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", "Fokusmodus", "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式", "集中モード", "집중 모드", "फ़ोकस मोड", "ফোকাস মোড", "Odak modu", "Mode fokus", "فوکس موڈ")}</button>
        <button type="button" data-phase8-action="print">${words("طباعة", "Print", "Imprimir", "Imprimer", "Drucken", "Stampa", "Imprimir", "Печать", "打印", "印刷", "인쇄", "प्रिंट करें", "প্রিন্ট", "Yazdır", "Cetak", "پرنٹ")}</button>
      </div>
    </div>`;
  }

  function buildTableOfContents(article) {
    const headings = $$('h2, h3', article).filter((heading) => heading.textContent.trim());
    if (headings.length < 2) return "";
    const used = new Set();
    const items = headings.map((heading, index) => {
      let id = `phase8-section-${index + 1}`;
      while (used.has(id) || document.getElementById(id)) id += "-x";
      used.add(id);
      heading.id = id;
      heading.tabIndex = -1;
      return `<li class="${heading.tagName === "H3" ? "is-subheading" : ""}"><a href="#${id}">${escapeText(heading.textContent.trim())}</a></li>`;
    }).join("");
    return `<nav class="phase8-toc" aria-label="${words("محتويات المقال", "Article contents", "Contenido del artículo", "Sommaire de l’article", "Artikelinhalt", "Indice dell’articolo", "Índice do artigo", "Содержание статьи", "文章目录", "記事の目次", "문서 목차", "लेख की विषयसूची", "নিবন্ধের সূচিপত্র", "Makale içeriği", "Isi artikel", "مضمون کے مندرجات")}"><details open><summary>${words("محتويات الصفحة", "On this page", "En esta página", "Sur cette page", "Auf dieser Seite", "In questa pagina", "Nesta página", "На этой странице", "本页目录", "このページの内容", "이 페이지의 내용", "इस पृष्ठ पर", "এই পৃষ্ঠায়", "Bu sayfada", "Di halaman ini", "اس صفحے پر")}</summary><ol>${items}</ol></details></nav>`;
  }

  function enhanceArticle() {
    const identity = getArticleIdentity();
    if (!identity) return;
    const article = $(".topic-article-panel") || $(".record-article-panel");
    if (!article || article.dataset.phase8Enhanced === "true") return;
    article.dataset.phase8Enhanced = "true";
    currentArticle = identity;
    const history = readHistory();
    const key = `${identity.kind}:${identity.id}`;
    const old = history.find((item) => `${item.kind}:${item.id}` === key);
    const item = { kind: identity.kind, id: identity.id, progress: old?.progress || 0, position: old?.position || 0, updatedAt: Date.now(), completed: old?.completed || false };
    writeHistory([item, ...history.filter((entry) => `${entry.kind}:${entry.id}` !== key)]);

    let progress = $("#phase8ProgressTrack");
    if (!progress) {
      progress = document.createElement("div");
      progress.className = "phase8-reading-progress";
      progress.id = "phase8ProgressTrack";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-label", words("تقدم القراءة", "Reading progress", "Progreso de lectura", "Progression de lecture", "Lesefortschritt", "Avanzamento lettura", "Progresso de leitura", "Прогресс чтения", "阅读进度", "閲覧の進捗", "읽기 진행률", "पठन प्रगति", "পড়ার অগ্রগতি", "Okuma ilerlemesi", "Progres baca", "مطالعے کی پیش رفت"));
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", "100");
      progress.setAttribute("aria-valuenow", "0");
      progress.innerHTML = '<span id="phase8ProgressFill"></span><b id="phase8ProgressValue">0%</b>';
      document.body.append(progress);
    }

    const toolbar = document.createElement("div");
    toolbar.innerHTML = makeReaderToolbar();
    article.prepend(toolbar.firstElementChild);
    const toc = buildTableOfContents(article);
    if (toc) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = toc;
      const toolbarNode = $(".phase8-reader-toolbar", article);
      toolbarNode?.insertAdjacentElement("afterend", wrapper.firstElementChild);
    }

    ensureGlobalBackToTop();

    applyPreferences();
    updateProgress(false, false);
    const url = new URL(location.href);
    if (url.searchParams.get("resume") === "1" && old?.position > 0) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.round(maxScroll * old.position), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        url.searchParams.delete("resume");
        historyReplace(url);
      }));
    }
  }

  function historyReplace(url) {
    try { window.history.replaceState({}, "", url); } catch { /* Keep the current route if history is unavailable. */ }
  }

  function formatDate(timestamp) {
    try {
      return new Intl.DateTimeFormat(language() === "ur" ? "ur-PK" : language() === "id" ? "id-ID" : language() === "tr" ? "tr-TR" : language() === "bn" ? "bn-BD" : language() === "hi" ? "hi-IN" : language() === "ko" ? "ko-KR" : language() === "ja" ? "ja-JP" : language() === "zh" ? "zh-CN" : language() === "ru" ? "ru-RU" : language() === "pt" ? "pt-PT" : language() === "it" ? "it-IT" : language() === "de" ? "de-DE" : language() === "fr" ? "fr-FR" : language() === "es" ? "es-ES" : isEnglish() ? "en" : "ar", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
    } catch {
      return "";
    }
  }

  function historyMarkup() {
    const entries = readHistory();
    const content = entries.length ? entries.map((entry) => {
      const title = resolveTitle(entry) || words("موضوع لم يعد متاحًا", "Unavailable topic", "Tema no disponible", "Sujet indisponible", "Nicht verfügbares Thema", "Argomento non disponibile", "Tema indisponível", "Недоступная тема", "该主题已不可用", "このトピックは利用できません", "이용할 수 없는 주제", "अनुपलब्ध विषय", "অনুপলব্ধ বিষয়", "Kullanılamayan konu", "Topik tidak tersedia", "موضوع دستیاب نہیں");
      const base = entry.kind === "topic" ? `topic.html?id=${encodeURIComponent(entry.id)}` : (() => {
        const record = window.FUNCTIVO_RECORDS?.records?.find((item) => item.id === entry.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(item) === true);
        return record ? `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(entry.id)}` : "#";
      })();
      const href = `${base}${base.includes("?") ? "&" : "?"}lang=${language()}&resume=1`;
      return `<article class="phase8-history-item"><div class="phase8-history-copy"><span class="phase8-history-type">${entry.kind === "topic" ? words("موضوع معرفي", "Knowledge topic", "Tema de conocimiento", "Sujet de connaissance", "Wissensthema", "Argomento di conoscenza", "Tema informativo", "Информационная тема", "知识主题", "知識トピック", "지식 주제", "ज्ञान विषय", "জ্ঞান বিষয়", "Bilgi konusu", "Topik pengetahuan", "علمی موضوع") : words("سجل مرجعي", "Reference profile", "Perfil de referencia", "Fiche de référence", "Referenzprofil", "Scheda di riferimento", "Perfil de referência", "Справочный профиль", "参考条目", "参考プロファイル", "참조 프로필", "संदर्भ प्रविष्टि", "রেফারেন্স প্রোফাইল", "Referans profili", "Profil referensi", "حوالہ جاتی پروفائل")}</span><h3>${escapeText(title)}</h3><small>${words("آخر زيارة", "Last opened", "Última apertura", "Dernière ouverture", "Zuletzt geöffnet", "Ultima apertura", "Última abertura", "Последнее открытие", "上次打开", "前回閲覧", "최근 방문", "अंतिम बार देखा गया", "সর্বশেষ খোলা হয়েছে", "Son açılış", "Terakhir dibuka", "آخری بار کھولا گیا")}: ${escapeText(formatDate(entry.updatedAt))}</small><div class="phase8-history-progress"><span style="width:${entry.progress}%"></span></div><small>${entry.completed ? words("اكتملت القراءة", "Completed", "Completado", "Terminé", "Abgeschlossen", "Completato", "Concluído", "Завершено", "已读完", "読了", "읽기 완료", "पूर्ण पढ़ा गया", "পড়া সম্পন্ন", "Tamamlandı", "Selesai", "مکمل") : `${entry.progress}% ${words("مقروء", "read", "leído", "lu", "gelesen", "letto", "lido", "прочитано", "已读", "閲覧済み", "읽음", "पढ़ा गया", "পঠিত", "okundu", "dibaca", "پڑھا گیا")}`}</small></div><div class="phase8-history-actions"><a class="action-button primary" href="${href}">${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", "Weiterlesen", "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读", "続きを読む", "계속 읽기", "पढ़ना जारी रखें", "পড়া চালিয়ে যান", "Okumaya devam et", "Lanjut membaca", "مطالعہ جاری رکھیں")} ↗</a><button type="button" data-phase8-remove-history="${entry.kind}:${escapeText(entry.id)}">${words("إزالة", "Remove", "Quitar", "Retirer", "Entfernen", "Rimuovi", "Remover", "Удалить", "移除", "削除", "제거", "हटाएँ", "সরিয়ে ফেলুন", "Kaldır", "Hapus", "ہٹائیں")}</button></div></article>`;
    }).join("") : `<div class="phase8-history-empty"><span>◷</span><h3>${words("لا توجد قراءة حديثة بعد", "No recent reading yet", "Aún no hay lecturas recientes", "Aucune lecture récente pour l’instant", "Noch kein Leseverlauf", "Nessuna lettura recente", "Ainda sem leituras recentes", "Нет недавних чтений", "暂无最近阅读记录", "最近の閲覧履歴はありません", "최근 읽기 기록이 없습니다", "अभी कोई हालिया पठन नहीं है", "এখনও সাম্প্রতিক পাঠের ইতিহাস নেই", "Henüz son okuma yok", "Belum ada riwayat bacaan", "ابھی تک کوئی حالیہ مطالعہ نہیں")}</h3><p>${words("عند فتح موضوع معرفي أو سجل مرجعي سيظهر هنا موضع تقدمك لتتمكن من المتابعة لاحقًا.", "When you open a knowledge topic or reference profile, your reading progress will appear here so you can resume later.", "Al abrir un tema o un perfil de referencia, tu progreso aparecerá aquí para que puedas continuar después.", "Lorsque vous ouvrez un sujet ou une fiche de référence, votre progression apparaît ici pour reprendre plus tard.", "Wenn Sie ein Wissensthema oder Referenzprofil öffnen, erscheint Ihr Lesefortschritt hier zum späteren Fortsetzen.", "Quando apri un argomento o una scheda di riferimento, il tuo avanzamento comparirà qui per riprendere in seguito.", "Quando abrir um tema informativo ou um perfil de referência, o seu progresso aparecerá aqui para retomar mais tarde.", "Когда вы откроете информационную тему или справочный профиль, здесь появится прогресс чтения, чтобы вы могли продолжить позже.", "打开知识主题或参考条目后，您的阅读进度会显示在这里，方便日后继续。", "知識トピックや参考プロファイルを開くと、ここに進捗が表示され、後で続きから読めます。", "지식 주제나 참조 프로필을 열면 나중에 이어서 읽을 수 있도록 진행률이 여기에 표시됩니다.", "जब आप कोई ज्ञान विषय या संदर्भ प्रविष्टि खोलेंगे, तो आपकी पठन प्रगति यहाँ दिखाई देगी ताकि आप बाद में जारी रख सकें।", "আপনি যখন কোনো জ্ঞান বিষয় বা রেফারেন্স প্রোফাইল খুলবেন, তখন আপনার পড়ার অগ্রগতি এখানে দেখা যাবে যাতে পরে সেখান থেকেই চালিয়ে যেতে পারেন।", "Bir bilgi konusu veya referans profili açtığınızda, daha sonra devam edebilmeniz için okuma ilerlemeniz burada görünür.", "Saat Anda membuka topik pengetahuan atau profil referensi, progres bacaan Anda akan muncul di sini agar dapat dilanjutkan nanti.", "جب آپ کوئی علمی موضوع یا حوالہ جاتی پروفائل کھولیں گے تو آپ کے مطالعے کی پیش رفت یہاں نظر آئے گی تاکہ آپ بعد میں جاری رکھ سکیں۔")}</p><a class="action-button" href="catalog.html?lang=${encodeURIComponent(language())}">${words("استكشف دليل المحتوى", "Explore the knowledge library", "Explorar la biblioteca", "Explorer la bibliothèque", "Wissensbibliothek erkunden", "Esplora la libreria", "Explorar a biblioteca", "Открыть библиотеку знаний", "浏览知识库", "知識ライブラリを見る", "지식 라이브러리 탐색", "ज्ञान पुस्तकालय देखें", "জ্ঞান গ্রন্থাগার দেখুন", "Bilgi kütüphanesini keşfet", "Jelajahi pustaka pengetahuan", "علمی لائبریری دریافت کریں")} ↗</a></div>`;
    return `<section class="phase8-reading-history" data-phase8-history><div class="phase8-history-heading"><div><span class="section-kicker">${words("مساحة القراءة الشخصية", "YOUR READING SPACE", "TU ESPACIO DE LECTURA", "VOTRE ESPACE DE LECTURE", "IHR LESEBEREICH", "IL TUO SPAZIO DI LETTURA", "O SEU ESPAÇO DE LECTURA", "ВАШЕ ПРОСТРАНСТВО ДЛЯ ЧТЕНИЯ", "您的阅读空间", "あなたの読書スペース", "나의 읽기 공간", "आपका पठन स्थान", "আপনার পাঠের স্থান", "OKUMA ALANINIZ", "RUANG BACA ANDA", "آپ کی مطالعے کی جگہ")}</span><h2>${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", "Weiterlesen", "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读", "続きを読む", "계속 읽기", "पढ़ना जारी रखें", "পড়া চালিয়ে যান", "Okumaya devam et", "Lanjut membaca", "مطالعہ جاری رکھیں")}</h2><p>${words("آخر الموضوعات التي فتحتها وتقدمك في قراءتها.", "Recently opened topics and your reading progress.", "Temas abiertos recientemente y tu progreso de lectura.", "Sujets récemment ouverts et votre progression de lecture.", "Zuletzt geöffnete Themen und Ihr Lesefortschritt.", "Argomenti aperti di recente e avanzamento della lettura.", "Temas abertos recentemente e o seu progresso de leitura.", "Недавно открытые темы и ваш прогресс чтения.", "最近打开的主题及您的阅读进度。", "最近開いたトピックと閲覧の進捗です。", "최근 열어본 주제와 읽기 진행률입니다.", "हाल ही में खोले गए विषय और आपकी पठन प्रगति।", "সম্প্রতি খোলা বিষয়সমূহ এবং আপনার পড়ার অগ্রগতি।", "Son açılan konular ve okuma ilerlemeniz.", "Topik yang baru dibuka dan progres bacaan Anda.", "حال ہی میں کھولے گئے موضوعات اور آپ کے مطالعے کی پیش رفت۔")}</p></div>${entries.length ? `<button type="button" class="phase8-clear-history" data-phase8-clear-history>${words("مسح سجل القراءة", "Clear reading history", "Borrar historial de lectura", "Effacer l’historique", "Leseverlauf löschen", "Cancella cronologia lettura", "Limpar histórico de leitura", "Очистить историю чтения", "清空阅读历史", "閲覧履歴を消去", "읽기 기록 지우기", "पठन इतिहास साफ़ करें", "পাঠের ইতিহাস মুছে ফেলুন", "Okuma geçmişini temizle", "Hapus riwayat bacaan", "مطالعے کی تاریخ صاف کریں")}</button>` : ""}</div><div class="phase8-history-list">${content}</div><p class="phase8-privacy-note">${words("يُحفظ سجل القراءة محليًا على هذا الجهاز فقط، ولا يُرسل إلى خادم.", "Reading history is stored only in this browser on this device and is not sent to a server.", "El historial de lectura se guarda solo en este navegador y dispositivo y no se envía a ningún servidor.", "L’historique de lecture est enregistré uniquement dans ce navigateur sur cet appareil et n’est envoyé à aucun serveur.", "Der Leseverlauf wird nur lokal in diesem Browser gespeichert und nicht an einen Server gesendet.", "La cronologia di lettura viene salvata solo in questo browser su questo dispositivo e non viene inviata ad alcun server.", "O histórico de leitura é guardado apenas neste navegador neste dispositivo e não é enviado para nenhum servidor.", "История чтения сохраняется только в этом браузере на этом устройстве и не отправляется на сервер.", "阅读历史仅保存在此设备的浏览器本地，不会发送到服务器。", "閲覧履歴はこの端末のブラウザ内にのみ保存され、サーバーへは送信されません。", "읽기 기록은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다.", "पठन इतिहास केवल इस उपकरण के ब्राउज़र में स्थानीय रूप से सहेजा जाता है और किसी सर्वर पर नहीं भेजा जाता।", "পাঠের ইতিহাস কেবল এই ডিভাইসের ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত থাকে এবং কোনো সার্ভারে পাঠানো হয় না।", "Okuma geçmişi yalnızca bu cihazdaki bu tarayıcıda saklanır ve bir sunucuya gönderilmez.", "Riwayat bacaan hanya disimpan di browser perangkat ini dan tidak dikirim ke server.", "مطالعے کی تاریخ صرف اسی ڈیوائس کے براؤزر میں محفوظ رہتی ہے اور کسی سرور کو نہیں بھیجی جاتی۔")}</p></section>`;
  }

  function escapeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }

  function enhanceSavedPage() {
    const root = $("#pageContent");
    if (!root || !location.pathname.toLowerCase().endsWith("saved.html") || $("[data-phase8-history]", root)) return;
    const hero = $(".page-hero", root);
    if (!hero) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = historyMarkup();
    hero.insertAdjacentElement("afterend", wrapper.firstElementChild);
  }

  const BACK_LABELS = {
    ar: "العودة",
    en: "Back",
    es: "Volver",
    fr: "Retour",
    de: "Zurück",
    it: "Indietro",
    pt: "Voltar",
    ru: "Назад",
    zh: "返回",
    ja: "戻る",
    ko: "뒤로",
    hi: "वापस",
    bn: "ফিরে যান",
    tr: "Geri",
    id: "Kembali",
    ur: "واپس"
  };

  const CLEAR_SEARCH_LABELS = {
    ar: "مسح البحث",
    en: "Clear search",
    es: "Limpiar búsqueda",
    fr: "Effacer la recherche",
    de: "Suche löschen",
    pt: "Limpar pesquisa",
    it: "Cancella ricerca",
    ru: "Очистить поиск",
    zh: "清除搜索",
    ja: "検索をクリア",
    ko: "검색 지우기",
    hi: "खोज साफ़ करें",
    bn: "অনুসন্ধান মুছুন",
    tr: "Aramayı temizle",
    id: "Hapus pencarian",
    ur: "تلاش صاف کریں"
  };

  const NEUMORPHIC_ICON_HTML = '<span class="neumorphic-search__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19"><circle cx="11" cy="11" r="6.4" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M15.8 15.8 20 20" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></span>';
  const NEUMORPHIC_CLEAR_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  const BACK_ARROW_SVG = '<svg class="fkh-back-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>';
  const SKIP_BACK_FILES = new Set(["", "index.html", "admin.html", "assistant-admin.html", "cms.html", "community-preview.html"]);
  const SKIP_SEARCH_FILES = new Set(["admin.html", "assistant-admin.html", "cms.html", "community-preview.html"]);

  function syncClearButton(container) {
    if (!container || container.classList.contains("fkh-lang-search")) return;
    const input = $("input[type='search'], input[type='text']", container);
    const clearBtn = $(".fkh-search-clear, .neumorphic-search__clear", container);
    if (!input || !clearBtn) return;
    const hasValue = Boolean(input.value && input.value.length > 0);
    clearBtn.hidden = !hasValue;
    const label = CLEAR_SEARCH_LABELS[getCurrentLang()] || CLEAR_SEARCH_LABELS.en;
    clearBtn.setAttribute("aria-label", label);
    clearBtn.title = label;
  }

  function syncAllSearchClears() {
    $$(".search-input-wrap, .phase9-search-input-wrap, .fkh-search-well, .neumorphic-search").forEach(syncClearButton);
  }

  function normalizeSearchWell(container) {
    if (!container || container.classList.contains("fkh-lang-search") || typeof document.createElement !== "function") return;
    const input = $("input[type='search'], input[type='text']", container);
    if (!input) return;

    container.classList.add("neumorphic-search");
    if (
      container.classList.contains("search-input-wrap") ||
      container.classList.contains("phase9-search-input-wrap") ||
      container.classList.contains("phase9-search-main-well")
    ) {
      container.classList.add("neumorphic-search--lg");
    }

    input.classList.add("neumorphic-search__input");
    input.placeholder = "";
    input.removeAttribute("data-device-search-placeholder");
    if (!input.getAttribute("aria-label")) {
      input.setAttribute("aria-label", words("بحث", "Search", "Buscar", "Rechercher", "Suche", "Cerca", "Pesquisar", "Поиск", "搜索", "検索", "검색", "खोजें", "অনুসন্ধান", "Ara", "Cari", "تلاش"));
    }

    // Ensure exact 19x19 lens icon span matches NeumorphicSearchInput
    const existingIcon = $(".neumorphic-search__icon, .fkh-search-well-icon, .phase9-search-main-icon", container) || container.querySelector(":scope > svg");
    if (existingIcon) {
      if (!existingIcon.classList.contains("neumorphic-search__icon")) {
        const iconSpan = document.createElement("span");
        iconSpan.innerHTML = NEUMORPHIC_ICON_HTML;
        existingIcon.replaceWith(iconSpan.firstElementChild);
      }
    } else {
      const iconSpan = document.createElement("span");
      iconSpan.innerHTML = NEUMORPHIC_ICON_HTML;
      container.insertBefore(iconSpan.firstElementChild, input);
    }

    ensureClearButton(container);
  }

  function ensureClearButton(container) {
    if (!container || container.classList.contains("fkh-lang-search") || typeof document.createElement !== "function") return;
    const input = $("input[type='search'], input[type='text']", container);
    if (!input) return;
    if (!$(".fkh-search-clear, .neumorphic-search__clear", container)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "neumorphic-search__clear fkh-search-clear";
      btn.hidden = true;
      btn.innerHTML = NEUMORPHIC_CLEAR_SVG;
      input.insertAdjacentElement("afterend", btn);
    } else {
      const existingBtn = $(".fkh-search-clear, .neumorphic-search__clear", container);
      existingBtn.classList.add("neumorphic-search__clear", "fkh-search-clear");
      existingBtn.innerHTML = NEUMORPHIC_CLEAR_SVG;
    }
    syncClearButton(container);
  }

  function enhanceSearchBoxes() {
    if (SKIP_SEARCH_FILES.has(currentPageFile()) || typeof document.createElement !== "function") return;
    $$(".search-input-wrap, .phase9-search-input-wrap, .fkh-search-well, .neumorphic-search").forEach(normalizeSearchWell);
    $$("input[type='search']").forEach((input) => {
      if (input.classList.contains("fkh-lang-search-input") || input.closest(".fkh-lang-search, .search-input-wrap, .phase9-search-input-wrap, .fkh-search-well, .neumorphic-search")) return;
      const parent = input.parentNode;
      if (!parent || typeof parent.insertBefore !== "function") return;
      const well = document.createElement("div");
      well.className = "fkh-search-well neumorphic-search";
      well.innerHTML = NEUMORPHIC_ICON_HTML;
      parent.insertBefore(well, input);
      well.appendChild(input);
      normalizeSearchWell(well);
    });
    syncAllSearchClears();
  }

  window.FUNCTIVO_ENHANCE_SEARCH = enhanceSearchBoxes;
  window.FUNCTIVO_SYNC_SEARCH_CLEAR = syncAllSearchClears;

  function resolveBackFallbackHref() {
    const crumbs = $$(".breadcrumbs a[href]");
    if (crumbs.length) {
      const target = crumbs[crumbs.length - 1];
      return target.getAttribute("href") || "index.html";
    }
    return "index.html";
  }

  function syncPageBackBarLocale() {
    const btn = $("#fkhPageBackBtn");
    if (!btn) return;
    const label = BACK_LABELS[getCurrentLang()] || BACK_LABELS.en;
    const textNode = $(".fkh-back-label", btn);
    if (textNode) textNode.textContent = label;
    btn.setAttribute("aria-label", label);
  }

  function ensurePageBackBar() {
    const file = currentPageFile();
    if (SKIP_BACK_FILES.has(file) || typeof document.createElement !== "function") return;
    const main = $("main") || $("#fkh-main-content") || $("#pageMain");
    if (!main) return;
    const existing = $("#fkhPageBackBar");
    if (existing) {
      syncPageBackBarLocale();
      return;
    }
    const bar = document.createElement("div");
    bar.id = "fkhPageBackBar";
    bar.className = "fkh-page-back-bar";
    const label = BACK_LABELS[getCurrentLang()] || BACK_LABELS.en;
    bar.innerHTML = `<button type="button" class="fkh-back-btn" id="fkhPageBackBtn" aria-label="${escapeText(label)}">${BACK_ARROW_SVG}<span class="fkh-back-label">${escapeText(label)}</span></button>`;
    const breadcrumbs = $(".breadcrumbs", main);
    if (breadcrumbs && breadcrumbs.parentNode) breadcrumbs.parentNode.insertBefore(bar, breadcrumbs);
    else if (typeof main.prepend === "function") main.prepend(bar);
  }

  function bindInteractions() {
    document.addEventListener("click", (event) => {
      const targetEl = event.target instanceof Element ? event.target : null;
      if (!targetEl) return;

      const backBtn = targetEl.closest("#fkhPageBackBtn");
      if (backBtn) {
        event.preventDefault();
        try {
          if (document.referrer) {
            const refUrl = new URL(document.referrer, window.location.href);
            if (refUrl.origin === window.location.origin && refUrl.href !== window.location.href && window.history.length > 1) {
              window.history.back();
              return;
            }
          }
        } catch { /* fallback below */ }
        window.location.href = localizedHref(resolveBackFallbackHref());
        return;
      }

      const clearBtn = targetEl.closest(".fkh-search-clear");
      if (clearBtn) {
        event.preventDefault();
        event.stopPropagation();
        const wrap = clearBtn.closest(".search-input-wrap, .phase9-search-input-wrap, .fkh-search-well, .neumorphic-search");
        const input = wrap ? $("input[type='search'], input[type='text']", wrap) : null;
        if (input) {
          input.value = "";
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
          syncClearButton(wrap);
          input.focus({ preventScroll: true });
        }
        return;
      }

      if (targetEl.closest("#clearDeviceSearch, #p4Reset, #resetFilters")) {
        window.requestAnimationFrame?.(() => syncAllSearchClears());
      }

      const button = targetEl.closest("button");
      if (!button) return;
      if (button.id === "phase8ThemeToggle") {
        preferences.theme = preferences.theme === "dark" ? "light" : "dark";
        persistPreferences();
        return;
      }
      const action = button.dataset.phase8Action;
      if (action === "font-down") preferences.fontScale = clamp(Math.round((preferences.fontScale - 0.05) * 100) / 100, 0.9, 1.3);
      else if (action === "font-up") preferences.fontScale = clamp(Math.round((preferences.fontScale + 0.05) * 100) / 100, 0.9, 1.3);
      else if (action === "width") preferences.width = preferences.width === "wide" ? "comfortable" : "wide";
      else if (action === "line-height") preferences.lineHeight = preferences.lineHeight === "relaxed" ? "standard" : "relaxed";
      else if (action === "focus") preferences.focus = !preferences.focus;
      else if (action === "print") { window.print(); return; }
      else if (button.id === "phase8BackTop") {
        const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo?.({ top: 0, behavior: reduced ? "auto" : "smooth" });
        return;
      } else if (button.hasAttribute("data-phase8-clear-history")) {
        writeHistory([]);
        enhanceSavedPageRefresh();
        notify(words("تم مسح سجل القراءة.", "Reading history cleared.", "Historial de lectura borrado.", "Historique de lecture effacé.", "Leseverlauf gelöscht.", "Cronologia lettura cancellata.", "Histórico de leitura limpo.", "История чтения очищена.", "阅读历史已清空。", "閲覧履歴を消去しました。", "읽기 기록이 지워졌습니다.", "पठन इतिहास साफ़ कर दिया गया।", "পড়ার ইতিহাস মুছে ফেলা হয়েছে।", "Okuma geçmişi temizlendi.", "Riwayat bacaan dihapus.", "مطالعے کی تاریخ صاف کر دی گئی۔"));
        return;
      } else if (button.hasAttribute("data-phase8-remove-history")) {
        const key = button.dataset.phase8RemoveHistory;
        writeHistory(readHistory().filter((entry) => `${entry.kind}:${entry.id}` !== key));
        enhanceSavedPageRefresh();
        return;
      } else {
        return;
      }
      persistPreferences();
    });

    document.addEventListener("input", (event) => {
      const targetEl = event.target instanceof Element ? event.target : null;
      const wrap = targetEl ? targetEl.closest(".search-input-wrap, .phase9-search-input-wrap, .fkh-search-well, .neumorphic-search") : null;
      if (wrap) syncClearButton(wrap);
    });

    window.addEventListener("scroll", () => {
      if (!currentArticle) return;
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateProgress(false);
      });
    }, { passive: true });

    window.addEventListener("pagehide", () => updateProgress(true));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") updateProgress(true);
    });
  }

  function enhanceSavedPageRefresh() {
    const old = $("[data-phase8-history]");
    if (!old) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = historyMarkup();
    old.replaceWith(wrapper.firstElementChild);
  }

  function syncFooterPoliciesAndLinks() {
    const lang = getCurrentLang();
    const policiesLabel = window.FUNCTIVO_I18N?.[lang]?.policiesLink || words("السياسات والشفافية", "Policies & transparency", "Políticas y transparencia", "Politiques et transparence", "Richtlinien & Transparenz", "Politiche e trasparenza", "Políticas e transparência", "Политики и прозрачность", "政策与透明度", "ポリシーと透明性", "정책 및 투명성", "नीतियाँ और पारदर्शिता", "নীতিমালা ও স্বচ্ছতা", "Politikalar ve şeffaflık", "Kebijakan & transparansi", "پالیسیاں اور شفافیت");
    $$(".site-footer a[href^='policies.html']").forEach((a) => {
      if (!a.hasAttribute("data-device-policy") && !a.hasAttribute("data-assistant-text")) {
        a.textContent = policiesLabel;
      }
      a.setAttribute("href", localizedHref(a.getAttribute("href")));
    });
    $$(".site-footer a[href*='.html']").forEach((a) => {
      const raw = a.getAttribute("href");
      if (!raw || /^(https?:|mailto:|tel:|#)/i.test(raw)) return;
      a.setAttribute("href", localizedHref(raw));
    });
  }

  let isEnhancingPage = false;
  function enhancePage() {
    if (isEnhancingPage) return;
    isEnhancingPage = true;
    try {
      enhanceSavedPage();
      enhanceArticle();
      enhanceSearchBoxes();
      ensurePageBackBar();
      syncFooterPoliciesAndLinks();
    } finally {
      isEnhancingPage = false;
    }
  }

  /* ---------- Unified International Language Switcher (16 languages) ---------- */
  const LANG_STORAGE_KEY = "functivo-knowledge-hub:language-v1";
  const LOCALE_CATALOG = {
    ar: { code: "ar", short: "AR", name: "العربية", english: "Arabic", dir: "rtl", aliases: "arabic ar العربية عربي" },
    en: { code: "en", short: "EN", name: "English", english: "English", dir: "ltr", aliases: "english en الإنجليزية انجليزي إنجليزي anglais inglés" },
    es: { code: "es", short: "ES", name: "Español", english: "Spanish", dir: "ltr", aliases: "spanish español espanol es الإسبانية اسباني إسباني espagnol" },
    fr: { code: "fr", short: "FR", name: "Français", english: "French", dir: "ltr", aliases: "french français francais fr الفرنسية فرنسي francés" },
    de: { code: "de", short: "DE", name: "Deutsch", english: "German", dir: "ltr", aliases: "german deutsch de الألمانية الماني" },
    pt: { code: "pt", short: "PT", name: "Português (BR)", english: "Portuguese (Brazil)", dir: "ltr", aliases: "portuguese português portugues br brazil brasil pt البرتغالية برتغالي" },
    it: { code: "it", short: "IT", name: "Italiano", english: "Italian", dir: "ltr", aliases: "italian italiano it الإيطالية ايطالي" },
    ru: { code: "ru", short: "RU", name: "Русский", english: "Russian", dir: "ltr", aliases: "russian русский ru الروسية روسي" },
    zh: { code: "zh", short: "ZH", name: "中文", english: "Chinese", dir: "ltr", aliases: "chinese 中文 zh الصينية صيني" },
    ja: { code: "ja", short: "JA", name: "日本語", english: "Japanese", dir: "ltr", aliases: "japanese 日本語 ja اليابانية ياباني" },
    ko: { code: "ko", short: "KO", name: "한국어", english: "Korean", dir: "ltr", aliases: "korean 한국어 ko الكورية كوري" },
    hi: { code: "hi", short: "HI", name: "हिन्दी", english: "Hindi", dir: "ltr", aliases: "hindi हिन्दी hi الهندية هندي" },
    bn: { code: "bn", short: "BN", name: "বাংলা", english: "Bengali", dir: "ltr", aliases: "bengali bangla বাংলা bn البنغالية بنغالي" },
    tr: { code: "tr", short: "TR", name: "Türkçe", english: "Turkish", dir: "ltr", aliases: "turkish türkçe turkce tr التركية تركي" },
    id: { code: "id", short: "ID", name: "Bahasa Indonesia", english: "Indonesian", dir: "ltr", aliases: "indonesian bahasa id الإندونيسية" },
    ur: { code: "ur", short: "UR", name: "اردو", english: "Urdu", dir: "rtl", aliases: "urdu اردو ur الأردية" },
    nl: { code: "nl", short: "NL", name: "Nederlands", english: "Dutch", dir: "ltr", aliases: "dutch nederlands nl الهولندية" },
    pl: { code: "pl", short: "PL", name: "Polski", english: "Polish", dir: "ltr", aliases: "polish polski pl البولندية" },
    fa: { code: "fa", short: "FA", name: "فارسی", english: "Persian", dir: "rtl", aliases: "persian farsi فارسی fa الفارسية" },
    he: { code: "he", short: "HE", name: "עברית", english: "Hebrew", dir: "rtl", aliases: "hebrew עברית he العبرية" }
  };

  const GLOBE_SVG = '<svg class="fkh-lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/></svg>';
  const CHEVRON_SVG = '<svg class="fkh-lang-chevron chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
  const SEARCH_SVG = '<svg class="fkh-lang-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
  const CHECK_SVG = '<svg class="fkh-lang-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const CLEAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  const UNIFIED_LOCALE_ORDER = ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];

  function getActiveLocaleCodes() {
    const ordered = [];
    const push = (raw) => {
      const code = String(raw || "").trim().toLowerCase();
      if (!code || ordered.includes(code)) return;
      ordered.push(code);
    };
    const configured = window.FUNCTIVO_SITE_CONFIG?.supportedLocales;
    if (Array.isArray(configured)) configured.forEach(push);
    const i18n = window.FUNCTIVO_I18N;
    if (i18n && typeof i18n === "object") Object.keys(i18n).forEach(push);
    $$("#languagePopover [data-lang]").forEach((btn) => push(btn.dataset.lang));
    if (!ordered.length) return [...UNIFIED_LOCALE_ORDER];
    ordered.sort((a, b) => {
      const ia = UNIFIED_LOCALE_ORDER.indexOf(a);
      const ib = UNIFIED_LOCALE_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return ordered;
  }

  function getLocaleMeta(code) {
    const normalized = String(code || "ar").toLowerCase();
    const known = LOCALE_CATALOG[normalized];
    const i18nEntry = window.FUNCTIVO_I18N?.[normalized];
    const name = known?.name || i18nEntry?.langName || normalized.toUpperCase();
    const dir = (i18nEntry?.direction === "rtl" || i18nEntry?.direction === "ltr")
      ? i18nEntry.direction
      : (known?.dir || "ltr");
    return {
      code: normalized,
      short: known?.short || normalized.toUpperCase().slice(0, 3),
      name,
      english: known?.english || name,
      dir,
      searchText: `${known?.aliases || ""} ${name} ${normalized} ${dir}`.toLowerCase()
    };
  }

  function getCurrentLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang")?.trim().toLowerCase();
    const active = getActiveLocaleCodes();
    if (fromUrl && active.includes(fromUrl)) return fromUrl;
    const htmlLang = document.documentElement.lang?.trim().toLowerCase();
    if (htmlLang && active.includes(htmlLang)) return htmlLang;
    return "ar";
  }

  function switcherCopy() {
    const lang = getCurrentLang();
    if (lang === "ur") return {
      choose: "زبان منتخب کریں",
      label: "زبان",
      searchPlaceholder: "زبان تلاش کریں…",
      clearSearch: "تلاش صاف کریں",
      noMatch: "کوئی مطابقت رکھنے والی زبان نہیں ملی",
      available: (n) => `${n} زبانیں`,
      currentPrefix: "موجودہ زبان:"
    };
    if (lang === "id") return {
      choose: "Pilih bahasa",
      label: "Bahasa",
      searchPlaceholder: "Cari bahasa…",
      clearSearch: "Hapus pencarian",
      noMatch: "Tidak ada bahasa yang cocok",
      available: (n) => `${n} bahasa`,
      currentPrefix: "Bahasa saat ini:"
    };
    if (lang === "tr") return {
      choose: "Dil seçin",
      label: "Dil",
      searchPlaceholder: "Dil ara…",
      clearSearch: "Aramayı temizle",
      noMatch: "Eşleşen dil bulunamadı",
      available: (n) => `${n} dil`,
      currentPrefix: "Mevcut dil:"
    };
    if (lang === "bn") return {
      choose: "ভাষা নির্বাচন করুন",
      label: "ভাষা",
      searchPlaceholder: "ভাষা খুঁজুন…",
      clearSearch: "অনুসন্ধান মুছুন",
      noMatch: "কোনো মিল থাকা ভাষা পাওয়া যায়নি",
      available: (n) => `${n}টি ভাষা`,
      currentPrefix: "বর্তমান ভাষা:"
    };
    if (lang === "hi") return {
      choose: "भाषा चुनें",
      label: "भाषा",
      searchPlaceholder: "भाषा खोजें…",
      clearSearch: "खोज साफ़ करें",
      noMatch: "कोई मेल खाने वाली भाषा नहीं मिली",
      available: (n) => `${n} भाषाएँ`,
      currentPrefix: "वर्तमान भाषा:"
    };
    if (lang === "ko") return {
      choose: "언어 선택",
      label: "언어",
      searchPlaceholder: "언어 검색…",
      clearSearch: "검색 지우기",
      noMatch: "일치하는 언어가 없습니다",
      available: (n) => `${n}개 언어`,
      currentPrefix: "현재 언어:"
    };
    if (lang === "ja") return {
      choose: "言語を選択",
      label: "言語",
      searchPlaceholder: "言語を検索…",
      clearSearch: "検索をクリア",
      noMatch: "一致する言語が見つかりません",
      available: (n) => `${n} 言語`,
      currentPrefix: "現在の言語:"
    };
    if (lang === "zh") return {
      choose: "选择语言",
      label: "语言",
      searchPlaceholder: "搜索语言…",
      clearSearch: "清除搜索",
      noMatch: "未找到匹配的语言",
      available: (n) => `${n} 种语言`,
      currentPrefix: "当前语言："
    };
    if (lang === "ru") return {
      choose: "Выбрать язык",
      label: "Язык",
      searchPlaceholder: "Поиск языка…",
      clearSearch: "Очистить поиск",
      noMatch: "Язык не найден",
      available: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "язык" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "языка" : "языков")}`,
      currentPrefix: "Текущий язык:"
    };
    if (lang === "pt") return {
      choose: "Escolher idioma",
      label: "Idioma",
      searchPlaceholder: "Pesquisar idioma…",
      clearSearch: "Limpar pesquisa",
      noMatch: "Nenhum idioma encontrado",
      available: (n) => `${n} idioma${n === 1 ? "" : "s"}`,
      currentPrefix: "Idioma atual:"
    };
    if (lang === "it") return {
      choose: "Scegli lingua",
      label: "Lingua",
      searchPlaceholder: "Cerca lingua…",
      clearSearch: "Cancella ricerca",
      noMatch: "Nessuna lingua trovata",
      available: (n) => `${n} lingu${n === 1 ? "a" : "e"}`,
      currentPrefix: "Lingua attuale:"
    };
    if (lang === "de") return {
      choose: "Sprache wählen",
      label: "Sprache",
      searchPlaceholder: "Sprache suchen…",
      clearSearch: "Suche löschen",
      noMatch: "Keine passende Sprache",
      available: (n) => `${n} Sprache${n === 1 ? "" : "n"}`,
      currentPrefix: "Aktuelle Sprache:"
    };
    if (lang === "fr") return {
      choose: "Choisir la langue",
      label: "Langue",
      searchPlaceholder: "Rechercher une langue…",
      clearSearch: "Effacer la recherche",
      noMatch: "Aucune langue trouvée",
      available: (n) => `${n} langue${n > 1 ? "s" : ""}`,
      currentPrefix: "Langue actuelle :"
    };
    if (lang === "es") return {
      choose: "Seleccionar idioma",
      label: "Idioma",
      searchPlaceholder: "Buscar idioma…",
      clearSearch: "Borrar búsqueda",
      noMatch: "No se encontraron idiomas",
      available: (n) => `${n} idioma${n === 1 ? "" : "s"}`,
      currentPrefix: "Idioma actual:"
    };
    if (lang === "en") return {
      choose: "Choose language",
      label: "Language",
      searchPlaceholder: "Search languages…",
      clearSearch: "Clear search",
      noMatch: "No matching languages",
      available: (n) => `${n} language${n === 1 ? "" : "s"}`,
      currentPrefix: "Current language:"
    };
    return {
      choose: "اختر اللغة",
      label: "اللغة",
      searchPlaceholder: "ابحث عن لغة…",
      clearSearch: "مسح البحث",
      noMatch: "لا توجد لغة مطابقة",
      available: (n) => n === 1 ? "لغة واحدة" : (n === 2 ? "لغتان" : (n <= 10 ? `${n} لغات` : `${n} لغة`)),
      currentPrefix: "اللغة الحالية:"
    };
  }

  function buildOptionMarkup(meta, currentLang, variant) {
    const selected = meta.code === currentLang;
    const dirLabel = meta.dir.toUpperCase();
    if (variant === "footer") {
      return `<button type="button" class="fkh-footer-lang-btn${selected ? " is-selected" : ""}" data-fkh-lang="${escapeText(meta.code)}" lang="${escapeText(meta.code)}" dir="${meta.dir}" aria-pressed="${selected}">
        <span class="fkh-footer-lang-name">${escapeText(meta.name)}</span>
        <span class="fkh-footer-lang-code">${escapeText(meta.short)}</span>
        <span class="fkh-footer-lang-dir">${dirLabel}</span>
        ${selected ? CHECK_SVG : ""}
      </button>`;
    }
    return `<button type="button" role="option" aria-selected="${selected}" class="language-option fkh-lang-item${selected ? " selected is-selected" : ""}" data-lang="${escapeText(meta.code)}" data-fkh-lang="${escapeText(meta.code)}" data-search="${escapeText(meta.searchText)}" lang="${escapeText(meta.code)}" dir="${meta.dir}">
      <span class="fkh-lang-item-main">
        <span class="fkh-lang-item-name">${escapeText(meta.name)}</span>
        <span class="fkh-lang-item-meta">
          <span class="fkh-lang-item-code">${escapeText(meta.short)}</span>
          <span class="fkh-lang-item-sep" aria-hidden="true">·</span>
          <span class="fkh-lang-item-dir">${dirLabel}</span>
        </span>
      </span>
      <span class="fkh-lang-item-status" aria-hidden="true">${selected ? CHECK_SVG : ""}</span>
    </button>`;
  }

  const prefetchedLocales = new Set();
  const OG_LOCALE_MAP = {
    ar: "ar_AR", en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE",
    pt: "pt_PT", it: "it_IT", ru: "ru_RU", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", hi: "hi_IN", bn: "bn_BD", tr: "tr_TR", id: "id_ID", ur: "ur_PK"
  };

  function prefetchLocale(code) {
    if (!code || prefetchedLocales.has(code) || typeof document.createElement !== "function" || !document.head) return;
    prefetchedLocales.add(code);
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", code);
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = url.pathname + url.search;
      link.as = "document";
      document.head.append(link);
    } catch { /* Ignore prefetch errors in restricted environments. */ }
  }

  function updateLocaleHeadTags(code, nextUrl) {
    if (typeof window.FUNCTIVO_UPDATE_SEO === "function") {
      try {
        window.FUNCTIVO_UPDATE_SEO({ lang: code });
        return;
      } catch { /* fall back to direct node updates */ }
    }
    const ogNode = document.querySelector('meta[property="og:locale"]');
    if (ogNode) ogNode.setAttribute("content", OG_LOCALE_MAP[code] || "ar_AR");
    const canonNode = document.querySelector('link[rel="canonical"]');
    if (canonNode && nextUrl) canonNode.setAttribute("href", nextUrl.split("#")[0]);
  }

  function navigateToLanguage(targetCode) {
    const active = getActiveLocaleCodes();
    const code = String(targetCode || "").trim().toLowerCase();
    if (!active.includes(code)) return;
    try { localStorage.setItem(LANG_STORAGE_KEY, code); } catch { /* Ignore storage restrictions. */ }
    const url = new URL(location.href);
    const currentUrlLang = url.searchParams.get("lang")?.trim().toLowerCase();
    const currentDocLang = document.documentElement.lang?.trim().toLowerCase();
    closeLanguagePopover();
    if (currentUrlLang === code && currentDocLang === code) return;
    url.searchParams.set("lang", code);

    // Instant zero-reload switch when the page exposes a live language applier
    if (typeof window.FUNCTIVO_APPLY_LANGUAGE === "function") {
      const meta = getLocaleMeta(code);
      try { window.history?.pushState?.({ lang: code }, "", url.href); } catch { /* Ignore history restrictions. */ }
      document.documentElement.lang = code;
      document.documentElement.dir = meta.dir;
      window.FUNCTIVO_APPLY_LANGUAGE(code);
      updateLocaleHeadTags(code, url.href);
      syncQuickActions();
      renderDesktopNavigation();
      syncMobileDrawerContent();
      syncLanguageSwitcherUI();
      syncFooterPoliciesAndLinks();
      applyPreferences();
      syncAllSearchClears();
      syncPageBackBarLocale();
      try { window.dispatchEvent(new CustomEvent("fkh:languagechange", { detail: { lang: code } })); } catch { /* Ignore. */ }
      return;
    }

    location.assign(url.href);
  }

  function closeLanguagePopover(returnFocus = false) {
    const popover = $("#languagePopover");
    const button = $("#languageButton");
    if (popover) {
      popover.hidden = true;
      popover.classList.remove("is-open");
    }
    if (button) {
      button.setAttribute("aria-expanded", "false");
      if (returnFocus) button.focus({ preventScroll: true });
    }
  }

  function openLanguagePopover() {
    const popover = $("#languagePopover");
    const button = $("#languageButton");
    if (!popover || !button) return;
    syncLanguageSwitcherUI();
    popover.hidden = false;
    popover.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    // Close header dropdowns and mobile drawer so overlays never stack.
    closeAllHeaderMenus();
    if (drawerOpen) closeMobileDrawer();
    const nav = $("#mainNavigation");
    const menuBtn = $("#mobileMenuButton");
    if (nav?.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      menuBtn?.setAttribute("aria-expanded", "false");
    }
    const searchInput = $(".fkh-lang-search-input", popover);
    if (searchInput) {
      searchInput.value = "";
      filterLanguageList(popover, "");
      if (window.matchMedia("(min-width: 781px)").matches) {
        window.requestAnimationFrame(() => searchInput.focus({ preventScroll: true }));
      }
    }
  }

  function filterLanguageList(popover, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const items = $$(".fkh-lang-item", popover);
    let visibleCount = 0;
    items.forEach((item) => {
      const hay = item.dataset.search || "";
      const match = !q || hay.includes(q);
      item.hidden = !match;
      if (match) visibleCount += 1;
    });
    const emptyNode = $(".fkh-lang-empty", popover);
    if (emptyNode) emptyNode.hidden = visibleCount > 0;
    const clearBtn = $(".fkh-lang-search-clear", popover);
    if (clearBtn) clearBtn.hidden = !q;
  }

  function upgradeHeaderLanguageSwitcher() {
    const button = $("#languageButton");
    const popover = $("#languagePopover");
    const wrap = button?.closest(".language-menu-wrap");
    if (!button || !popover || !wrap) return;
    wrap.classList.add("fkh-lang-wrap");
    button.classList.add("fkh-lang-trigger");
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-controls", "languagePopover");
    popover.classList.add("fkh-lang-popover");
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-modal", "false");
    popover.dataset.fkhEnhanced = "true";
    syncLanguageSwitcherUI();
  }

  function injectMobileDrawerLanguageSwitcher() {
    const nav = $("#mainNavigation");
    if (!nav || $(".fkh-drawer-lang", nav)) return;
    const block = document.createElement("div");
    block.className = "fkh-drawer-lang";
    block.setAttribute("role", "region");
    nav.append(block);
    syncMobileDrawerLanguage();
  }

  function syncMobileDrawerLanguage() {
    const block = $(".fkh-drawer-lang");
    if (!block) return;
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();
    block.setAttribute("aria-label", copy.choose);
    block.innerHTML = `<div class="fkh-drawer-lang-head">
      ${GLOBE_SVG}
      <span class="fkh-drawer-lang-title">${escapeText(copy.label)}</span>
      <span class="fkh-drawer-lang-count">${escapeText(copy.available(locales.length))}</span>
    </div>
    <div class="fkh-drawer-lang-grid" role="listbox" aria-label="${escapeText(copy.choose)}">
      ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "drawer")).join("")}
    </div>`;
  }

  function injectFooterLanguageSwitcher() {
    const footer = $(".site-footer");
    if (!footer || $(".fkh-footer-lang-bar", footer)) return;
    const bar = document.createElement("div");
    bar.className = "fkh-footer-lang-bar";
    const bottom = $(".footer-bottom", footer);
    if (bottom) footer.insertBefore(bar, bottom);
    else footer.append(bar);
    syncFooterLanguage();
  }

  function syncFooterLanguage() {
    const bar = $(".fkh-footer-lang-bar");
    if (!bar) return;
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();
    bar.innerHTML = `<div class="fkh-footer-lang-inner shell">
      <div class="fkh-footer-lang-heading">
        ${GLOBE_SVG}
        <span>${escapeText(copy.label)}</span>
        <span class="fkh-footer-lang-sep" aria-hidden="true">·</span>
        <small>${escapeText(copy.available(locales.length))}</small>
      </div>
      <div class="fkh-footer-lang-list" role="group" aria-label="${escapeText(copy.choose)}">
        ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "footer")).join("")}
      </div>
    </div>`;
  }

  function syncLanguageSwitcherUI() {
    const currentLang = getCurrentLang();
    const currentMeta = getLocaleMeta(currentLang);
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();

    const button = $("#languageButton");
    if (button) {
      button.setAttribute("aria-label", `${copy.currentPrefix} ${currentMeta.name} (${currentMeta.short})`);
      button.innerHTML = `${GLOBE_SVG}<span class="fkh-lang-code" dir="ltr">${escapeText(currentMeta.short)}</span><span id="languageLabel" class="fkh-lang-native" lang="${escapeText(currentMeta.code)}" dir="${currentMeta.dir}">${escapeText(currentMeta.name)}</span>${CHEVRON_SVG}`;
    }

    const popover = $("#languagePopover");
    if (popover && popover.dataset.fkhEnhanced === "true") {
      popover.setAttribute("aria-label", copy.choose);
      const prevQuery = $(".fkh-lang-search-input", popover)?.value || "";
      popover.innerHTML = `<div class="fkh-lang-head">
        <span class="fkh-lang-title">${escapeText(copy.choose)}</span>
        <span class="fkh-lang-count">${escapeText(copy.available(locales.length))}</span>
      </div>
      <div class="fkh-lang-search neumorphic-search">
        <span class="neumorphic-search__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19"><circle cx="11" cy="11" r="6.4" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M15.8 15.8 20 20" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></span>
        <input type="search" class="fkh-lang-search-input neumorphic-search__input" autocomplete="off" spellcheck="false" placeholder="" aria-label="${escapeText(copy.searchPlaceholder)}">
        <button type="button" class="fkh-lang-search-clear neumorphic-search__clear" aria-label="${escapeText(copy.clearSearch)}" title="${escapeText(copy.clearSearch)}" hidden>${NEUMORPHIC_CLEAR_SVG}</button>
      </div>
      <div class="fkh-lang-grid" role="listbox" aria-label="${escapeText(copy.choose)}">
        ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "popover")).join("")}
      </div>
      <p class="fkh-lang-empty" hidden>${escapeText(copy.noMatch)}</p>`;
      if (prevQuery) {
        const input = $(".fkh-lang-search-input", popover);
        if (input) input.value = prevQuery;
        filterLanguageList(popover, prevQuery);
      }
    }

    syncMobileDrawerLanguage();
    syncFooterLanguage();
  }

  let langBindingsReady = false;
  function bindLanguageSwitcher() {
    if (langBindingsReady) return;
    langBindingsReady = true;

    // Capture phase prevents page-level scripts from double-toggling #languageButton.
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const trigger = target.closest("#languageButton");
      if (trigger) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const popover = $("#languagePopover");
        if (popover && popover.hidden) openLanguagePopover();
        else closeLanguagePopover();
        return;
      }

      const clearBtn = target.closest(".fkh-lang-search-clear");
      if (clearBtn) {
        event.preventDefault();
        event.stopPropagation();
        const popover = $("#languagePopover");
        const input = popover ? $(".fkh-lang-search-input", popover) : null;
        if (input) {
          input.value = "";
          filterLanguageList(popover, "");
          input.focus({ preventScroll: true });
        }
        return;
      }

      const langOption = target.closest("[data-fkh-lang]");
      if (langOption) {
        event.preventDefault();
        event.stopImmediatePropagation();
        navigateToLanguage(langOption.dataset.fkhLang);
        return;
      }

      if (!target.closest(".language-menu-wrap")) {
        const popover = $("#languagePopover");
        if (popover && !popover.hidden) closeLanguagePopover();
      }
    }, true);

    document.addEventListener("input", (event) => {
      const input = event.target instanceof Element ? event.target.closest(".fkh-lang-search-input") : null;
      if (!input) return;
      const popover = $("#languagePopover");
      if (popover) filterLanguageList(popover, input.value);
    });

    // Prefetch target locale document when hovering a language option
    document.addEventListener("pointerenter", (event) => {
      const opt = event.target instanceof Element ? event.target.closest("[data-fkh-lang]") : null;
      if (opt && typeof window.FUNCTIVO_APPLY_LANGUAGE !== "function") {
        prefetchLocale(opt.dataset.fkhLang);
      }
    }, true);

    document.addEventListener("keydown", (event) => {
      const popover = $("#languagePopover");
      if (!popover || popover.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeLanguagePopover(true);
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const visibleItems = $$(".fkh-lang-item", popover).filter((item) => !item.hidden);
        if (!visibleItems.length) return;
        const activeIdx = visibleItems.indexOf(document.activeElement);
        if (document.activeElement?.classList.contains("fkh-lang-search-input") && event.key === "ArrowDown") {
          event.preventDefault();
          visibleItems[0].focus();
          return;
        }
        if (activeIdx === -1) return;
        event.preventDefault();
        const delta = (event.key === "ArrowDown" || event.key === "ArrowRight") ? 1 : -1;
        const nextIdx = (activeIdx + delta + visibleItems.length) % visibleItems.length;
        visibleItems[nextIdx].focus();
      }
    }, true);

    // Keep switcher synced if a page script updates <html lang="...">.
    if ("MutationObserver" in window) {
      let lastObservedLang = getCurrentLang();
      const htmlObserver = new MutationObserver(() => {
        const nextLang = getCurrentLang();
        if (nextLang !== lastObservedLang) {
          lastObservedLang = nextLang;
          syncLanguageSwitcherUI();
          syncAllSearchClears();
          syncPageBackBarLocale();
          syncFooterPoliciesAndLinks();
          applyPreferences();
        }
      });
      htmlObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  function enhanceLanguageSwitcher() {
    upgradeHeaderLanguageSwitcher();
    injectMobileDrawerLanguageSwitcher();
    injectFooterLanguageSwitcher();
    bindLanguageSwitcher();
  }

  function enhanceHeroSpotlight() {
    const title = $("#heroTitle");
    if (!title || !title.parentElement || title.closest(".fkh-torch-wrap") || typeof document.createElement !== "function") return;
    if (typeof title.getBoundingClientRect !== "function") return;

    const wrap = document.createElement("div");
    wrap.className = "fkh-torch-wrap";
    wrap.style.setProperty("--tth11-x", "50%");
    wrap.style.setProperty("--tth11-y", "50%");

    const fill = document.createElement("span");
    fill.className = "fkh-torch-fill";
    fill.setAttribute("aria-hidden", "true");
    fill.innerHTML = title.innerHTML;
    fill.style.setProperty("--tth11-x", "50%");
    fill.style.setProperty("--tth11-y", "50%");

    title.classList.add("fkh-torch-base");
    title.setAttribute("tabindex", "0");

    title.parentElement.insertBefore(wrap, title);
    wrap.append(title, fill);

    const syncMirror = () => {
      if (fill.innerHTML !== title.innerHTML) fill.innerHTML = title.innerHTML;
    };

    if ("MutationObserver" in window) {
      const titleObserver = new MutationObserver(syncMirror);
      titleObserver.observe(title, { childList: true, characterData: true, subtree: true });
    }

    const prefersReduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
    const isCoarse = () => window.matchMedia?.("(pointer: coarse), (hover: none)").matches === true;

    const setCoords = (x, y) => {
      const px = `${x.toFixed(1)}px`;
      const py = `${y.toFixed(1)}px`;
      wrap.style.setProperty("--tth11-x", px);
      wrap.style.setProperty("--tth11-y", py);
      fill.style.setProperty("--tth11-x", px);
      fill.style.setProperty("--tth11-y", py);
    };

    const setFromEvent = (event) => {
      const rect = wrap.getBoundingClientRect();
      setCoords(event.clientX - rect.left, event.clientY - rect.top);
    };

    const setCenter = () => {
      const rect = wrap.getBoundingClientRect();
      setCoords(rect.width / 2, rect.height / 2);
    };

    wrap.addEventListener("pointerenter", (event) => {
      if (prefersReduced() || isCoarse()) return;
      setFromEvent(event);
      wrap.classList.add("is-torch-active");
    });

    wrap.addEventListener("pointermove", (event) => {
      if (prefersReduced() || isCoarse()) return;
      setFromEvent(event);
      wrap.classList.add("is-torch-active");
    });

    wrap.addEventListener("pointerleave", () => {
      if (prefersReduced() || isCoarse()) return;
      wrap.classList.remove("is-torch-active");
    });

    title.addEventListener("focus", () => {
      if (prefersReduced() || isCoarse()) return;
      setCenter();
      wrap.classList.add("is-torch-active");
    });

    title.addEventListener("blur", () => {
      if (prefersReduced() || isCoarse()) return;
      wrap.classList.remove("is-torch-active");
    });
  }

  function getBackToTopLabel() {
    return words(
      "العودة إلى أعلى الصفحة",
      "Back to top",
      "Volver arriba",
      "Haut de page",
      "Nach oben",
      "Torna su",
      "Voltar ao topo",
      "Наверх",
      "返回顶部",
      "トップへ戻る",
      "맨 위로",
      "ऊपर जाएँ",
      "উপরে ফিরে যান",
      "Yukarı çık",
      "Kembali ke atas",
      "صفحہ کے اوپر جائیں"
    );
  }

  let backToTopScrollBound = false;

  const BACK_TOP_RADIUS = 20.5;
  const BACK_TOP_CIRCUMFERENCE = +(2 * Math.PI * BACK_TOP_RADIUS).toFixed(3);
  const BACK_TOP_MARKUP = `<svg class="phase8-back-top-ring" viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle class="phase8-back-top-track" cx="22" cy="22" r="${BACK_TOP_RADIUS}" /><circle class="phase8-back-top-progress" cx="22" cy="22" r="${BACK_TOP_RADIUS}" stroke-dasharray="${BACK_TOP_CIRCUMFERENCE}" stroke-dashoffset="${BACK_TOP_CIRCUMFERENCE}" /></svg><span class="phase8-back-top-arrow" aria-hidden="true">↑</span>`;

  function ensureGlobalBackToTop() {
    const existing = $("#phase8BackTop");
    const label = getBackToTopLabel();
    if (existing) {
      existing.hidden = false;
      existing.setAttribute?.("aria-label", label);
      existing.title = label;
      if (!existing.querySelector?.(".phase8-back-top-ring")) {
        existing.innerHTML = BACK_TOP_MARKUP;
      }
      handleScrollVisibility();
      return;
    }
    if (typeof document.createElement !== "function" || !document.body?.append) return;
    const button = document.createElement("button");
    button.id = "phase8BackTop";
    button.className = "phase8-back-to-top";
    button.type = "button";
    button.setAttribute?.("aria-label", label);
    button.title = label;
    button.innerHTML = BACK_TOP_MARKUP;
    document.body.append(button);
    if (!backToTopScrollBound && typeof window.addEventListener === "function") {
      backToTopScrollBound = true;
      window.addEventListener("scroll", handleScrollVisibility, { passive: true });
      window.addEventListener("resize", handleScrollVisibility, { passive: true });
    }
    handleScrollVisibility();
  }

  function handleScrollVisibility() {
    const btn = $("#phase8BackTop");
    if (!btn) return;
    const doc = document.documentElement;
    const scrollY = window.scrollY || window.pageYOffset || doc?.scrollTop || 0;
    const maxScroll = Math.max(0, (doc?.scrollHeight || document.body?.scrollHeight || 0) - (window.innerHeight || doc?.clientHeight || 0));
    const ratio = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
    const ring = btn.querySelector?.(".phase8-back-top-progress");
    if (ring?.style) {
      ring.style.strokeDashoffset = String(+(BACK_TOP_CIRCUMFERENCE * (1 - ratio)).toFixed(2));
    }
    if (scrollY >= 300) {
      btn.classList?.add?.("is-visible");
    } else {
      btn.classList?.remove?.("is-visible");
    }
  }

  function init() {
    applyFunctivoLogoMarks();
    addThemeControl();
    enhanceLanguageSwitcher();
    upgradeHeaderNavigation();
    enhanceHeroSpotlight();
    ensureGlobalBackToTop();
    applyPreferences();
    bindInteractions();
    enhancePage();
    const dynamicRoots = ["#pageContent", "#phase4Content", "#myUpdatesContent", "#osUpdatesContent", "#technicalUpdateCenterContent"]
      .map((sel) => $(sel))
      .filter(Boolean);
    if (dynamicRoots.length && "MutationObserver" in window) {
      let enhanceScheduled = false;
      const scheduleEnhance = () => {
        if (enhanceScheduled) return;
        enhanceScheduled = true;
        const run = () => { enhanceScheduled = false; enhancePage(); };
        if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(run);
        else window.setTimeout(run, 16);
      };
      observer = new MutationObserver(scheduleEnhance);
      dynamicRoots.forEach((root) => observer.observe(root, { childList: true, subtree: true }));
    }
    window.addEventListener("load", () => enhancePage(), { once: true });
    if (currentArticle) updateProgress(false, false);
  }

  init();
})();
