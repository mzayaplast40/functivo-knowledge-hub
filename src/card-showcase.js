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
    },
    es: {
      langName: "Español", direction: "ltr", home: "Inicio", fields: "Áreas", library: "Biblioteca de conocimiento", models: "Modelos de tarjetas",
      eyebrow: "Exploraciones de diseño en Functivo", title: "Tarjetas superpuestas, <em>con movimiento fluido</em>", intro: "Tres ubicaciones propuestas con registros reales de la enciclopedia y enlaces internos funcionales. Pasa el cursor por las tarjetas o desliza horizontalmente en pantallas táctiles.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Página principal · Modelo recomendado", homeTitle: "Añadido recientemente al centro de conocimiento", homeDesc: "Colócalo después de los 13 banners principales, en el lugar de «Últimos contenidos». Destaca lo nuevo sin interrumpir el descubrimiento.", openHome: "Vista previa en la página principal ↗",
      deckHint: "Pasa el cursor o arrastra las tarjetas horizontalmente", categoryKicker: "Dentro de las páginas de área", categoryTitle: "Perfiles de referencia en Dispositivos", categoryDesc: "Colócalo debajo de la introducción del área para mostrar únicamente dispositivos y productos de este campo.", openCategory: "Abrir área de Dispositivos ↗", categoryHint: "Un formato más compacto para páginas interiores",
      relatedKicker: "Dentro de un perfil de referencia", relatedTitle: "Registros relacionados que amplían el tema", relatedDesc: "Colócalo al final de la página del dispositivo o empresa, después de los datos y fuentes, para guiar hacia entidades relacionadas.", openRecord: "Vista previa del perfil del dispositivo ↗", relatedHint: "Cada tarjeta enlaza a un registro real",
      recommendKicker: "Recomendación de ubicación", recommendTitle: "¿Dónde conviene usar este efecto?", recommendHome: "Inicio", recommendHomeDesc: "Usa el tamaño grande en Últimos contenidos después de los banners. Es la ubicación principal y más visible.", recommendCategory: "Páginas de área", recommendCategoryDesc: "Usa una versión más compacta y serena para perfiles relacionados sin restar protagonismo a la lista de temas.", recommendRecord: "Páginas de registro", recommendRecordDesc: "Úsalo solo al final para que los datos y referencias sigan siendo el centro.", recommendNote: "Cada tarjeta abre una página real de Functivo. Se muestran nombres de fuentes en lugar de retratos inexistentes.", backHome: "Volver al sitio", footer: "Todos los derechos reservados.", top: "Volver arriba ↑", verified: "Verificado", source: "Fuente", openCard: "Abrir registro de conocimiento",
      type: {definition:"Definición",company:"Empresa",brand:"Marca",device:"Dispositivo",product:"Producto"}
    },
    fr: {
      langName: "Français", direction: "ltr", home: "Accueil", fields: "Domaines", library: "Bibliothèque de connaissances", models: "Modèles de cartes",
      eyebrow: "Explorations graphiques dans Functivo", title: "Cartes superposées, <em>au mouvement fluide</em>", intro: "Trois emplacements proposés avec de vraies fiches de l'encyclopédie et des liens internes fonctionnels. Survolez ou faites glisser horizontalement sur tactile.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Page d'accueil · Modèle recommandé", homeTitle: "Récemment ajouté au centre", homeDesc: "À placer après les 13 bannières principales, à l'emplacement des derniers contenus pour mettre en avant les nouveautés sans interrompre la découverte.", openHome: "Aperçu sur la page d'accueil ↗",
      deckHint: "Survolez ou faites glisser les cartes horizontalement", categoryKicker: "Dans les pages de domaine", categoryTitle: "Fiches de référence dans Appareils", categoryDesc: "À placer sous l'introduction du domaine pour afficher uniquement les appareils et produits de cette section.", openCategory: "Ouvrir le domaine Appareils ↗", categoryHint: "Un format plus compact pour les pages intérieures",
      relatedKicker: "Dans une fiche de référence", relatedTitle: "Fiches associées qui complètent le sujet", relatedDesc: "À placer en fin de page après les faits et sources afin de guider vers des entités liées.", openRecord: "Aperçu de la fiche appareil ↗", relatedHint: "Chaque carte pointe vers une fiche réelle",
      recommendKicker: "Recommandation d'emplacement", recommendTitle: "Où utiliser cet effet ?", recommendHome: "Accueil", recommendHomeDesc: "Utilisez le grand format dans les derniers contenus après les bannières : c'est l'emplacement principal.", recommendCategory: "Pages de domaine", recommendCategoryDesc: "Utilisez une version plus sobre et compacte pour les fiches associées sans éclipser les sujets.", recommendRecord: "Pages de fiche", recommendRecordDesc: "Utilisez-le uniquement en bas de page afin que faits et références restent prioritaires.", recommendNote: "Chaque carte ouvre une vraie page Functivo. Les noms de sources remplacent les portraits inexistants.", backHome: "Retour au site", footer: "Tous droits réservés.", top: "Retour en haut ↑", verified: "Vérifié", source: "Source", openCard: "Ouvrir la fiche de connaissance",
      type: {definition:"Définition",company:"Entreprise",brand:"Marque",device:"Appareil",product:"Produit"}
    },
    de: {
      langName: "Deutsch", direction: "ltr", home: "Startseite", fields: "Bereiche", library: "Wissensbibliothek", models: "Kartenmodelle",
      eyebrow: "Design-Entwürfe in Functivo", title: "Überlagerte Karten, <em>mit flüssiger Bewegung</em>", intro: "Drei vorgeschlagene Platzierungen mit echten Enzyklopädie-Einträgen und funktionierenden Links. Bewegen Sie den Mauszeiger darüber oder wischen Sie horizontal.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Startseite · Empfohlenes Modell", homeTitle: "Kürzlich hinzugefügt", homeDesc: "Nach den 13 Hauptbannern anstelle der bisherigen neuesten Inhalte platzieren, um Neuheiten hervorzuheben, ohne die Entdeckung zu unterbrechen.", openHome: "Vorschau auf der Startseite ↗",
      deckHint: "Überfahren oder Karten horizontal ziehen", categoryKicker: "Auf Bereichsseiten", categoryTitle: "Referenzprofile im Bereich Geräte", categoryDesc: "Unterhalb der Bereichseinleitung platzieren, um nur Geräte und Produkte dieses Fachbereichs zu zeigen.", openCategory: "Bereich Geräte öffnen ↗", categoryHint: "Kompakteres Format für Unterseiten",
      relatedKicker: "Auf einer Detailseite", relatedTitle: "Verwandte Einträge zur Vertiefung", relatedDesc: "Am Seitenende nach Fakten und Quellen platzieren, um zu direkt verknüpften Einträgen weiterzuleiten.", openRecord: "Geräteprofil ansehen ↗", relatedHint: "Jede Karte führt zu einem echten Eintrag",
      recommendKicker: "Platzierungsempfehlung", recommendTitle: "Wo sollte dieser Effekt eingesetzt werden?", recommendHome: "Startseite", recommendHomeDesc: "Großes Format in den neuesten Inhalten nach den Bannern als Hauptplatzierung verwenden.", recommendCategory: "Bereichsseiten", recommendCategoryDesc: "Kompaktere, ruhigere Variante für zugehörige Einträge ohne die Themenliste zu überdecken.", recommendRecord: "Detailseiten", recommendRecordDesc: "Nur am Seitenende einsetzen, damit Fakten und Quellen im Fokus bleiben.", recommendNote: "Jede Karte öffnet eine echte Functivo-Seite. Quellennamen ersetzen nicht vorhandene Autorenporträts.", backHome: "Zurück zur Website", footer: "Alle Rechte vorbehalten.", top: "Nach oben ↑", verified: "Geprüft", source: "Quelle", openCard: "Wissenseintrag öffnen",
      type: {definition:"Definition",company:"Unternehmen",brand:"Marke",device:"Gerät",product:"Produkt"}
    },
    it: {
      langName: "Italiano", direction: "ltr", home: "Home", fields: "Aree", library: "Libreria della conoscenza", models: "Modelli di schede",
      eyebrow: "Esplorazioni di design in Functivo", title: "Schede sovrapposte, <em>con movimento fluido</em>", intro: "Tre posizionamenti proposti con schede reali dell’enciclopedia e link interni funzionanti. Passa il puntatore sulle schede o scorri orizzontalmente sui dispositivi touch.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Home page · Modello consigliato", homeTitle: "Aggiunto di recente all’hub", homeDesc: "Posizionalo dopo i 13 banner principali, al posto della sezione «Ultimi contenuti», per mettere in evidenza le novità senza interrompere la scoperta delle aree.", openHome: "Anteprima nella home page ↗",
      deckHint: "Passa il puntatore o trascina le schede in orizzontale", categoryKicker: "Nelle pagine di area", categoryTitle: "Profili di riferimento in Dispositivi", categoryDesc: "Posizionalo sotto l’introduzione dell’area per mostrare solo i dispositivi e i prodotti appartenenti a questo campo.", openCategory: "Apri l’area Dispositivi ↗", categoryHint: "Un formato più compatto per le pagine interne",
      relatedKicker: "In una scheda di riferimento", relatedTitle: "Voci correlate che ampliano l’argomento", relatedDesc: "Posizionalo in fondo alla pagina del dispositivo o dell’azienda, dopo dati e fonti, per guidare verso entità direttamente collegate.", openRecord: "Anteprima profilo dispositivo ↗", relatedHint: "Ogni scheda collega a una voce reale",
      recommendKicker: "Raccomandazione di posizionamento", recommendTitle: "Dove utilizzare questo effetto?", recommendHome: "Home page", recommendHomeDesc: "Usa il formato grande in Ultimi contenuti dopo i banner: è la collocazione principale e più visibile.", recommendCategory: "Pagine di area", recommendCategoryDesc: "Usa una versione più corta e discreta per i profili legati al campo senza oscurare l’elenco dei temi.", recommendRecord: "Pagine di scheda", recommendRecordDesc: "Usalo solo in fondo alla pagina affinché fatti e riferimenti restino il fulcro della lettura.", recommendNote: "Ogni scheda apre una vera pagina Functivo. I nomi delle fonti sostituiscono ritratti d’autore non presenti nei dati.", backHome: "Torna al sito", footer: "Tutti i diritti riservati.", top: "Torna su ↑", verified: "Verificato", source: "Fonte", openCard: "Apri scheda informativa",
      type: {definition:"Definizione",company:"Azienda",brand:"Marchio",device:"Dispositivo",product:"Prodotto"}
    },
    pt: {
      langName: "Português", direction: "ltr", home: "Início", fields: "Áreas", library: "Biblioteca do conhecimento", models: "Modelos de cartões",
      eyebrow: "Explorações de design no Functivo", title: "Cartões sobrepostos, <em>com movimento fluido</em>", intro: "Três localizações propostas com registos reais da enciclopédia e ligações internas funcionais. Passe o cursor sobre os cartões ou deslize na horizontal em ecrãs táteis.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Página inicial · Modelo recomendado", homeTitle: "Adicionado recentemente ao centro", homeDesc: "Coloque-o após os 13 banners principais, no lugar da secção «Últimos conteúdos», para destacar novidades sem interromper a descoberta das áreas.", openHome: "Pré-visualizar na página inicial ↗",
      deckHint: "Passe o cursor ou arraste os cartões na horizontal", categoryKicker: "Nas páginas de área", categoryTitle: "Perfis de referência em Dispositivos", categoryDesc: "Coloque-o abaixo da introdução da área para apresentar apenas dispositivos e produtos pertencentes a este campo.", openCategory: "Abrir área Dispositivos ↗", categoryHint: "Um formato mais compacto para páginas internas",
      relatedKicker: "Numa ficha de referência", relatedTitle: "Registos relacionados que ampliam o tema", relatedDesc: "Coloque-o no fim da página do dispositivo ou empresa, após dados e fontes, para guiar até entidades diretamente ligadas.", openRecord: "Pré-visualizar perfil do dispositivo ↗", relatedHint: "Cada cartão liga a um registo real",
      recommendKicker: "Recomendação de posicionamento", recommendTitle: "Onde utilizar este efeito?", recommendHome: "Página inicial", recommendHomeDesc: "Utilize o formato grande em Últimos conteúdos após os banners: é a colocação principal e mais visível.", recommendCategory: "Páginas de área", recommendCategoryDesc: "Utilize uma versão mais curta e discreta para perfis ligados ao campo sem ofuscar a lista de temas.", recommendRecord: "Páginas de registo", recommendRecordDesc: "Utilize-o apenas no fundo da página para que factos e referências permaneçam no centro da leitura.", recommendNote: "Cada cartão abre uma página real do Functivo. Os nomes das fontes substituem retratos de autor inexistentes nos dados.", backHome: "Voltar ao site", footer: "Todos os direitos reservados.", top: "Voltar ao topo ↑", verified: "Verificado", source: "Fonte", openCard: "Abrir ficha de conhecimento",
      type: {definition:"Definição",company:"Empresa",brand:"Marca",device:"Dispositivo",product:"Produto"}
    },
    ru: {
      langName: "Русский", direction: "ltr", home: "Главная", fields: "Разделы", library: "Библиотека знаний", models: "Модели карточек",
      eyebrow: "Дизайн-исследования в Functivo", title: "Многослойные карточки, <em>с плавным движением</em>", intro: "Три варианта размещения на реальных записях энциклопедии с рабочими внутренними ссылками. Наведите курсор или пролистайте по горизонтали.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Главная страница · Рекомендуемый вариант", homeTitle: "Недавно добавлено в центр знаний", homeDesc: "Размещается после 13 основных баннеров вместо блока «Последние материалы», выделяя новинки без прерывания обзора разделов.", openHome: "Предпросмотр на главной ↗",
      deckHint: "Наведите курсор или перетащите карточки по горизонтали", categoryKicker: "Внутри страниц разделов", categoryTitle: "Справочные профили в разделе «Устройства»", categoryDesc: "Размещается под вступлением раздела и показывает только устройства и продукты этой категории.", openCategory: "Открыть раздел «Устройства» ↗", categoryHint: "Компактный формат для внутренних страниц",
      relatedKicker: "Внутри справочной карточки", relatedTitle: "Связанные записи по теме", relatedDesc: "Размещается внизу страницы устройства или компании после фактов и источников, ведя к напрямую связанным сущностям.", openRecord: "Предпросмотр карточки устройства ↗", relatedHint: "Каждая карточка ведёт на реальную запись",
      recommendKicker: "Рекомендация по размещению", recommendTitle: "Где лучше использовать этот эффект?", recommendHome: "Главная страница", recommendHomeDesc: "Используйте крупный формат в блоке последних материалов после баннеров — это основное и самое заметное место.", recommendCategory: "Страницы разделов", recommendCategoryDesc: "Используйте более компактную и спокойную версию для связанных профилей, чтобы не затмевать список тем.", recommendRecord: "Страницы записей", recommendRecordDesc: "Используйте только внизу страницы, чтобы факты и источники оставались главным фокусом чтения.", recommendNote: "Каждая карточка открывает реальную страницу Functivo. Вместо отсутствующих портретов авторов указаны названия источников.", backHome: "Вернуться на сайт", footer: "Все права защищены.", top: "Наверх ↑", verified: "Проверено", source: "Источник", openCard: "Открыть запись знаний",
      type: {definition:"Определение",company:"Компания",brand:"Бренд",device:"Устройство",product:"Продукт"}
    },
    zh: {
      langName: "中文", direction: "ltr", home: "首页", fields: "分类领域", library: "知识库目录", models: "卡片样式",
      eyebrow: "Functivo 界面设计探索", title: "层叠式卡片，<em>流畅动效</em>", intro: "基于真实百科条目与可用站内链接的三种推荐布局。悬停卡片或在触屏上左右滑动即可浏览。",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "首页 · 推荐方案", homeTitle: "知识中心最新收录", homeDesc: "位于 13 个主分类横幅之后，替代原有“最新内容”模块位置，在不打断领域浏览的前提下突出新收录条目。", openHome: "预览首页位置 ↗",
      deckHint: "悬停或横向拖拽浏览卡片", categoryKicker: "分类页面内部", categoryTitle: "“设备”领域参考档案", categoryDesc: "置于分类导语下方、主题列表前后，仅展示归属于当前领域的设备与产品条目。", openCategory: "打开“设备”领域 ↗", categoryHint: "适合内页的更紧凑视觉样式",
      relatedKicker: "条目详情页内部", relatedTitle: "延伸主题的关联条目", relatedDesc: "置于设备或企业详情页底部、事实信息与来源之后，引导读者查看直接相关的实体。", openRecord: "预览设备详情页 ↗", relatedHint: "每张卡片均链接到真实条目",
      recommendKicker: "布局建议", recommendTitle: "建议在哪些位置使用该效果？", recommendHome: "首页", recommendHomeDesc: "在横幅后的“最新内容”区域使用大尺寸样式，这是最核心、最醒目的展示位置。", recommendCategory: "分类页面", recommendCategoryDesc: "使用更简洁克制的版本展示本领域相关档案，避免喧宾夺主掩盖主题列表。", recommendRecord: "条目详情页", recommendRecordDesc: "仅置于页面底部，确保事实信息与参考来源始终是阅读重点。", recommendNote: "每张卡片均打开真实的 Functivo 页面。来源名称用于替代项目数据中不存在的作者头像。", backHome: "返回网站", footer: "版权所有。", top: "返回顶部 ↑", verified: "核验时间", source: "信息来源", openCard: "打开知识条目",
      type: {definition:"定义",company:"公司",brand:"品牌",device:"设备",product:"产品"}
    },
    ja: {
      langName: "日本語", direction: "ltr", home: "ホーム", fields: "分野", library: "知識ライブラリ", models: "カードモデル",
      eyebrow: "Functivo UI デザイン検証", title: "重なり合うカード、<em>滑らかな動き</em>", intro: "実際の百科項目と有効な内部リンクを用いた3つの配置案です。カードにカーソルを合わせるか、タッチ画面で左右にスワイプしてください。",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "ホーム · 推奨モデル", homeTitle: "知識ハブの最新追加項目", homeDesc: "13の主要分野バナーの直後にある「最新コンテンツ」枠に配置し、分野の探索を妨げず新着項目を際立たせます。", openHome: "ホームでの配置をプレビュー ↗",
      deckHint: "ホバーまたは横方向にドラッグして表示", categoryKicker: "分野ページ内", categoryTitle: "「デバイス」分野の参考プロファイル", categoryDesc: "分野導入文の下に配置し、その分野に属するデバイス・製品のみを表示します。", openCategory: "デバイス分野を開く ↗", categoryHint: "下層ページ向けのコンパクトな表現",
      relatedKicker: "項目詳細ページ内", relatedTitle: "テーマを広げる関連項目", relatedDesc: "デバイスや企業の詳細ページ下部、基本情報とソースの後に配置し、関連する実体へ案内します。", openRecord: "デバイス詳細ページをプレビュー ↗", relatedHint: "各カードは実際の項目にリンクします",
      recommendKicker: "配置の推奨", recommendTitle: "どの場所に使うのが効果的ですか？", recommendHome: "ホーム", recommendHomeDesc: "バナー後の「最新コンテンツ」領域に大型サイズで配置するのが最も効果的です。", recommendCategory: "分野ページ", recommendCategoryDesc: "トピック一覧を邪魔しないよう、控えめでコンパクトなバージョンを使います。", recommendRecord: "詳細ページ", recommendRecordDesc: "事実と参考ソースが読書の中心になるよう、ページ下部にのみ配置します。", recommendNote: "各カードは実際の Functivo ページを開きます。プロジェクトデータに存在しない著者写真の代わりにソース名を表示しています。", backHome: "サイトに戻る", footer: "無断転載を禁じます。", top: "トップへ戻る ↑", verified: "確認日", source: "情報源", openCard: "知識項目を開く",
      type: {definition:"定義",company:"企業",brand:"ブランド",device:"デバイス",product:"製品"}
    },
    ko: {
      langName: "한국어", direction: "ltr", home: "홈", fields: "분야", library: "지식 라이브러리", models: "카드 모델",
      eyebrow: "Functivo UI 디자인 탐색", title: "겹쳐지는 카드, <em>부드러운 움직임</em>", intro: "실제 백과사전 항목과 작동하는 내부 링크를 활용한 3가지 배치 제안입니다. 카드에 마우스를 올리거나 터치 화면에서 가로로 스와이프해 보세요.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "홈 · 권장 모델", homeTitle: "지식 허브 최신 추가 항목", homeDesc: "13개 주요 분야 배너 바로 아래 '최신 콘텐츠' 영역에 배치해 분야 탐색을 방해하지 않으면서 새 항목을 강조합니다.", openHome: "홈 배치 미리보기 ↗",
      deckHint: "마우스를 올리거나 가로로 드래그하세요", categoryKicker: "분야 페이지 내부", categoryTitle: "'디바이스' 분야 참조 프로필", categoryDesc: "분야 소개 아래에 배치하여 해당 분야에 속한 디바이스와 제품만 표시합니다.", openCategory: "디바이스 분야 열기 ↗", categoryHint: "하위 페이지에 적합한 컴팩트 형식",
      relatedKicker: "항목 상세 페이지 내부", relatedTitle: "주제를 확장하는 관련 항목", relatedDesc: "디바이스나 기업 상세 페이지 하단의 기본 정보와 출처 뒤에 배치하여 연결된 엔티티로 안내합니다.", openRecord: "디바이스 상세 페이지 미리보기 ↗", relatedHint: "각 카드는 실제 항목으로 연결됩니다",
      recommendKicker: "배치 권장 사항", recommendTitle: "어디에 사용하는 것이 효과적인가요?", recommendHome: "홈", recommendHomeDesc: "배너 뒤 '최신 콘텐츠' 영역에 대형 크기로 배치하는 것이 가장 효과적입니다.", recommendCategory: "분야 페이지", recommendCategoryDesc: "주제 목록을 방해하지 않도록 차분하고 컴팩트한 버전을 사용하세요.", recommendRecord: "상세 페이지", recommendRecordDesc: "사실 정보와 참고 출처가 독서의 중심이 되도록 페이지 하단에만 배치하세요.", recommendNote: "각 카드는 실제 Functivo 페이지를 엽니다. 프로젝트 데이터에 없는 작성자 사진 대신 출처 이름을 표시합니다.", backHome: "사이트로 돌아가기", footer: "모든 권리 보유.", top: "맨 위로 ↑", verified: "검증일", source: "출처", openCard: "지식 항목 열기",
      type: {definition:"정의",company:"기업",brand:"브랜드",device:"디바이스",product:"제품"}
    },
    hi: {
      langName: "हिन्दी", direction: "ltr", home: "मुख्य पृष्ठ", fields: "श्रेणियाँ", library: "ज्ञान पुस्तकालय", models: "कार्ड मॉडल",
      eyebrow: "Functivo UI डिज़ाइन प्रयोग", title: "परतदार कार्ड, <em>सहज गति के साथ</em>", intro: "वास्तविक विश्वकोश रिकॉर्ड और कार्यशील आंतरिक लिंक का उपयोग करते हुए तीन प्रस्तावित स्थान। कार्ड पर माउस घुमाएँ या टच स्क्रीन पर क्षैतिज रूप से स्वाइप करें।",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "मुख्य पृष्ठ · अनुशंसित मॉडल", homeTitle: "ज्ञान केंद्र में नवीनतम जुड़ाव", homeDesc: "13 मुख्य श्रेणी बैनर के ठीक बाद 'नवीनतम सामग्री' स्थान पर रखें ताकि श्रेणी खोज बाधित किए बिना नए रिकॉर्ड प्रमुख दिखें।", openHome: "मुख्य पृष्ठ पर पूर्वावलोकन ↗",
      deckHint: "माउस घुमाएँ या क्षैतिज रूप से ड्रैग करें", categoryKicker: "श्रेणी पृष्ठों के भीतर", categoryTitle: "'उपकरण' क्षेत्र की संदर्भ प्रोफ़ाइल", categoryDesc: "श्रेणी परिचय के नीचे रखें ताकि केवल इस क्षेत्र से संबंधित उपकरण और उत्पाद दिखाई दें।", openCategory: "उपकरण क्षेत्र खोलें ↗", categoryHint: "आंतरिक पृष्ठों के लिए अधिक संक्षिप्त शैली",
      relatedKicker: "रिकॉर्ड विवरण पृष्ठ के भीतर", relatedTitle: "विषय को विस्तारित करने वाले संबंधित रिकॉर्ड", relatedDesc: "उपकरण या कंपनी विवरण पृष्ठ के नीचे तथ्यों और स्रोतों के बाद रखें ताकि संबंधित इकाइयों तक जाया जा सके।", openRecord: "उपकरण प्रोफ़ाइल पूर्वावलोकन ↗", relatedHint: "प्रत्येक कार्ड वास्तविक रिकॉर्ड से जुड़ता है",
      recommendKicker: "स्थान अनुशंसा", recommendTitle: "इस प्रभाव का उपयोग कहाँ करें?", recommendHome: "मुख्य पृष्ठ", recommendHomeDesc: "बैनर के बाद 'नवीनतम सामग्री' क्षेत्र में बड़े आकार का उपयोग सबसे प्रभावी है।", recommendCategory: "श्रेणी पृष्ठ", recommendCategoryDesc: "विषय सूची को ढकने से बचने के लिए संक्षिप्त और शांत संस्करण का उपयोग करें।", recommendRecord: "विवरण पृष्ठ", recommendRecordDesc: "तथ्यों और स्रोतों पर ध्यान केंद्रित रखने के लिए इसे केवल पृष्ठ के निचले भाग में उपयोग करें।", recommendNote: "प्रत्येक कार्ड वास्तविक Functivo पृष्ठ खोलता है। डेटा में अनुपलब्ध लेखक चित्रों के स्थान पर स्रोत नाम दर्शाए जाते हैं।", backHome: "वेबसाइट पर वापस जाएँ", footer: "सर्वाधिकार सुरक्षित।", top: "शीर्ष पर जाएँ ↑", verified: "सत्यापित", source: "स्रोत", openCard: "ज्ञान रिकॉर्ड खोलें",
      type: {definition:"परिभाषा",company:"कंपनी",brand:"ब्रांड",device:"उपकरण",product:"उत्पाद"}
    },
    bn: {
      langName: "বাংলা", direction: "ltr", home: "মূল পৃষ্ঠা", fields: "বিভাগসমূহ", library: "জ্ঞান লাইব্রেরি", models: "কার্ড মডেল",
      eyebrow: "Functivo UI ডিজাইন পরীক্ষা", title: "স্তরযুক্ত কার্ড, <em>মসৃণ গতির সাথে</em>", intro: "প্রকৃত বিশ্বকোষ রেকর্ড এবং কার্যকর অভ্যন্তরীণ লিংক ব্যবহার করে তিনটি প্রস্তাবিত অবস্থান। কার্ডের উপর মাউস রাখুন বা টাচ স্ক্রিনে আনুভূমিকভাবে সোয়াইপ করুন।",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "মূল পৃষ্ঠা · প্রস্তাবিত মডেল", homeTitle: "জ্ঞান কেন্দ্রে সর্বশেষ যুক্ত", homeDesc: "১৩টি প্রধান বিভাগ ব্যানারের ঠিক পরে 'সর্বশেষ বিষয়বস্তু' স্থানে রাখুন যাতে বিভাগ অন্বেষণ ব্যাহত না করে নতুন রেকর্ড স্পষ্ট থাকে।", openHome: "মূল পৃষ্ঠায় প্রিভিউ ↗",
      deckHint: "মাউস রাখুন বা আনুভূমিকভাবে টানুন", categoryKicker: "বিভাগ পৃষ্ঠার ভেতরে", categoryTitle: "'ডিভাইস' ক্ষেত্রের রেফারেন্স প্রোফাইল", categoryDesc: "বিভাগের ভূমিকার নিচে রাখুন যাতে কেবল এই ক্ষেত্রের ডিভাইস ও পণ্য দেখায়।", openCategory: "ডিভাইস ক্ষেত্র খুলুন ↗", categoryHint: "অভ্যন্তরীণ পৃষ্ঠার জন্য সংক্ষিপ্ত শৈলী",
      relatedKicker: "রেকর্ড বিস্তারিত পৃষ্ঠার ভেতরে", relatedTitle: "বিষয়টি প্রসারিত করার মতো সম্পর্কিত রেকর্ড", relatedDesc: "তথ্য ও উৎসের পরে ডিভাইস বা কোম্পানির বিস্তারিত পৃষ্ঠার নিচে রাখুন যাতে সম্পর্কিত সত্তায় যাওয়া যায়।", openRecord: "ডিভাইস প্রোফাইল প্রিভিউ ↗", relatedHint: "প্রতিটি কার্ড একটি প্রকৃত রেকর্ডে যুক্ত হয়",
      recommendKicker: "অবস্থান পরামর্শ", recommendTitle: "এই প্রভাবটি কোথায় ব্যবহার করবেন?", recommendHome: "মূল পৃষ্ঠা", recommendHomeDesc: "ব্যানারের পরে 'সর্বশেষ বিষয়বস্তু' অংশে বড় আকার ব্যবহার করা সবচেয়ে কার্যকর।", recommendCategory: "বিভাগ পৃষ্ঠা", recommendCategoryDesc: "বিষয়ের তালিকা ঢেকে না ফেলতে সংক্ষিপ্ত ও পরিমিত সংস্করণ ব্যবহার করুন।", recommendRecord: "বিস্তারিত পৃষ্ঠা", recommendRecordDesc: "তথ্য ও উৎসকে কেন্দ্রবিন্দুতে রাখতে কেবল পৃষ্ঠার নিচের অংশে ব্যবহার করুন।", recommendNote: "প্রতিটি কার্ড একটি প্রকৃত Functivo পৃষ্ঠা খোলে। ডেটায় অনুপস্থিত লেখকের ছবির বদলে উৎসের নাম দেখানো হয়।", backHome: "ওয়েবসাইটে ফিরে যান", footer: "সর্বস্বত্ব সংরক্ষিত।", top: "উপরে ফিরে যান ↑", verified: "যাচাইকৃত", source: "উৎস", openCard: "জ্ঞান রেকর্ড খুলুন",
      type: {definition:"সংজ্ঞা",company:"কোম্পানি",brand:"ব্র্যান্ড",device:"ডিভাইস",product:"পণ্য"}
    },
    tr: {
      langName: "Türkçe", direction: "ltr", home: "Ana sayfa", fields: "Kategoriler", library: "Bilgi kütüphanesi", models: "Kart modelleri",
      eyebrow: "Functivo arayüz tasarım keşifleri", title: "Katmanlı kartlar, <em>akıcı hareketle</em>", intro: "Gerçek ansiklopedi kayıtları ve çalışan dahili bağlantılarla üç önerilen yerleşim. Kartların üzerine gelin veya dokunmatik ekranlarda yatay kaydırın.",
      pill1: "Studio · #5F40B3", pill2: "Mirage · #1C1C33", pill3: "RTL / LTR",
      homeKicker: "Ana sayfa · Önerilen model", homeTitle: "Bilgi merkezine yeni eklenenler", homeDesc: "Alan keşfini kesintiye uğratmadan yeni içerikleri öne çıkarmak için 13 ana bölüm afişinin hemen ardından mevcut Son İçerikler alanına yerleştirin.", openHome: "Ana sayfa yerleşimini önizle ↗",
      deckHint: "Üzerine gelin veya kartları yatay sürükleyin", categoryKicker: "Kategori sayfalarının içinde", categoryTitle: "Cihazlar alanındaki referans profiller", categoryDesc: "Yalnızca bu alana ait cihaz ve ürünleri göstermek için kategori girişinin altına yerleştirin.", openCategory: "Cihazlar alanını aç ↗", categoryHint: "İç sayfalar için daha kompakt bir görünüm",
      relatedKicker: "Referans profil sayfasının içinde", relatedTitle: "Konuyu tamamlayan ilgili kayıtlar", relatedDesc: "Doğrudan bağlantılı kayıtlara yönlendirmek için bilgiler ve kaynakların ardından sayfanın sonuna yerleştirin.", openRecord: "Cihaz profilini önizle ↗", relatedHint: "Her kart mevcut bir kayda bağlanır",
      recommendKicker: "Yerleşim önerisi", recommendTitle: "Bu etki nerede kullanılmalı?", recommendHome: "Ana sayfa", recommendHomeDesc: "Afişlerden sonraki Son İçerikler bölümünde büyük boyutu kullanın; en görünür ve ana yerleşim budur.", recommendCategory: "Kategori sayfaları", recommendCategoryDesc: "Konu listesini gölgelemeden ilgili profiller için daha kısa ve sade bir sürüm kullanın.", recommendRecord: "Kayıt sayfaları", recommendRecordDesc: "Bilgiler ve kaynakların okuma odağında kalması için yalnızca sayfanın alt kısmında kullanın.", recommendNote: "Her kart gerçek bir Functivo sayfasını açar. Veri kümesinde bulunmayan yazar portreleri yerine kaynak adları gösterilir.", backHome: "Siteye dön", footer: "Tüm hakları saklıdır.", top: "Yukarı dön ↑", verified: "Doğrulandı", source: "Kaynak", openCard: "Bilgi kaydını aç",
      type: {definition:"Tanım",company:"Şirket",brand:"Marka",device:"Cihaz",product:"Ürün"}
    },
    id: {
      heroKicker: "Sorotan teknis",
      heroTitle: "Kartu pengetahuan bertumpuk interaktif untuk Functivo Knowledge Hub",
      heroDesc: "Komponen kartu bertumpuk siap pakai dengan interaksi hover dan geser penuh, terhubung langsung ke entri teknologi terverifikasi yang menggunakan sumber resmi.",
      primaryBtn: "Pratinjau di bagian Terkini", secondaryBtn: "Jelajahi direktori pengetahuan",
      homeKicker: "Di beranda", homeTitle: "Tumpukan sorotan terbaru", homeDesc: "Menampilkan tujuh entri terbaru atau unggulan dengan pratinjau sumber dan tanggal verifikasi.", openAll: "Lihat semua entri ↗", deckHint: "Arahkan kursor atau geser kartu secara horizontal", categoryKicker: "Di halaman kategori", categoryTitle: "Profil rujukan di kategori Perangkat", categoryDesc: "Tempatkan di bawah pengantar kategori untuk menyorot perangkat dan produk dalam bidang ini.", openCategory: "Buka kategori Perangkat ↗", categoryHint: "Tata letak lebih ringkas untuk halaman dalam",
      relatedKicker: "Di halaman profil rujukan", relatedTitle: "Entri terkait yang melengkapi topik", relatedDesc: "Tempatkan di bagian akhir halaman setelah fakta dan sumber untuk mengarahkan ke entri terhubung langsung.", openRecord: "Pratinjau profil perangkat ↗", relatedHint: "Setiap kartu tertaut ke entri yang ada",
      recommendKicker: "Rekomendasi penempatan", recommendTitle: "Di mana efek ini sebaiknya digunakan?", recommendHome: "Beranda", recommendHomeDesc: "Gunakan ukuran penuh pada bagian Konten Terbaru setelah spanduk; inilah penempatan utama yang paling menonjol.", recommendCategory: "Halaman kategori", recommendCategoryDesc: "Gunakan versi yang lebih ringkas untuk entri terkait tanpa menutupi daftar topik.", recommendRecord: "Halaman entri", recommendRecordDesc: "Gunakan hanya di bagian bawah halaman agar fakta dan sumber tetap menjadi fokus bacaan.", recommendNote: "Setiap kartu membuka halaman Functivo asli. Nama sumber ditampilkan menggantikan potret penulis yang tidak tersedia pada himpunan data.", backHome: "Kembali ke situs", footer: "Seluruh hak cipta dilindungi.", top: "Kembali ke atas ↑", verified: "Terverifikasi", source: "Sumber", openCard: "Buka entri pengetahuan",
      type: {definition:"Definisi",company:"Perusahaan",brand:"Merek",device:"Perangkat",product:"Produk"}
    }
  };
  const $ = (s, root=document) => root.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const BIDI_LTR_RE = /(\([A-Za-z0-9](?:[A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9])?\)|\b[A-Za-z][A-Za-z0-9]*(?:[./+\-–—:][A-Za-z0-9]+)*(?:(?:\s+[—–-]\s+|\s+)(?:[A-Za-z0-9][A-Za-z0-9./+\-–—:]*|\([A-Za-z0-9](?:[A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9])?\)))*|\b\d{4}-\d{2}-\d{2}\b|\b\d+(?:\.\d+)+%?(?=\s|$|[،,.؛:)]))/g;
  const bidiEsc = value => {
    const s = String(value ?? "");
    if (lang !== "ar" && lang !== "ur") return esc(s);
    if (!/[A-Za-z]/.test(s) && !/\d{4}-\d{2}-\d{2}/.test(s) && !/\d+\.\d+/.test(s)) return esc(s);
    let out = "", last = 0, m;
    BIDI_LTR_RE.lastIndex = 0;
    while ((m = BIDI_LTR_RE.exec(s)) !== null) {
      if (m.index > last) out += esc(s.slice(last, m.index));
      out += `<span class="fkh-bidi-ltr" dir="ltr">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    if (last < s.length) out += esc(s.slice(last));
    return out;
  };
  let lang = "ar";
  try { lang = localStorage.getItem("functivo-knowledge-hub:language-v1") || "ar"; } catch {}
  if (!dictionaries[lang]) lang = "ar";
  const t = () => dictionaries[lang];
  function dateLabel(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
    const date = new Date(`${value}T12:00:00`);
    const locale = lang === "ur" ? "ur-PK" : lang === "id" ? "id-ID" : lang === "tr" ? "tr-TR" : lang === "bn" ? "bn-BD" : lang === "hi" ? "hi-IN" : lang === "ko" ? "ko-KR" : lang === "ja" ? "ja-JP" : lang === "zh" ? "zh-CN" : lang === "ru" ? "ru-RU" : lang === "pt" ? "pt-BR" : lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : lang === "en" ? "en-US" : "ar-EG";
    return new Intl.DateTimeFormat(locale, {day:"numeric",month:"short",year:"numeric"}).format(date);
  }
  function card(record) {
    const urRecord = window.FUNCTIVO_RECORDS_UR?.byId?.[record.id];
    const idRecord = window.FUNCTIVO_RECORDS_ID?.byId?.[record.id];
    const trRecord = window.FUNCTIVO_RECORDS_TR?.byId?.[record.id];
    const bnRecord = window.FUNCTIVO_RECORDS_BN?.byId?.[record.id];
    const hiRecord = window.FUNCTIVO_RECORDS_HI?.byId?.[record.id];
    const koRecord = window.FUNCTIVO_RECORDS_KO?.byId?.[record.id];
    const jaRecord = window.FUNCTIVO_RECORDS_JA?.byId?.[record.id];
    const zhRecord = window.FUNCTIVO_RECORDS_ZH?.byId?.[record.id];
    const ruRecord = window.FUNCTIVO_RECORDS_RU?.byId?.[record.id];
    const ptRecord = window.FUNCTIVO_RECORDS_PT?.byId?.[record.id];
    const itRecord = window.FUNCTIVO_RECORDS_IT?.byId?.[record.id];
    const deRecord = window.FUNCTIVO_RECORDS_DE?.byId?.[record.id];
    const frRecord = window.FUNCTIVO_RECORDS_FR?.byId?.[record.id];
    const esRecord = window.FUNCTIVO_RECORDS_ES?.byId?.[record.id];
    const title = lang === "ur" ? (urRecord?.title || record.titleEn || record.title) : lang === "id" ? (idRecord?.title || record.titleEn || record.title) : lang === "tr" ? (trRecord?.title || record.titleEn || record.title) : lang === "bn" ? (bnRecord?.title || record.titleEn || record.title) : lang === "hi" ? (hiRecord?.title || record.titleEn || record.title) : lang === "ko" ? (koRecord?.title || record.titleEn || record.title) : lang === "ja" ? (jaRecord?.title || record.titleEn || record.title) : lang === "zh" ? (zhRecord?.title || record.titleEn || record.title) : lang === "ru" ? (ruRecord?.title || record.titleEn || record.title) : lang === "pt" ? (ptRecord?.title || record.titleEn || record.title) : lang === "it" ? (itRecord?.title || record.titleEn || record.title) : lang === "de" ? (deRecord?.title || record.titleEn || record.title) : lang === "fr" ? (frRecord?.title || record.titleEn || record.title) : lang === "es" ? (esRecord?.title || record.titleEn || record.title) : lang === "en" ? record.titleEn : record.title;
    const s0 = record.sources?.[0];
    const source = (lang === "ru"
      ? (s0?.publisherRu || (s0?.publisherEn && !/[\u0600-\u06FF]/.test(s0.publisherEn) ? s0.publisherEn : "") || (s0?.publisher && !/[\u0600-\u06FF]/.test(s0.publisher) ? s0.publisher : ""))
      : s0?.publisher) || (lang === "ur" ? "مصدقہ ماخذ" : lang === "id" ? "Sumber terdokumentasi" : lang === "tr" ? "Doğrulanmış kaynak" : lang === "bn" ? "যাচাইকৃত উৎস" : lang === "hi" ? "सत्यापित स्रोत" : lang === "ko" ? "검증된 출처" : lang === "ja" ? "確認済みソース" : lang === "zh" ? "已核验来源" : lang === "ru" ? "Документированный источник" : lang === "pt" ? "Fonte documentada" : lang === "it" ? "Fonte documentata" : lang === "de" ? "Belegte Quelle" : lang === "fr" ? "Source documentée" : lang === "es" ? "Fuente documentada" : lang === "en" ? "Documented source" : "مصدر موثق");
    const date = dateLabel(record.lastVerified);
    const label = t().type[record.type] || (lang === "ur" ? "ریکارڈ" : lang === "id" ? "Entri" : lang === "tr" ? "Kayıt" : lang === "bn" ? "রেকর্ড" : lang === "hi" ? "रिकॉर्ड" : lang === "ko" ? "항목" : lang === "ja" ? "項目" : lang === "zh" ? "条目" : lang === "ru" ? "Запись" : lang === "pt" ? "Registo" : lang === "it" ? "Scheda" : lang === "de" ? "Eintrag" : lang === "fr" ? "Fiche" : lang === "es" ? "Registro" : lang === "en" ? "Record" : "سجل");
    const href = `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(record.id)}&lang=${encodeURIComponent(lang)}`;
    return `<a class="stack-card" href="${href}" aria-label="${esc(t().openCard)}: ${esc(title)}"><span class="stack-card-header"><span class="card-badge">${bidiEsc(label)}</span><time class="card-date" datetime="${esc(record.lastVerified||"")}">${esc(t().verified)}${date ? ` <span class="fkh-meta-sep" aria-hidden="true">·</span> ${esc(date)}` : ""}</time></span><h3 class="card-title">${bidiEsc(title)}</h3><span class="card-author"><span class="source-avatar" aria-hidden="true">↗</span><span class="source-copy"><small>${esc(t().source)}</small><strong class="author-name">${bidiEsc(source)}</strong></span><svg class="card-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>`;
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
    document.body.classList.toggle("page-en", lang !== "ar");
    document.body.classList.toggle("page-es", lang === "es");
    document.body.classList.toggle("page-fr", lang === "fr");
    document.body.classList.toggle("page-de", lang === "de");
    document.body.classList.toggle("page-it", lang === "it");
    document.body.classList.toggle("page-pt", lang === "pt");
    document.body.classList.toggle("page-ru", lang === "ru");
    document.body.classList.toggle("page-zh", lang === "zh");
    document.body.classList.toggle("page-ja", lang === "ja");
    document.body.classList.toggle("page-ko", lang === "ko");
    document.body.classList.toggle("page-hi", lang === "hi");
    document.body.classList.toggle("page-bn", lang === "bn");
    document.body.classList.toggle("page-tr", lang === "tr");
    document.body.classList.toggle("page-id", lang === "id");
    document.body.classList.toggle("page-ur", lang === "ur");
    $("#languageLabel").textContent = dict.langName;
    document.querySelectorAll("[data-label]").forEach(node => {
      const value = dict[node.dataset.label];
      if (typeof value === "string") node.innerHTML = value;
    });
    document.querySelectorAll("[data-lang]").forEach(button => button.classList.toggle("selected", button.dataset.lang === lang));
    document.querySelectorAll("[data-deck][data-step]").forEach(button => button.setAttribute("aria-label",
      lang === "ur" ? (button.dataset.step === "1" ? "اگلے کارڈز" : "پچھلے کارڈز")
      : lang === "id" ? (button.dataset.step === "1" ? "Kartu berikutnya" : "Kartu sebelumnya")
      : lang === "tr" ? (button.dataset.step === "1" ? "Sonraki kartlar" : "Önceki kartlar")
      : lang === "bn" ? (button.dataset.step === "1" ? "পরবর্তী কার্ড" : "পূর্ববর্তী কার্ড")
      : lang === "hi" ? (button.dataset.step === "1" ? "अगले कार्ड" : "पिछले कार्ड")
      : lang === "ko" ? (button.dataset.step === "1" ? "다음 카드" : "이전 카드")
      : lang === "ja" ? (button.dataset.step === "1" ? "次のカード" : "前のカード")
      : lang === "zh" ? (button.dataset.step === "1" ? "下一组卡片" : "上一组卡片")
      : lang === "ru" ? (button.dataset.step === "1" ? "Следующие карточки" : "Предыдущие карточки")
      : lang === "pt" ? (button.dataset.step === "1" ? "Cartões seguintes" : "Cartões anteriores")
      : lang === "it" ? (button.dataset.step === "1" ? "Schede successive" : "Schede precedenti")
      : lang === "de" ? (button.dataset.step === "1" ? "Nächste Karten" : "Vorherige Karten")
      : lang === "fr" ? (button.dataset.step === "1" ? "Cartes suivantes" : "Cartes précédentes")
      : lang === "es" ? (button.dataset.step === "1" ? "Tarjetas siguientes" : "Tarjetas anteriores")
      : lang === "en" ? (button.dataset.step === "1" ? "Next cards" : "Previous cards")
      : (button.dataset.step === "1" ? "البطاقات التالية" : "البطاقات السابقة")));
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
