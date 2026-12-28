(() => {
  'use strict';

  const CONSENT_KEY = 'functivo-knowledge-hub:privacy-consent-v1';
  const CONSENT_VERSION = 1;
  const path = String(location.pathname || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/[^A-Za-z0-9/_.-]/g, '')
    .slice(0, 200) || '/';
  const docLang = document.documentElement.lang;
  const locale = docLang === 'ur' ? 'ur' : (docLang === 'id' ? 'id' : (docLang === 'tr' ? 'tr' : (docLang === 'bn' ? 'bn' : (docLang === 'hi' ? 'hi' : (docLang === 'ko' ? 'ko' : (docLang === 'ja' ? 'ja' : (docLang === 'zh' ? 'zh' : (docLang === 'ru' ? 'ru' : (docLang === 'pt' ? 'pt' : (docLang === 'it' ? 'it' : (docLang === 'de' ? 'de' : (docLang === 'fr' ? 'fr' : (docLang === 'es' ? 'es' : (docLang === 'en' ? 'en' : 'ar'))))))))))))));
  const copy = {
    ar: {
      title: 'إعدادات الخصوصية',
      intro: 'يستخدم الموقع التخزين الضروري لحفظ اللغة والعناصر المختارة. التحليلات الاختيارية لا تعمل إلا بعد تفعيلها من الخادم وموافقتك الصريحة.',
      dataUse: 'عند تشغيلها وموافقتك، تحفظ التحليلات مجاميع يومية لمسارات الصفحات واللغة وإحصاءات بحث محدودة، مثل طول البحث ضمن فئات تقريبية، ووجود نتائج من عدمه، وفئة النتيجة. لا يُحفظ نص البحث الكامل أو عنوان IP ضمن سجل التحليلات، ويحتفظ الخادم بالمجاميع لمدة لا تتجاوز 90 يومًا.',
      statusOn: 'التحليلات الاختيارية متاحة حاليًا من إعدادات الموقع.',
      statusOff: 'التحليلات الاختيارية متوقفة حاليًا من إعدادات الموقع. لن تُرسل أحداث استخدام ما دامت متوقفة.',
      currentAllowed: 'اختيارك الحالي: السماح بالتحليلات الاختيارية.',
      currentDenied: 'اختيارك الحالي: التخزين الضروري فقط.',
      allow: 'السماح بالتحليلات الاختيارية',
      essential: 'الأساسيات فقط',
      close: 'إغلاق',
      storageError: 'تعذر حفظ اختيارك في هذا المتصفح؛ لم يتم تفعيل التحليلات.',
      settings: 'يمكنك تغيير اختيارك في أي وقت من صفحة الخصوصية.',
      aria: 'إعدادات الخصوصية والموافقة'
    },
    en: {
      title: 'Privacy preferences',
      intro: 'The site uses essential browser storage for language and saved items. Optional analytics run only when enabled by the server and after your explicit consent.',
      dataUse: 'When enabled and after you consent, analytics store daily aggregates for page paths, language and limited search metrics such as approximate query-length buckets, whether results were found, and result category. Full search text and IP addresses are not stored in the analytics dataset. The server retains these aggregates for no more than 90 days.',
      statusOn: 'Optional analytics are currently available in the site configuration.',
      statusOff: 'Optional analytics are currently disabled by the site operator. No usage events will be sent while disabled.',
      currentAllowed: 'Your current choice: allow optional analytics.',
      currentDenied: 'Your current choice: essential storage only.',
      allow: 'Allow optional analytics',
      essential: 'Essential only',
      close: 'Close',
      storageError: 'Your choice could not be saved in this browser; analytics remain disabled.',
      settings: 'You can change your choice at any time from the privacy page.',
      aria: 'Privacy and consent settings'
    },
    es: {
      title: 'Preferencias de privacidad',
      intro: 'El sitio utiliza almacenamiento esencial del navegador para recordar el idioma y los elementos guardados. La analítica opcional solo se activa si el servidor la habilita y das tu consentimiento explícito.',
      dataUse: 'Si se activa con tu consentimiento, la analítica almacena agregados diarios de rutas de página, idioma y métricas limitadas de búsqueda. Nunca guarda textos completos de búsqueda ni direcciones IP, y el servidor conserva estos agregados durante un máximo de 90 días.',
      statusOn: 'La analítica opcional está disponible actualmente en la configuración del sitio.',
      statusOff: 'La analítica opcional está desactivada actualmente por el operador del sitio. No se enviarán eventos mientras siga desactivada.',
      currentAllowed: 'Tu elección actual: permitir la analítica opcional.',
      currentDenied: 'Tu elección actual: solo almacenamiento esencial.',
      allow: 'Permitir analítica opcional',
      essential: 'Solo esenciales',
      close: 'Cerrar',
      storageError: 'No se pudo guardar tu elección en este navegador; la analítica sigue desactivada.',
      settings: 'Puedes cambiar tu elección en cualquier momento desde la página de privacidad.',
      aria: 'Configuración de privacidad y consentimiento'
    },
    fr: {
      title: 'Préférences de confidentialité',
      intro: 'Le site utilise le stockage essentiel du navigateur pour mémoriser la langue et les éléments enregistrés. L\'analyse optionnelle ne fonctionne que si le serveur l\'active et après votre consentement explicite.',
      dataUse: 'Lorsqu\'elle est activée avec votre accord, l\'analyse conserve des agrégats quotidiens des chemins de pages, de la langue et de métriques de recherche limitées. Elle ne stocke jamais le texte complet des recherches ni les adresses IP, et le serveur conserve ces agrégats pendant 90 jours maximum.',
      statusOn: 'L\'analyse optionnelle est actuellement disponible dans la configuration du site.',
      statusOff: 'L\'analyse optionnelle est actuellement désactivée par l\'opérateur du site. Aucun événement ne sera envoyé tant qu\'elle reste désactivée.',
      currentAllowed: 'Votre choix actuel : autoriser l\'analyse optionnelle.',
      currentDenied: 'Votre choix actuel : stockage essentiel uniquement.',
      allow: 'Autoriser l\'analyse optionnelle',
      essential: 'Essentiel uniquement',
      close: 'Fermer',
      storageError: 'Impossible d\'enregistrer votre choix dans ce navigateur ; l\'analyse reste désactivée.',
      settings: 'Vous pouvez modifier votre choix à tout moment depuis la page de confidentialité.',
      aria: 'Paramètres de confidentialité et de consentement'
    },
    de: {
      title: 'Datenschutzeinstellungen',
      intro: 'Die Website nutzt notwendigen Browserspeicher für Sprache und gespeicherte Einträge. Optionale Analysen laufen nur bei serverseitiger Aktivierung und nach Ihrer ausdrücklichen Zustimmung.',
      dataUse: 'Bei Aktivierung und Zustimmung werden tägliche Aggregate für Seitenpfade, Sprache und begrenzte Suchkennzahlen gespeichert. Vollständige Suchtexte und IP-Adressen werden nicht gespeichert; die Aufbewahrung beträgt maximal 90 Tage.',
      statusOn: 'Optionale Analysen sind in der Website-Konfiguration derzeit verfügbar.',
      statusOff: 'Optionale Analysen sind derzeit durch den Betreiber deaktiviert. Solange sie deaktiviert sind, werden keine Nutzungsereignisse gesendet.',
      currentAllowed: 'Ihre aktuelle Auswahl: Optionale Analysen erlauben.',
      currentDenied: 'Ihre aktuelle Auswahl: Nur notwendiger Speicher.',
      allow: 'Optionale Analysen erlauben',
      essential: 'Nur notwendige',
      close: 'Schließen',
      storageError: 'Ihre Auswahl konnte in diesem Browser nicht gespeichert werden; Analysen bleiben deaktiviert.',
      settings: 'Sie können Ihre Auswahl jederzeit auf der Datenschutzseite ändern.',
      aria: 'Datenschutz- und Einwilligungseinstellungen'
    },
    it: {
      title: 'Preferenze sulla privacy',
      intro: 'Il sito utilizza l\'archiviazione essenziale del browser per memorizzare la lingua e gli elementi salvati. L\'analisi facoltativa funziona solo se attivata dal server e dopo il tuo consenso esplicito.',
      dataUse: 'Se attivata con il tuo consenso, l\'analisi memorizza aggregati giornalieri per percorsi di pagina, lingua e metriche di ricerca limitate. Il testo completo delle ricerche e gli indirizzi IP non vengono mai memorizzati; la conservazione massima è di 90 giorni.',
      statusOn: 'L\'analisi facoltativa è attualmente disponibile nella configurazione del sito.',
      statusOff: 'L\'analisi facoltativa è attualmente disattivata dal gestore del sito. Non verrà inviato alcun evento finché resta disattivata.',
      currentAllowed: 'La tua scelta attuale: consenti l\'analisi facoltativa.',
      currentDenied: 'La tua scelta attuale: solo archiviazione essenziale.',
      allow: 'Consenti analisi facoltativa',
      essential: 'Solo essenziali',
      close: 'Chiudi',
      storageError: 'Impossibile salvare la tua scelta in questo browser; l\'analisi resta disattivata.',
      settings: 'Puoi modificare la tua scelta in qualsiasi momento dalla pagina sulla privacy.',
      aria: 'Impostazioni di privacy e consenso'
    },
    pt: {
      title: 'Preferências de privacidade',
      intro: 'O site utiliza armazenamento essencial do navegador para memorizar o idioma e os itens guardados. A análise opcional só funciona se for ativada pelo servidor e após o seu consentimento explícito.',
      dataUse: 'Se ativada com o seu consentimento, a análise guarda agregados diários de caminhos de página, idioma e métricas limitadas de pesquisa. O texto completo das pesquisas e os endereços IP nunca são armazenados; a retenção máxima é de 90 dias.',
      statusOn: 'A análise opcional está atualmente disponível na configuração do site.',
      statusOff: 'A análise opcional está atualmente desativada pelo operador do site. Nenhum evento será enviado enquanto permanecer desativada.',
      currentAllowed: 'A sua escolha atual: permitir análise opcional.',
      currentDenied: 'A sua escolha atual: apenas armazenamento essencial.',
      allow: 'Permitir análise opcional',
      essential: 'Apenas essenciais',
      close: 'Fechar',
      storageError: 'Não foi possível guardar a sua escolha neste navegador; a análise permanece desativada.',
      settings: 'Pode alterar a sua escolha a qualquer momento a partir da página de privacidade.',
      aria: 'Definições de privacidade e consentimento'
    },
    ru: {
      title: 'Настройки конфиденциальности',
      intro: 'Сайт использует необходимое хранилище браузера для запоминания языка и сохранённых элементов. Необязательная аналитика запускается только при включении на сервере и после вашего явного согласия.',
      dataUse: 'При включении и вашем согласии аналитика хранит ежедневные сводки по путям страниц, языку и ограниченным метрикам поиска. Полный текст поисковых запросов и IP-адреса не сохраняются; максимальный срок хранения — 90 дней.',
      statusOn: 'Необязательная аналитика сейчас доступна в конфигурации сайта.',
      statusOff: 'Необязательная аналитика сейчас отключена оператором сайта. Пока она отключена, события использования не отправляются.',
      currentAllowed: 'Ваш текущий выбор: разрешить необязательную аналитику.',
      currentDenied: 'Ваш текущий выбор: только необходимое хранилище.',
      allow: 'Разрешить необязательную аналитику',
      essential: 'Только необходимое',
      close: 'Закрыть',
      storageError: 'Не удалось сохранить ваш выбор в этом браузере; аналитика остаётся отключённой.',
      settings: 'Вы можете изменить свой выбор в любое время на странице конфиденциальности.',
      aria: 'Настройки конфиденциальности и согласия'
    },
    zh: {
      title: '隐私偏好设置',
      intro: '本站仅使用必要的浏览器存储来记住语言设置与已保存项目。可选统计分析仅在服务器启用且经您明确同意后才会运行。',
      dataUse: '启用并经您同意后，统计分析仅按日汇总页面路径、语言及有限搜索指标。不会存储完整搜索词或 IP 地址，最长保留 90 天。',
      statusOn: '站点当前配置已允许使用可选统计分析。',
      statusOff: '站点运维方当前已关闭可选统计分析。关闭期间不会发送任何使用事件。',
      currentAllowed: '当前选择：允许可选统计分析。',
      currentDenied: '当前选择：仅使用必要存储。',
      allow: '允许可选分析',
      essential: '仅必要存储',
      close: '关闭',
      storageError: '无法在当前浏览器中保存您的选择；统计分析将保持关闭。',
      settings: '您可以随时在隐私政策页面更改您的选择。',
      aria: '隐私与同意设置'
    },
    ja: {
      title: 'プライバシー設定',
      intro: '当サイトでは、言語設定や保存済み項目を保持するために必要なブラウザストレージのみを使用します。任意のアクセス解析は、サーバー側で有効化され、お客様の明示的な同意を得た後にのみ動作します。',
      dataUse: '有効化および同意後、解析ではページパス、言語、および限定的な検索指標の日次集計のみを保存します。検索語全文や IP アドレスは保存せず、最大90日間保持します。',
      statusOn: '現在のサイト設定では、任意のアクセス解析が利用可能です。',
      statusOff: '現在、サイト運営者によって任意のアクセス解析は無効化されています。無効期間中は利用イベントは送信されません。',
      currentAllowed: '現在の選択：任意のアクセス解析を許可。',
      currentDenied: '現在の選択：必要なストレージのみ。',
      allow: '任意の解析を許可',
      essential: '必須のみ',
      close: '閉じる',
      storageError: 'このブラウザに選択内容を保存できませんでした。アクセス解析は無効のままになります。',
      settings: '設定はプライバシーページからいつでも変更できます。',
      aria: 'プライバシーおよび同意設定'
    },
    ko: {
      title: '개인정보 설정',
      intro: '본 사이트는 언어 설정 및 저장 항목을 유지하는 데 필요한 필수 브라우저 저장소만 사용합니다. 선택적 분석 기능은 서버에서 활성화되고 명시적인 동의를 받은 경우에만 작동합니다.',
      dataUse: '활성화 및 동의 후, 분석 기능은 페이지 경로, 언어 및 제한된 검색 지표의 일일 집계만 저장합니다. 전체 검색어나 IP 주소는 저장하지 않으며 최대 90일간 보관합니다.',
      statusOn: '현재 사이트 설정에서 선택적 분석 기능을 사용할 수 있습니다.',
      statusOff: '현재 사이트 운영자에 의해 선택적 분석 기능이 비활성화되어 있습니다. 비활성화 상태에서는 사용 이벤트가 전송되지 않습니다.',
      currentAllowed: '현재 선택: 선택적 분석 허용.',
      currentDenied: '현재 선택: 필수 저장소만 사용.',
      allow: '선택적 분석 허용',
      essential: '필수 항목만',
      close: '닫기',
      storageError: '이 브라우저에 선택 사항을 저장할 수 없어 분석 기능이 비활성화 상태로 유지됩니다.',
      settings: '개인정보 처리방침 페이지에서 언제든지 선택을 변경할 수 있습니다.',
      aria: '개인정보 및 동의 설정'
    },
    hi: {
      title: 'गोपनीयता सेटिंग्स',
      intro: 'यह साइट भाषा चयन और सहेजी गई वस्तुओं को याद रखने के लिए आवश्यक ब्राउज़र स्टोरेज का उपयोग करती है। वैकल्पिक विश्लेषण केवल सर्वर द्वारा सक्षम होने और आपकी स्पष्ट सहमति के बाद ही चलता है।',
      dataUse: 'सक्षम होने और आपकी सहमति के बाद, विश्लेषण केवल पृष्ठ पथ, भाषा और सीमित खोज आँकड़ों के दैनिक सारांश संग्रहीत करता है। पूर्ण खोज शब्द या IP पते संग्रहीत नहीं किए जाते और अधिकतम 90 दिनों तक रखे जाते हैं।',
      statusOn: 'वर्तमान साइट सेटिंग में वैकल्पिक विश्लेषण उपलब्ध है।',
      statusOff: 'वर्तमान में साइट संचालक द्वारा वैकल्पिक विश्लेषण बंद किया गया है। बंद रहने के दौरान कोई उपयोग इवेंट नहीं भेजा जाएगा।',
      currentAllowed: 'आपकी वर्तमान पसंद: वैकल्पिक विश्लेषण की अनुमति दें।',
      currentDenied: 'आपकी वर्तमान पसंद: केवल आवश्यक स्टोरेज।',
      allow: 'वैकल्पिक विश्लेषण की अनुमति दें',
      essential: 'केवल आवश्यक',
      close: 'बंद करें',
      storageError: 'इस ब्राउज़र में आपकी पसंद सहेजी नहीं जा सकी; विश्लेषण बंद रहेगा।',
      settings: 'आप गोपनीयता पृष्ठ से कभी भी अपनी पसंद बदल सकते हैं।',
      aria: 'गोपनीयता और सहमति सेटिंग्स'
    },
    bn: {
      title: 'গোপনীয়তা সেটিংস',
      intro: 'এই সাইটটি ভাষার পছন্দ এবং সংরক্ষিত আইটেম মনে রাখার জন্য প্রয়োজনীয় ব্রাউজার স্টোরেজ ব্যবহার করে। ঐচ্ছিক বিশ্লেষণ কেবল সার্ভার থেকে সক্রিয় থাকলে এবং আপনার স্পষ্ট সম্মতির পরই চলে।',
      dataUse: 'সক্রিয় থাকলে এবং আপনার সম্মতির পর, বিশ্লেষণ কেবল পৃষ্ঠার পথ, ভাষা এবং সীমিত অনুসন্ধান পরিসংখ্যানের দৈনিক সারসংক্ষেপ সংরক্ষণ করে। সম্পূর্ণ অনুসন্ধান শব্দ বা IP ঠিকানা সংরক্ষণ করা হয় না এবং এগুলো সর্বোচ্চ ৯০ দিন রাখা হয়।',
      statusOn: 'বর্তমান সাইট সেটিংসে ঐচ্ছিক বিশ্লেষণ উপলব্ধ আছে।',
      statusOff: 'বর্তমানে সাইট পরিচালকের মাধ্যমে ঐচ্ছিক বিশ্লেষণ বন্ধ করা আছে। বন্ধ থাকাকালীন কোনো ব্যবহারের তথ্য পাঠানো হবে না।',
      currentAllowed: 'আপনার বর্তমান পছন্দ: ঐচ্ছিক বিশ্লেষণের অনুমতি দিন।',
      currentDenied: 'আপনার বর্তমান পছন্দ: কেবল প্রয়োজনীয় স্টোরেজ।',
      allow: 'ঐচ্ছিক বিশ্লেষণের অনুমতি দিন',
      essential: 'কেবল প্রয়োজনীয়',
      close: 'বন্ধ করুন',
      storageError: 'এই ব্রাউজারে আপনার পছন্দ সংরক্ষণ করা যায়নি; বিশ্লেষণ বন্ধই থাকবে।',
      settings: 'আপনি গোপনীয়তা পৃষ্ঠা থেকে যেকোনো সময় আপনার পছন্দ পরিবর্তন করতে পারেন।',
      aria: 'গোপনীয়তা এবং সম্মতি সেটিংস'
    },
    tr: {
      title: 'Gizlilik tercihleri',
      intro: 'Site, dil seçimini ve kayıtlı öğeleri hatırlamak için gerekli tarayıcı depolamasını kullanır. İsteğe bağlı analizler yalnızca sunucu tarafından etkinleştirildiğinde ve açık onayınızdan sonra çalışır.',
      dataUse: 'Etkinleştirildiğinde ve onayınız alındığında analizler; sayfa yolları, dil ve yaklaşık sorgu uzunluğu aralıkları gibi sınırlı arama ölçümleri için günlük özetler saklar. Tam arama metni ve IP adresleri analiz veri kümesinde saklanmaz; sunucu bu özetleri en fazla 90 gün boyunca tutar.',
      statusOn: 'İsteğe bağlı analizler şu anda site yapılandırmasında kullanılabilir.',
      statusOff: 'İsteğe bağlı analizler şu anda site işletmecisi tarafından devre dışı bırakılmıştır. Devre dışı olduğu sürece hiçbir kullanım olayı gönderilmez.',
      currentAllowed: 'Mevcut seçiminiz: isteğe bağlı analizlere izin ver.',
      currentDenied: 'Mevcut seçiminiz: yalnızca gerekli depolama.',
      allow: 'İsteğe bağlı analizlere izin ver',
      essential: 'Yalnızca gerekli olanlar',
      close: 'Kapat',
      storageError: 'Seçiminiz bu tarayıcıda kaydedilemedi; analizler devre dışı kalmaya devam edecek.',
      settings: 'Seçiminizi istediğiniz zaman gizlilik sayfasından değiştirebilirsiniz.',
      aria: 'Gizlilik ve onay ayarları'
    },
    id: {
      title: 'Preferensi privasi',
      intro: 'Situs ini menggunakan penyimpanan peramban esensial untuk mengingat pilihan bahasa dan item tersimpan. Analitik opsional hanya berjalan bila diaktifkan oleh server dan setelah Anda memberikan persetujuan eksplisit.',
      dataUse: 'Saat diaktifkan dan setelah Anda menyetujui, analitik menyimpan agregat harian untuk jalur halaman, bahasa, dan metrik pencarian terbatas seperti kisaran panjang kueri, apakah hasil ditemukan, dan kategori hasil. Teks pencarian lengkap dan alamat IP tidak disimpan dalam kumpulan data analitik; server menyimpan agregat ini paling lama 90 hari.',
      statusOn: 'Analitik opsional saat ini tersedia dalam konfigurasi situs.',
      statusOff: 'Analitik opsional saat ini dinonaktifkan oleh pengelola situs. Tidak ada peristiwa penggunaan yang dikirim selama dinonaktifkan.',
      currentAllowed: 'Pilihan Anda saat ini: izinkan analitik opsional.',
      currentDenied: 'Pilihan Anda saat ini: penyimpanan esensial saja.',
      allow: 'Izinkan analitik opsional',
      essential: 'Esensial saja',
      close: 'Tutup',
      storageError: 'Pilihan Anda tidak dapat disimpan di peramban ini; analitik tetap dinonaktifkan.',
      settings: 'Anda dapat mengubah pilihan Anda kapan saja dari halaman privasi.',
      aria: 'Pengaturan privasi dan persetujuan'
    },
    ur: {
      title: 'رازداری کی ترتیبات',
      intro: 'یہ ویب سائٹ زبان اور محفوظ شدہ آئٹمز یاد رکھنے کے لیے ضروری براؤزر اسٹوریج استعمال کرتی ہے۔ اختیاری تجزیات صرف سرور کی اجازت اور آپ کی واضح رضامندی کے بعد ہی چلتے ہیں۔',
      dataUse: 'فعال ہونے اور آپ کی رضامندی کے بعد تجزیات صفحات کے راستوں، زبان اور تلاش کی محدود شماریات کے روزانہ مجموعے محفوظ کرتے ہیں۔ مکمل تلاش کا متن اور IP پتہ تجزیاتی ریکارڈ میں محفوظ نہیں کیے جاتے۔',
      statusOn: 'اختیاری تجزیات فی الحال سائٹ کی ترتیبات میں دستیاب ہیں۔',
      statusOff: 'اختیاری تجزیات فی الحال سائٹ کی ترتیبات میں بند ہیں۔ بند رہنے تک کوئی ایونٹ نہیں بھیجا جائے گا۔',
      currentAllowed: 'آپ کا موجودہ انتخاب: اختیاری تجزیات کی اجازت دیں۔',
      currentDenied: 'آپ کا موجودہ انتخاب: صرف ضروری اسٹوریج۔',
      allow: 'اختیاری تجزیات کی اجازت دیں',
      essential: 'صرف ضروری',
      close: 'بند کریں',
      storageError: 'اس براؤزر میں آپ کا انتخاب محفوظ نہیں ہو سکا؛ تجزیات بند رہیں گے۔',
      settings: 'آپ کسی بھی وقت رازداری کے صفحے سے اپنا انتخاب بدل سکتے ہیں۔',
      aria: 'رازداری اور رضامندی کی ترتیبات'
    }
  }[locale];

  let analyticsEnabled = false;
  let trackingStarted = false;
  let preferencesTrigger = null;

  function readConsent() {
    try {
      const value = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (!value || value.version !== CONSENT_VERSION || typeof value.analytics !== 'boolean') return null;
      return value;
    } catch {
      return null;
    }
  }

  function saveConsent(analytics) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({
        version: CONSENT_VERSION,
        analytics: Boolean(analytics),
        advertising: false,
        updatedAt: new Date().toISOString()
      }));
      return true;
    } catch {
      return false;
    }
  }

  function send(eventType, metadata = {}) {
    if (!analyticsEnabled || readConsent()?.analytics !== true) return;
    fetch('/api/analytics/event', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ eventType, route: path, locale, ...metadata })
    }).catch(() => { /* Analytics must never affect content rendering. */ });
  }

  function startTracking() {
    if (trackingStarted || !analyticsEnabled || readConsent()?.analytics !== true) return;
    trackingStarted = true;
    if (document.visibilityState !== 'prerender') send('page_view');
    if (path.endsWith('/assistant.html')) send('assistant_open');
  }


  const safeKind = value => ['category', 'topic', 'record', 'phase4', 'device', 'software', 'driver', 'os', 'other'].includes(value) ? value : 'unknown';
  const safeCategory = value => typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value) ? value : 'unknown';
  window.FUNCTIVO_ANALYTICS = Object.freeze({
    trackSearch(summary = {}) {
      const queryLength = Math.max(0, Math.min(120, Math.floor(Number(summary.queryLength) || 0)));
      send('search_submit', {
        queryLength,
        resultCount: Math.max(0, Math.min(10000, Math.floor(Number(summary.resultCount) || 0))),
        filtersUsed: summary.filtersUsed === true,
        topResultKind: safeKind(summary.topResultKind),
        topResultCategory: safeCategory(summary.topResultCategory)
      });
    },
    trackResultOpen(summary = {}) {
      send('search_result_open', {
        resultKind: safeKind(summary.kind),
        resultCategory: safeCategory(summary.category)
      });
    }
  });

  function closePreferences() {
    document.querySelector('#privacyConsentPanel')?.remove();
    if (preferencesTrigger?.isConnected) preferencesTrigger.focus();
    preferencesTrigger = null;
  }

  function openPreferences({ showOnFirstVisit = false } = {}) {
    preferencesTrigger = showOnFirstVisit ? null : document.activeElement;
    let panel = document.querySelector('#privacyConsentPanel');
    if (panel) panel.remove();
    panel = document.createElement('section');
    panel.id = 'privacyConsentPanel';
    panel.className = 'privacy-consent-panel';
    panel.dir = locale === 'ar' ? 'rtl' : 'ltr';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', copy.aria);

    const consent = readConsent();
    const choiceText = consent?.analytics === true ? copy.currentAllowed : consent?.analytics === false ? copy.currentDenied : '';
    panel.innerHTML = `
      <div class="privacy-consent-copy">
        <h2>${copy.title}</h2>
        <p>${copy.intro}</p>
        <p class="privacy-consent-data-use">${copy.dataUse}</p>
        <p class="privacy-consent-status">${analyticsEnabled ? copy.statusOn : copy.statusOff}</p>
        ${choiceText ? `<p class="privacy-consent-choice">${choiceText}</p>` : ''}
        <p class="privacy-consent-error" id="privacyConsentError" role="status" hidden>${copy.storageError}</p>
      </div>
      <div class="privacy-consent-actions">
        <button type="button" class="privacy-consent-allow" data-consent-action="allow">${copy.allow}</button>
        <button type="button" class="privacy-consent-essential" data-consent-action="essential">${copy.essential}</button>
        ${showOnFirstVisit ? '' : `<button type="button" class="privacy-consent-close" data-consent-action="close">${copy.close}</button>`}
      </div>`;
    document.body.append(panel);
    if (!showOnFirstVisit) panel.querySelector('[data-consent-action="allow"]')?.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const openButton = event.target.closest('[data-open-privacy-settings]');
    if (openButton) {
      event.preventDefault();
      openPreferences();
      return;
    }
    const action = event.target.closest('[data-consent-action]')?.dataset.consentAction;
    if (!action) return;
    if (action === 'close') {
      closePreferences();
      return;
    }
    if (action === 'allow' || action === 'essential') {
      const allowed = action === 'allow';
      if (!saveConsent(allowed)) {
        const error = document.querySelector('#privacyConsentError');
        if (error) error.hidden = false;
        return;
      }
      closePreferences();
      if (allowed) startTracking();
    }
  });

  window.FUNCTIVO_OPEN_PRIVACY_SETTINGS = () => openPreferences();

  fetch('/api/analytics/status', {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { accept: 'application/json' }
  })
    .then(response => response.ok ? response.json() : null)
    .then(status => {
      analyticsEnabled = status?.enabled === true;
      const consent = readConsent();
      if (analyticsEnabled && consent?.analytics === true) startTracking();
      else if (analyticsEnabled && consent === null) openPreferences({ showOnFirstVisit: true });
    })
    .catch(() => { /* No analytics before explicit server enablement and visitor consent. */ });
})();
