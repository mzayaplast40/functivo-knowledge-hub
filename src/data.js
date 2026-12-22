/* Phase 01 content model. Expand translations and records from the source Functivo project when supplied. */
window.FUNCTIVO_DATA = {
  categories: [
    {
      id: "definitions", number: "01", icon: "Aa", style: "definition", name: "موسوعة التعريفات", en: "Definitions & Encyclopedia",
      description: "ابدأ بفهم المصطلحات والمفاهيم الأساسية، ثم انتقل إلى الشرح والأمثلة والموضوعات المرتبطة. محتوى منظم يساعدك على تكوين صورة أوضح عن كل موضوع.",
      descriptionEn: "Understand essential terms and concepts, then explore explanations, examples and related topics. Structured knowledge helps you build a clearer picture of every subject.",
      topics: ["مصطلحات علمية", "مفاهيم تقنية", "مصطلحات اقتصادية", "مفاهيم قانونية"],
      topicsEn: ["Scientific terms", "Technology concepts", "Economic terms", "Legal concepts"],
      visual: "visual-definition", visualLabel: "تصوّر توضيحي للمفاهيم", visualLabelEn: "Conceptual illustration",
      sample: "التعريفات العلمية، المفاهيم التقنية، المصطلحات الاقتصادية، والمفاهيم التعليمية والثقافية.",
      sampleEn: "Scientific definitions, technology concepts, economic terms, and educational and cultural ideas.",
      detail: "يضم هذا المجال تعريفات موجزة وشروحات موسعة ومقارنات وأمثلة، مع إظهار المصادر وتاريخ المراجعة عند توفرهما.",
      detailEn: "This area brings together concise definitions, in-depth explanations, comparisons and examples, with sources and review dates shown whenever available."
    },
    {
      id: "companies", number: "02", icon: "⌂", style: "company", name: "الشركات والعلامات التجارية", en: "Companies & Brands",
      description: "تعرّف على الشركات والعلامات التجارية، ونشأتها ومجالات عملها ومنتجاتها وخدماتها. نحافظ على الاسم الرسمي ونميّز المعلومات الموثقة عن البيانات التي تحتاج إلى مراجعة.",
      descriptionEn: "Explore companies and brands, their origins, industries, products and services. Official names are preserved, and verified information is distinguished from details that need review.",
      topics: ["الشركات العالمية", "العلامات التجارية", "تاريخ الشركات", "المنتجات والخدمات"],
      topicsEn: ["Global companies", "Brands", "Company history", "Products & services"],
      visual: "visual-company", visualLabel: "رموز تجريدية وليست شعارات رسمية", visualLabelEn: "Abstract symbols, not official logos",
      sample: "الشركات التقنية والصناعية والتجارية، البنوك والمؤسسات، والعلامات التابعة.",
      sampleEn: "Technology, industrial and commercial companies, banks, institutions and affiliated brands.",
      detail: "تتضمن صفحة الشركة الاسم الأصلي والاسم القانوني عند توفره، والمقر، وتاريخ التأسيس، والأنشطة والمنتجات، وروابط الموقع والدعم الرسمي.",
      detailEn: "A company page can include its original and legal name, headquarters, founding date, activities, products, and official website and support links."
    },
    {
      id: "devices", number: "03", icon: "⌘", style: "device", name: "الأجهزة والمعدات", en: "Devices & Hardware",
      description: "استكشف الأجهزة والمكونات والمعدات بمعلومات واضحة عن الشركة المصنعة والموديل والاستخدامات والمواصفات الفنية والتوافق.",
      descriptionEn: "Explore devices, components and equipment with clear details about manufacturers, model numbers, use cases, technical specifications and compatibility.",
      topics: ["الطابعات والماسحات", "الكمبيوتر واللابتوب", "الهواتف والشاشات", "المكونات والملحقات"],
      topicsEn: ["Printers & scanners", "Computers & laptops", "Phones & displays", "Components & accessories"],
      visual: "visual-device", visualLabel: "رسم توضيحي لجهاز تقني", visualLabelEn: "Illustrative technology device",
      sample: "الطابعات والماسحات، أجهزة الكمبيوتر، الهواتف، الشاشات، الكاميرات والراوترات.",
      sampleEn: "Printers, scanners, computers, phones, displays, cameras and routers.",
      detail: "تعرض صفحات الأجهزة اسم الموديل والشركة المصنعة والمواصفات والمكونات والاستخدامات والصور المتاحة، مع روابط الدعم الرسمية.",
      detailEn: "Device pages present model names, manufacturers, specifications, components, use cases and available images, with official support links."
    },
    {
      id: "drivers", number: "04", icon: "↻", style: "driver", name: "تعريفات الأجهزة", en: "Drivers & Device Support",
      description: "اعثر على معلومات تعريفات الأجهزة والبرامج الثابتة، مع توضيح رقم الإصدار وتاريخ النشر ونظام التشغيل والتوافق ومصدر التنزيل الرسمي.",
      descriptionEn: "Find device-driver and firmware information, including version numbers, release dates, operating systems, compatibility and official download sources.",
      topics: ["تعريفات الطابعات", "تعريفات الصوت والشبكات", "تعريفات كروت الشاشة", "Firmware"],
      topicsEn: ["Printer drivers", "Audio & network drivers", "Graphics drivers", "Firmware"],
      visual: "visual-driver", visualLabel: "واجهة توضيحية لمسار التحديث", visualLabelEn: "Illustrative update flow",
      sample: "تعريفات الطابعات والصوت والشبكات وكروت الشاشة واللوحات الأم واللابتوب.",
      sampleEn: "Printer, audio, network, graphics, motherboard and laptop drivers.",
      detail: "توجّه المنصة إلى صفحة الشركة الرسمية، ولا تستضيف ملفات EXE أو ZIP أو ISO في المرحلة الأولى. تُعرض حالة الرابط وتاريخ التحقق عند توفرهما.",
      detailEn: "The hub directs visitors to the manufacturer's official page and does not host EXE, ZIP or ISO files in Phase 01. Link status and verification dates are shown when available."
    },
    {
      id: "software", number: "05", icon: "▦", style: "software", name: "البرامج والتطبيقات", en: "Software & Applications",
      description: "تعرّف على برامج الكمبيوتر وتطبيقات الهواتف وأدوات الإنتاجية والتصميم والتطوير والحماية، مع تفاصيل الوظائف والإصدارات ومتطلبات التشغيل والترخيص.",
      descriptionEn: "Discover desktop software, mobile apps and productivity, design, development and security tools, with details about features, versions, system requirements and licensing.",
      topics: ["برامج التصميم", "تحرير الصور والفيديو", "أدوات المطورين", "برامج الحماية والمكتب"],
      topicsEn: ["Design software", "Photo & video editing", "Developer tools", "Security & office software"],
      visual: "visual-software", visualLabel: "رموز تطبيقات تجريدية", visualLabelEn: "Abstract app symbols",
      sample: "البرامج المجانية والمدفوعة، أدوات المكتب والتصميم والمونتاج، وأدوات المطورين.",
      sampleEn: "Free and paid software, office and design tools, editing apps and developer utilities.",
      detail: "تتضمن صفحة البرنامج المطوّر والوظائف والمزايا والإصدارات ومتطلبات التشغيل والترخيص ورابط الموقع أو التنزيل الرسمي.",
      detailEn: "A software page includes its developer, features, versions, system requirements, license and official website or download link."
    },
    {
      id: "operating-systems", number: "06", icon: "▰", style: "os", name: "أنظمة التشغيل", en: "Operating Systems",
      description: "تابع أنظمة التشغيل وإصداراتها وتحديثاتها ومتطلبات التشغيل والفروقات بين النسخ، وتعرّف على دورة الدعم والتوافق.",
      descriptionEn: "Follow operating systems, their editions, updates, requirements and differences, while learning about support lifecycles and compatibility.",
      topics: ["Windows", "macOS وLinux", "Android وiOS", "الإصدارات والتحديثات"],
      topicsEn: ["Windows", "macOS & Linux", "Android & iOS", "Editions & updates"],
      visual: "visual-os", visualLabel: "شكل هندسي تجريدي", visualLabelEn: "Abstract geometric artwork",
      sample: "Windows وmacOS وLinux وAndroid وiOS، ومتطلبات كل إصدار وتحديثاته.",
      sampleEn: "Windows, macOS, Linux, Android and iOS, including edition requirements and updates.",
      detail: "توضح صفحات الأنظمة الإصدار ورقم البناء وتاريخ الإطلاق والدعم ومتطلبات التشغيل والتوافق والروابط الرسمية.",
      detailEn: "Operating-system pages clarify editions, build numbers, release and support dates, system requirements, compatibility and official links."
    },
    {
      id: "technology", number: "07", icon: "✳", style: "ai", name: "التكنولوجيا والذكاء الاصطناعي", en: "Technology & Artificial Intelligence",
      description: "استكشف التقنيات الحديثة والذكاء الاصطناعي والبرمجة والشبكات والحوسبة السحابية والأمن السيبراني، من المفاهيم الأساسية إلى التطبيقات العملية.",
      descriptionEn: "Explore modern technology, artificial intelligence, programming, networks, cloud computing and cybersecurity—from core concepts to practical applications.",
      topics: ["الذكاء الاصطناعي", "تعلم الآلة", "الحوسبة السحابية", "الأمن السيبراني"],
      topicsEn: ["Artificial intelligence", "Machine learning", "Cloud computing", "Cybersecurity"],
      visual: "visual-ai", visualLabel: "رسم توضيحي لشبكة ذكية", visualLabelEn: "Illustration of an intelligent network",
      sample: "الذكاء الاصطناعي وتعلم الآلة والبرمجة والشبكات وقواعد البيانات والإنترنت.",
      sampleEn: "AI, machine learning, programming, networks, databases and the internet.",
      detail: "يربط هذا المجال بين المصطلحات التقنية والتطبيقات والأدوات والبروتوكولات، مع توضيح السياق ومستوى المعرفة المطلوب.",
      detailEn: "This area connects technology terms with applications, tools and protocols, clarifying context and the level of knowledge required."
    },
    {
      id: "finance", number: "08", icon: "⌁", style: "finance", name: "المال والاقتصاد والأعمال", en: "Finance, Economics & Business",
      description: "افهم المفاهيم المالية والاقتصادية ومصطلحات الأعمال والأسواق، وتعرّف على الأدوات والمؤشرات والآليات التي تشكل القرارات الاقتصادية.",
      descriptionEn: "Understand financial and economic concepts, business and market terminology, and the tools, indicators and mechanisms that shape economic decisions.",
      topics: ["العملات والأسواق", "الأسهم والسندات", "التضخم والضرائب", "المحاسبة والتأمين"],
      topicsEn: ["Currencies & markets", "Stocks & bonds", "Inflation & taxes", "Accounting & insurance"],
      visual: "visual-finance", visualLabel: "مخطط بياني توضيحي", visualLabelEn: "Illustrative data visualization",
      sample: "العملات والبورصات والأسهم والسندات والتضخم والضرائب والتأمين والاستثمار.",
      sampleEn: "Currencies, exchanges, stocks, bonds, inflation, taxes, insurance and investment.",
      detail: "تُعرض البيانات الاقتصادية المرتبطة بالوقت مع تاريخها ومصدرها عند توفر البيانات، ولا تُقدّم الرسوم التوضيحية على أنها أسعار حية.",
      detailEn: "Time-sensitive economic data is presented with dates and sources when available; illustrative charts are never presented as live prices."
    },
    {
      id: "science", number: "09", icon: "⚛", style: "science", name: "العلوم والطب", en: "Science & Health",
      description: "تعرّف على المفاهيم العلمية والطبيعية والمصطلحات الطبية الأساسية بأسلوب مبسط ومنظم، مع توضيح المصطلحات والروابط بين الموضوعات.",
      descriptionEn: "Learn about scientific, natural and basic medical concepts through clear, structured explanations that connect terms and related subjects.",
      topics: ["الفيزياء والكيمياء", "الأحياء والفلك", "علوم الأرض", "مصطلحات طبية"],
      topicsEn: ["Physics & chemistry", "Biology & astronomy", "Earth sciences", "Medical terminology"],
      visual: "visual-science", visualLabel: "رسم علمي تجريدي", visualLabelEn: "Abstract scientific illustration",
      sample: "الفيزياء والكيمياء والأحياء والفلك وعلوم الأرض والمصطلحات الطبية.",
      sampleEn: "Physics, chemistry, biology, astronomy, earth sciences and medical terminology.",
      detail: "المحتوى المعرفي في هذا القسم للتثقيف العام، مع ضرورة الرجوع إلى المختصين والمراجع المعتمدة في القرارات الطبية أو التشخيصية.",
      detailEn: "Content in this section is for general education. Consult qualified professionals and authoritative references for medical or diagnostic decisions."
    },
    {
      id: "education", number: "10", icon: "▤", style: "education", name: "التعليم والمعرفة", en: "Education & Knowledge",
      description: "استكشف التخصصات والشهادات والمناهج والنظريات والاختراعات والشخصيات التاريخية والمفاهيم الثقافية في مسارات معرفية مترابطة.",
      descriptionEn: "Explore academic fields, qualifications, curricula, theories, inventions, historical figures and cultural concepts through connected knowledge paths.",
      topics: ["التخصصات الجامعية", "الشهادات والمناهج", "النظريات والاختراعات", "الشخصيات التاريخية"],
      topicsEn: ["University majors", "Qualifications & curricula", "Theories & inventions", "Historical figures"],
      visual: "visual-education", visualLabel: "رسم توضيحي للمعرفة", visualLabelEn: "Illustration of learning",
      sample: "المناهج والتخصصات الجامعية والشهادات والنظريات والاختراعات والثقافة.",
      sampleEn: "Curricula, university disciplines, qualifications, theories, inventions and culture.",
      detail: "يساعد هذا القسم على فهم المصطلحات التعليمية والمسارات الأكاديمية وتطور الأفكار، مع الإشارة إلى المصادر الأساسية.",
      detailEn: "This section helps explain educational terms, academic paths and the evolution of ideas, with references to foundational sources."
    },
    {
      id: "geography", number: "11", icon: "◎", style: "geography", name: "الدول والأماكن والجغرافيا", en: "Countries, Places & Geography",
      description: "اكتشف الدول والمدن والعواصم والمعالم والبحار والأنهار والمناطق الجغرافية، وتعرّف على السمات والمعلومات الأساسية لكل مكان.",
      descriptionEn: "Discover countries, cities, capitals, landmarks, seas, rivers and geographic regions, with essential facts and characteristics for each place.",
      topics: ["الدول والعواصم", "المدن والمعالم", "البحار والمحيطات", "الأنهار والمناطق"],
      topicsEn: ["Countries & capitals", "Cities & landmarks", "Seas & oceans", "Rivers & regions"],
      visual: "visual-geography", visualLabel: "رسم كروي توضيحي", visualLabelEn: "Illustrative globe artwork",
      sample: "الدول والمدن والعواصم والبحار والمحيطات والأنهار والمعالم الجغرافية.",
      sampleEn: "Countries, cities, capitals, seas, oceans, rivers and geographic landmarks.",
      detail: "تتضمن صفحات الأماكن الموقع الجغرافي والبيانات الأساسية والمعالم والسياق التاريخي عند توفر معلومات موثوقة ومحدثة.",
      detailEn: "Place pages include geographic location, essential facts, landmarks and historical context where reliable and current information is available."
    },
    {
      id: "industry", number: "12", icon: "⚙", style: "industry", name: "الصناعة والتجارة والمنتجات", en: "Industry, Trade & Products",
      description: "افهم المنتجات والمواد الخام والآلات والمعدات والعمليات الصناعية والمواصفات الفنية والخدمات التجارية، مع ربطها بالاستخدامات والمجالات.",
      descriptionEn: "Understand products, raw materials, machinery, equipment, industrial processes, technical specifications and commercial services in their practical context.",
      topics: ["المنتجات والمواد الخام", "الآلات والمعدات", "عمليات التصنيع", "المواصفات الفنية"],
      topicsEn: ["Products & raw materials", "Machinery & equipment", "Manufacturing processes", "Technical specifications"],
      visual: "visual-industry", visualLabel: "رموز صناعية توضيحية", visualLabelEn: "Illustrative industrial symbols",
      sample: "المنتجات والمواد الخام والآلات وعمليات التصنيع والمواصفات الفنية.",
      sampleEn: "Products, raw materials, machinery, manufacturing processes and technical specifications.",
      detail: "تعرض صفحات المنتجات المواصفات والمكونات والمواد وطرق الاستخدام والمصادر الفنية، مع التمييز بين بيانات الشركة والمعلومات التوضيحية.",
      detailEn: "Product pages present specifications, components, materials, use cases and technical sources, distinguishing manufacturer data from illustrative information."
    },
    {
      id: "sports", number: "13", icon: "◉", style: "sports", name: "الرياضة والترفيه", en: "Sports & Entertainment",
      description: "تعرّف على الرياضات وقوانينها والبطولات والمعدات الرياضية والألعاب الإلكترونية والمصطلحات الفنية والترفيهية.",
      descriptionEn: "Explore sports, rules, tournaments, sporting equipment, video games and specialist entertainment terminology.",
      topics: ["الرياضات والقوانين", "البطولات", "المعدات الرياضية", "الألعاب الإلكترونية"],
      topicsEn: ["Sports & rules", "Tournaments", "Sports equipment", "Video games"],
      visual: "visual-sports", visualLabel: "رسم هندسي رياضي", visualLabelEn: "Geometric sports illustration",
      sample: "الرياضات الجماعية والفردية والقوانين والبطولات والألعاب الإلكترونية.",
      sampleEn: "Team and individual sports, rules, tournaments and video games.",
      detail: "تجمع صفحات هذا المجال المصطلحات والقواعد والمعلومات التعريفية، ويمكن توسيعها لاحقًا إلى جداول ونتائج محدثة بمصادر متخصصة.",
      detailEn: "This area brings together terminology, rules and reference information, and can later expand to schedules and live results from specialist sources."
    }
  ],
  latest: [
    { id: "artificial-intelligence", icon: "✳", category: "technology", title: "ما هو الذكاء الاصطناعي؟", titleEn: "What is artificial intelligence?", desc: "مدخل مبسط لفهم الأنظمة الذكية واستخداماتها." , descEn: "A clear introduction to intelligent systems and their uses." },
    { id: "operating-system", icon: "▰", category: "operating-systems", title: "ما الفرق بين نظام التشغيل والإصدار؟", titleEn: "Operating system vs. edition", desc: "فهم الإصدارات والبُنى ومتطلبات التوافق." , descEn: "Understand editions, builds and compatibility requirements." },
    { id: "device-driver", icon: "↻", category: "drivers", title: "ما وظيفة تعريف الجهاز؟", titleEn: "What does a device driver do?", desc: "كيف يتواصل نظام التشغيل مع المكونات؟" , descEn: "How does an operating system communicate with hardware?" }
  ],
  trending: [
    { label: "الذكاء الاصطناعي", labelEn: "Artificial intelligence", icon: "✳", category: "technology" },
    { label: "Windows 11", labelEn: "Windows 11", icon: "▰", category: "operating-systems" },
    { label: "Samsung", labelEn: "Samsung", icon: "◈", category: "companies" },
    { label: "تعريفات الطابعات", labelEn: "Printer drivers", icon: "↻", category: "drivers" },
    { label: "المعالج CPU", labelEn: "CPU processor", icon: "▦", category: "devices" },
    { label: "الحوسبة السحابية", labelEn: "Cloud computing", icon: "☁", category: "technology" }
  ],
  searchRecords: [
    { title: "الذكاء الاصطناعي", titleEn: "Artificial intelligence", category: "technology", keywords: ["ai", "artificial intelligence", "machine learning", "الذكاء", "تعلم الآلة"] },
    { title: "Windows 11", titleEn: "Windows 11", category: "operating-systems", keywords: ["ويندوز", "windows", "microsoft", "نظام التشغيل"] },
    { title: "Samsung", titleEn: "Samsung", category: "companies", keywords: ["سامسونج", "samsung electronics", "شركة"] },
    { title: "تعريفات الطابعات", titleEn: "Printer drivers", category: "drivers", keywords: ["printer", "driver", "hp", "canon", "epson", "brother", "تعريف طابعة"] },
    { title: "المعالج CPU", titleEn: "CPU processor", category: "devices", keywords: ["processor", "intel", "amd", "cpu", "معالج"] },
    { title: "الحوسبة السحابية", titleEn: "Cloud computing", category: "technology", keywords: ["cloud", "cloud computing", "سحابة"] },
    { title: "الطباعة ثلاثية الأبعاد", titleEn: "3D printing", category: "industry", keywords: ["3d printer", "التصنيع", "طباعة"] },
    { title: "التضخم الاقتصادي", titleEn: "Economic inflation", category: "finance", keywords: ["inflation", "اقتصاد", "الأسعار"] },
    { title: "الفيزياء", titleEn: "Physics", category: "science", keywords: ["physics", "science", "علوم"] },
    { title: "التخصصات الجامعية", titleEn: "University majors", category: "education", keywords: ["education", "university", "تعليم"] },
    { title: "الدول والعواصم", titleEn: "Countries and capitals", category: "geography", keywords: ["countries", "capitals", "جغرافيا"] },
    { title: "الرياضات الأولمبية", titleEn: "Olympic sports", category: "sports", keywords: ["sports", "olympics", "رياضة"] },
    { title: "برامج التصميم", titleEn: "Design software", category: "software", keywords: ["design app", "photoshop", "software", "برامج"] },
    { title: "تاريخ الشركات", titleEn: "Company history", category: "companies", keywords: ["brand", "business", "companies", "شركات"] }
  ]
};
