import { createKnowledgeGraph } from './phase10-graph-model.mjs';

(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const SUPPORTED_LANGS = ['ar','en','es','fr','de','it','pt','ru','zh','ja','ko','hi','bn','tr','id','ur'];
  const rawLang = String(new URLSearchParams(location.search).get('lang') || '').trim().toLowerCase();
  const state = { language: SUPPORTED_LANGS.includes(rawLang) ? rawLang : 'ar', nodes: [], edges: [], selected: 'category:drivers', compare: [] };
  const labels = {
    ar: { field: 'مجال', topic: 'موضوع', record: 'سجل منشور', software: 'برنامج', driver: 'تعريف جهاز', os: 'إصدار نظام', device: 'فئة أجهزة', osUpdate: 'تحديث نظام', scope: 'نطاق نظام لدى المورد', belongs: 'ينتمي إلى المجال', compatibility: 'علاقة توافق مسندة إلى المورد', selector: 'يتطلب اختيار النظام من صفحة المورد', applies: 'التحديث مرتبط بهذا الإصدار', related: 'سجل مرتبط صراحةً', vendorSource: 'مصدر المورد', fieldCol: 'الخاصية', openDetails: 'تفاصيل السجل داخل Functivo', none: 'لا توجد علاقات موثقة متاحة لهذا العنصر بعد.', center: 'العنصر المركزي', missing: 'غير متاح في السجل', choose: 'اختر عنصرين على الأقل لبدء المقارنة.', max: 'يمكن اختيار أربعة عناصر كحد أقصى.', noItems: 'لا توجد عناصر منشورة من هذا النوع في المكتبة العامة.', search: 'ابحث بالاسم أو المعرف', count: 'عنصرًا', relationships: 'علاقة', languageButton: 'EN', noResults: 'لا توجد نتائج مطابقة.', pageTitle: 'العلاقات المعرفية والمقارنة | Functivo Knowledge Hub', pageDesc: 'استكشف العلاقات الموثقة بين الموضوعات والأجهزة والبرامج والتعريفات وقارن السجلات المعرفية.' },
    en: { field: 'Field', topic: 'Topic', record: 'Published record', software: 'Software', driver: 'Device driver', os: 'OS release', device: 'Device category', osUpdate: 'OS update', scope: 'Vendor OS scope', belongs: 'Belongs to field', compatibility: 'Vendor-listed compatibility', selector: 'OS must be selected on vendor page', applies: 'Update applies to this release', related: 'Explicit related record', vendorSource: 'Vendor source', fieldCol: 'Field', openDetails: 'Open Functivo details', none: 'No verified relationship is available for this item yet.', center: 'Central item', missing: 'Not recorded', choose: 'Choose at least two items to compare.', max: 'You can select up to four items.', noItems: 'No published items of this type are available in the public library.', search: 'Search by name or ID', count: 'items', relationships: 'relationships', languageButton: 'عربي', noResults: 'No matching results.', pageTitle: 'Knowledge Relationships & Comparison | Functivo Knowledge Hub', pageDesc: 'Explore verified relationships across topics, devices, software, drivers and compare reference entries.' },
    es: { field: 'Campo', topic: 'Tema', record: 'Registro publicado', software: 'Software', driver: 'Controlador', os: 'Versión de SO', device: 'Categoría de dispositivo', osUpdate: 'Actualización de SO', scope: 'Alcance de SO del fabricante', belongs: 'Pertenece al campo', compatibility: 'Compatibilidad indicada por el fabricante', selector: 'El SO debe seleccionarse en la web del fabricante', applies: 'Actualización aplicable a esta versión', related: 'Registro relacionado explícitamente', vendorSource: 'Fuente del fabricante', fieldCol: 'Propiedad', openDetails: 'Ver detalles en Functivo', none: 'Aún no hay relaciones verificadas disponibles para este elemento.', center: 'Elemento central', missing: 'No registrado', choose: 'Elige al menos dos elementos para comparar.', max: 'Puedes seleccionar hasta cuatro elementos.', noItems: 'No hay elementos publicados de este tipo en la biblioteca pública.', search: 'Buscar por nombre o ID', count: 'elementos', relationships: 'relaciones', languageButton: 'ES', noResults: 'Sin resultados coincidentes.', graphAria: 'Gráfico de relaciones de la base de conocimiento', pageTitle: 'Relaciones de conocimiento y comparación | Functivo Knowledge Hub', pageDesc: 'Explora relaciones verificadas entre temas, dispositivos, software y controladores y compara entradas de referencia.' },
    fr: { field: 'Domaine', topic: 'Sujet', record: 'Fiche publiée', software: 'Logiciel', driver: 'Pilote', os: 'Version OS', device: 'Catégorie d’appareil', osUpdate: 'Mise à jour OS', scope: 'Périmètre OS fournisseur', belongs: 'Appartient au domaine', compatibility: 'Compatibilité listée par le fournisseur', selector: 'L’OS doit être choisi sur la page fournisseur', applies: 'Mise à jour applicable à cette version', related: 'Fiche explicitement liée', vendorSource: 'Source fournisseur', fieldCol: 'Propriété', openDetails: 'Ouvrir les détails Functivo', none: 'Aucune relation vérifiée n’est encore disponible pour cet élément.', center: 'Élément central', missing: 'Non renseigné', choose: 'Choisissez au moins deux éléments à comparer.', max: 'Vous pouvez sélectionner jusqu’à quatre éléments.', noItems: 'Aucun élément publié de ce type dans la bibliothèque publique.', search: 'Rechercher par nom ou ID', count: 'éléments', relationships: 'relations', languageButton: 'FR', noResults: 'Aucun résultat correspondant.', pageTitle: 'Relations de connaissances et comparaison | Functivo Knowledge Hub', pageDesc: 'Explorez les relations vérifiées entre sujets, appareils, logiciels et pilotes et comparez les fiches.' },
    de: { field: 'Bereich', topic: 'Thema', record: 'Veröffentlichter Eintrag', software: 'Software', driver: 'Treiber', os: 'OS-Version', device: 'Gerätekategorie', osUpdate: 'OS-Update', scope: 'Hersteller-OS-Bereich', belongs: 'Gehört zum Bereich', compatibility: 'Vom Hersteller gelistete Kompatibilität', selector: 'OS auf Herstellerseite auswählen', applies: 'Update gilt für diese Version', related: 'Explizit verknüpfter Eintrag', vendorSource: 'Herstellerquelle', fieldCol: 'Eigenschaft', openDetails: 'Details in Functivo öffnen', none: 'Für dieses Element liegen noch keine geprüften Beziehungen vor.', center: 'Zentrales Element', missing: 'Nicht erfasst', choose: 'Wählen Sie mindestens zwei Elemente zum Vergleich.', max: 'Maximal vier Elemente auswählbar.', noItems: 'Keine veröffentlichten Einträge dieses Typs in der öffentlichen Bibliothek.', search: 'Nach Name oder ID suchen', count: 'Elemente', relationships: 'Beziehungen', languageButton: 'DE', noResults: 'Keine passenden Ergebnisse.', pageTitle: 'Wissensbeziehungen und Vergleich | Functivo Knowledge Hub', pageDesc: 'Erkunden Sie geprüfte Beziehungen zwischen Themen, Geräten, Software und Treibern und vergleichen Sie Einträge.' },
    it: { field: 'Ambito', topic: 'Argomento', record: 'Scheda pubblicata', software: 'Software', driver: 'Driver', os: 'Versione SO', device: 'Categoria dispositivo', osUpdate: 'Aggiornamento SO', scope: 'Ambito SO produttore', belongs: 'Appartiene all’ambito', compatibility: 'Compatibilità indicata dal produttore', selector: 'Selezionare il SO sulla pagina del produttore', applies: 'Aggiornamento applicabile a questa versione', related: 'Scheda correlata esplicitamente', vendorSource: 'Fonte produttore', fieldCol: 'Proprietà', openDetails: 'Apri dettagli Functivo', none: 'Nessuna relazione verificata disponibile per questo elemento.', center: 'Elemento centrale', missing: 'Non registrato', choose: 'Scegli almeno due elementi da confrontare.', max: 'Puoi selezionare fino a quattro elementi.', noItems: 'Nessun elemento pubblicato di questo tipo nella biblioteca pubblica.', search: 'Cerca per nome o ID', count: 'elementi', relationships: 'relazioni', languageButton: 'IT', noResults: 'Nessun risultato corrispondente.', pageTitle: 'Relazioni conoscitive e confronto | Functivo Knowledge Hub', pageDesc: 'Esplora le relazioni verificate tra argomenti, dispositivi, software e driver e confronta le schede.' },
    pt: { field: 'Área', topic: 'Tema', record: 'Registo publicado', software: 'Software', driver: 'Controlador', os: 'Versão de SO', device: 'Categoria de dispositivo', osUpdate: 'Atualização de SO', scope: 'Âmbito de SO do fabricante', belongs: 'Pertence à área', compatibility: 'Compatibilidade indicada pelo fabricante', selector: 'Selecionar o SO na página do fabricante', applies: 'Atualização aplicável a esta versão', related: 'Registo relacionado explicitamente', vendorSource: 'Fonte do fabricante', fieldCol: 'Propriedade', openDetails: 'Abrir detalhes no Functivo', none: 'Ainda não existem relações verificadas para este item.', center: 'Item central', missing: 'Não registado', choose: 'Escolha pelo menos dois itens para comparar.', max: 'Pode selecionar até quatro itens.', noItems: 'Não há itens publicados deste tipo na biblioteca pública.', search: 'Pesquisar por nome ou ID', count: 'itens', relationships: 'relações', languageButton: 'PT', noResults: 'Sem resultados correspondentes.', pageTitle: 'Relações de conhecimento e comparação | Functivo Knowledge Hub', pageDesc: 'Explore relações verificadas entre temas, dispositivos, software e controladores e compare registos.' },
    ru: { field: 'Раздел', topic: 'Тема', record: 'Опубликованная запись', software: 'Программа', driver: 'Драйвер', os: 'Выпуск ОС', device: 'Категория устройств', osUpdate: 'Обновление ОС', scope: 'Поддерживаемые ОС поставщика', belongs: 'Относится к разделу', compatibility: 'Совместимость по данным поставщика', selector: 'Необходимо выбрать ОС на сайте поставщика', applies: 'Обновление относится к этому выпуску', related: 'Явно связанная запись', vendorSource: 'Источник поставщика', fieldCol: 'Параметр', openDetails: 'Подробнее в Functivo', none: 'Для этого элемента пока нет подтверждённых связей.', center: 'Центральный элемент', missing: 'Не указано', choose: 'Выберите минимум два элемента для сравнения.', max: 'Можно выбрать не более четырёх элементов.', noItems: 'В публичной библиотеке нет опубликованных элементов этого типа.', search: 'Поиск по названию или ID', count: 'элементов', relationships: 'связей', languageButton: 'RU', noResults: 'Совпадений не найдено.', pageTitle: 'Связи знаний и сравнение | Functivo Knowledge Hub', pageDesc: 'Изучайте проверенные связи между темами, устройствами, программами и драйверами и сравнивайте записи.' },
    zh: { field: '领域', topic: '主题', record: '已发布记录', software: '软件', driver: '设备驱动', os: '操作系统版本', device: '设备类别', osUpdate: '系统更新', scope: '厂商系统支持范围', belongs: '所属领域', compatibility: '厂商列出的兼容性', selector: '需在厂商页面选择操作系统', applies: '更新适用于此版本', related: '显式关联记录', vendorSource: '厂商来源', fieldCol: '属性', openDetails: '在 Functivo 查看详情', none: '此条目暂无已核验的关联关系。', center: '中心条目', missing: '未记录', choose: '请至少选择两项进行比较。', max: '最多可选择四项。', noItems: '公共知识库中暂无此类已发布条目。', search: '按名称或 ID 搜索', count: '项', relationships: '条关系', languageButton: '中文', noResults: '未找到匹配结果。', pageTitle: '知识关系与对比 | Functivo Knowledge Hub', pageDesc: '探索主题、设备、软件与驱动之间的已核验关系，并对比参考条目。' },
    ja: { field: '分野', topic: 'トピック', record: '公開レコード', software: 'ソフトウェア', driver: 'ドライバ', os: 'OS バージョン', device: '機器カテゴリ', osUpdate: 'OS 更新', scope: 'メーカー対応 OS 範囲', belongs: '所属分野', compatibility: 'メーカー記載の互換性', selector: 'メーカーページで OS を選択', applies: 'このリリース向けの更新', related: '明示的な関連レコード', vendorSource: 'メーカーソース', fieldCol: '項目', openDetails: 'Functivo で詳細を見る', none: 'この項目にはまだ確認済みの関連情報がありません。', center: '中心項目', missing: '未記録', choose: '比較するには 2 件以上選択してください。', max: '最大 4 件まで選択できます。', noItems: '公開ライブラリにこの種類の項目はありません。', search: '名前または ID で検索', count: '件', relationships: '件の関連', languageButton: '日本語', noResults: '一致する結果がありません。', pageTitle: '知識の関連性と比較 | Functivo Knowledge Hub', pageDesc: 'トピック・機器・ソフトウェア・ドライバ間の検証済み関連性を探索し、参照項目を比較できます。' },
    ko: { field: '분야', topic: '주제', record: '공개 기록', software: '소프트웨어', driver: '드라이버', os: 'OS 버전', device: '기기 범주', osUpdate: 'OS 업데이트', scope: '제조사 OS 지원 범위', belongs: '소속 분야', compatibility: '제조사 명시 호환성', selector: '제조사 페이지에서 OS 선택 필요', applies: '이 버전에 적용되는 업데이트', related: '명시적 관련 기록', vendorSource: '제조사 출처', fieldCol: '항목', openDetails: 'Functivo 상세 보기', none: '이 항목에 대해 아직 확인된 관계가 없습니다.', center: '중심 항목', missing: '미기재', choose: '비교하려면 최소 2개 항목을 선택하세요.', max: '최대 4개까지 선택할 수 있습니다.', noItems: '공개 라이브러리에 이 유형의 게시 항목이 없습니다.', search: '이름 또는 ID 검색', count: '개 항목', relationships: '개 관계', languageButton: '한국어', noResults: '일치하는 결과가 없습니다.', pageTitle: '지식 관계 및 비교 | Functivo Knowledge Hub', pageDesc: '주제, 기기, 소프트웨어, 드라이버 간의 검증된 관계를 탐색하고 참조 항목을 비교합니다.' },
    hi: { field: 'क्षेत्र', topic: 'विषय', record: 'प्रकाशित प्रविष्टि', software: 'सॉफ़्टवेयर', driver: 'डिवाइस ड्राइवर', os: 'ओएस संस्करण', device: 'उपकरण श्रेणी', osUpdate: 'ओएस अपडेट', scope: 'निर्माता ओएस दायरा', belongs: 'क्षेत्र से संबंधित', compatibility: 'निर्माता द्वारा सूचीबद्ध संगतता', selector: 'निर्माता पृष्ठ पर ओएस चुनना आवश्यक', applies: 'इस संस्करण पर लागू अपडेट', related: 'स्पष्ट रूप से संबंधित प्रविष्टि', vendorSource: 'निर्माता स्रोत', fieldCol: 'गुण', openDetails: 'Functivo विवरण खोलें', none: 'इस प्रविष्टि के लिए अभी कोई सत्यापित संबंध उपलब्ध नहीं है।', center: 'केंद्रीय प्रविष्टि', missing: 'दर्ज नहीं है', choose: 'तुलना के लिए कम से कम दो प्रविष्टियाँ चुनें।', max: 'अधिकतम चार प्रविष्टियाँ चुनी जा सकती हैं।', noItems: 'सार्वजनिक लाइब्रेरी में इस प्रकार की कोई प्रकाशित प्रविष्टि नहीं है।', search: 'नाम या आईडी से खोजें', count: 'प्रविष्टियाँ', relationships: 'संबंध', languageButton: 'हिन्दी', noResults: 'कोई मिलान परिणाम नहीं।', pageTitle: 'ज्ञान संबंध और तुलना | Functivo Knowledge Hub', pageDesc: 'विषयों, उपकरणों, सॉफ़्टवेयर और ड्राइवरों के बीच सत्यापित संबंध देखें और प्रविष्टियों की तुलना करें।' },
    bn: { field: 'ক্ষেত্র', topic: 'বিষয়', record: 'প্রকাশিত রেকর্ড', software: 'সফটওয়্যার', driver: 'ডিভাইস ড্রাইভার', os: 'OS সংস্করণ', device: 'ডিভাইস বিভাগ', osUpdate: 'OS আপডেট', scope: 'নির্মাতা OS পরিসর', belongs: 'ক্ষেত্রের অন্তর্গত', compatibility: 'নির্মাতা তালিকাভুক্ত সামঞ্জস্য', selector: 'নির্মাতা পৃষ্ঠায় OS নির্বাচন করা প্রয়োজন', applies: 'এই সংস্করণে প্রযোজ্য আপডেট', related: 'সুস্পষ্টভাবে সম্পর্কিত রেকর্ড', vendorSource: 'নির্মাতা উৎস', fieldCol: 'বৈশিষ্ট্য', openDetails: 'Functivo বিস্তারিত খুলুন', none: 'এই আইটেমের জন্য এখনো কোনো যাচাইকৃত সম্পর্ক নেই।', center: 'কেন্দ্রীয় আইটেম', missing: 'নথিভুক্ত নয়', choose: 'তুলনার জন্য অন্তত দুটি আইটেম নির্বাচন করুন।', max: 'সর্বোচ্চ চারটি আইটেম নির্বাচন করা যায়।', noItems: 'পাবলিক লাইব্রেরিতে এই ধরনের কোনো প্রকাশিত আইটেম নেই।', search: 'নাম বা ID দিয়ে খুঁজুন', count: 'টি আইটেম', relationships: 'টি সম্পর্ক', languageButton: 'বাংলা', noResults: 'কোনো মিল থাকা ফলাফল নেই।', pageTitle: 'জ্ঞান সম্পর্ক ও তুলনা | Functivo Knowledge Hub', pageDesc: 'বিষয়, ডিভাইস, সফটওয়্যার ও ড্রাইভারের মধ্যে যাচাইকৃত সম্পর্ক অন্বেষণ করুন এবং এন্ট্রি তুলনা করুন।' },
    tr: { field: 'Alan', topic: 'Konu', record: 'Yayımlanan kayıt', software: 'Yazılım', driver: 'Cihaz sürücüsü', os: 'OS sürümü', device: 'Cihaz kategorisi', osUpdate: 'OS güncellemesi', scope: 'Üretici OS kapsamı', belongs: 'Alana aittir', compatibility: 'Üreticinin listelediği uyumluluk', selector: 'İşletim sistemi üretici sayfasında seçilmelidir', applies: 'Güncelleme bu sürüme uygulanır', related: 'Doğrudan ilişkili kayıt', vendorSource: 'Üretici kaynağı', fieldCol: 'Özellik', openDetails: 'Functivo ayrıntılarını aç', none: 'Bu öğe için henüz doğrulanmış bir ilişki yok.', center: 'Merkez öğe', missing: 'Kayıtlı değil', choose: 'Karşılaştırmak için en az iki öğe seçin.', max: 'En fazla dört öğe seçebilirsiniz.', noItems: 'Herkese açık kütüphanede bu türde yayımlanan öğe yok.', search: 'Ad veya kimlikle ara', count: 'öğe', relationships: 'ilişki', languageButton: 'Türkçe', noResults: 'Eşleşen sonuç yok.', pageTitle: 'Bilgi İlişkileri ve Karşılaştırma | Functivo Knowledge Hub', pageDesc: 'Konular, cihazlar, yazılımlar ve sürücüler arasındaki doğrulanmış ilişkileri keşfedin ve kayıtları karşılaştırın.' },
    id: { field: 'Bidang', topic: 'Topik', record: 'Entri terpublikasi', software: 'Perangkat lunak', driver: 'Driver perangkat', os: 'Rilis OS', device: 'Kategori perangkat', osUpdate: 'Pembaruan OS', scope: 'Cakupan OS vendor', belongs: 'Termasuk dalam bidang', compatibility: 'Kompatibilitas resmi vendor', selector: 'OS harus dipilih di halaman vendor', applies: 'Pembaruan berlaku untuk rilis ini', related: 'Entri terkait eksplisit', vendorSource: 'Sumber vendor', fieldCol: 'Properti', openDetails: 'Buka detail di Functivo', none: 'Belum ada hubungan terverifikasi yang tersedia untuk item ini.', center: 'Item pusat', missing: 'Tidak tercatat', choose: 'Pilih minimal dua item untuk dibandingkan.', max: 'Anda dapat memilih hingga empat item.', noItems: 'Tidak ada item terpublikasi untuk jenis ini di pustaka publik.', search: 'Cari menurut nama atau ID', count: 'item', relationships: 'hubungan', languageButton: 'Bahasa Indonesia', noResults: 'Tidak ada hasil yang cocok.', pageTitle: 'Hubungan Pengetahuan & Perbandingan | Functivo Knowledge Hub', pageDesc: 'Jelajahi hubungan terverifikasi antar topik, perangkat, perangkat lunak, dan driver serta bandingkan entri referensi.' },
    ur: { field: 'شعبہ', topic: 'موضوع', record: 'شائع شدہ ریکارڈ', software: 'سافٹ ویئر', driver: 'ڈیوائس ڈرائیور', os: 'آپریٹنگ سسٹم ریلیز', device: 'ڈیوائس زمرہ', osUpdate: 'OS اپ ڈیٹ', scope: 'وینڈر OS دائرہ', belongs: 'اس شعبے سے متعلق ہے', compatibility: 'وینڈر کی فہرست کردہ مطابقت', selector: 'وینڈر کے صفحے پر OS منتخب کریں', applies: 'یہ اپ ڈیٹ اس ریلیز پر لاگو ہے', related: 'واضح طور پر متعلقہ ریکارڈ', vendorSource: 'وینڈر ماخذ', fieldCol: 'خصوصیت', openDetails: 'Functivo میں تفصیلات کھولیں', none: 'اس آئٹم کے لیے ابھی کوئی تصدیق شدہ تعلق دستیاب نہیں۔', center: 'مرکزی آئٹم', missing: 'درج نہیں', choose: 'موازنہ کرنے کے لیے کم از کم دو آئٹمز منتخب کریں۔', max: 'آپ زیادہ سے زیادہ چار آئٹمز منتخب کر سکتے ہیں۔', noItems: 'عوامی لائبریری میں اس قسم کے کوئی شائع شدہ آئٹمز نہیں ہیں۔', search: 'نام یا ID سے تلاش کریں', count: 'آئٹمز', relationships: 'تعلقات', languageButton: 'اردو', noResults: 'کوئی مماثل نتائج نہیں ملے۔', pageTitle: 'علمی تعلقات اور موازنہ | Functivo Knowledge Hub', pageDesc: 'موضوعات، آلات، سافٹ ویئر اور ڈرائیورز کے درمیان تصدیق شدہ تعلقات دریافت کریں اور حوالہ جاتی اندراجات کا موازنہ کریں۔' }
  };
  const t = key => (labels[state.language] || (state.language === "ar" ? labels.ar : labels.en))[key] || labels.en[key] || key;
  function buildGraph() {
    const graph = createKnowledgeGraph({
      categories: window.FUNCTIVO_DATA?.categories || [],
      topics: window.FUNCTIVO_TAXONOMY?.topics || [],
      records: window.FUNCTIVO_RECORDS?.records || [],
      phase4: window.FUNCTIVO_PHASE4 || {},
      devices: window.FUNCTIVO_DEVICE_SECTIONS || [],
      language: state.language
    });
    state.nodes = graph.nodes;
    state.edges = graph.edges;
    $('#graphCounts').textContent = `${state.nodes.length} ${t('count')} · ${state.edges.length} ${t('relationships')}`;
    if (!state.nodes.some(node => node.id === state.selected)) state.selected = state.nodes.find(node => node.type === 'category')?.id || state.nodes[0]?.id || '';
  }

  function applyLanguage() {
    document.documentElement.lang = state.language;
    document.documentElement.dir = (state.language === "ar" || state.language === "ur") ? "rtl" : "ltr";
    document.querySelectorAll('[data-ar][data-en]').forEach(node => { node.textContent = node.dataset[state.language] || node.dataset.en || node.dataset.ar; });
    $('#explorerLanguage').textContent = t('languageButton');
    const graphSearch = $('#graphSearch');
    if (graphSearch) {
      graphSearch.placeholder = '';
      graphSearch.setAttribute('aria-label', t('search'));
    }
    const graphSvg = $('#relationshipGraph');
    if (graphSvg && labels[state.language]?.graphAria) graphSvg.setAttribute('aria-label', labels[state.language].graphAria);
    $('#graphCounts').textContent = `${state.nodes.length} ${t('count')} · ${state.edges.length} ${t('relationships')}`;
    const localizedTitle = t('pageTitle');
    const localizedDesc = t('pageDesc');
    document.title = localizedTitle;
    window.FUNCTIVO_UPDATE_SEO?.({ lang: state.language, title: localizedTitle, description: localizedDesc });
    buildGraph();
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
    renderComparePicker();
  }

  function relationLabel(edge) {
    if (edge.relation === 'belongs') return t('belongs');
    if (edge.relation === 'selector') return t('selector');
    if (edge.relation === 'applies-to-release') return t('applies');
    if (edge.relation === 'explicit-related') return t('related');
    return t('compatibility');
  }

  function renderGraphOptions(filter = '') {
    const query = filter.trim().toLocaleLowerCase();
    const options = state.nodes.filter(node => !query || `${node.title} ${node.rawId}`.toLocaleLowerCase().includes(query)).slice(0, 250);
    const select = $('#graphSelect');
    select.innerHTML = options.map(node => `<option value="${escapeHtml(node.id)}" ${node.id === state.selected ? 'selected' : ''}>${escapeHtml(node.title)} · ${escapeHtml(t(node.type === 'category' ? 'field' : node.type))}</option>`).join('');
    if (!options.some(node => node.id === state.selected) && options.length) state.selected = options[0].id;
    if (!options.length) select.innerHTML = `<option value="">${escapeHtml(t('noResults'))}</option>`;
  }

  function svgElement(tag, attributes = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
    return node;
  }

  function renderGraph() {
    const selected = state.nodes.find(node => node.id === state.selected);
    const svg = $('#relationshipGraph');
    svg.replaceChildren();
    if (!selected) return;
    const relationships = state.edges.filter(edge => edge.from === selected.id || edge.to === selected.id).slice(0, 12);
    const neighborIds = relationships.map(edge => edge.from === selected.id ? edge.to : edge.from);
    const neighbors = neighborIds.map(id => state.nodes.find(node => node.id === id)).filter(Boolean);
    $('#graphCenterTitle').textContent = selected.title;
    $('#graphCenterDescription').textContent = selected.description || selected.rawId;
    const center = { x: 400, y: 225 };
    const radius = neighbors.length > 7 ? 178 : 150;
    const positions = neighbors.map((node, index) => {
      const angle = (Math.PI * 2 * index / Math.max(1, neighbors.length)) - Math.PI / 2;
      return { node, x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius, edge: relationships[index] };
    });
    positions.forEach(point => svg.append(svgElement('line', { x1: center.x, y1: center.y, x2: point.x, y2: point.y, class: 'phase10-svg-edge' })));
    positions.forEach(point => {
      const group = svgElement('g', { role: 'button', tabindex: 0, 'aria-label': point.node.title, 'data-node-id': point.node.id, class: 'phase10-svg-selectable' });
      const color = point.node.type === 'category' ? '#7d5ccd' : point.node.type === 'scope' ? '#9b8b65' : point.node.type === 'topic' ? '#3a8d93' : '#7a66a7';
      group.append(svgElement('circle', { cx: point.x, cy: point.y, r: 28, fill: color, class: 'phase10-svg-node' }));
      const label = svgElement('text', { x: point.x, y: point.y, class: 'phase10-svg-label' });
      const rawLabel = point.node.title.length > 14 ? `${point.node.title.slice(0, 13)}…` : point.node.title;
      label.textContent = rawLabel;
      group.append(label);
      svg.append(group);
    });
    svg.append(svgElement('circle', { cx: center.x, cy: center.y, r: 48, class: 'phase10-svg-center' }));
    const centerLabel = svgElement('text', { x: center.x, y: center.y, class: 'phase10-svg-label' });
    centerLabel.textContent = selected.title.length > 20 ? `${selected.title.slice(0, 19)}…` : selected.title;
    svg.append(centerLabel);
    const centerCaption = svgElement('text', { x: center.x, y: 286, class: 'phase10-svg-caption' });
    centerCaption.textContent = t('center');
    svg.append(centerCaption);

    const list = $('#relationshipList');
    list.replaceChildren();
    if (!neighbors.length) {
      const p = document.createElement('p'); p.className = 'phase10-empty-note'; p.textContent = t('none'); list.append(p); return;
    }
    for (const point of positions) {
      const item = point.node;
      const link = document.createElement(item.href ? 'a' : 'span');
      link.className = 'phase10-relationship-item-main';
      if (item.href) link.href = item.href;
      const dot = document.createElement('span'); dot.className = 'phase10-node-dot';
      const copy = document.createElement('span');
      const title = document.createElement('b'); title.textContent = item.title;
      const sub = document.createElement('small'); sub.textContent = `${relationLabel(point.edge)} · ${item.rawId}`;
      copy.append(title, sub); link.append(dot, copy);
      const wrapper = document.createElement('div'); wrapper.className = 'phase10-relationship-item'; wrapper.append(link);
      if (point.edge.sourceUrl) {
        const source = document.createElement('a'); source.href = point.edge.sourceUrl; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = t('vendorSource'); source.className = 'phase10-source-link';
        wrapper.append(source);
      }
      list.append(wrapper);
    }
  }

  const compareFields = {
    software: [ ['publisher','publisher'], ['version','version'], ['releaseDate','releaseDate'], ['license','license'], ['platforms','platforms'], ['architectures','architectures'], ['requirements','requirements'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ],
    driver: [ ['manufacturer','manufacturer'], ['device','device'], ['driverName','driverName'], ['version','version'], ['releaseDate','releaseDate'], ['fileSize','fileSize'], ['operatingSystems','operatingSystems'], ['architectures','architectures'], ['compatibility','compatibility'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ],
    os: [ ['family','family'], ['version','version'], ['build','build'], ['channel','channel'], ['releaseDate','releaseDate'], ['architecture','architecture'], ['supportUntil','supportUntil'], ['requirements','requirements'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ]
  };
  const fieldLabels = {
    ar: { publisher:'الناشر', version:'الإصدار', releaseDate:'تاريخ الإصدار', license:'الترخيص', platforms:'الأنظمة', architectures:'المعمارية', requirements:'المتطلبات', officialUrl:'المصدر الرسمي', lastVerified:'آخر تحقق', manufacturer:'الشركة المصنعة', device:'الجهاز', driverName:'اسم حزمة التعريف', fileSize:'حجم الملف', operatingSystems:'أنظمة التشغيل', compatibility:'التوافق كما ورد في المصدر', family:'عائلة النظام', build:'البناء', channel:'القناة', supportUntil:'نهاية الدعم' },
    en: { publisher:'Publisher', version:'Version', releaseDate:'Release date', license:'License', platforms:'Platforms', architectures:'Architectures', requirements:'Requirements', officialUrl:'Official source', lastVerified:'Last verified', manufacturer:'Manufacturer', device:'Device', driverName:'Driver package', fileSize:'File size', operatingSystems:'Operating systems', compatibility:'Compatibility as listed by source', family:'OS family', build:'Build', channel:'Channel', supportUntil:'End of support' },
    es: { publisher:'Editor', version:'Versión', releaseDate:'Fecha de lanzamiento', license:'Licencia', platforms:'Plataformas', architectures:'Arquitecturas', requirements:'Requisitos', officialUrl:'Fuente oficial', lastVerified:'Última verificación', manufacturer:'Fabricante', device:'Dispositivo', driverName:'Paquete de controlador', fileSize:'Tamaño de archivo', operatingSystems:'Sistemas operativos', compatibility:'Compatibilidad indicada', family:'Familia de SO', build:'Compilación', channel:'Canal', supportUntil:'Fin de soporte' },
    fr: { publisher:'Éditeur', version:'Version', releaseDate:'Date de sortie', license:'Licence', platforms:'Plateformes', architectures:'Architectures', requirements:'Prérequis', officialUrl:'Source officielle', lastVerified:'Dernière vérification', manufacturer:'Fabricant', device:'Appareil', driverName:'Paquet pilote', fileSize:'Taille du fichier', operatingSystems:'Systèmes d’exploitation', compatibility:'Compatibilité indiquée', family:'Famille OS', build:'Build', channel:'Canal', supportUntil:'Fin du support' },
    de: { publisher:'Herausgeber', version:'Version', releaseDate:'Veröffentlichungsdatum', license:'Lizenz', platforms:'Plattformen', architectures:'Architekturen', requirements:'Anforderungen', officialUrl:'Offizielle Quelle', lastVerified:'Zuletzt geprüft', manufacturer:'Hersteller', device:'Gerät', driverName:'Treiberpaket', fileSize:'Dateigröße', operatingSystems:'Betriebssysteme', compatibility:'Angegebene Kompatibilität', family:'OS-Familie', build:'Build', channel:'Kanal', supportUntil:'Support-Ende' },
    it: { publisher:'Editore', version:'Versione', releaseDate:'Data di rilascio', license:'Licenza', platforms:'Piattaforme', architectures:'Architetture', requirements:'Requisiti', officialUrl:'Fonte ufficiale', lastVerified:'Ultima verifica', manufacturer:'Produttore', device:'Dispositivo', driverName:'Pacchetto driver', fileSize:'Dimensione file', operatingSystems:'Sistemi operativi', compatibility:'Compatibilità indicata', family:'Famiglia SO', build:'Build', channel:'Canale', supportUntil:'Fine supporto' },
    pt: { publisher:'Editora', version:'Versão', releaseDate:'Data de lançamento', license:'Licença', platforms:'Plataformas', architectures:'Arquiteturas', requirements:'Requisitos', officialUrl:'Fonte oficial', lastVerified:'Última verificação', manufacturer:'Fabricante', device:'Dispositivo', driverName:'Pacote de controlador', fileSize:'Tamanho do ficheiro', operatingSystems:'Sistemas operativos', compatibility:'Compatibilidade indicada', family:'Família de SO', build:'Compilação', channel:'Canal', supportUntil:'Fim do suporte' },
    ru: { publisher:'Издатель', version:'Версия', releaseDate:'Дата выпуска', license:'Лицензия', platforms:'Платформы', architectures:'Архитектуры', requirements:'Требования', officialUrl:'Официальный источник', lastVerified:'Последняя проверка', manufacturer:'Производитель', device:'Устройство', driverName:'Пакет драйвера', fileSize:'Размер файла', operatingSystems:'Операционные системы', compatibility:'Совместимость по источнику', family:'Семейство ОС', build:'Сборка', channel:'Канал', supportUntil:'Окончание поддержки' },
    zh: { publisher:'发布方', version:'版本', releaseDate:'发布日期', license:'许可证', platforms:'平台', architectures:'架构', requirements:'系统要求', officialUrl:'官方来源', lastVerified:'最近核验', manufacturer:'制造商', device:'设备', driverName:'驱动包', fileSize:'文件大小', operatingSystems:'操作系统', compatibility:'来源列出的兼容性', family:'系统家族', build:'内部版本', channel:'通道', supportUntil:'支持截止日期' },
    ja: { publisher:'発行元', version:'バージョン', releaseDate:'リリース日', license:'ライセンス', platforms:'プラットフォーム', architectures:'アーキテクチャ', requirements:'要件', officialUrl:'公式ソース', lastVerified:'最終確認日', manufacturer:'メーカー', device:'機器', driverName:'ドライバパッケージ', fileSize:'ファイルサイズ', operatingSystems:'OS', compatibility:'ソース記載の互換性', family:'OS ファミリー', build:'ビルド', channel:'チャネル', supportUntil:'サポート終了' },
    ko: { publisher:'게시자', version:'버전', releaseDate:'출시일', license:'라이선스', platforms:'플랫폼', architectures:'아키텍처', requirements:'요구 사항', officialUrl:'공식 출처', lastVerified:'최근 확인일', manufacturer:'제조사', device:'기기', driverName:'드라이버 패키지', fileSize:'파일 크기', operatingSystems:'운영 체제', compatibility:'출처 명시 호환성', family:'OS 제품군', build:'빌드', channel:'채널', supportUntil:'지원 종료' },
    hi: { publisher:'प्रकाशक', version:'संस्करण', releaseDate:'रिलीज़ तिथि', license:'लाइसेंस', platforms:'प्लेटफ़ॉर्म', architectures:'आर्किटेक्चर', requirements:'आवश्यकताएँ', officialUrl:'आधिकारिक स्रोत', lastVerified:'अंतिम सत्यापन', manufacturer:'निर्माता', device:'उपकरण', driverName:'ड्राइवर पैकेज', fileSize:'फ़ाइल आकार', operatingSystems:'ऑपरेटिंग सिस्टम', compatibility:'स्रोत के अनुसार संगतता', family:'ओएस परिवार', build:'बिल्ड', channel:'चैनल', supportUntil:'समर्थन समाप्त' },
    bn: { publisher:'প্রকাশক', version:'সংস্করণ', releaseDate:'প্রকাশের তারিখ', license:'লাইসেন্স', platforms:'প্ল্যাটফর্ম', architectures:'আর্কিটেকচার', requirements:'প্রয়োজনীয়তা', officialUrl:'প্রাতিষ্ঠানিক উৎস', lastVerified:'সর্বশেষ যাচাই', manufacturer:'নির্মাতা', device:'ডিভাইস', driverName:'ড্রাইভার প্যাকেজ', fileSize:'ফাইলের আকার', operatingSystems:'অপারেটিং সিস্টেম', compatibility:'উৎস অনুযায়ী সামঞ্জস্য', family:'OS পরিবার', build:'বিল্ড', channel:'চ্যানেল', supportUntil:'সহায়তার শেষ তারিখ' },
    tr: { publisher:'Yayıncı', version:'Sürüm', releaseDate:'Yayın tarihi', license:'Lisans', platforms:'Platformlar', architectures:'Mimariler', requirements:'Gereksinimler', officialUrl:'Resmî kaynak', lastVerified:'Son doğrulama', manufacturer:'Üretici', device:'Cihaz', driverName:'Sürücü paketi', fileSize:'Dosya boyutu', operatingSystems:'İşletim sistemleri', compatibility:'Kaynakta belirtilen uyumluluk', family:'OS ailesi', build:'Derleme', channel:'Kanal', supportUntil:'Destek sonu' },
    id: { publisher:'Penerbit', version:'Versi', releaseDate:'Tanggal rilis', license:'Lisensi', platforms:'Platform', architectures:'Arsitektur', requirements:'Persyaratan', officialUrl:'Sumber resmi', lastVerified:'Terakhir diverifikasi', manufacturer:'Produsen', device:'Perangkat', driverName:'Paket driver', fileSize:'Ukuran berkas', operatingSystems:'Sistem operasi', compatibility:'Kompatibilitas sesuai sumber', family:'Keluarga OS', build:'Build', channel:'Saluran', supportUntil:'Akhir dukungan' }
  };
  function collection(type) {
    const p4 = window.FUNCTIVO_PHASE4 || {};
    if (type === 'software') return p4.software || [];
    if (type === 'driver') return p4.drivers || [];
    return p4.operatingSystems || [];
  }
  function displayValue(item, field, type) {
    let value = item[field];
    const cap = state.language.charAt(0).toUpperCase() + state.language.slice(1);
    const locVal = item[`${field}${cap}`];
    if (locVal != null && locVal !== '') value = locVal;
    else if (state.language !== 'ar' && item[`${field}En`] != null && item[`${field}En`] !== '') value = item[`${field}En`];
    if (Array.isArray(value)) return value.join(state.language === 'ar' ? '، ' : ', ');
    if (value && typeof value === 'object') return JSON.stringify(value);
    if (field === 'officialUrl' && typeof value === 'string' && /^https:\/\//i.test(value)) return value;
    return value == null || value === '' ? t('missing') : String(value);
  }
  function renderComparePicker() {
    const type = $('#compareType').value || 'software';
    const items = collection(type);
    const picker = $('#comparePicker');
    const selected = state.compare.filter(entry => entry.type === type);
    if (!items.length) { picker.innerHTML = `<p class="phase10-empty-note">${escapeHtml(t('noItems'))}</p>`; renderCompareResult(); return; }
    picker.innerHTML = items.map(item => {
      const title = window.FUNCTIVO_PHASE4_TEXT ? window.FUNCTIVO_PHASE4_TEXT(item, 'title', state.language) : (state.language === 'ar' ? item.title : (item.titleEs || item.titleEn || item.title));
      const checked = selected.some(entry => entry.id === item.id);
      const disabled = !checked && selected.length >= 4;
      const localizedVer = state.language === 'ru' ? (item.versionRu || item.version) : state.language === 'es' ? (item.versionEs || item.version) : item.version;
      const fallbackPub = state.language === 'ru' ? (item.manufacturerRu || item.publisherRu || item.familyRu || item.manufacturerEn || item.publisherEn || item.familyEn || item.manufacturer || item.publisher || item.family || '') : state.language === 'es' ? (item.manufacturerEs || item.publisherEs || item.familyEs || item.manufacturerEn || item.publisherEn || item.familyEn || item.manufacturer || item.publisher || item.family || '') : (item.manufacturer || item.publisher || item.family || '');
      const sub = localizedVer ? `${localizedVer} · ${item.releaseDate || item.lastVerified || ''}` : fallbackPub;
      return `<label class="phase10-compare-option ${disabled ? 'disabled' : ''}"><input type="checkbox" data-compare-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span><b>${escapeHtml(title)}</b><small>${escapeHtml(sub)}</small></span></label>`;
    }).join('');
    $('#compareSelectionCount').textContent = `${selected.length} / 4`;
    renderCompareResult();
  }
  function renderCompareResult() {
    const result = $('#compareResult');
    const type = $('#compareType').value || 'software';
    const selected = state.compare.filter(entry => entry.type === type).map(entry => collection(type).find(item => item.id === entry.id)).filter(Boolean);
    if (selected.length < 2) { result.innerHTML = `<p class="phase10-empty-note">${escapeHtml(t('choose'))}</p>`; return; }
    const fields = compareFields[type] || [];
    const headings = selected.map(item => window.FUNCTIVO_PHASE4_TEXT ? window.FUNCTIVO_PHASE4_TEXT(item, 'title', state.language) : (state.language === 'ar' ? item.title : (item.titleEn || item.title)));
    const thead = `<thead><tr><th>${escapeHtml(t('fieldCol'))}</th>${headings.map(value => `<th>${escapeHtml(value)}</th>`).join('')}</tr></thead>`;
    const rows = fields.map(([field]) => {
      const values = selected.map(item => {
        const value = displayValue(item, field, type);
        if (field === 'officialUrl' && /^https:\/\//i.test(value)) {
          const href = type === 'software'
            ? `software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${state.language}`
            : type === 'driver'
              ? `technical-update-center.html?type=driver&id=${encodeURIComponent(item.id)}&lang=${state.language}`
              : type === 'os'
                ? `technical-update-center.html?type=os&id=${encodeURIComponent(item.id)}&lang=${state.language}`
                : `record.html?id=${encodeURIComponent(item.id)}&type=${encodeURIComponent(item.type || '')}`;
          return `<a href="${href}">${escapeHtml(t('openDetails'))} →</a>`;
        }
        return escapeHtml(value);
      });
      return `<tr><th>${escapeHtml((fieldLabels[state.language] || fieldLabels.en)[field] || field)}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`;
    }).join('');
    result.innerHTML = `<table class="phase10-compare-table"><thead>${thead.slice('<thead>'.length, -'</thead>'.length)}</thead><tbody>${rows}</tbody></table>`;
  }

  $('#relationshipGraph').addEventListener('click', event => {
    const group = event.target.closest('[data-node-id]');
    if (!group) return;
    state.selected = group.getAttribute('data-node-id');
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
  });
  $('#relationshipGraph').addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const group = event.target.closest('[data-node-id]');
    if (!group) return;
    event.preventDefault();
    state.selected = group.getAttribute('data-node-id');
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
  });
  $('#explorerLanguage').addEventListener('click', () => {
    state.language = state.language === 'ar' ? 'en' : 'ar';
    const url = new URL(location.href); url.searchParams.set('lang', state.language); history.replaceState({}, '', url);
    applyLanguage();
  });
  $('#graphSearch').addEventListener('input', event => renderGraphOptions(event.target.value));
  $('#graphSelect').addEventListener('change', event => { state.selected = event.target.value; renderGraph(); });
  $('#compareType').addEventListener('change', () => { state.compare = []; renderComparePicker(); });
  $('#comparePicker').addEventListener('change', event => {
    const input = event.target.closest('[data-compare-id]'); if (!input) return;
    const type = $('#compareType').value;
    if (input.checked) {
      if (state.compare.filter(entry => entry.type === type).length >= 4) { input.checked = false; return; }
      state.compare = [...state.compare.filter(entry => entry.type !== type), { type, id: input.dataset.compareId }];
    } else state.compare = state.compare.filter(entry => !(entry.type === type && entry.id === input.dataset.compareId));
    renderComparePicker();
  });
  function switchTab(active) {
    const graph = active === 'graph';
    $('#graphPanel').hidden = !graph; $('#comparePanel').hidden = graph;
    $('#graphTab').classList.toggle('active', graph); $('#compareTab').classList.toggle('active', !graph);
    $('#graphTab').setAttribute('aria-selected', String(graph)); $('#compareTab').setAttribute('aria-selected', String(!graph));
  }
  $('#graphTab').addEventListener('click', () => switchTab('graph'));
  $('#compareTab').addEventListener('click', () => switchTab('compare'));
  $('#explorerYear').textContent = String(new Date().getFullYear());
  applyLanguage();
})();
