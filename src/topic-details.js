/* Extended, topic-specific educational explanations. */
(() => {
  "use strict";
  const entries = {};
  const add=(id,overviewAr,overviewEn,pointsAr,pointsEn,usesAr,usesEn,noteAr,noteEn)=>{
    entries[id]={overviewAr,overviewEn,pointsAr,pointsEn,usesAr,usesEn,noteAr,noteEn};
  };
  // Entries are split into compact, reviewable groups below.
  add("scientific-terminology",
    "المصطلحات العلمية هي اللغة الدقيقة التي يستخدمها الباحثون لوصف الظواهر والمواد والقوى والعمليات والنتائج. لا تقتصر أهميتها على حفظ تعريف الكلمة؛ فالمصطلح يحدد المقصود داخل تخصص معين ويقلل الالتباس عند قراءة بحث أو مقارنة نتائج. وقد تحمل الكلمة معنى يوميًا ومعنى أكثر تحديدًا في الفيزياء أو الأحياء أو الكيمياء، لذلك يجب فهمها داخل سياقها العلمي.",
    "Scientific terminology is the precise vocabulary used to describe phenomena, materials, forces, processes and findings. Its value goes beyond memorizing definitions: a term establishes meaning within a discipline and reduces ambiguity when reading research or comparing results. A word may have an everyday meaning and a more specific scientific meaning, so context matters.",
    ["**السياق والدلالة:** يحدد التعريف المعنى المقصود، بينما يوضح السياق التخصص والافتراضات التي يستخدم المصطلح ضمنها.","**الرموز والوحدات:** يجب التمييز بين اسم الكمية ورمزها ووحدة قياسها.","**العلاقات:** ترتبط المصطلحات غالبًا ضمن مجموعات مثل السبب والنتيجة أو البنية والوظيفة."],
    ["**Context and meaning:** A definition gives the intended meaning, while context identifies the discipline and assumptions.","**Symbols and units:** Distinguish a quantity’s name, symbol and measurement unit.","**Relationships:** Terms often connect in groups such as cause and effect or structure and function."],
    ["قراءة الأبحاث والمناهج العلمية.","تفسير الرسوم والنتائج والمواصفات.","التواصل وشرح المفاهيم بين المتخصصين والمتعلمين."],
    ["Reading research and science curricula.","Interpreting charts, findings and specifications.","Communicating and explaining concepts to specialists and learners."],
    "قد يختلف نطاق المصطلح بين التخصصات؛ احتفظ بسياق التعريف ومصدره ولا تعتمد على ترجمة حرفية تغير المعنى.",
    "A term’s scope may vary by discipline. Preserve its context and source, and avoid literal translations that change meaning.");
  add("technical-concepts",
    "المفاهيم التقنية هي الأفكار والمبادئ التي تشرح كيف تُصمم الأنظمة والأجهزة والخدمات الرقمية وكيف تتفاعل مكوناتها. وهي تربط بين الفكرة النظرية والتطبيق؛ ففهم المعالجة والذاكرة والشبكات يساعد على تفسير سلوك الجهاز وتشخيص المشكلات ومقارنة الحلول. ولا يعني فهم المبدأ معرفة كل تفاصيل منتج بعينه، لأن التنفيذ يختلف بين الشركات والإصدارات.",
    "Technology concepts explain how digital systems, devices and services are designed and how their components interact. They connect theory with practice: understanding processing, memory and networking helps explain device behavior, troubleshoot issues and compare solutions. A general principle does not reveal every detail of a product, because implementations vary by vendor and release.",
    ["**المدخلات والمعالجة والمخرجات:** تستقبل الأنظمة بيانات أو أوامر وتعالجها ثم تنتج نتيجة أو خدمة.","**المكونات والواجهات:** تجمع الحلول بين العتاد والبرمجيات وواجهات الاتصال.","**الاعتمادية:** تشمل الجودة الاستقرار والأمان والصيانة وقابلية التوسع، لا السرعة وحدها."],
    ["**Inputs, processing and outputs:** Systems receive data or commands, process them and produce a result or service.","**Components and interfaces:** Solutions combine hardware, software and communication interfaces.","**Reliability:** Quality includes stability, security, maintainability and scalability, not speed alone."],
    ["فهم طريقة عمل الحواسيب والأجهزة.","تقييم الخدمات والحلول التقنية.","التواصل بين فرق التطوير والدعم والمستخدمين."],
    ["Understanding computers and devices.","Evaluating services and technology solutions.","Improving communication between developers, support teams and users."],
    "افصل بين المبدأ العام ومواصفات منتج أو إصدار محدد، وراجع وثائق الشركة عند الشراء أو الإعداد.",
    "Separate general principles from product-specific specifications and consult vendor documentation before purchasing or configuring equipment.");
  add("economic-terms",
    "المصطلحات الاقتصادية تصف إنتاج السلع والخدمات وتوزيعها واستهلاكها، وتشرح تفاعل الأسعار والدخل والعمل والاستثمار والسياسات العامة. تساعد على قراءة الأخبار والمؤشرات والتقارير، لكنها لا تفسر الاقتصاد بمؤشر واحد؛ فالنتائج تتأثر عادة بعوامل متعددة تعمل معًا وبدرجات متفاوتة.",
    "Economic terms describe how goods and services are produced, distributed and consumed, and how prices, income, employment, investment and public policy interact. They help interpret news and indicators, but no single metric explains an economy; outcomes usually reflect several interacting factors.",
    ["**المتغيرات:** تشمل الأسعار والإنتاج والدخل والبطالة والفائدة والتجارة ولكل منها منهج قياس.","**المستوى الجزئي والكلي:** يدرس الأول الأفراد والمنشآت والأسواق، والثاني مؤشرات الاقتصاد الأوسع.","**العلاقات:** تحرك مؤشرين معًا لا يثبت أن أحدهما سبب الآخر؛ يلزم فحص السياق والزمن والعوامل المؤثرة."],
    ["**Variables:** Prices, output, income, unemployment, interest rates and trade each have measurement methods.","**Micro and macro levels:** The first studies people, firms and markets; the second studies the wider economy.","**Relationships:** Two indicators moving together does not prove causation; context, time and other factors matter."],
    ["فهم بيانات التضخم والنمو والبطالة.","قراءة التقارير الاقتصادية.","تفسير قرارات الشركات والمستهلكين والأسواق."],
    ["Understanding inflation, growth and employment data.","Reading economic reports.","Interpreting decisions by businesses, consumers and markets."],
    "تختلف المؤشرات باختلاف البلد والمنهجية والفترة؛ لا تفسر رقمًا حديثًا دون مراجعة الجهة التي نشرته.",
    "Indicators vary by country, methodology and period; check the publisher before interpreting a current figure.");
  add("legal-concepts",
    "المفاهيم القانونية هي المبادئ والمصطلحات التي تساعد على فهم القواعد المنظمة للعلاقات والحقوق والالتزامات والإجراءات. يوضح شرحها موقع الفرد أو المؤسسة داخل علاقة قانونية، لكنه لا يغني عن قراءة النص الكامل أو معرفة الدولة والجهة القضائية المختصة؛ فالمعنى والتطبيق يتأثران بالنظام القانوني والوقائع.",
    "Legal concepts help explain rules governing relationships, rights, duties and procedures. They clarify a person’s or organization’s position in a legal relationship, but do not replace the full text or identifying the jurisdiction, since meaning and application depend on the legal system and facts.",
    ["**الحق والالتزام:** يحدد القانون ما يجوز المطالبة به وما يجب أداؤه.","**المصدر والاختصاص:** تختلف القواعد بين الدساتير والتشريعات واللوائح والأحكام وبين الدول.","**النص والتطبيق:** يجب قراءة التعريفات والاستثناءات والشروط والإجراءات معًا لا اقتباس جملة منفردة."],
    ["**Rights and duties:** Law identifies what may be claimed and what must be performed.","**Source and jurisdiction:** Rules differ across constitutions, statutes, regulations, judgments and countries.","**Text and application:** Definitions, exceptions, conditions and procedures must be read together."],
    ["فهم العقود والعلاقات المدنية والتجارية.","قراءة اللوائح والإجراءات والحقوق.","التعرف على المصطلحات قبل مراجعة مختص."],
    ["Understanding contracts and civil or commercial relationships.","Reading regulations, procedures and rights.","Learning terminology before consulting a professional."],
    "هذا محتوى تعليمي وليس استشارة قانونية. يجب تحديد الدولة والتاريخ والنص النافذ والوقائع قبل استخلاص نتيجة.",
    "This is educational content, not legal advice. Country, date, applicable text and facts must be identified before drawing a conclusion.");
  add("samsung",
    "Samsung مجموعة أعمال كورية جنوبية تعمل في قطاعات تقنية وصناعية متعددة، ويظهر اسمها للمستهلكين في الهواتف والأجهزة اللوحية والتلفزيونات والأجهزة المنزلية ومكونات الإلكترونيات. عند دراسة الشركة، من المفيد التمييز بين المجموعة وشركاتها التابعة وخطوط المنتجات؛ فلكل نشاط أسواق ودعم فني وضمانات مختلفة.",
    "Samsung is a South Korean business group active across technology and industrial sectors. Consumers encounter its name through phones, tablets, televisions, home appliances and electronic components. Distinguish the wider group from subsidiaries and product lines, since each activity has different markets, support and warranty arrangements.",
    ["**مجالات النشاط:** تشمل أجهزة استهلاكية ومكونات وتقنيات إلكترونية؛ ولا يمثل منتج واحد المجموعة كلها.","**المنظومة:** تعتمد تجربة الجهاز على العتاد والنظام والتطبيقات والحسابات والمزامنة والتحديثات.","**الدعم:** تختلف الضمانات وتوفر الطرازات وملفات الدعم حسب البلد ورقم الطراز."],
    ["**Business areas:** Consumer devices, components and electronic technologies; one product does not represent the entire group.","**Ecosystem:** Device experience depends on hardware, operating systems, apps, accounts, synchronization and updates.","**Support:** Warranty, model availability and support files vary by country and model number."],
    ["مقارنة فئات الهواتف والأجهزة اللوحية والتلفزيونات.","التعرف على الأجهزة المنزلية والمكونات.","الوصول إلى دعم الطراز والتنزيلات الرسمية."],
    ["Comparing phones, tablets and televisions.","Exploring home appliances and components.","Finding model-specific official support and downloads."],
    "طابق رقم الطراز الكامل والبلد قبل مقارنة المواصفات أو الضمان أو التعريفات؛ الاسم التجاري وحده لا يكفي.",
    "Match the full model number and country before comparing specifications, warranty or drivers; a brand name alone is insufficient.");
  add("apple",
    "Apple شركة تقنية تطور أجهزة وبرامج وخدمات رقمية مترابطة، من بينها الحواسيب والهواتف والأجهزة اللوحية والساعات والخدمات السحابية والرقمية. لا تُفهم تجربة الجهاز منفردًا فقط؛ فالتوافق بين الجهاز ونظام التشغيل والحساب والخدمات والملحقات يؤثر في الاستخدام ونقل البيانات والعمل عبر الأجهزة.",
    "Apple develops interconnected devices, software and digital services, including computers, phones, tablets, watches and cloud services. A device should not be considered in isolation: compatibility among hardware, operating systems, accounts, services and accessories shapes everyday use and data transfer across devices.",
    ["**الأجهزة والأنظمة:** يرتبط كل طراز بنظام تشغيل ومتطلبات تحديث وتوافق محددة.","**الخدمات والحساب:** تساعد الحسابات والنسخ الاحتياطي والمزامنة ومتاجر التطبيقات على ربط الأجهزة.","**التوافق والإصلاح:** يجب مراجعة الطرازات المدعومة والملحقات وسياسات الصيانة قبل الشراء أو الترقية."],
    ["**Devices and systems:** Each model has specific operating-system, update and compatibility requirements.","**Services and accounts:** Accounts, backup, synchronization and app stores connect devices.","**Compatibility and repair:** Check supported models, accessories and service policies before buying or upgrading."],
    ["مقارنة أجهزة Mac وiPhone وiPad.","فهم التزامن والنسخ الاحتياطي.","التحقق من توافق التطبيقات والملحقات والتحديثات."],
    ["Comparing Mac, iPhone and iPad.","Understanding synchronization and backup.","Checking app, accessory and update compatibility."],
    "تتغير المنتجات وإصدارات الأنظمة وقوائم الدعم؛ راجع صفحة Apple الخاصة بالطراز والمنطقة للمعلومات الحالية.",
    "Products, system releases and support lists change; consult Apple’s model- and region-specific page for current information.");
  add("hp",
    "HP شركة تقنية تقدم أجهزة كمبيوتر وطابعات وحلولًا للمستخدمين والمؤسسات. يختلف ملف كل منتج بحسب الفئة والطراز والسوق؛ فالحاسوب المحمول والطابعة ومحطة العمل لا تشترك في متطلبات الدعم أو التحديث. لذلك يجب قراءة اسم المنتج ورقم الطراز أو الرقم التسلسلي قبل البحث عن برنامج أو قطعة أو تعريف.",
    "HP provides computers, printers and solutions for individuals and organizations. Each product differs by category, model and market: a laptop, printer and workstation do not share the same support requirements. Read the product name and model or serial number before searching for software, parts or drivers.",
    ["**فئات المنتجات:** لكل فئة صفحات دعم ومعلومات توافق خاصة.","**التعرف على الطراز:** قد تتشابه الأسماء بينما تختلف المكونات؛ رقم المنتج الدقيق يحدد الملف الصحيح.","**برامج الدعم:** قد تشمل تعريفات وبرامج ثابتة وأدوات تشخيص، ويجب اختيار النظام والمعمارية الصحيحين."],
    ["**Product categories:** Each category has dedicated support and compatibility information.","**Model identification:** Similar names may hide different components; the exact product number identifies the correct file.","**Support software:** Drivers, firmware and diagnostics may be offered; select the right operating system and architecture."],
    ["العثور على تعريف طابعة أو حاسوب محدد.","مقارنة أجهزة الاستخدام المنزلي والأعمال.","الرجوع إلى الضمان والصيانة ودليل المستخدم."],
    ["Finding a driver for a specific printer or computer.","Comparing home and business devices.","Checking warranty, service and user documentation."],
    "لا تثبت تعريفًا لتشابه الاسم فقط؛ طابق رقم المنتج والنظام والمنطقة وحمّل من موقع الدعم الرسمي.",
    "Do not install a driver based on a similar name; match product number, operating system and region, and download from official support.");
  add("microsoft",
    "Microsoft شركة برمجيات وخدمات سحابية وأجهزة، ومن مجالاتها أنظمة التشغيل وتطبيقات الإنتاجية وأدوات التطوير وخدمات الأعمال. تتصل بعض المنتجات في منظومة واحدة، لكن لكل منتج شروط ترخيص وتحديث ودعم وتوافق. لذلك ينبغي التمييز بين البرنامج والخدمة السحابية ونظام التشغيل وإصدار المنتج وخطة الاشتراك.",
    "Microsoft develops software, cloud services and devices, including operating systems, productivity applications, developer tools and business services. Some products work as an ecosystem, but each has its own licensing, update, support and compatibility conditions. Distinguish software, cloud services, operating systems, product releases and subscription plans.",
    ["**البرامج والمنصات:** تختلف متطلبات Windows وتطبيقات الإنتاجية وأدوات التطوير بحسب الإصدار والترخيص.","**الخدمات السحابية:** تعتمد على الحسابات والاتصال وإعدادات المؤسسة وموقع البيانات.","**الدعم:** يجب مراجعة دورة حياة المنتج وقناة التحديث قبل اعتماده في بيئة عمل."],
    ["**Software and platforms:** Windows, productivity applications and developer tools have different release and licensing requirements.","**Cloud services:** They depend on accounts, connectivity, organizational settings and data location.","**Support:** Check product lifecycle and update channel before adopting it in a work environment."],
    ["اختيار نظام تشغيل أو تطبيق إنتاجية.","فهم التخزين والتعاون السحابي.","التحقق من الترخيص ودعم الإصدارات."],
    ["Choosing an operating system or productivity app.","Understanding cloud storage and collaboration.","Checking licensing and release support."],
    "قد تختلف خطط الترخيص والتوافر ودورات الدعم؛ اعتمد صفحة المنتج وشروط الترخيص الحالية.",
    "Licensing plans, availability and support lifecycles can differ; use the current product page and license terms.");
  add("cpu-processor",
    "المعالج المركزي CPU وحدة تنفذ تعليمات البرامج وتنسق جانبًا كبيرًا من عمليات الحاسوب. يستقبل البيانات والتعليمات من الذاكرة وينفذ العمليات الحسابية والمنطقية وينظم انتقال النتائج إلى المكونات الأخرى. تؤثر خصائصه في الاستجابة وتعدد المهام والطاقة، لكن الأداء الفعلي يتأثر أيضًا بالتبريد والذاكرة والبرنامج وطبيعة الحمل.",
    "The central processing unit (CPU) executes program instructions and coordinates much of a computer’s processing. It receives data and instructions from memory, performs arithmetic and logical operations, and coordinates results with other components. Its characteristics affect responsiveness, multitasking and power, while cooling, memory, software and workload also affect real-world performance.",
    ["**النوى والخيوط:** تساعد على تنفيذ أعمال متعددة بالتوازي وفق تصميم المعالج والبرنامج.","**الذاكرة المخبئية:** تحتفظ ببيانات قريبة من وحدات التنفيذ لتقليل زمن الوصول.","**المعمارية والطاقة:** تحدد مجموعة التعليمات والتصميم ما ينفذه المعالج وكيف يوازن بين الأداء والحرارة."],
    ["**Cores and threads:** They support parallel work depending on processor and software design.","**Cache:** It keeps data near execution units to reduce access latency.","**Architecture and power:** The instruction set and design determine capabilities and the balance of performance and heat."],
    ["مقارنة الحواسيب قبل الشراء.","تشخيص بطء البرامج أو ارتفاع استخدام المعالج.","اختيار معالج بحسب طبيعة الاستخدام."],
    ["Comparing computers before purchase.","Diagnosing slow apps or high CPU utilization.","Choosing a processor for the intended workload."],
    "قارن ضمن الجيل والفئة واختبارات العمل نفسها، ولا تعتمد على التردد أو عدد الأنوية وحده.",
    "Compare similar generations, classes and workloads; do not rely on clock speed or core count alone.");
  add("computer-printer",
    "الطابعة جهاز إخراج يحول مستندًا أو صورة رقمية إلى نسخة مادية على الورق أو وسيط آخر. ترسل المهمة من الكمبيوتر أو الهاتف، ثم يفسر برنامج التشغيل إعدادات الصفحة والألوان والجودة، وبعدها تضع آلية الطباعة الحبر أو مسحوق الطباعة على الوسيط. تختلف تقنيات النافث للحبر والليزر والحرارية وغيرها في الجودة والسرعة وتكلفة التشغيل ونوع الأعمال المناسبة.",
    "A printer turns a digital document or image into a physical copy on paper or another medium. A job is sent from a computer or phone, a driver interprets page and quality settings, and the print mechanism marks the medium. Inkjet, laser, thermal and other technologies differ in quality, speed, operating cost and suitable workloads.",
    ["**تقنية الطباعة:** تستخدم النافثة للحبر قطرات سائلة، بينما تعتمد الليزر على مسحوق الحبر وآلية تثبيت.","**مسار المهمة:** يشارك التطبيق والنظام والتعريف والاتصال والطابعة؛ وقد يحدث العطل في أي حلقة.","**المستهلكات:** تؤثر الخراطيش والورق ورؤوس الطباعة والصيانة في جودة الناتج وتكلفة الصفحة."],
    ["**Printing technology:** Inkjet devices use liquid droplets, while laser printers use toner and a fusing process.","**Job pathway:** The application, operating system, driver, connection and printer all participate; any link may fail.","**Consumables:** Cartridges, paper, printheads and maintenance affect output quality and cost per page."],
    ["طباعة المستندات والصور والملصقات.","اختيار طابعة وفق حجم العمل وتكلفة المستهلكات.","تشخيص مشكلات الاتصال والورق وجودة الطباعة."],
    ["Printing documents, photos and labels.","Choosing a printer by workload and consumable costs.","Troubleshooting connectivity, paper and print quality."],
    "طابق رقم الطراز ونوع الاتصال والوسائط المدعومة، ولا تفترض أن تعريف سلسلة كاملة يناسب كل طراز فرعي.",
    "Match the model number, connection type and supported media; a series driver may not fit every sub-model.");
  add("scanner",
    "الماسح الضوئي جهاز إدخال يحول المستندات والصور الورقية إلى بيانات رقمية يمكن حفظها أو البحث فيها أو تحريرها. يلتقط المستشعر الضوء المنعكس أو المار عبر الأصل ثم يحوله إلى صورة. تختلف الماسحات المسطحة وذات التغذية التلقائية والمحمولة في السرعة والدقة وطريقة تمرير المستندات؛ كما تؤثر الإعدادات والمعالجة البرمجية في وضوح النتيجة وحجم الملف.",
    "A scanner converts paper documents and photos into digital data that can be stored, searched or edited. A sensor captures reflected or transmitted light and converts it into an image. Flatbed, sheet-fed and portable scanners differ in speed, resolution and document handling; settings and software processing also affect clarity and file size.",
    ["**المستشعر والدقة:** رفع الدقة يزيد حجم الملف، لكنه لا يضمن وحده نتيجة أفضل إذا كان الأصل أو النظام البصري محدودًا.","**طريقة التغذية:** يناسب السطح المسطح الكتب والصور الحساسة، بينما تسرع التغذية التلقائية معالجة الصفحات المتعددة.","**المعالجة وOCR:** يمكن تصحيح الميل والتباين وتحويل النص المصور إلى نص قابل للبحث، مع احتمال وقوع أخطاء."],
    ["**Sensor and resolution:** Higher resolution increases file size but cannot overcome limits in the original or optics.","**Feeding method:** Flatbeds suit books and delicate photos; automatic feeders speed up multi-page jobs.","**Processing and OCR:** Software can deskew and adjust contrast; OCR creates searchable text but may make errors."],
    ["أرشفة المستندات والفواتير.","رقمنة الصور والرسومات.","إنشاء ملفات قابلة للبحث باستخدام OCR."],
    ["Archiving documents and receipts.","Digitizing photos and drawings.","Creating searchable files using OCR."],
    "اختر إعدادات تناسب الأصل وراجع النص المستخرج يدويًا، واحمِ الملفات التي تحتوي بيانات شخصية أو سرية.",
    "Choose settings suited to the source, review extracted text manually and protect files containing personal or confidential data.");
  add("router",
    "الراوتر جهاز يربط شبكات مختلفة ويوجه حزم البيانات إلى وجهتها. في المنزل أو المكتب يربط الشبكة المحلية بالإنترنت، وقد يجمع وظائف التوجيه ومبدل الشبكة ونقطة الاتصال اللاسلكية. تعتمد جودة الاتصال على معيار Wi‑Fi والتردد ومكان الجهاز والتداخل وسعة خط الإنترنت وعدد الأجهزة، وليس على رقم السرعة المعلن وحده.",
    "A router connects networks and forwards data packets to their destinations. At home or in an office it connects the local network to the internet and may combine routing, switching and wireless-access functions. Connection quality depends on Wi‑Fi standards, frequency, placement, interference, internet capacity and device count—not only on an advertised speed rating.",
    ["**التوجيه والعناوين:** يوجه الحزم بين الشبكات، وقد يدير عناوين الأجهزة عبر DHCP ويستخدم NAT.","**الاتصال اللاسلكي:** تتأثر التغطية بالجدران والتداخل والتردد، وقد تساعد نقاط الوصول الإضافية.","**الحماية:** تشمل كلمة مرور قوية وتشفيرًا حديثًا وتحديث البرنامج الثابت وتعطيل الخدمات غير الضرورية."],
    ["**Routing and addressing:** It forwards packets between networks and may manage addresses through DHCP and use NAT.","**Wireless:** Coverage is affected by walls, interference and frequency; additional access points may help.","**Security:** Use strong credentials, modern encryption, firmware updates and disable unnecessary services."],
    ["إنشاء شبكة منزلية أو مكتبية.","ربط الأجهزة السلكية واللاسلكية بالإنترنت.","إدارة شبكة الضيوف وأجهزة إنترنت الأشياء."],
    ["Creating a home or office network.","Connecting wired and wireless devices to the internet.","Managing guest networks and IoT devices."],
    "تختلف القوائم والقدرات حسب الطراز. لا تفتح منافذ أو تعطل الجدار الناري دون فهم أثر ذلك على الأمان.",
    "Menus and capabilities vary by model. Do not open ports or disable the firewall without understanding the security impact.");
  add("printer-drivers",
    "تعريف الطابعة برنامج وسيط يترجم أوامر الطباعة وإعداداتها إلى تعليمات تستطيع الطابعة فهمها. يتيح اختيار حجم الورق والاتجاه والألوان والدقة ودرج الإدخال، وقد يقدم أدوات للحالة والصيانة. ولا يساوي التعريف بالضرورة برنامج إدارة الطابعة بالكامل؛ فقد يحتاج المسح أو تحديث البرنامج الثابت أو إدارة المستهلكات إلى تطبيق منفصل.",
    "A printer driver translates print commands and settings into instructions a printer can understand. It exposes options such as paper size, orientation, color, quality and trays, and may provide status or maintenance tools. A driver is not necessarily the printer’s full management software; scanning, firmware updates or consumable management may require separate applications.",
    ["**التوافق:** طابق الطراز الكامل ونظام التشغيل والإصدار والمعمارية.","**أنواع الحزم:** قد توفر الشركة تعريفًا كاملًا أو أساسيًا أو عالميًا أو حزمة مسح، ولكل منها وظائف مختلفة.","**الاختبار:** بعد التثبيت اختبر الطباعة والميزات الخاصة مثل الطباعة على الوجهين أو الأدراج الإضافية."],
    ["**Compatibility:** Match the exact model, operating system, release and architecture.","**Package types:** Vendors may offer full, basic, universal or scanning packages with different features.","**Testing:** After installation, test printing and model-specific features such as duplex or extra trays."],
    ["حل مشكلة عدم تعرف النظام على الطابعة.","تفعيل خيارات الورق والجودة والطباعة المتقدمة.","تحديث التعريف بعد ترقية نظام التشغيل."],
    ["Fixing cases where the system does not recognize a printer.","Enabling paper, quality and advanced printing options.","Updating a driver after an operating-system upgrade."],
    "حمّل التعريف من صفحة الدعم الرسمية وتجنب مواقع تجميع التعريفات، ولا تستخدم تعريف طراز قريب دون تأكيد الشركة.",
    "Download from official support, avoid driver-aggregation sites and do not use a similar model’s driver without vendor confirmation.");
  add("audio-drivers",
    "تعريف الصوت يربط نظام التشغيل بمكونات الصوت مثل وحدة التحكم ومكبرات الصوت ومخارج السماعات والميكروفون. يتيح للتطبيقات تشغيل الصوت والتقاطه وضبط مستويات الإدخال والإخراج، وقد يضيف مؤثرات أو منافذ أو أدوات خاصة بالمصنع. غياب التعريف أو عدم توافقه قد يجعل جهاز الصوت غير ظاهر أو يحد من بعض وظائفه.",
    "An audio driver connects the operating system to audio components such as controllers, speakers, headphone jacks and microphones. It enables applications to play and capture sound and control input and output levels, and may add vendor-specific effects or utilities. A missing or incompatible driver may hide a device or limit its features.",
    ["**مسار الإشارة:** ينتقل الصوت من التطبيق إلى النظام ثم التعريف ووحدة الصوت.","**الإدخال والإخراج:** تشمل الأجهزة السماعات والميكروفونات والواجهات الخارجية، ويجب اختيار الجهاز الافتراضي الصحيح.","**الحزم المخصصة:** قد يقدم مصنع الحاسوب تعريفًا يناسب ميزات طرازه أكثر من حزمة عامة."],
    ["**Signal path:** Audio travels from the application through the operating system and driver to the audio controller.","**Input and output:** Speakers, microphones and external interfaces require the correct default device.","**Custom packages:** A computer maker’s driver may better support model-specific features than a generic package."],
    ["إصلاح اختفاء الصوت أو الميكروفون.","تفعيل منافذ السماعات والميزات الصوتية.","تحسين التوافق مع برامج الاجتماعات والتسجيل."],
    ["Fixing missing sound or microphone devices.","Enabling audio jacks and audio features.","Improving compatibility with meeting and recording applications."],
    "تحقق من طراز الجهاز وشريحة الصوت والنظام؛ فقد تكون المشكلة في مستوى الصوت أو الجهاز المحدد لا في التعريف.",
    "Check the model, audio chipset and operating system; the issue may be volume or device selection rather than the driver.");
  add("network-drivers",
    "تعريف الشبكة يمكّن نظام التشغيل من التعامل مع محول Ethernet أو Wi‑Fi أو محول اتصال آخر. يدير تبادل البيانات مع العتاد وقد يؤثر في الاتصال والسرعة والاستقرار واستهلاك الطاقة. عند انقطاع الشبكة ينبغي التمييز بين مشكلة التعريف ومشكلة الراوتر أو الكابل أو إعدادات النظام أو مزود الخدمة، بدل إعادة تثبيت التعريف مباشرة.",
    "A network driver enables the operating system to communicate with Ethernet, Wi‑Fi or another network adapter. It manages data exchange with the hardware and may affect connectivity, speed, stability and power use. When a connection fails, distinguish a driver issue from a router, cable, operating-system setting or internet-provider problem before reinstalling software.",
    ["**نوع المحول:** تختلف حزم Ethernet وWi‑Fi والبلوتوث، وقد يحتوي الجهاز على عدة محولات.","**التوافق:** طابق الشريحة أو معرف الجهاز والنظام والمعمارية، لا اسم الحاسوب فقط.","**التشخيص:** تساعد حالة المحول وسجلات الأخطاء وإعدادات الشبكة على تحديد موضع المشكلة."],
    ["**Adapter type:** Ethernet, Wi‑Fi and Bluetooth use different packages, and a device may contain several adapters.","**Compatibility:** Match the chipset or hardware ID, operating system and architecture—not just the computer brand.","**Diagnosis:** Adapter status, error logs and network settings help locate the problem."],
    ["استعادة اتصال Wi‑Fi أو Ethernet.","حل مشكلات ظهور المحول أو انقطاع الاتصال.","تحديث المحول لتحسين الاستقرار والتوافق."],
    ["Restoring Wi‑Fi or Ethernet connectivity.","Troubleshooting missing adapters or dropped connections.","Updating an adapter for stability and compatibility."],
    "احتفظ بنسخة من تعريف الشبكة قبل إزالته، خاصة إذا كان الجهاز يحتاج الاتصال لتنزيل البديل.",
    "Keep a copy of the network driver before removing it, especially if the device needs connectivity to download a replacement.");
  add("firmware",
    "البرنامج الثابت Firmware برنامج منخفض المستوى مخزن داخل ذاكرة الجهاز أو أحد مكوناته، ويتولى بدء التشغيل والتحكم في وظائف أساسية والتواصل مع العتاد. يوجد في الحواسيب والطابعات والراوترات والأقراص والكاميرات وغيرها. وهو يختلف عن تطبيقات المستخدم وتعريفات النظام؛ فقد يعمل قبل تحميل نظام التشغيل ويؤثر مباشرة في سلوك الجهاز.",
    "Firmware is low-level software stored in a device or component’s memory. It handles startup, essential control functions and hardware communication. It is found in computers, printers, routers, drives and cameras. Unlike user applications and operating-system drivers, it may run before the operating system and directly affect device behavior.",
    ["**الإقلاع والتحكم:** يهيئ المكونات وينفذ إجراءات أساسية مثل فحص العتاد.","**التحديث:** قد يعالج خللًا أمنيًا أو مشكلة توافق، لكنه قد يغير سلوك الجهاز أو إعداداته.","**الاسترداد:** يتطلب ملفًا مطابقًا وتعليمات الشركة وطاقة مستقرة وخطة لاستعادة الجهاز إذا فشل التحديث."],
    ["**Startup and control:** It initializes components and performs essential tasks such as hardware checks.","**Updates:** They may address security or compatibility issues but can also change device behavior or settings.","**Recovery:** Updating requires the correct file, vendor instructions, stable power and a recovery plan."],
    ["تحديث BIOS أو UEFI.","تحديث البرنامج الثابت للطابعة أو الراوتر.","معالجة بعض مشكلات التوافق والثغرات."],
    ["Updating BIOS or UEFI.","Updating printer or router firmware.","Addressing some compatibility issues and vulnerabilities."],
    "لا تستخدم ملفًا لطراز قريب أو مصدر غير رسمي؛ فالملف الخاطئ أو انقطاع الطاقة قد يعطل الجهاز.",
    "Never use firmware for a similar model or an unofficial source; a wrong file or power loss may disable the device.");
  add("design-software",
    "برامج التصميم تحول الأفكار إلى مواد بصرية للعرض أو الطباعة أو النشر الرقمي. تشمل أدوات الرسم المتجهي وتحرير الصور النقطية وتخطيط الصفحات والنمذجة ثلاثية الأبعاد وتصميم الواجهات. يختلف كل نوع في طريقة التعامل مع الأشكال والصور والنصوص؛ ويعتمد الاختيار على الناتج المطلوب ومستوى التحكم وصيغ الملفات والتعاون والتكلفة والترخيص.",
    "Design software turns ideas into visual materials for display, print or digital publication. It includes vector drawing, raster editing, page layout, 3D modeling and interface design. Each type handles shapes, images and text differently; selection depends on the intended output, control, file formats, collaboration, cost and licensing.",
    ["**المتجهات والصور النقطية:** تعتمد الرسوم المتجهية على أشكال قابلة للتحجيم، بينما تتكون الصور النقطية من بكسلات.","**التكوين:** تساعد الشبكات والمحاذاة والطبقات والألوان على تنظيم المحتوى.","**التسليم:** يجب اختيار صيغة تحفظ الجودة وتناسب الطباعة أو الويب أو فريق العمل."],
    ["**Vector and raster:** Vector artwork uses scalable shapes, while raster images consist of pixels.","**Composition:** Grids, alignment, layers and color systems organize content.","**Delivery:** Choose a format that preserves quality for print, web or team handoff."],
    ["تصميم الشعارات والهوية البصرية.","إعداد المنشورات والمواد التسويقية.","إنشاء رسومات ونماذج وواجهات رقمية."],
    ["Designing logos and visual identities.","Preparing posts and marketing materials.","Creating illustrations, models and digital interfaces."],
    "راجع تراخيص الخطوط والصور والمواد المستخدمة وتأكد من صيغ التصدير المطلوبة.",
    "Check licenses for fonts, images and assets, and confirm required export formats.");
  add("photo-editing",
    "تحرير الصور هو تعديل ملف الصورة لتصحيح العيوب أو تحسين المظهر أو تركيب العناصر أو إعدادها للاستخدام النهائي. يبدأ أحيانًا بالقص وضبط الإضاءة، وقد يتقدم إلى العمل بالطبقات والأقنعة والمنحنيات وتصحيح الألوان. تتأثر النتيجة بالصورة الأصلية ودقتها وطريقة الحفظ، لذلك يُفضّل الاحتفاظ بنسخة أصلية غير معدلة وملف عمل قابل للمراجعة.",
    "Photo editing changes an image to correct defects, improve appearance, composite elements or prepare it for final use. It may involve cropping and exposure adjustments or advanced layers, masks, curves and color correction. Results depend on the source image, resolution and export settings, so keep an untouched original and an editable project file.",
    ["**التصحيح الأساسي:** يشمل القص والاستقامة والتعريض والتباين وتوازن اللون الأبيض.","**التحرير غير الهدّام:** تحفظ الطبقات والأقنعة التعديلات منفصلة وتسمح بالعودة عنها.","**الألوان والتصدير:** تؤثر ملفات اللون وعمق البت وضغط JPEG أو PNG أو TIFF في الاستخدام النهائي."],
    ["**Basic correction:** Includes cropping, straightening, exposure, contrast and white balance.","**Non-destructive editing:** Layers and masks keep changes separate and reversible.","**Color and export:** Color profiles, bit depth and JPEG, PNG or TIFF compression affect final use."],
    ["تحسين الصور الشخصية وصور المنتجات.","إعداد الصور للويب والطباعة.","معالجة الألوان وإزالة العيوب وتركيب الصور."],
    ["Enhancing portraits and product photos.","Preparing images for web and print.","Adjusting colors, removing defects and compositing."],
    "لا تقدم صورة معدلة كتوثيق أصلي إذا غير التعديل مضمونها، واحترم خصوصية الأشخاص وحقوق الصور.",
    "Do not present an edited image as original evidence if changes alter its meaning; respect privacy and image rights.");
  add("video-editing",
    "تحرير الفيديو ينظم اللقطات والصوت والعناوين والمؤثرات في تسلسل زمني لإنتاج مادة مرئية متماسكة. تبدأ العملية بفرز اللقطات واختيار المشاهد، ثم بناء الخط الزمني ومزامنة الصوت وضبط اللون وإضافة الرسوم أو الترجمة، وتنتهي بالتصدير. تتغير متطلبات المشروع بحسب الدقة ومعدل الإطارات والترميز وطول الفيديو والمنصة المستهدفة.",
    "Video editing arranges footage, audio, titles and effects on a timeline to create a coherent work. It begins with organizing and selecting clips, then building the timeline, synchronizing audio, grading color, adding graphics or captions and exporting. Requirements vary with resolution, frame rate, codec, duration and target platform.",
    ["**الخط الزمني:** توضع المقاطع والمسارات الصوتية والعناوين في طبقات يمكن قصها وتحريكها ومزامنتها.","**الصوت واللون:** يرفع وضوح الحوار وتوازن المستويات واتساق اللون جودة المشاهدة.","**التصدير:** يوازن اختيار الدقة ومعدل الإطارات ومعدل البت والترميز بين الجودة والحجم والتوافق."],
    ["**Timeline:** Clips, audio and titles are arranged on tracks that can be trimmed, moved and synchronized.","**Audio and color:** Clear dialogue, balanced levels and consistent color improve watchability.","**Export:** Resolution, frame rate, bitrate and codec balance quality, file size and compatibility."],
    ["إنتاج الشروحات والدروس والمحتوى الاجتماعي.","إعداد الإعلانات والأفلام القصيرة.","مزامنة الصوت وإضافة الترجمة والعناوين."],
    ["Producing tutorials, lessons and social content.","Creating ads and short films.","Synchronizing audio and adding captions and titles."],
    "احتفظ بملفات المشروع والوسائط الأصلية وتأكد من حقوق الموسيقى والمقاطع والخطوط قبل النشر.",
    "Keep project files and original media, and verify rights for music, footage and fonts before publication.");
  add("developer-tools",
    "أدوات المطورين تساعد على كتابة الشيفرة وبنائها واختبارها ومراجعتها ونشرها ومراقبتها. تضم محررات الشيفرة وبيئات التطوير وأدوات التحكم في الإصدارات وأطر الاختبار ومديري الحزم وأدوات التصحيح. لا توجد أداة واحدة تناسب كل المشاريع؛ فالاختيار يتأثر بلغة البرمجة والمنصة وحجم الفريق ومتطلبات الأمان والتكامل.",
    "Developer tools help write, build, test, review, deploy and monitor code. They include code editors, integrated development environments, version-control tools, test frameworks, package managers and debuggers. No single tool fits every project; choices depend on language, platform, team size, security and integrations.",
    ["**التحرير والبناء:** توفر المحررات المساعدة البرمجية وتشغيل أدوات البناء.","**إدارة الإصدارات:** تسجل أنظمة مثل Git التغييرات وتتيح الفروع والمراجعات والتعاون.","**الاختبار والتصحيح:** تكشف الاختبارات والأدوات التشخيصية الأخطاء قبل النشر."],
    ["**Editing and building:** Editors provide coding assistance and build-tool integration.","**Version control:** Tools such as Git track changes and support branches, reviews and collaboration.","**Testing and debugging:** Tests and diagnostic tools expose defects before deployment."],
    ["إنشاء تطبيقات الويب والهواتف والحواسيب.","تنظيم العمل الجماعي ومراجعة الشيفرة.","اختبار الأداء والأمان وإصلاح الأخطاء."],
    ["Building web, mobile and desktop apps.","Coordinating teamwork and reviewing code.","Testing performance and security and fixing defects."],
    "تحقق من مصدر الإضافات والحزم وصلاحياتها، ولا تضع مفاتيح API أو كلمات المرور في مستودعات عامة.",
    "Check extension and package sources and permissions; never place API keys or passwords in public repositories.");
  add("windows-11",
    "Windows 11 نظام تشغيل من Microsoft لإدارة موارد الحاسوب وتشغيل التطبيقات والأجهزة الطرفية وتوفير واجهة للمستخدم. يدير الملفات والذاكرة والعمليات والحسابات والشبكات والأمان والتحديثات. لا يكفي اسم النظام لتحديد التوافق؛ فالإصدارات والبُنى وقنوات التحديث ومتطلبات العتاد ودورات الدعم تتغير مع الوقت.",
    "Windows 11 manages computer resources, applications, peripherals and the user interface. It handles files, memory, processes, accounts, networks, security and updates. The product name alone does not define compatibility: releases, builds, update channels, hardware requirements and support lifecycles change over time.",
    ["**الإصدار والبناء:** يحددان مجموعة الميزات والإصلاحات المثبتة.","**المتطلبات:** تشمل المعالج والذاكرة والتخزين وميزات الأمان وتعريفات الأجهزة.","**الدعم:** تختلف تواريخ انتهاء الدعم وسياسات التحديث بحسب الإصدار والنسخة والقناة."],
    ["**Release and build:** Identify the feature and fix set installed.","**Requirements:** Include processor, memory, storage, security features and drivers.","**Support:** End-of-support dates and update policies vary by release, edition and channel."],
    ["اختيار نسخة مناسبة لجهاز جديد أو حالي.","التحقق من متطلبات الترقية والتعريفات.","متابعة تحديثات الأمان ودورة الدعم."],
    ["Choosing an edition for a new or existing PC.","Checking upgrade requirements and drivers.","Tracking security updates and support lifecycle."],
    "راجع صفحة Microsoft الرسمية لآخر بناء وحالة الدعم؛ لا تعتمد على رقم إصدار قديم لقرار أمني أو ترقية.",
    "Check Microsoft’s official page for the latest build and support status; do not rely on an old release number for security or upgrade decisions.");
  add("macos",
    "macOS نظام تشغيل حواسيب Mac، ويدير الملفات والعمليات والحسابات والأجهزة والاتصال والتطبيقات. يرتبط تصميمه بعتاد Apple، لذلك تختلف الترقية والدعم عن الحواسيب التي تجمع مكونات من شركات متعددة. عند دراسة إصدار معين يجب مراجعة قائمة الأجهزة المتوافقة ومتطلبات التخزين والنسخ الاحتياطي ودعم التطبيقات والملحقات.",
    "macOS is the operating system for Mac computers, managing files, processes, accounts, devices, connectivity and applications. It is designed around Apple hardware, so upgrades and support differ from multi-vendor PCs. For a specific release, check compatible Mac models, storage requirements, backup guidance and app and accessory support.",
    ["**التوافق حسب الطراز:** لا يحصل كل جهاز Mac على كل إصدار جديد؛ ترتبط الأهلية بجيل الجهاز ومعالجه.","**التطبيقات والصلاحيات:** تختلف متطلبات التطبيقات وطريقة وصولها إلى الملفات والكاميرا والميكروفون.","**النسخ الاحتياطي:** يفضل نسخ البيانات والتحقق من توافق التطبيقات المهمة قبل الترقية الكبرى."],
    ["**Model compatibility:** Not every Mac supports every release; eligibility depends on model generation and processor.","**Apps and permissions:** Apps differ in requirements and access to files, camera and microphone.","**Backup:** Back up data and check important app compatibility before a major upgrade."],
    ["إدارة أجهزة وملفات Mac.","تثبيت التطبيقات وتحديث النظام.","اختيار جهاز مستعمل وفق مدة الدعم والتوافق."],
    ["Managing Mac devices and files.","Installing apps and updating the system.","Choosing a used Mac by support and compatibility."],
    "تحقق من قائمة Apple للطراز قبل التحديث؛ تشغيل إصدار النظام لا يعني دعم كل ميزاته.",
    "Check Apple’s model list before updating; running a system release does not mean every feature is supported.");
  add("linux",
    "Linux هو اسم النواة التي تشكل أساسًا لعائلة واسعة من أنظمة التشغيل والتوزيعات. تجمع التوزيعة النواة مع أدوات النظام ومدير الحزم وبيئة سطح المكتب والمستودعات وسياسات التحديث. لذلك لا توجد تجربة واحدة موحدة؛ فتوزيعات سطح المكتب والخوادم والأنظمة المضمنة تختلف في الإدارة والدعم ودورات الإصدار والأدوات الافتراضية.",
    "Linux is the kernel at the core of a broad family of operating systems and distributions. A distribution combines the kernel with system utilities, package management, a desktop environment, repositories and update policies. There is no single Linux experience: desktop, server and embedded distributions differ in administration, support and release cycles.",
    ["**النواة والتوزيعة:** تدير النواة الموارد والعتاد، بينما تضيف التوزيعة أدوات التثبيت والحزم والخدمات والواجهة.","**المستودعات:** تثبت البرامج وتحدث من مستودعات موثوقة وموقعة أو مصادر خارجية ينبغي التحقق منها.","**دورة الإصدار:** توجد توزيعات تركز على الاستقرار طويل الأمد وأخرى على التحديث المتكرر."],
    ["**Kernel and distribution:** The kernel manages resources and hardware; the distribution adds packages, services and interface tools.","**Repositories:** Software comes from trusted signed repositories or external sources that should be verified.","**Release cycle:** Some distributions emphasize long-term stability, others frequent updates."],
    ["تشغيل الحواسيب والخوادم.","تطوير البرمجيات وإدارة الحاويات.","إنشاء أنظمة مخصصة وأجهزة مضمنة."],
    ["Running computers and servers.","Software development and container management.","Building custom and embedded systems."],
    "راجع وثائق التوزيعة نفسها، ولا تشغّل أوامر إدارية من مصادر لا تثق بها.",
    "Consult the distribution’s documentation and do not run administrative commands from sources you do not trust.");
  add("android-ios",
    "Android وiOS نظاما تشغيل رئيسيان للأجهزة المحمولة، ويديران التطبيقات والاتصال والكاميرا والملفات والإشعارات والأمان. يختلفان في التوزيع والتخصيص ومتاجر التطبيقات وإدارة الصلاحيات وتكامل الأجهزة. عند المقارنة ينبغي النظر إلى احتياج المستخدم والتطبيقات المتاحة وتحديثات الأمان وخيارات نقل البيانات، لا إلى الواجهة أو مواصفات الهاتف فقط.",
    "Android and iOS are major mobile operating systems that manage apps, connectivity, cameras, files, notifications and security. They differ in distribution, customization, app stores, permissions and device integration. A useful comparison considers user needs, app availability, security updates and data migration—not only interface design or phone specifications.",
    ["**التطبيقات والتوزيع:** تختلف طرق التثبيت والمراجعة والتحديث، وقد يختلف توفر التطبيقات حسب البلد والجهاز.","**الصلاحيات:** يتحكم النظام في وصول التطبيقات إلى الموقع والصور والميكروفون والبيانات.","**التحديث:** يرتبط دعم الإصدارات بالشركة والطراز والمنطقة، وقد تختلف مدة الدعم بين الأجهزة."],
    ["**Apps and distribution:** Installation, review and update methods differ, and availability may vary by country and device.","**Permissions:** The system controls app access to location, photos, microphone and data.","**Updates:** Release support depends on vendor, model and region, and can vary by device."],
    ["اختيار هاتف أو جهاز لوحي.","مقارنة نقل البيانات والتطبيقات بين النظامين.","إدارة الخصوصية والنسخ الاحتياطي والأمان."],
    ["Choosing a phone or tablet.","Comparing app and data migration between platforms.","Managing privacy, backup and security."],
    "تختلف التحديثات والميزات بين الطرازات والدول؛ راجع صفحات الدعم الرسمية قبل الشراء أو الانتقال.",
    "Updates and features vary by model and country; consult official support pages before purchasing or switching.");
  add("artificial-intelligence",
    "الذكاء الاصطناعي مجال يدرس تصميم أنظمة تنفذ مهامًا ترتبط عادة بالإدراك أو التنبؤ أو فهم اللغة أو اتخاذ القرار. يضم أساليب من الأنظمة القائمة على القواعد إلى التعلم الآلي والنماذج التوليدية. ولا يعني وصف النظام بأنه ذكي أنه يفهم العالم مثل الإنسان؛ فالأداء يعتمد على البيانات والتصميم والسياق وحدود المهمة.",
    "Artificial intelligence studies systems designed to perform tasks associated with perception, prediction, language understanding or decision-making. It spans rule-based systems, machine learning and generative models. Calling a system intelligent does not mean it understands the world like a person; performance depends on data, design, context and task limits.",
    ["**الأنظمة القائمة على القواعد:** تستخدم تعليمات وعلاقات محددة مسبقًا.","**الأنظمة المتعلمة:** تستنتج أنماطًا من البيانات وتحتاج إلى تدريب وتقييم ومراقبة.","**المخرجات والمسؤولية:** قد تخطئ الأنظمة أو تتحيز أو تنتج معلومات غير موثقة، لذلك يلزم التحقق البشري عند أهمية النتيجة."],
    ["**Rule-based systems:** Use predefined instructions and relationships.","**Learning systems:** Infer patterns from data and require training, evaluation and monitoring.","**Outputs and accountability:** Systems can err, show bias or produce unsupported information, so human verification matters in consequential settings."],
    ["المساعدة في البحث وتحليل المحتوى.","التعرف على الصور والصوت واللغة.","دعم التنبؤ والأتمتة ضمن ضوابط."],
    ["Assisting research and content analysis.","Recognizing images, speech and language.","Supporting prediction and automation with safeguards."],
    "قيّم مصدر البيانات وخصوصيتها ودقة النظام وحدود استخدامه؛ لا تتعامل مع المخرجات كحقائق مؤكدة دون تحقق.",
    "Evaluate data provenance, privacy, system accuracy and usage limits; do not treat outputs as facts without verification.");
  add("machine-learning",
    "تعلم الآلة فرع من الذكاء الاصطناعي يبني نماذج تستخلص أنماطًا من البيانات لإنتاج توقع أو تصنيف أو توصية. يتعلم النموذج علاقات إحصائية من أمثلة تدريبية ثم يختبر على بيانات لم يرها من قبل. تعتمد النتيجة على تمثيل البيانات وطريقة التقييم وملاءمة النموذج للمشكلة، وليس على تعقيده وحده.",
    "Machine learning is a branch of AI in which models learn patterns from data to make predictions, classifications or recommendations. A model learns statistical relationships from training examples and is evaluated on unseen data. Results depend on data representation, evaluation and problem fit—not model complexity alone.",
    ["**التعلم الخاضع للإشراف:** يتدرب على أمثلة تحمل إجابات أو تسميات.","**التعلم غير الخاضع للإشراف:** يبحث عن مجموعات أو بنية في بيانات بلا تسميات جاهزة.","**التقييم والتعميم:** يختبر النموذج على بيانات مستقلة مع مراقبة الانحياز وفرط التوافق وتغير البيانات."],
    ["**Supervised learning:** Trains on examples with labels or known answers.","**Unsupervised learning:** Looks for groups or structure in data without predefined labels.","**Evaluation and generalization:** Tests on independent data and monitors bias, overfitting and data drift."],
    ["تصفية الرسائل واكتشاف الاحتيال.","التنبؤ بالطلب أو الأعطال.","التعرف على الصور والنصوص وأنماط الاستخدام."],
    ["Filtering messages and detecting fraud.","Forecasting demand or failures.","Recognizing images, text and usage patterns."],
    "لا تكفي دقة التدريب لإثبات نجاح النموذج؛ راجع جودة البيانات والتوازن والأخطاء في الحالات النادرة.",
    "Training accuracy alone does not prove success; review data quality, balance and errors on rare cases.");
  add("cloud-computing",
    "الحوسبة السحابية نموذج لتوفير الخوادم والتخزين وقواعد البيانات والشبكات والبرمجيات عبر الإنترنت أو شبكة خاصة عند الطلب. تتيح زيادة الموارد أو تقليلها دون شراء كل العتاد محليًا، لكنها لا تلغي التكلفة أو المسؤولية؛ فالإعداد والنسخ الاحتياطي والتحكم في الوصول وإدارة البيانات مسؤوليات مشتركة بين المزود والعميل.",
    "Cloud computing provides servers, storage, databases, networking and software over the internet or a private network on demand. It allows resources to scale without purchasing all hardware locally, but it does not remove cost or responsibility: configuration, backup, access control and data management are shared responsibilities.",
    ["**نماذج الخدمة:** تقدم البنية التحتية والمنصة والبرمجيات مستويات مختلفة من التحكم والإدارة.","**النشر والتوسع:** قد تكون الموارد عامة أو خاصة أو هجينة وتتغير بحسب الطلب.","**المسؤولية والتكلفة:** تتأثر الفاتورة بالاستخدام ونقل البيانات والتخزين والنسخ الاحتياطي."],
    ["**Service models:** Infrastructure, platform and software services provide different levels of control.","**Deployment and scaling:** Resources may be public, private or hybrid and scale with demand.","**Responsibility and cost:** Charges depend on usage, data transfer, storage and backup."],
    ["استضافة المواقع والتطبيقات.","تخزين الملفات والنسخ الاحتياطي والتعاون.","تشغيل قواعد البيانات وتحليلات البيانات عند الطلب."],
    ["Hosting websites and apps.","Storing files, backups and collaboration content.","Running databases and on-demand data analytics."],
    "راجع شروط الخدمة وموقع البيانات وسياسات الإتاحة والحذف، واحسب التكلفة المتغيرة وخطة الخروج.",
    "Review service terms, data location, availability and deletion policies, and estimate variable cost and an exit plan.");
  add("cybersecurity",
    "الأمن السيبراني مجموعة ممارسات وتقنيات تحمي الأنظمة والشبكات والحسابات والبيانات من الوصول غير المصرح به أو التعطيل أو التلاعب. لا يقتصر على مضاد الفيروسات؛ بل يجمع التحديثات وإدارة الصلاحيات والنسخ الاحتياطي والتوعية والاستجابة للحوادث ومراجعة المخاطر. ويتحدد مستوى الحماية وفق قيمة الأصول وطبيعة التهديدات.",
    "Cybersecurity combines practices and technologies to protect systems, networks, accounts and data from unauthorized access, disruption or manipulation. It goes beyond antivirus software to include updates, access management, backups, awareness, incident response and risk review. Required protection depends on asset value and threats.",
    ["**الوقاية:** تحديثات وكلمات مرور قوية ومصادقة متعددة العوامل وتقليل الصلاحيات.","**الكشف والاستجابة:** تساعد السجلات والتنبيهات وخطة الحوادث على اكتشاف الاختراق واحتوائه.","**التعافي:** توفر النسخ الاحتياطية المختبرة وخطط استعادة الخدمة حماية بعد الفشل أو الهجوم."],
    ["**Prevention:** Updates, strong passwords, multi-factor authentication and least privilege.","**Detection and response:** Logs, alerts and an incident plan help detect and contain breaches.","**Recovery:** Tested backups and restoration plans protect operations after failure or attack."],
    ["حماية الحسابات والأجهزة الشخصية.","تأمين شبكات الشركات ومواقع الويب.","التوعية بالتصيد والهندسة الاجتماعية."],
    ["Protecting personal accounts and devices.","Securing business networks and websites.","Building awareness of phishing and social engineering."],
    "الأمن عملية مستمرة؛ لا تشارك كلمات المرور أو رموز التحقق واطلب مساعدة مختص عند وقوع حادث مؤثر.",
    "Security is ongoing. Never share passwords or verification codes, and seek specialist help after a serious incident.");
  add("economic-inflation",
    "التضخم هو ارتفاع مستمر في المستوى العام لأسعار السلع والخدمات خلال فترة، بما يعني أن وحدة النقد تشتري في المتوسط كمية أقل من السابق. لا يقاس بارتفاع سعر سلعة واحدة، بل عبر سلة تمثل أنماط إنفاق محددة. ويؤثر اختلاف السلة والأوزان والفترة المرجعية في قراءة الرقم ومقارنته بين البلدان أو الفترات.",
    "Inflation is a sustained increase in the general price level of goods and services over time, meaning a unit of currency buys less on average. It is measured using a basket representing spending patterns, not by one item becoming more expensive. Basket composition, weights and reference periods affect interpretation and comparison.",
    ["**مؤشر الأسعار:** تجمع جهات الإحصاء تغير أسعار مجموعة سلع وخدمات وفق أوزان ومنهجية معلنتين.","**المقاييس:** قد تستبعد بعض المقاييس بنودًا شديدة التقلب لإظهار اتجاه أوسع، وتختلف التعريفات حسب الجهة.","**الأسباب والآثار:** قد تتداخل تكاليف الإنتاج والطلب وسعر الصرف والعرض والسياسة النقدية."],
    ["**Price index:** Statistical agencies combine price changes using published weights and methods.","**Measures:** Some measures exclude volatile items to show a broader trend; definitions vary.","**Causes and effects:** Production costs, demand, exchange rates, supply and monetary policy may interact."],
    ["فهم تغير القدرة الشرائية.","قراءة بيانات الأسعار والسياسة النقدية.","مقارنة تكاليف المعيشة عبر الزمن."],
    ["Understanding changes in purchasing power.","Reading price and monetary-policy data.","Comparing living costs over time."],
    "انتبه إلى البلد والفترة ونوع المؤشر؛ لا تقارن معدلات شهرية وسنوية أو سلالًا مختلفة كأنها مقياس واحد.",
    "Check country, period and index type; do not treat monthly and annual rates or different baskets as equivalent.");
  add("currency-exchange",
    "سعر الصرف هو قيمة عملة معبرًا عنها بعملة أخرى. يتغير وفق العرض والطلب والتجارة وأسعار الفائدة والتوقعات والتدفقات الرأسمالية والسياسات النقدية. وقد يختلف السعر الرسمي عن المصرفي أو السوقي أو سعر مزود التحويل، لذلك يجب معرفة نوع السعر ووقت تحديثه والرسوم قبل استخدامه في معاملة.",
    "An exchange rate is the value of one currency expressed in another. It changes with supply and demand, trade, interest rates, expectations, capital flows and monetary policy. Official, bank, market and transfer-provider rates may differ, so identify the rate type, timestamp and fees before a transaction.",
    ["**زوج العملات:** يحدد العملة الأساسية والمقابلة واتجاه التسعير.","**مصدر السعر:** تختلف الأسعار المرجعية عن عروض البنوك وشركات التحويل التي قد تشمل هامشًا ورسومًا.","**العوامل المؤثرة:** تشمل البيانات الاقتصادية والسياسة النقدية والاستقرار والتوقعات والسيولة."],
    ["**Currency pair:** Identifies the base and quote currencies and quotation direction.","**Rate source:** Reference rates differ from bank and transfer-provider quotes, which may include spreads and fees.","**Drivers:** Economic data, monetary policy, stability, expectations and liquidity all matter."],
    ["تحويل أسعار المنتجات والمدفوعات الدولية.","قراءة بيانات البنوك وأسواق العملات.","مقارنة تكلفة التحويل بين مقدمي الخدمات."],
    ["Converting product prices and international payments.","Reading bank and foreign-exchange data.","Comparing transfer costs across providers."],
    "استخدم سعرًا مؤرخًا ومصدرًا واضحًا واحسب هامش التحويل والرسوم؛ لا تعتمد على لقطة قديمة لمعاملة حالية.",
    "Use a dated rate from a clear source and include spreads and fees; do not use an old quote for a current transaction.");
  add("stocks",
    "السهم ورقة مالية تمثل حصة في رأس مال شركة، وتمنح مالكها حقوقًا تختلف بحسب فئة السهم والقانون ووثائق الإصدار. قد تشمل الحقوق التصويت أو الحصول على توزيعات إذا أُقرت، لكن امتلاك السهم لا يضمن الربح أو التوزيع. يتغير سعره نتيجة توقعات المستثمرين وأداء الشركة والظروف الاقتصادية والسيولة والمخاطر.",
    "A share is a security representing ownership in a company. Rights depend on share class, applicable law and issue documents, and may include voting or dividends if declared. Ownership does not guarantee profit or distributions. Prices move with investor expectations, company performance, economic conditions, liquidity and risk.",
    ["**حقوق المساهم:** قد تختلف حقوق التصويت والتوزيعات والأولوية بين فئات الأسهم.","**السعر والقيمة:** سعر السوق هو سعر التداول، أما تقدير القيمة فيعتمد على افتراضات وتحليل.","**المخاطر:** تشمل تقلب السعر ومخاطر الشركة والقطاع والسيولة والسوق؛ وقد يخسر المستثمر رأس المال."],
    ["**Shareholder rights:** Voting, dividends and priority may differ among share classes.","**Price and value:** Market price is the trading price; value estimates depend on assumptions and analysis.","**Risks:** Include price volatility, company, sector, liquidity and market risks; capital can be lost."],
    ["فهم القوائم المالية وتقارير الشركات.","التعرف على آلية التداول وحقوق المساهمين.","مقارنة مؤشرات السوق والمخاطر."],
    ["Understanding financial statements and company reports.","Learning about trading and shareholder rights.","Comparing market indicators and risks."],
    "المحتوى تعليمي وليس توصية شراء أو بيع. راجع نشرة الإصدار والجهة الرقابية والرسوم والمخاطر.",
    "This is educational content, not a buy or sell recommendation. Review offering documents, regulators, fees and risks.");
  add("accounting",
    "المحاسبة نظام منظم لتحديد العمليات المالية وقياسها وتسجيلها وتصنيفها وتلخيصها وعرضها في تقارير توضح أداء المنشأة ومركزها المالي وتدفقاتها النقدية. تتطلب العملية مستندات وسياسات وضوابط ومراجعة، ولا تقتصر على إدخال أرقام في برنامج. وتتأثر طريقة التسجيل والعرض بنوع المنشأة والمعايير والقوانين المطبقة.",
    "Accounting identifies, measures, records, classifies, summarizes and reports financial transactions to explain an organization’s performance, financial position and cash flows. It requires documentation, policies, controls and review; it is not simply entering numbers into software. Methods depend on the entity, standards and applicable laws.",
    ["**المستندات والقيود:** تسجل المعاملة بدليل مناسب ثم تصنف في حسابات متسقة.","**القوائم المالية:** تعرض المركز المالي والأداء والتدفقات النقدية جوانب مختلفة من الوضع المالي.","**الرقابة:** تساعد التسويات وفصل المسؤوليات والمراجعة على اكتشاف الأخطاء والحد من سوء الاستخدام."],
    ["**Documents and entries:** Transactions are recorded with evidence and classified consistently.","**Financial statements:** Position, performance and cash-flow statements show different aspects of financial health.","**Controls:** Reconciliations, segregation of duties and reviews help detect errors and misuse."],
    ["إعداد الحسابات والتقارير الدورية.","متابعة المصروفات والإيرادات والذمم.","تحليل الأداء ودعم قرارات الإدارة."],
    ["Preparing accounts and periodic reports.","Tracking expenses, revenue and receivables.","Analyzing performance and supporting management decisions."],
    "تختلف المعالجة والالتزامات الضريبية بحسب الدولة والمعيار ونوع الكيان؛ استخدم مختصًا للتقارير الرسمية والإقرارات.",
    "Accounting treatments and tax obligations vary by country, standard and entity; consult a professional for formal reports and filings.");
  add("physics",
    "الفيزياء علم يدرس المادة والطاقة والحركة والقوى والتفاعلات التي تحكم الظواهر الطبيعية، من الجسيمات الدقيقة إلى الأجرام الكونية. تعتمد على الملاحظة والقياس والتجربة والنماذج الرياضية لصياغة تفسيرات وتوقعات. وتشمل مجالات مترابطة مثل الميكانيكا والكهرباء والمغناطيسية والحرارة والبصريات والفيزياء الحديثة.",
    "Physics studies matter, energy, motion, forces and interactions governing natural phenomena, from tiny particles to cosmic objects. It uses observation, measurement, experiments and mathematical models to explain and predict behavior. Connected fields include mechanics, electricity and magnetism, thermodynamics, optics and modern physics.",
    ["**النماذج والقياس:** تبسط النماذج الواقع وتحدد المتغيرات والافتراضات، ثم تقارن التوقعات بالقياسات.","**القوانين:** تصف علاقات منتظمة بين الكميات ضمن نطاق وظروف محددة.","**عدم اليقين:** تشمل النتائج دقة أجهزة القياس والتباين التجريبي وحدود النموذج."],
    ["**Models and measurement:** Models simplify reality and define variables and assumptions; predictions are compared with measurements.","**Laws:** Describe regular relationships within specified conditions and limits.","**Uncertainty:** Results include instrument precision, experimental variation and model limitations."],
    ["فهم الحركة والطاقة والكهرباء والضوء.","تفسير عمل الأجهزة والأنظمة الهندسية.","بناء نماذج للتجارب والتطبيقات الصناعية."],
    ["Understanding motion, energy, electricity and light.","Explaining devices and engineering systems.","Building models for experiments and industrial applications."],
    "تحقق من الوحدات والافتراضات ونطاق القانون قبل تطبيق معادلة على حالة واقعية.",
    "Check units, assumptions and the law’s validity range before applying an equation to a real case.");
  add("chemistry",
    "الكيمياء علم يدرس تركيب المواد وبنيتها وخصائصها والتغيرات التي تحدث لها عند التفاعل أو تغير الظروف. تفسر كيفية ارتباط الذرات والجزيئات وانتقال الطاقة وتكوّن مواد جديدة. وتشمل الكيمياء العضوية وغير العضوية والتحليلية والفيزيائية والحيوية، وترتبط بتطبيقات في الصناعة والدواء والغذاء والبيئة.",
    "Chemistry studies the composition, structure and properties of substances and changes they undergo in reactions or changing conditions. It explains atomic and molecular bonding, energy transfer and formation of new substances. Fields include organic, inorganic, analytical, physical and biochemistry, with applications in industry, medicine, food and the environment.",
    ["**المادة والروابط:** تحدد الذرات والجزيئات والروابط كثيرًا من خصائص المواد.","**التفاعلات والطاقة:** تصف المعادلات التحولات، بينما تدرس الديناميكا الحرارية والحركية الطاقة ومعدل التفاعل.","**التحليل والسلامة:** تحدد طرق التحليل المكونات والتركيز، ويجب اتباع إجراءات المختبر ونشرات السلامة."],
    ["**Matter and bonds:** Atoms, molecules and bonds determine many material properties.","**Reactions and energy:** Equations describe transformations; thermodynamics and kinetics examine energy and reaction rates.","**Analysis and safety:** Analytical methods identify components and concentration; laboratory and safety procedures matter."],
    ["فهم تركيب المواد وخصائصها.","تطوير الأدوية والمواد الصناعية.","تحليل جودة الغذاء والماء والبيئة."],
    ["Understanding material composition and properties.","Developing medicines and industrial materials.","Analyzing food, water and environmental quality."],
    "لا تخلط مواد كيميائية دون تدريب وإرشادات سلامة موثوقة؛ فقد تنتج حرارة أو غازات أو مواد خطرة.",
    "Do not mix chemicals without training and reliable safety guidance; heat, gases or hazardous substances may result.");
  add("biology",
    "علم الأحياء يدرس الكائنات الحية وتنظيمها ووظائفها وتنوعها وتطورها وتفاعلها مع البيئة. يمتد من الجزيئات والخلايا إلى الأنسجة والأعضاء والكائنات والنظم البيئية. ويجمع بين الملاحظة والتجربة والتحليل الجيني والإحصائي، مع ارتباط بالطب والزراعة والبيئة والتقنية الحيوية.",
    "Biology studies living organisms, their organization, functions, diversity, evolution and interactions with the environment. Its scope ranges from molecules and cells to tissues, organs, organisms and ecosystems. It combines observation, experiments and genetic and statistical analysis, overlapping with medicine, agriculture, ecology and biotechnology.",
    ["**مستويات التنظيم:** تدرس الحياة على المستوى الجزيئي والخلوي والعضوي والبيئي.","**الوراثة والتطور:** تفسر المادة الوراثية انتقال الصفات، ويدرس التطور تغير الجماعات عبر الأجيال.","**التوازن والبيئة:** تعتمد الكائنات على تبادل المادة والطاقة والتفاعل مع العوامل الحية وغير الحية."],
    ["**Levels of organization:** Life is studied at molecular, cellular, organism and ecosystem levels.","**Genetics and evolution:** Genetic material explains inheritance; evolution studies population change across generations.","**Homeostasis and ecology:** Organisms exchange matter and energy and interact with living and non-living factors."],
    ["فهم جسم الإنسان والصحة العامة.","دراسة الزراعة والتنوع الحيوي.","تطوير التطبيقات الطبية والتقنية الحيوية."],
    ["Understanding the human body and public health.","Studying agriculture and biodiversity.","Developing medical and biotechnology applications."],
    "ميّز بين النتائج البحثية والفرضيات، ولا تحول شرحًا بيولوجيًا عامًا إلى تشخيص طبي.",
    "Distinguish research findings from hypotheses; do not turn a general biological explanation into a medical diagnosis.");
  add("astronomy",
    "علم الفلك يدرس الأجرام والظواهر خارج الغلاف الجوي، مثل الكواكب والنجوم والمجرات والسدم والإشعاع الكوني. يستخدم الرصد بأطوال موجية مختلفة والقياسات والنماذج الفيزيائية لفهم نشأة الأجرام وتطورها وحركتها. ولا يقتصر على مشاهدة السماء؛ فالمعرفة الحديثة تعتمد على التلسكوبات والمركبات والبيانات وتحليلها.",
    "Astronomy studies objects and phenomena beyond Earth’s atmosphere, including planets, stars, galaxies, nebulae and cosmic radiation. It uses observations across wavelengths, measurements and physical models to understand how objects form, evolve and move. Modern astronomy goes far beyond skywatching and relies on telescopes, spacecraft and data analysis.",
    ["**الرصد والطيف:** يكشف الضوء معلومات عن الحرارة والتركيب والحركة والمسافة.","**المقاييس الكونية:** تتطلب المسافات والأزمنة الكبيرة وحدات ونماذج متخصصة.","**النموذج والدليل:** تقارن الفرضيات ببيانات مستقلة وتتغير التفسيرات مع ظهور رصد أدق."],
    ["**Observation and spectra:** Light reveals information about temperature, composition, motion and distance.","**Cosmic scales:** Vast distances and times require specialized units and models.","**Models and evidence:** Hypotheses are tested against independent data and refined with better observations."],
    ["التعرف على المجموعة الشمسية والنجوم والمجرات.","فهم الظواهر والأحداث السماوية.","استخدام البيانات الفضائية في البحث والتعليم."],
    ["Learning about the solar system, stars and galaxies.","Understanding astronomical phenomena and sky events.","Using space data in research and education."],
    "تحقق من تاريخ الرصد ومصدر البيانات؛ فالصور المعالجة أو المركبة لا تمثل دائمًا ما تراه العين مباشرة.",
    "Check observation dates and data sources; processed or composite images do not always represent direct naked-eye appearance.");
  add("university-majors",
    "التخصص الجامعي مجال أكاديمي منظم يدرس فيه الطالب معارف ومهارات وفق خطة دراسية ومتطلبات للقبول والتخرج. تختلف البرامج التي تحمل الاسم نفسه بين الجامعات في المقررات والتدريب العملي والاعتماد والفرص المهنية. لذلك لا يقيم التخصص من اسمه فقط، بل من محتواه ومخرجات التعلم وموارد المؤسسة ومتطلبات سوق العمل في البلد المعني.",
    "A university major is an organized academic field studied through a curriculum and admission and graduation requirements. Programs with the same title may differ in courses, practical training, accreditation and career paths. Evaluate a major through its curriculum, learning outcomes, institutional resources and the labor market in the relevant country—not by name alone.",
    ["**الخطة الدراسية:** تحدد المقررات الأساسية والاختيارية والمتطلبات السابقة والتدريب والمشروع النهائي.","**الاعتماد:** يجب أن يطابق اعتماد البرنامج البلد والدرجة والتخصص.","**المهارات والآفاق:** يجمع التخصص معرفة نظرية وتطبيقية، وقد تتطلب المهن شهادات أو تراخيص إضافية."],
    ["**Curriculum:** Defines core and elective courses, prerequisites, training and capstone work.","**Accreditation:** Program accreditation must match the country, degree and discipline.","**Skills and pathways:** Majors combine theory and practice; some careers require additional licenses or certifications."],
    ["مقارنة البرامج والجامعات قبل التقديم.","فهم المواد والمهارات المكتسبة.","تقييم متطلبات المهن والدراسات العليا."],
    ["Comparing programs and universities before applying.","Understanding courses and skills gained.","Evaluating career and postgraduate requirements."],
    "استند إلى دليل القبول والخطة المنشورة والاعتماد الرسمي؛ التوقعات المهنية ليست ضمانًا لوظيفة.",
    "Use official admissions guides, published curricula and accreditation; career prospects are not a job guarantee.");
  add("academic-degrees",
    "الدرجة الأكاديمية مؤهل تمنحه مؤسسة تعليم عالٍ بعد استكمال برنامج ومتطلبات مثل المقررات والبحث والتدريب والتقييم. تختلف أسماء الدرجات ومستوياتها ومدتها وشروط الاعتراف بها بين الدول. لذلك ينبغي التمييز بين الدرجة الأكاديمية والشهادة المهنية والدورة القصيرة، والتحقق من اعتماد المؤسسة والبرنامج والغرض الذي ستستخدم الدرجة من أجله.",
    "An academic degree is awarded by a higher-education institution after completing program requirements such as coursework, research, training and assessment. Degree names, levels, duration and recognition vary across countries. Distinguish degrees from professional certificates and short courses, and verify institutional and program accreditation for the intended use.",
    ["**المستوى:** تختلف درجات المرحلة الجامعية الأولى والدراسات العليا في العمق والاستقلال البحثي.","**متطلبات الإنجاز:** قد تشمل مقررات ومشروعات ورسالة أو أطروحة وتدريبًا ومناقشة.","**الاعتراف:** يعتمد على جهة المنح والاعتماد والبلد والجهة التي تطلب المؤهل."],
    ["**Level:** Undergraduate and postgraduate degrees differ in depth and research independence.","**Completion:** Requirements may include courses, projects, dissertations, training and a defense.","**Recognition:** Depends on awarding institution, accreditation, country and evaluating authority."],
    ["فهم الفرق بين البكالوريوس والماجستير والدكتوراه.","التحقق من الاعتراف عند الدراسة أو العمل بالخارج.","مقارنة شروط القبول والتخرج."],
    ["Understanding bachelor’s, master’s and doctoral degrees.","Checking recognition for study or work abroad.","Comparing admission and graduation requirements."],
    "لا يكفي اسم الدرجة للحكم على معادلتها؛ ارجع إلى جهة الاعتراف الرسمية في الدولة المعنية.",
    "A degree title alone does not establish equivalency; consult the official recognition authority in the relevant country.");
  add("scientific-method",
    "المنهج العلمي طريقة منظمة لبناء المعرفة عبر طرح سؤال واضح وصياغة فرضية قابلة للاختبار وجمع الأدلة وتحليلها ومراجعة النتائج. لا يسير البحث دائمًا في خط مستقيم؛ فقد تقود النتائج إلى تعديل السؤال أو إعادة التجربة أو اقتراح تفسير جديد. تقوى الاستنتاجات عندما تكون الإجراءات شفافة والقياسات موثقة والنتائج قابلة للفحص والتكرار.",
    "The scientific method builds knowledge through clear questions, testable hypotheses, evidence collection, analysis and review. Research is not always linear: results may lead to refining a question, repeating an experiment or proposing a new explanation. Conclusions are stronger when methods are transparent, measurements documented and results open to scrutiny and replication.",
    ["**السؤال والفرضية:** يكون السؤال محددًا والفرضية توقعًا يمكن اختباره.","**التصميم والبيانات:** تختار العينة والأدوات والمتغيرات بما يناسب السؤال ويقلل التحيز.","**التحليل والمراجعة:** تفسر النتائج ضمن حدود الدراسة وتعرض الإجراءات ليتمكن الآخرون من تقييمها."],
    ["**Question and hypothesis:** The question is specific and the hypothesis makes a testable prediction.","**Design and data:** Samples, tools and variables are selected to fit the question and reduce bias.","**Analysis and review:** Findings are interpreted within study limits and methods are reported for evaluation."],
    ["تصميم التجارب والدراسات.","تقييم جودة الأدلة والادعاءات.","تنمية التفكير النقدي وحل المشكلات."],
    ["Designing experiments and studies.","Evaluating evidence and claims.","Developing critical thinking and problem-solving."],
    "لا تثبت دراسة واحدة كل ادعاء؛ راجع حجم العينة والقيود وتضارب المصالح وإمكان التكرار.",
    "One study does not prove every claim; review sample size, limitations, conflicts of interest and reproducibility.");
  add("inventions",
    "الاختراع حل أو جهاز أو طريقة جديدة تعالج مشكلة أو تقدم وظيفة بطريقة مختلفة. قد ينشأ من بحث علمي أو تحسين هندسي أو ملاحظة عملية، ويمر غالبًا من تحديد الحاجة إلى النموذج الأولي والاختبار والتحسين. لا يصبح الاختراع منتجًا ناجحًا تلقائيًا؛ إذ تتطلب الاستفادة منه دراسة السلامة والتكلفة وقابلية التصنيع واحتياج المستخدم.",
    "An invention is a new solution, device or method that addresses a problem or provides a function in a different way. It may emerge from research, engineering or practical observation and often moves from identifying a need to prototyping, testing and refinement. It does not automatically become a successful product; safety, cost, manufacturability and user needs also matter.",
    ["**المشكلة والجدة:** تبدأ الفكرة من حاجة أو قيد وتقارن بالحلول الموجودة.","**النموذج والاختبار:** يختبر النموذج الوظيفة والمتانة وسهولة الاستخدام في ظروف محددة.","**الحماية والتطبيق:** قد تنطبق حقوق ملكية فكرية، بينما يتطلب التحويل إلى منتج تصنيعًا وتسويقًا ودعمًا."],
    ["**Problem and novelty:** An idea begins with a need or constraint and is compared with existing solutions.","**Prototype and testing:** A prototype tests function, durability and usability under defined conditions.","**Protection and implementation:** Intellectual-property rights may apply; commercialization requires manufacturing, marketing and support."],
    ["حل مشكلات منزلية أو صناعية.","تطوير أدوات وأجهزة وعمليات إنتاج.","تقييم النماذج وإمكان تحويل الأفكار إلى منتجات."],
    ["Solving household or industrial problems.","Developing tools, devices and production methods.","Evaluating prototypes and product feasibility."],
    "تختلف قواعد الجدة والحماية بين الدول؛ افهم خيارات الملكية الفكرية قبل كشف تفاصيل اختراع محتمل.",
    "Novelty and protection rules vary by country; understand intellectual-property options before disclosing a potential invention.");
  add("countries-capitals",
    "يدرس موضوع الدول والعواصم الوحدات السياسية والجغرافية ومواقعها وحدودها ومدنها الرئيسية ومراكز الحكم فيها. قد تكون العاصمة مقر الحكومة أو البرلمان أو المؤسسات السيادية، وقد تتوزع الوظائف بين أكثر من مدينة. كما أن الأسماء والحدود والاعتراف الدولي قد تتغير أو تكون محل خلاف، لذا يجب ذكر المصدر والتاريخ عند عرض البيانات الجغرافية السياسية.",
    "Countries and capitals explores political and geographic entities, their locations, borders, major cities and seats of government. A capital may host the government, parliament or sovereign institutions, with functions sometimes distributed among cities. Names, borders and international recognition can change or be disputed, so geopolitical information should be sourced and dated.",
    ["**الموقع والحدود:** توضح الخرائط الحدود البرية والبحرية وقد تختلف في تناول النزاعات.","**العاصمة والوظائف:** يجب التمييز بين العاصمة الرسمية ومقرات المؤسسات والعاصمة الإدارية.","**الأسماء والاعتراف:** قد تستخدم الجهات صيغًا وتصنيفات مختلفة للأسماء والوضع السياسي."],
    ["**Location and borders:** Maps show land and maritime boundaries and may differ in their treatment of disputes.","**Capital and functions:** Distinguish the official capital from institutional seats and administrative capitals.","**Names and recognition:** Publishers may use different naming conventions and classifications."],
    ["التعلم الجغرافي وقراءة الخرائط.","تفسير الأخبار والبيانات الدولية.","فهم السفر والتجارة والأسواق الإقليمية."],
    ["Geography education and map reading.","Interpreting international news and datasets.","Understanding travel, trade and regional markets."],
    "حدد تاريخ البيانات ومرجع الخريطة، ولا تعرض المناطق المتنازع عليها كما لو كان وضعها محل إجماع.",
    "State the data date and map source, and do not present disputed areas as universally agreed.");
  add("continents",
    "القارات تقسيمات جغرافية كبرى لليابسة تستخدم لتنظيم دراسة سطح الأرض والسكان والبيئات والتاريخ. لا تتفق النماذج كلها على عدد القارات أو حدودها؛ فبعضها يفصل أوروبا وآسيا وبعضها يعاملهما ككتلة أوراسية، كما تختلف معالجة الجزر والمناطق القطبية. لذلك يجب توضيح النموذج الجغرافي أو التعليمي المستخدم.",
    "Continents are large geographic divisions of land used to organize the study of Earth, populations, environments and history. Models do not all agree on the number or boundaries: some separate Europe and Asia while others treat them as Eurasia, and islands and polar regions may be handled differently. State the geographic or educational model used.",
    ["**المعيار:** قد تعتمد الحدود على الكتل الأرضية أو الصفائح أو الاصطلاح التاريخي والثقافي.","**التنوع الداخلي:** تضم القارة مناخات وتضاريس وموارد وسكانًا متنوعين.","**المقارنة:** يجب توحيد نموذج التقسيم والتاريخ عند مقارنة المساحة أو السكان."],
    ["**Criteria:** Boundaries may follow landmasses, tectonic plates or historical and cultural conventions.","**Internal diversity:** A continent contains varied climates, landforms, resources and populations.","**Comparison:** Use the same model and reference date when comparing area or population."],
    ["دراسة الخرائط والتضاريس.","مقارنة السكان والمناخ والموارد.","فهم التوزيع الجغرافي للتاريخ والثقافات."],
    ["Studying maps and landforms.","Comparing population, climate and resources.","Understanding the geography of history and cultures."],
    "اذكر نموذج التقسيم عند الحديث عن عدد القارات أو حدودها، خصوصًا في المواد التعليمية المقارنة.",
    "Name the model when discussing the number or boundaries of continents, especially in comparative educational material.");
  add("oceans-seas",
    "المحيطات والبحار مسطحات مائية مالحة تغطي جزءًا كبيرًا من الأرض وتؤثر في المناخ والدورة المائية والنظم البيئية والنقل والتجارة. يطلق المحيط عادة على المسطح الأوسع والأعمق، بينما قد يكون البحر جزءًا من محيط أو مسطحًا شبه مغلق، لكن التسميات الجغرافية ليست قاعدة بسيطة دائمًا. تختلف الخصائص بحسب العمق والحرارة والملوحة والتيارات.",
    "Oceans and seas are saltwater bodies covering much of Earth and influencing climate, the water cycle, ecosystems, transport and trade. An ocean is generally larger and deeper, while a sea may be part of an ocean or partly enclosed, though geographic naming is not always simple. Conditions vary by depth, temperature, salinity and currents.",
    ["**الملوحة والحرارة:** تؤثران في كثافة المياه وحركتها وتوزيع الكائنات البحرية.","**التيارات والمد والجزر:** تنقل التيارات الحرارة والمواد، ويرتبط المد والجزر بجاذبية القمر والشمس وشكل السواحل.","**النظم البيئية:** تشمل الشعاب والسواحل والأعماق والموارد البحرية، وهي حساسة للتلوث والاستغلال المفرط."],
    ["**Salinity and temperature:** Affect water density, movement and marine-life distribution.","**Currents and tides:** Currents transport heat and materials; tides relate to lunar and solar gravity and coastal shape.","**Ecosystems:** Reefs, coasts, deep waters and marine resources are sensitive to pollution and overuse."],
    ["فهم المناخ والدورة المائية.","دراسة الملاحة والموانئ والتجارة البحرية.","التعرف على التنوع الحيوي وحماية المحيطات."],
    ["Understanding climate and the water cycle.","Studying navigation, ports and maritime trade.","Exploring biodiversity and ocean conservation."],
    "تتغير درجات الحرارة والمناسيب والبيئة حسب المكان والوقت؛ لا تستخدم متوسطًا عامًا لوصف منطقة بحرية كاملة.",
    "Temperature, sea level and environmental conditions vary by place and time; do not use a broad average to describe an entire sea region.");
  add("rivers",
    "النهر مجرى مائي طبيعي يتدفق من مناطق أعلى إلى أدنى، غالبًا من المنابع نحو بحيرة أو بحر أو نهر آخر. يتشكل مساره بفعل التضاريس والمناخ والجيولوجيا وتدفق المياه والرواسب، ويؤثر في الزراعة والاستقرار والنقل والنظم البيئية. ويشمل فهمه الحوض المائي والروافد وموسمية التصريف والفيضانات، وليس المجرى الظاهر وحده.",
    "A river is a natural watercourse flowing from higher to lower areas, often from its source toward a lake, sea or another river. Its course is shaped by terrain, climate, geology, water flow and sediment, affecting agriculture, settlement, transport and ecosystems. Understanding a river includes its basin, tributaries, seasonal discharge and floods—not only the visible channel.",
    ["**الحوض والروافد:** يجمع الحوض المياه من مساحة واسعة وتغذيه روافد وأمطار وينابيع بحسب المنطقة.","**الجريان والرواسب:** يتغير التصريف موسميًا وتنقل المياه رواسب تؤثر في المجرى والدلتا والسهل الفيضي.","**الاستخدام والإدارة:** تتقاطع احتياجات الري والشرب والطاقة والبيئة، ما يجعل إدارة المياه قضية مشتركة."],
    ["**Basin and tributaries:** A basin collects water across a broad area and is supplied by tributaries, rain and springs.","**Flow and sediment:** Discharge changes seasonally and sediment shapes channels, deltas and floodplains.","**Use and management:** Irrigation, drinking water, energy and ecosystems create shared water-management needs."],
    ["دراسة الجغرافيا والموارد المائية.","تخطيط الري والسدود وإدارة الفيضانات.","حماية الموائل والأنظمة البيئية النهرية."],
    ["Studying geography and water resources.","Planning irrigation, dams and flood management.","Protecting river habitats and ecosystems."],
    "تتغير المناسيب والجودة والتدفقات بمرور الوقت؛ استخدم قياسات مؤرخة وراعِ الآثار البيئية والاجتماعية للمشروعات.",
    "Water levels, quality and flows change over time; use dated measurements and consider environmental and social impacts of projects.");
  add("3d-printing",
    "الطباعة ثلاثية الأبعاد أو التصنيع بالإضافة تبني جسمًا ماديًا من نموذج رقمي عبر إضافة المادة تدريجيًا، غالبًا في طبقات. تختلف عن التصنيع الذي يزيل المادة أو يشكل كتلة جاهزة. تتنوع التقنيات والمواد بين البلاستيك والراتنج والمعادن وغيرها، ويؤثر اختيار التقنية في الدقة والسرعة والمتانة والتكلفة والتشطيب.",
    "Three-dimensional printing, or additive manufacturing, builds a physical object from a digital model by adding material progressively, often in layers. It differs from processes that remove material or form a prepared block. Technologies and materials include plastics, resins and metals; process choice affects accuracy, speed, strength, cost and finishing.",
    ["**النموذج والتحضير:** يصمم المجسم ببرنامج CAD ثم يجهز برنامج التقطيع الطبقات والدعامات ومسار الطباعة.","**التقنية والمادة:** تختلف الخيوط المنصهرة والراتنج والمساحيق المعدنية في الآلية والسلامة والنتائج.","**المعالجة اللاحقة:** قد يحتاج الجزء إلى إزالة دعامات أو تنظيف أو معالجة حرارية أو تشغيل نهائي."],
    ["**Model and preparation:** A CAD model is prepared in slicing software that defines layers, supports and print paths.","**Process and material:** Filament, resin and metal-powder methods differ in mechanism, safety and results.","**Post-processing:** Parts may need support removal, cleaning, heat treatment or finishing."],
    ["النماذج الأولية السريعة.","إنتاج قطع مخصصة وأدوات مساعدة.","التعليم والتصميم الصناعي وتطبيقات طبية منظمة."],
    ["Rapid prototyping.","Producing custom parts and assistive tools.","Education, industrial design and regulated medical applications."],
    "تؤثر المادة والإعدادات في مقاومة الجزء وسلامته؛ لا تستخدم قطعة مطبوعة في تطبيق حرج دون اختبار ومعايير مناسبة.",
    "Material and settings affect part strength and safety; do not use a printed part in a critical application without testing and standards.");
  add("raw-materials",
    "المواد الخام موارد أو مواد أولية تدخل التصنيع والمعالجة لتصبح مكونات أو منتجات نهائية. قد تكون طبيعية مثل المعادن والخشب والنفط والمحاصيل، أو مواد معالجة أوليًا تستخدمها منشآت أخرى. تتأثر قيمتها بالنقاء والتوافر والموقع والنقل والطاقة وأساليب الاستخراج والآثار البيئية، وتختلف مواصفاتها بحسب الاستخدام.",
    "Raw materials are resources or inputs used in manufacturing and processing to become components or finished products. They may be natural—such as minerals, timber, petroleum and crops—or partly processed industrial inputs. Their value depends on purity, availability, location, transport, energy, extraction methods and environmental effects; specifications vary by use.",
    ["**المصدر والمعالجة:** قد تنتقل المادة من الاستخراج إلى الفرز والتنقية والمعالجة.","**الجودة:** تحدد النقاوة والتركيب والرطوبة والحجم والخواص الميكانيكية مدى الملاءمة.","**سلسلة الإمداد:** تؤثر تكاليف النقل والتخزين والطلب والظروف الجيوسياسية في السعر والتوافر."],
    ["**Source and processing:** Material may pass through extraction, sorting, refining and processing.","**Quality:** Purity, composition, moisture, size and mechanical properties determine suitability.","**Supply chain:** Transport, storage, demand and geopolitical conditions affect price and availability."],
    ["فهم مدخلات الصناعات.","مقارنة مواصفات الموردين وجودة الخامات.","دراسة الاستدامة وإعادة التدوير وإدارة الموارد."],
    ["Understanding industrial inputs.","Comparing supplier specifications and material quality.","Studying sustainability, recycling and resource management."],
    "لا يكفي اسم المادة لتحديد جودتها؛ راجع شهادة التحليل والمواصفة وطريقة الاختبار ومصدر التوريد.",
    "A material name alone does not establish quality; check its certificate of analysis, specification, test method and source.");
  add("industrial-machines",
    "الآلات الصناعية معدات تنفذ عمليات إنتاج مثل القطع والتشكيل والخلط والتعبئة والرفع والنقل والتجميع. قد تعمل ميكانيكيًا أو كهربائيًا أو هيدروليكيًا أو بالتحكم الرقمي، وغالبًا تجمع أكثر من نظام. يعتمد اختيارها على العملية والطاقة الإنتاجية والدقة والمواد وبيئة التشغيل ومتطلبات السلامة والصيانة.",
    "Industrial machines perform production tasks such as cutting, forming, mixing, packaging, lifting, conveying and assembly. They may operate mechanically, electrically, hydraulically or through digital control, often combining systems. Selection depends on process, throughput, precision, materials, operating environment, safety and maintenance.",
    ["**التشغيل والتحكم:** تجمع الآلة محركات ومشغلات وحساسات ووحدات تحكم تنسق الحركة.","**الإنتاج والجودة:** تؤثر السرعة والدقة والتكرارية وزمن التوقف في الإنتاجية وجودة المخرجات.","**السلامة والصيانة:** تشمل الحواجز وإيقاف الطوارئ والفحص وعزل الطاقة قبل الصيانة."],
    ["**Drive and control:** Machines combine motors, actuators, sensors and controllers to coordinate motion.","**Output and quality:** Speed, precision, repeatability and downtime affect productivity and output quality.","**Safety and maintenance:** Guarding, emergency stops, inspection and energy isolation are essential."],
    ["اختيار معدات خطوط الإنتاج.","فهم التشغيل والصيانة.","تحسين السلامة والإنتاجية وتقليل التوقف."],
    ["Selecting production-line equipment.","Understanding operation and maintenance.","Improving safety and productivity while reducing downtime."],
    "التشغيل والصيانة من اختصاص أشخاص مؤهلين وفق دليل المصنع ومعايير السلامة المحلية.",
    "Operation and maintenance should be performed by qualified personnel following the manufacturer’s manual and local safety standards.");
  add("technical-specifications",
    "المواصفات الفنية بيانات وشروط تصف خصائص منتج أو جهاز أو مادة وأداءه وحدود استخدامه. قد تشمل الأبعاد والوزن والقدرة والجهد والاتصالات والمواد والدقة والظروف البيئية والتوافق. وهي أساس المقارنة والتحقق من الملاءمة، لكن الرقم المنفرد دون طريقة القياس أو شروط الاختبار قد يؤدي إلى مقارنة مضللة.",
    "Technical specifications describe a product’s or material’s characteristics, performance and operating limits. They may include dimensions, weight, power, voltage, interfaces, materials, accuracy, environmental conditions and compatibility. They support comparisons, but a number without its measurement method and test conditions can be misleading.",
    ["**القيم والوحدات:** اقرأ الرقم مع وحدته ونطاقه والتفاوت المسموح وطريقة القياس.","**ظروف الاختبار:** قد تختلف النتائج مع الحرارة والحمل والمواد والإعدادات.","**المعايير والتوافق:** تحقق من أن المعيار أو الشهادة أو إصدار الواجهة ينطبق على الطراز نفسه."],
    ["**Values and units:** Read numbers with units, ranges, tolerances and measurement methods.","**Test conditions:** Results can vary with temperature, load, materials and settings.","**Standards and compatibility:** Confirm that a standard, certification or interface version applies to the exact model."],
    ["مقارنة المنتجات قبل الشراء.","التحقق من توافق القطع والملحقات.","إعداد متطلبات التوريد والفحص الفني."],
    ["Comparing products before purchase.","Checking component and accessory compatibility.","Preparing procurement and technical inspection requirements."],
    "استخدم ورقة البيانات الرسمية للطراز والإصدار نفسيهما ولا تقارن أرقامًا بطرق أو وحدات مختلفة.",
    "Use the official datasheet for the exact model and release; do not compare values measured with different tests or units.");
  add("olympic-sports",
    "الرياضات الأولمبية هي الرياضات المدرجة في البرنامج الأولمبي وفق قرارات ومعايير الجهات المنظمة. يضم البرنامج رياضات وتخصصات وأحداثًا قد تتغير بين الدورات، كما تختلف مسابقات الألعاب الصيفية والشتوية. لفهم رياضة معينة يجب التمييز بين الرياضة والتخصص والحدث والمنافسة، ثم الرجوع إلى الاتحاد الدولي واللجنة المنظمة للقواعد والتأهل.",
    "Olympic sports are those included in the Olympic program under decisions and criteria set by governing bodies. The program includes sports, disciplines and events that may change between editions, and Summer and Winter Games differ. Distinguish the sport, discipline, event and competition, then consult the international federation and organizing committee for rules and qualification.",
    ["**الرياضة والتخصص والحدث:** قد تضم الرياضة الواحدة تخصصات بمسافات أو أوزان أو صيغ مختلفة.","**التأهل والتحكيم:** تحدد الاتحادات اللوائح والأهلية والتحكيم وتسجيل النتائج.","**تغير البرنامج:** قد تضاف رياضات أو تتغير الأحداث بين الدورات."],
    ["**Sport, discipline and event:** One sport may include disciplines with different distances, weights or formats.","**Qualification and officiating:** Federations define regulations, eligibility, judging and results.","**Program changes:** Sports or events may be added or changed between editions."],
    ["التعرف على أنواع المنافسات الأولمبية.","فهم التأهل وفئات الرياضيين.","متابعة النتائج والقواعد من المصادر الرسمية."],
    ["Exploring Olympic competition types.","Understanding qualification and athlete categories.","Following results and rules through official sources."],
    "تتغير اللوائح والبرنامج بين الدورات؛ حدد النسخة الأولمبية والاتحاد الدولي عند عرض معلومة تنافسية.",
    "Rules and programs change between editions; identify the Olympic edition and federation when presenting competition information.");
  add("football-rules",
    "قواعد كرة القدم تنظم طريقة لعب المباراة وحقوق اللاعبين وواجباتهم وقرارات الحكام واستئناف اللعب واحتساب الأهداف والمخالفات. تساعد معرفتها على فهم أحداث المباراة، لكنها تشمل استثناءات وتوجيهات تطبيقية قد تتغير بتحديث الجهة المنظمة. لذلك يجب التمييز بين النص الرسمي لقوانين اللعبة والتفسير التدريبي أو العرف الشائع بين الجماهير.",
    "Football rules govern match play, player duties, refereeing decisions, restarts, goals and offences. They help explain events on the pitch, but include exceptions and application guidance that may change. Distinguish the official Laws of the Game from coaching interpretations or common fan assumptions.",
    ["**بنية المباراة:** تنظم اللاعبين والملعب والكرة والمدة وبداية اللعب واستئنافه.","**المخالفات والانضباط:** تميز بين الأخطاء وسوء السلوك والعقوبات.","**الحكم والتقنية:** يطبق الحكم القواعد وقد تستخدم تقنية الفيديو ضمن بروتوكول محدد."],
    ["**Match structure:** Covers players, field, ball, duration, kick-off and restarts.","**Offences and discipline:** Distinguishes fouls, misconduct and sanctions.","**Officials and technology:** The referee applies the laws; video technology may be used within a defined protocol."],
    ["فهم قرارات الحكم.","تعلم أساسيات التحكيم والتدريب.","تفسير البطولات واللوائح الرسمية."],
    ["Understanding refereeing decisions.","Learning officiating and coaching basics.","Interpreting official competitions and regulations."],
    "ارجع إلى أحدث نسخة من قوانين IFAB ولوائح المسابقة؛ فقد تضيف البطولة أحكامًا تنظيمية.",
    "Consult the latest IFAB Laws and competition regulations; a tournament may add organizational provisions.");
  add("sports-equipment",
    "المعدات الرياضية تشمل الأدوات والملابس والأجهزة التي يستخدمها اللاعب أو المتدرب أثناء النشاط البدني. تختلف المتطلبات بحسب الرياضة والمستوى والعمر والبيئة وقواعد المنافسة. وتؤثر المقاسات والمواد والوزن ووسائل الحماية في الراحة والأداء والسلامة، لذلك لا يكفي الاختيار وفق الشكل أو العلامة التجارية وحدهما.",
    "Sports equipment includes tools, clothing and devices used during physical activity. Requirements vary by sport, level, age, environment and competition rules. Size, materials, weight and protective features affect comfort, performance and safety, so appearance or brand alone should not drive selection.",
    ["**الملاءمة:** يجب أن تناسب المعدة جسم المستخدم ومهارته وطبيعة الحركة.","**المادة والحماية:** تختلف التهوية والامتصاص ومقاومة الصدمات بحسب الاستخدام.","**المعايير والصيانة:** قد تشترط الاتحادات مواصفات محددة، وتحتاج المعدات إلى فحص وتنظيف واستبدال."],
    ["**Fit:** Equipment should suit the user’s body, skill and movement.","**Materials and protection:** Ventilation, absorption and impact resistance vary by use.","**Standards and maintenance:** Federations may require specifications; equipment needs inspection, cleaning and replacement."],
    ["اختيار أحذية وملابس ومعدات التدريب.","فهم أدوات الحماية في الرياضات المختلفة.","مقارنة المواد والمقاسات وفق الاستخدام."],
    ["Selecting footwear, clothing and training gear.","Understanding protective equipment in different sports.","Comparing materials and sizes for intended use."],
    "اتبع إرشادات السلامة والاتحاد الرياضي واستبدل المعدات المتضررة؛ معدات الحماية لا تضمن منع الإصابة.",
    "Follow safety and federation guidance and replace damaged equipment; protective gear cannot guarantee injury prevention.");
  add("video-games",
    "الألعاب الإلكترونية برامج تفاعلية تعتمد على إدخال اللاعب وقواعد ومحاكاة وأهداف أو تحديات. تعمل على الحواسيب وأجهزة الألعاب والهواتف، وقد تكون فردية أو جماعية أو متصلة بالإنترنت. يجمع تصميمها البرمجة والرسوم والصوت والذكاء الاصطناعي والشبكات وأنظمة التقدم والمكافآت، بينما تختلف متطلبات الأداء والخصوصية والمشتريات حسب اللعبة والمنصة.",
    "Video games are interactive software experiences built around player input, rules, simulations and goals or challenges. They run on computers, consoles and phones and may be single-player, multiplayer or online. Their design combines programming, graphics, sound, AI, networking and progression systems; performance, privacy and purchases vary by game and platform.",
    ["**حلقة اللعب:** يعالج المحرك إدخال اللاعب ويحدث حالة العالم ثم يعرض النتيجة.","**التصميم والتقنية:** قد تجمع اللعبة الرسوم والصوت والفيزياء والذكاء الاصطناعي والحفظ والاتصال.","**الخدمات والحسابات:** قد تستخدم خوادم ومشتريات وميزات اجتماعية، ولكل منها اعتبارات أمان وخصوصية."],
    ["**Gameplay loop:** The engine processes player input, updates the game state and presents the result.","**Design and technology:** A game may combine graphics, audio, physics, AI, saving and networking.","**Services and accounts:** Servers, purchases and social features introduce security and privacy considerations."],
    ["التعلم والتدريب والمحاكاة.","الترفيه والتنافس الجماعي والبطولات.","تطوير مهارات التصميم والبرمجة والإبداع."],
    ["Learning, training and simulation.","Entertainment, multiplayer competition and tournaments.","Developing design, programming and creative skills."],
    "راجع التصنيف العمري وسياسة الخصوصية والمشتريات ومتطلبات الاتصال، واستخدم إعدادات الرقابة المناسبة للأطفال.",
    "Check age ratings, privacy policies, purchases and connectivity requirements, and use suitable parental controls for children.");
    const frDetails={
    "scientific-terminology":[
      "La terminologie scientifique est le vocabulaire précis utilisé pour décrire des phénomènes, matériaux, forces, processus et résultats. Sa valeur va au-delà de la mémorisation de définitions : un terme établit le sens exact au sein d'une discipline et réduit l'ambiguïté lors de la lecture de recherches ou de la comparaison de données. Un même mot peut avoir un sens quotidien et un autre plus spécifique en physique, biologie ou chimie, rendant le contexte essentiel.",
      ["**Contexte et signification :** Une définition exprime le sens prévu, tandis que le contexte identifie la discipline et ses hypothèses.","**Symboles et unités :** Il convient de distinguer le nom de la grandeur, son symbole et son unité de mesure.","**Relations :** Les termes se groupent souvent en paires ou systèmes tels que cause et effet ou structure et fonction."],
      ["Lire des articles scientifiques et des programmes d'études.","Interpréter des graphiques, résultats et spécifications techniques.","Communiquer et expliquer des concepts entre spécialistes et étudiants."],
      "La portée d'un terme peut varier selon les disciplines ; conservez son contexte et sa source d'origine et évitez les traductions littérales qui altéreraient le sens."
    ],
    "technical-concepts":[
      "Les concepts techniques expliquent comment les systèmes numériques, appareils et services sont conçus et comment leurs composants interagissent. Ils relient la théorie à la pratique : comprendre le traitement, la mémoire et les réseaux aide à interpréter le comportement d'un équipement, à diagnostiquer des pannes et à comparer des solutions. Connaître le principe général ne révèle pas tous les détails d'un produit concret, car l'implémentation varie selon le fabricant et la version.",
      ["**Entrées, traitement et sorties :** Les systèmes reçoivent des données ou des instructions, les traitent et génèrent un résultat ou un service.","**Composants et interfaces :** Les solutions intègrent matériel, logiciels et interfaces de communication.","**Fiabilité :** La qualité englobe la stabilité, la sécurité, la maintenabilité et l'évolutivité, et non seulement la vitesse."],
      ["Comprendre le fonctionnement des ordinateurs et appareils.","Évaluer des services et solutions technologiques.","Faciliter la communication entre développement, support technique et utilisateurs."],
      "Séparez le principe général des spécifications concrètes d'un produit ou d'une version et consultez toujours la documentation du fabricant."
    ],
    "economic-terms":[
      "Les termes économiques décrivent la production, la distribution et la consommation de biens et services, ainsi que l'interaction entre prix, revenus, emploi, investissement et politiques publiques. Ils aident à interpréter l'actualité et les indicateurs, mais aucune métrique isolée ne résume toute une économie ; les résultats reflètent généralement de multiples facteurs d'intensité variable.",
      ["**Variables :** Prix, production, revenus, chômage, taux d'intérêt et commerce disposent de méthodes de mesure spécifiques.","**Niveau micro et macro :** La microéconomie étudie les ménages, entreprises et marchés ; la macroéconomie analyse les agrégats de l'économie dans son ensemble.","**Relations :** La co-évolution de deux indicateurs ne prouve pas une causalité ; le contexte, le temps et d'autres facteurs sont déterminants."],
      ["Comprendre les données d'inflation, de croissance et d'emploi.","Lire des rapports et statistiques économiques.","Interpréter les décisions d'entreprises, consommateurs et marchés."],
      "Les indicateurs varient selon les pays, la méthode et la période ; vérifiez toujours l'organisme émetteur avant d'interpréter un chiffre récent."
    ],
    "legal-concepts":[
      "Les concepts juridiques aident à comprendre les règles régissant les relations, droits, obligations et procédures. Ils clarifient la position d'une personne ou organisation au sein d'une relation légale, sans remplacer le texte intégral ni l'identification de la juridiction applicable, la portée dépendant de l'ordre juridique et des faits.",
      ["**Droits et devoirs :** La loi détermine ce qui peut être exigé et ce qui doit être accompli.","**Source et juridiction :** Les normes varient entre constitutions, lois, règlements, arrêts et pays.","**Texte et application :** Définitions, exceptions, conditions et procédures doivent être lues conjointement et non isolément."],
      ["Comprendre des contrats et relations civiles ou commerciales.","Lire des réglementations, démarches et droits applicables.","Se familiariser avec la terminologie avant de consulter un professionnel."],
      "Ce contenu est éducatif et ne constitue pas un avis juridique. Il convient d'identifier le pays, la date, le texte en vigueur et les faits avant de tirer des conclusions."
    ],
    "samsung":[
      "Samsung est un groupe d'entreprises sud-coréen actif dans les secteurs technologiques et industriels, connu du grand public par ses téléphones, tablettes, téléviseurs, électroménager et composants électroniques. Il convient de distinguer le conglomérat général de ses filiales et gammes de produits, chaque domaine disposant de marchés, de supports techniques et de garanties distincts.",
      ["**Domaines d'activité :** Couvre l'électronique grand public, les composants et les technologies ; un produit ne représente pas l'ensemble du groupe.","**Écosystème :** L'expérience d'un appareil dépend du matériel, du système d'exploitation, des comptes, des applications, de la synchronisation et des mises à jour.","**Support :** Les garanties, la disponibilité des modèles et les fichiers de support varient selon le pays et le numéro de modèle exact."],
      ["Comparer des gammes de téléphones, tablettes et téléviseurs.","Connaître les lignes d'électroménager et de composants.","Accéder au support et aux téléchargements officiels par numéro de modèle."],
      "Vérifiez toujours le pays d'achat, le modèle exact et la documentation du fabricant pour les spécifications, garanties et conditions de service."
    ],
    "apple":[
      "Apple Inc. est une entreprise technologique américaine qui conçoit et développe des appareils, des systèmes d'exploitation, des logiciels et des services numériques intégrés, notamment l'iPhone, le Mac, l'iPad et Apple Watch. Ses produits associent une conception matérielle et logicielle spécifique au sein d'un écosystème fermé.",
      ["**Matériel et systèmes :** Intègre la conception d'appareils et de systèmes d'exploitation propriétaires comme iOS et macOS.","**Services et applications :** Propose des plateformes, des outils de développement et des services connectés.","**Support :** Les mises à jour et la compatibilité sont gérées selon le cycle de vie défini par la marque."],
      ["Explorer les caractéristiques des appareils Apple.","Comprendre les interactions au sein de l'écosystème.","Consulter les guides de support officiels."],
      "Les spécifications et la disponibilité des services varient selon la région et le modèle ; consultez la documentation officielle d'Apple."
    ],
    "hp":[
      "HP Inc. est une entreprise technologique américaine issue de la scission de Hewlett-Packard en 2015, spécialisée dans les ordinateurs personnels, les imprimantes, les solutions d'impression et les accessoires associés.",
      ["**Informatique personnelle :** Ordinateurs portables, de bureau et stations de travail pour professionnels et grand public.","**Impression et imagerie :** Imprimantes LaserJet et Inkjet, scanners et consommables associés.","**Support :** Pilotes et firmwares mis à disposition via le portail de support officiel HP."],
      ["Identifier des modèles d'ordinateurs et d'imprimantes HP.","Rechercher des pilotes et des guides de support technique.","Comparer les gammes d'équipements professionnels et grand public."],
      "Vérifiez toujours le numéro de série exact ou la référence du modèle pour obtenir les pilotes et manuels corrects."
    ],
    "microsoft":[
      "Microsoft Corporation est une multinationale technologique américaine connue pour ses systèmes d'exploitation Windows, sa suite bureautique Microsoft 365, ses services cloud Azure et ses outils de développement.",
      ["**Logiciels et OS :** Développement de Windows, des serveurs et des applications de productivité.","**Cloud et services :** Infrastructure cloud Azure et services d'entreprise.","**Matériel :** Gamme d'appareils Surface et accessoires."],
      ["Comprendre les versions et éditions de Windows.","Explorer les services cloud et les outils professionnels.","Consulter la documentation technique et de support de Microsoft."],
      "Les conditions de licence, les éditions et le support varient selon les produits et les abonnements souscrits."
    ],
    "cpu-processor":[
      "L'unité centrale de traitement (CPU) est le composant principal d'un ordinateur qui exécute les instructions des programmes informatiques en effectuant des opérations arithmétiques, logiques et de contrôle.",
      ["**Cœurs et threads :** Permettent l'exécution simultanée de tâches et de processus.","**Fréquence :** Vitesse d'horloge mesurée en gigahertz (GHz), influençant les performances par cœur.","**Cache et architecture :** Mémoire locale rapide et conception de la microarchitecture."],
      ["Comprendre les spécifications des processeurs.","Évaluer les performances pour des charges de travail spécifiques.","Étudier l'architecture des ordinateurs."],
      "Les performances réelles dépendent également de la mémoire, du refroidissement et de l'alimentation électrique du système."
    ],
    "computer-printer":[
      "Une imprimante est un périphérique informatique qui produit une représentation permanente de textes ou de graphiques sur un support physique, généralement du papier.",
      ["**Technologies :** Impression laser, jet d'encre ou thermique selon les besoins de volume et de qualité.","**Connectivité :** Connexions USB, réseau Ethernet ou sans fil Wi-Fi.","**Consommables :** Cartouches d'encre, toners et tambours de transfert."],
      ["Produire des documents papier professionnels ou personnels.","Évaluer les coûts par page et la vitesse d'impression.","Gérer les files d'attente d'impression."],
      "Vérifiez la compatibilité des consommables et les pilotes adaptés à votre système d'exploitation."
    ],
    "scanner":[
      "Un scanner est un dispositif qui capture des images de documents physiques, de photos ou d'objets pour les convertir en données numériques exploitables par un ordinateur.",
      ["**Types de numérisation :** À plat, à défilement ou combinés avec une imprimante multifonction.","**Résolution :** Mesurée en DPI (points par pouce) pour la précision des détails.","**Formats de sortie :** PDF, JPEG, TIFF et autres formats numériques."],
      ["Archiver des documents papier sous forme numérique.","Numériser des photographies et des illustrations.","Intégrer des flux de travail documentaires."],
      "La qualité de numérisation dépend du nettoyage de la vitre, de la résolution configurée et du logiciel pilote utilisé."
    ],
    "router":[
      "Un routeur est un équipement réseau qui dirige les paquets de données entre différents réseaux informatiques, connectant par exemple un réseau domestique ou d'entreprise à Internet.",
      ["**Routage et NAT :** Traduction d'adresses réseau et transmission de paquets IP.","**Fonctions Wi-Fi :** Points d'accès sans fil intégrés sur les modèles résidentiels.","**Sécurité :** Pare-feu et protocoles de chiffrement pour les réseaux sans fil."],
      ["Connecter plusieurs appareils à Internet en toute sécurité.","Gérer le trafic réseau local filaire et sans fil.","Configurer des réseaux privés virtuels (VPN)."],
      "Mettez régulièrement à jour le firmware du routeur pour corriger les vulnérabilités de sécurité."
    ],
    "printer-drivers":[
      "Les pilotes d'imprimante sont des composants logiciels spécialisés qui permettent au système d'exploitation de communiquer efficacement avec une imprimante spécifique.",
      ["**Traduction de commandes :** Conversion des données d'impression en instructions compréhensibles par l'imprimante.","**Gestion des états :** Suivi des niveaux de toner, des bourrages papier et de l'état de l'imprimante.","**Options de finition :** Gestion du recto-verso, des bacs papier et des formats."],
      ["Assurer le fonctionnement correct d'une imprimante sous Windows ou Linux.","Résoudre les problèmes d'impression bloquée.","Activer les fonctionnalités avancées des périphériques."],
      "Installez toujours le pilote correspondant exactement à la référence du modèle et à la version de votre système d'exploitation."
    ],
    "audio-drivers":[
      "Les pilotes audio sont des logiciels de bas niveau permettant au système d'exploitation de contrôler les puces sonores, cartes audio et interfaces de communication connectées.",
      ["**Gestion des flux :** Traitement de la capture et de la restitution sonore en temps réel.","**Mixage et effets :** Contrôle des volumes, des égaliseurs et des spatialisations audio.","**Compatibilité :** Prise en charge des normes de codecs et d'interfaces (WASAPI, ASIO, etc.)."],
      ["Faire fonctionner les haut-parleurs, microphones et casques.","Réduire la latence audio dans les applications de création.","Configurer les entrées et sorties sonores multicanal."],
      "Des pilotes audio obsolètes peuvent provoquer des grésillements, des décalages ou une absence totale de son."
    ],
    "network-drivers":[
      "Les pilotes réseau sont des logiciels indispensables permettant au système d'exploitation d'utiliser les cartes d'interface réseau (Ethernet, Wi-Fi, Bluetooth).",
      ["**Gestion des paquets :** Interface entre la pile réseau du système et le matériel physique.","**Gestion de l'alimentation :** Optimisation de la consommation énergétique des puces sans fil.","**Paramètres de liaison :** Négociation des débits et des modes duplex."],
      ["Établir et maintenir des connexions Internet filaires ou sans fil.","Résoudre les pannes de connexion réseau.","Mettre à jour les performances des interfaces de communication."],
      "En cas de réinstallation du système, préparez les pilotes réseau sur un support externe si aucun accès Internet natif n'est disponible."
    ],
    "firmware":[
      "Le firmware est un logiciel persistant fourni dans la mémoire non volatile d'un appareil matériel, fournissant les instructions de bas niveau pour son fonctionnement.",
      ["**Initialisation au démarrage :** Code de démarrage (Bootloader) et configuration initiale du matériel.","**Mises à jour :** Corrections de bugs et améliorations de performances apportées par le fabricant.","**Stockage permanent :** Réside sur des puces Flash ROM ou EEPROM."],
      ["Faire fonctionner des cartes mères, disques SSD, routeurs et périphériques.","Appliquer des correctifs de sécurité critiques.","Optimiser la compatibilité matérielle."],
      "Une coupure de courant pendant une mise à jour de firmware peut rendre l'appareil inutilisable (briquage)."
    ],
    "design-software":[
      "Les logiciels de design sont des applications destinées à la création visuelle, à la mise en page, à la manipulation vectorielle et à la préparation de supports imprimés ou numériques.",
      ["**Vectoriel et matriciel :** Outils de dessin géométrique et de traitement d'image par pixels.","**Typographie et mise en page :** Gestion des polices, des grilles et des structures de documents.","**Exportation :** Formats professionnels adaptés à l'impression (PDF/X) ou au web (SVG, WebP)."],
      ["Concevoir des identités visuelles, des logos et des interfaces.","Créer des supports publicitaires et des documents éditoriaux.","Préparer des graphiques pour le web et l'impression."],
      "Vérifiez la compatibilité des profils colorimétriques (CMJN/RVB) lors de la transition entre affichage et impression."
    ],
    "photo-editing":[
      "L'édition photo regroupe les applications permettant d'ajuster, retoucher, coloriser et transformer des images numériques issues d'appareils photo ou de scans.",
      ["**Correction et retouche :** Ajustement de l'exposition, du contraste, de la balance des blancs et suppression d'imperfections.","**Calques et masques :** Travail non destructif par superposition d'éléments.","**Formats RAW :** Développement de fichiers bruts issus des capteurs photographiques."],
      ["Améliorer la qualité de photographies personnelles ou professionnelles.","Effectuer des montages complexes et des corrections colorimétriques.","Préparer des images pour l'archivage ou la publication."],
      "Le traitement d'images haute résolution requiert des ressources importantes en mémoire vive et en puissance de calcul."
    ],
    "video-editing":[
      "Le montage vidéo désigne les logiciels permettant d'importer, couper, assembler, étalonner et sonoriser des séquences audiovisuelles pour le cinéma, la télévision ou le web.",
      ["**Timeline chronologique :** Montage multipiste de vidéos, audio et titres.","**Étalonnage colorimétrique :** Ajustement des couleurs et des ambiances lumineuses.","**Encodage et formats :** Exportation dans divers conteneurs (MP4, MOV, MKV) et codecs (H.264, ProRes, AV1)."],
      ["Créer des films, documentaires, clips et vidéos promotionnelles.","Assembler des reportages et du contenu pour les plateformes en ligne.","Ajouter des effets visuels et des transitions."],
      "Le montage vidéo exige des configurations puissantes dotées de processeurs rapides, de GPU performants et de disques SSD rapides."
    ],
    "developer-tools":[
      "Les outils de développement sont des logiciels (éditeurs de code, environnements de travail, compilateurs, débogueurs) facilitant la création, le test et la maintenance des programmes.",
      ["**Édition et coloration :** Environnements de développement intégré (IDE) et éditeurs de texte avancés.","**Contrôle de version :** Systèmes de suivi des modifications du code source (Git).","**Compilation et tests :** Outils de transformation du code en programmes exécutables et de vérification."],
      ["Écrire, déboguer et tester du code source dans divers langages.","Gérer des projets logiciels complexes en équipe.","Automatiser les processus de construction et de déploiement."],
      "Choisissez des outils adaptés à votre langage cible et à vos exigences de sécurité et de performance."
    ],
    "windows-11":[
      "Windows 11 est le système d'exploitation de bureau de Microsoft, doté d'une interface modernisée, de fonctionnalités de sécurité renforcées (TPM 2.0, Secure Boot) et d'une prise en charge logicielle étendue.",
      ["**Éditions multiples :** Familles Home, Pro, Enterprise et Education avec des niveaux de fonctionnalités distincts.","**Cycle de vie :** Mises à jour régulières de fonctionnalités et correctifs mensuels de sécurité.","**Exigences matérielles :** Processeurs compatibles requis et prérequis de sécurité stricts."],
      ["Gérer des ordinateurs personnels et professionnels.","Exécuter des applications de productivité et des environnements de développement.","Participer à des réseaux d'entreprise via Active Directory ou Entra ID."],
      "Vérifiez la configuration matérielle requise avant d'effectuer une mise à niveau depuis Windows 10."
    ],
    "macos":[
      "macOS est le système d'exploitation d'Apple conçu spécifiquement pour les ordinateurs Mac, combinant optimisation matérielle, interface graphique intuitive et écosystème intégré.",
      ["**Intégration Apple Silicon :** Optimisation poussée pour les puces de la série M (M1, M2, M3, M4).","**Sécurité et confidentialité :** Contrôles stricts des autorisations et isolation des applications.","**Continuité :** Synchronisation fluide avec l'iPhone, l'iPad et l'Apple Watch."],
      ["Utiliser des ordinateurs Mac pour la création, le bureau et le développement.","Bénéficier d'un environnement de travail unifié et sécurisé.","Exécuter des applications professionnelles optimisées."],
      "Les mises à jour majeures du système nécessitent une vérification de la compatibilité des applications tierces."
    ],
    "linux":[
      "Linux est une famille de systèmes d'exploitation open source basée sur le noyau Linux, largement utilisée sur les serveurs, le cloud, les supercalculateurs et les postes de travail.",
      ["**Distributions :** Variété de systèmes (Ubuntu, Debian, Fedora, Arch) assemblant le noyau et des logiciels applicatifs.","**Liberté et flexibilité :** Code source ouvert, personnalisable et sans licence propriétaire restrictive.","**Robustesse serveur :** Stabilité reconnue pour l'hébergement web et les infrastructures cloud."],
      ["Héberger des services web et des bases de données sur des serveurs.","Développer des logiciels dans des environnements unifiés.","Créer des postes de travail alternatifs hautement configurables."],
      "Le choix d'une distribution dépend de l'expérience de l'utilisateur et des objectifs de support technique."
    ],
    "android-ios":[
      "Android et iOS sont les deux principaux systèmes d'exploitation mobiles mondiaux, propulsant respectivement la majorité des smartphones et tablettes de l'industrie.",
      ["**Modèles de diffusion :** Android (open source géré par Google avec des variantes fabricants) et iOS (propriétaire exclusif d'Apple).","**Magasins d'applications :** Google Play Store et Apple App Store avec validation de sécurité.","**Capteurs et mobilité :** Intégration de la géolocalisation, des caméras et de la connectivité sans fil."],
      ["Communiquer, naviguer et exécuter des applications mobiles au quotidien.","Développer des applications mobiles multiplateformes ou natives.","Gérer la productivité et les services connectés en déplacement."],
      "La politique de mise à jour et de support varie considérablement selon les fabricants d'appareils Android et le cycle d'Apple."
    ],
    "artificial-intelligence":[
      "L'intelligence artificielle (IA) regroupe les concepts et technologies visant à créer des systèmes informatiques capables d'accomplir des tâches nécessitant traditionnellement l'intelligence humaine.",
      ["**Apprentissage et raisonnement :** Traitement de données complexes pour la reconnaissance et la prise de décision.","**Génération de contenu :** Création de texte, d'images, de code et de données synthétiques.","**Limites et biais :** Nécessité d'une supervision humaine et d'une validation des résultats."],
      ["Automatiser l'analyse de données et la recherche documentaire.","Assister la programmation et la traduction automatique.","Modéliser des scénarios complexes dans la recherche scientifique."],
      "Les résultats générés par l'IA doivent être vérifiés et ne constituent pas des faits absolus."
    ],
    "machine-learning":[
      "L'apprentissage automatique (Machine Learning) est une branche de l'IA qui permet aux ordinateurs d'apprendre à partir de données sans être explicitement programmés pour chaque tâche.",
      ["**Apprentissage supervisé et non supervisé :** Entraînement sur des jeux de données étiquetés ou non.","**Modèles statistiques :** Réseaux de neurones, arbres de décision et algorithmes de classification.","**Évaluation :** Mesure de la précision, du rappel et de la généralisation sur de nouvelles données."],
      ["Reconnaître des motifs, des fraudes ou des anomalies.","Classer des images et transcrire de la voix.","Prédire des tendances économiques ou techniques."],
      "La qualité des modèles dépend directement de la propreté, de la représentativité et de l'impartialité des données d'entraînement."
    ],
    "cloud-computing":[
      "L'informatique en nuage (Cloud Computing) est la mise à disposition à la demande de ressources informatiques (serveurs, stockage, bases de données, réseaux) via Internet.",
      ["**Modèles de service :** IaaS (infrastructure), PaaS (plateforme) et SaaS (logiciel).","**Élasticité :** Capacité à adapter dynamiquement les ressources selon la charge.","**Sécurité partagée :** Partage des responsabilités de sécurité entre le fournisseur et le client."],
      ["Héberger des applications web et des bases de données évolutives.","Stocker et sauvegarder des volumes importants de données.","Déployer des infrastructures mondiales sans investissement matériel initial."],
      "Évaluez la souveraineté des données, la conformité réglementaire et les coûts d'utilisation avant de migrer vers le cloud."
    ],
    "cybersecurity":[
      "La cybersécurité englobe l'ensemble des pratiques, technologies et processus conçus pour protéger les systèmes, réseaux, programmes et données contre les cybermenaces.",
      ["**Défense en profondeur :** Utilisation de pare-feu, de chiffrements, d'authentifications fortes et de surveillances.","**Gestion des vulnérabilités :** Identification et correction des failles (CVE).","**Réponse aux incidents :** Protocoles de confinement et de restauration après une attaque."],
      ["Protéger les données personnelles et professionnelles contre les accès non autorisés.","Respecter les réglementations de protection des données (RGPD, etc.).","Sécuriser les infrastructures informatiques critiques."],
      "La sécurité parfaite n'existe pas ; l'objectif est de réduire les risques et d'assurer la résilience face aux incidents."
    ],
    "economic-inflation":[
      "L'inflation économique correspond à la hausse générale et durable des prix des biens et des services dans une économie sur une période donnée, réduisant le pouvoir d'achat de la monnaie.",
      ["**Indices de prix :** Mesurée par l'indice des prix à la consommation (IPC) et d'autres indicateurs statistiques.","**Causes :** Inflation par la demande, par les coûts ou liée à la masse monétaire.","**Politique monétaire :** Les banques centrales ajustent les taux d'intérêt pour stabiliser l'inflation."],
      ["Analyser l'évolution du coût de la vie et du pouvoir d'achat.","Ajuster les contrats, salaires et stratégies d'investissement.","Comprendre les décisions des autorités monétaires."],
      "Un taux d'inflation modéré est souvent observé dans les économies en croissance, mais une hyperinflation perturbe l'ensemble du système économique."
    ],
    "currency-exchange":[
      "Le taux de change désigne le prix d'une monnaie par rapport à une autre sur le marché des changes (Forex), influencé par l'offre, la demande et les politiques économiques.",
      ["**Régimes de change :** Flottants, fixes ou intermédiaires selon les interventions des banques centrales.","**Facteurs d'influence :** Taux d'intérêt, inflation, balance commerciale et stabilité géopolitique.","**Réserves de change :** Actifs détenus par les banques centrales pour soutenir leur monnaie."],
      ["Convertir des devises pour le commerce international et le voyage.","Évaluer la compétitivité économique d'un pays.","Gérer le risque de change dans les investissements."],
      "Les taux de change fluctuent en permanence sur les marchés financiers ouverts."
    ],
    "stocks":[
      "Les actions sont des titres financiers émis par des sociétés par actions, représentant une part de propriété dans le capital de l'entreprise et conférant des droits économiques et parfois politiques.",
      ["**Marchés boursiers :** Négociées sur des bourses réglementées (New York, Londres, Tokyo, etc.).","**Dividendes et valorisation :** Rémunération potentielle sous forme de dividendes et plus-values à la revente.","**Risque :** Volatilité des cours liée aux résultats de l'entreprise et à la conjoncture."],
      ["Investir l'épargne dans des projets productifs et diversifiés.","Participer à la croissance des entreprises cotées.","Financer le développement des sociétés par l'appel public à l'épargne."],
      "Ce contenu est éducatif et ne constitue pas un conseil en investissement ; les marchés boursiers comportent un risque de perte en capital."
    ],
    "accounting":[
      "La comptabilité est un système d'information financière permettant d'enregistrer, classer, résumer et interpréter les opérations économiques d'une entité.",
      ["**Principes de base :** Partie double, bilan, compte de résultat et flux de trésorerie.","**Normes :** Référentiels internationaux (IFRS) ou règles nationales (PCG).","**Contrôle :** Audit et vérification de la sincérité des comptes."],
      ["Suivre la santé financière d'une entreprise ou d'une organisation.","Produire des états financiers pour les investisseurs et les autorités fiscales.","Prendre des décisions de gestion éclairées."],
      "Les règles comptables varient selon les juridictions et les statuts juridiques des entités."
    ],
    "physics":[
      "La physique est la science fondamentale qui étudie la matière, l'énergie, le mouvement, les forces et les lois fondamentales qui régissent l'univers observable.",
      ["**Domaines :** Mécanique, thermodynamique, électromagnétisme, optique et physique quantique.","**Méthode :** Observation, expérimentation et modélisation mathématique.","**Unités SI :** Utilisation du Système International d'unités pour la rigueur des mesures."],
      ["Comprendre les phénomènes naturels et les technologies mécaniques ou électroniques.","Concevoir des systèmes industriels et scientifiques.","Développer de nouvelles sources d'énergie et matériaux."],
      "Les théories physiques sont constamment testées et affinées face aux nouvelles observations expérimentales."
    ],
    "chemistry":[
      "La chimie est la science qui étudie la composition, la structure, les propriétés et les transformations de la matière ainsi que les réactions chimiques associées.",
      ["**Atomes et molécules :** Les briques élémentaires de la matière et leurs liaisons.","**Tableau périodique :** Classification des éléments chimiques selon leurs propriétés.","**Réactions :** Transformations chimiques libérant ou absorbant de l'énergie."],
      ["Synthétiser de nouveaux matériaux, médicaments et produits chimiques.","Analyser la composition de substances dans l'industrie et la recherche.","Comprendre les processus biochimiques du vivant."],
      "Manipulez les produits chimiques avec les équipements de protection et les protocoles de sécurité adaptés."
    ],
    "biology":[
      "La biologie est la science naturelle qui étudie la vie, les organismes vivants, leur structure, leur fonction, leur croissance, leur origine, leur évolution et leur distribution.",
      ["**Cellule et génétique :** Unité fondamentale du vivant et support de l'hérédité (ADN).","**Écosystèmes :** Interactions entre les êtres vivants et leur environnement.","**Évolution :** Diversification des espèces au fil du temps par sélection naturelle."],
      ["Comprendre la santé humaine, animale et végétale.","Développer des traitements médicaux et des biotechnologies.","Protéger la biodiversité et les écosystèmes."],
      "Les connaissances biologiques évoluent rapidement grâce aux progrès de la génomique et de l'imagerie."
    ],
    "astronomy":[
      "L'astronomie est la science qui observe et étudie les corps célestes (étoiles, planètes, galaxies, trous noirs) et les phénomènes se déroulant en dehors de l'atmosphère terrestre.",
      ["**Observation :** Utilisation de télescopes optiques, radio-télescopes et satellites spatiaux.","**Cosmologie :** Étude de l'origine, de la structure et de l'évolution de l'univers.","**Mécanique céleste :** Calcul des orbites et des mouvements des astres."],
      ["Explorer l'origine de l'univers et la formation des systèmes stellaires.","Repérer et suivre les objets célestes et les satellites artificiels.","Comprendre la physique extrême des étoiles et des trous noirs."],
      "Les distances astronomiques se mesurent en années-lumière et nécessitent des échelles de calcul particulières."
    ],
    "university-majors":[
      "Les filières universitaires désignent les parcours de formation supérieure spécialisés dans une discipline académique ou professionnelle en vue de l'obtention d'un diplôme.",
      ["**Diversité des domaines :** Sciences, lettres, droit, économie, ingénierie, santé et arts.","**Progression :** Passage du premier cycle (licence) aux cycles supérieurs (master, doctorat).","**Débouchés :** Préparation aux métiers et carrières spécialisées."],
      ["Orienter son parcours d'études supérieures et professionnelles.","Acquérir des compétences théoriques et pratiques approfondies.","Obtenir des qualifications reconnues sur le marché du travail."],
      "Les programmes et prérequis varient selon les universités et les pays."
    ],
    "academic-degrees":[
      "Les diplômes académiques sont des titres officiels délivrés par des établissements d'enseignement supérieur attestant de la réussite d'un cycle d'études et de l'acquisition de compétences.",
      ["**Niveaux européens (LMD) :** Licence (Bachelor), Master, Doctorat (PhD).","**Reconnaissance :** Accréditation par les autorités éducatives nationales ou internationales.","**Valeur professionnelle :** Facilitation de l'insertion sur le marché de l'emploi qualifié."],
      ["Valider un niveau de qualification et d'expertise reconnu.","Accéder à des professions réglementées ou à des postes de recherche.","Poursuivre des études supérieures de niveau supérieur."],
      "Vérifiez l'accréditation des établissements et la correspondance des diplômes lors de mobilités internationales."
    ],
    "scientific-method":[
      "La méthode scientifique est un processus rigoureux d'acquisition des connaissances fondé sur l'observation, la formulation d'hypothèses, l'expérimentation et la vérification critique.",
      ["**Étapes clés :** Observation, question, hypothèse, test expérimental, analyse et conclusion.","**Répétibilité :** Capacité d'autres chercheurs à reproduire les mêmes expériences et résultats.","**Objectivité :** Réduction des biais personnels et des croyances non vérifiées."],
      ["Mener des recherches rigoureuses en laboratoire ou sur le terrain.","Analyser de manière critique des publications et des données techniques.","Développer des innovations technologiques fondées sur des faits prouvés."],
      "Une théorie scientifique reste ouverte à la révision en cas de nouvelles données expérimentales contradictoires."
    ],
    "inventions":[
      "Une invention est la création d'un nouveau produit, procédé, dispositif ou système technique apportant une solution inédite à un problème pratique.",
      ["**Innovation et brevet :** Protection légale de la propriété intellectuelle conférant un monopole temporaire d'exploitation.","**Impact sociétal :** Transformation des modes de vie, de travail et de communication (imprimerie, électricité, internet, etc.).","**Amélioration continue :** Évolution des inventions initiales au fil des versions."],
      ["Déposer des brevets pour protéger des innovations industrielles.","Étudier l'histoire des techniques et des technologies.","Développer de nouveaux produits sur le marché."],
      "L'invention diffère de la découverte : elle transforme des principes existants en un dispositif ou une méthode utile."
    ],
    "countries-capitals":[
      "Les pays et leurs capitales constituent la base de la géographie politique mondiale, identifiant les États souverains, leurs centres administratifs et leurs délimitations territoriales.",
      ["**Souveraineté :** Reconnaissance internationale des frontières et des gouvernements.","**Centres administratifs :** Villes abritant les institutions politiques et les ministères principaux.","**Diversité :** Variété des régimes politiques, des langues et des populations."],
      ["Situer géographiquement les nations du monde et leurs capitales.","Étudier les relations internationales et la géopolitique.","Préparer des voyages ou des analyses géographiques."],
      "Les frontières et dénominations de capitales peuvent évoluer suite à des accords géopolitiques ou des réformes administratives."
    ],
    "continents":[
      "Les continents sont les très grandes masses de terres émergées de la planète, dont le nombre et les limites varient selon les traditions géographiques et géologiques.",
      ["**Modèles traditionnels :** Sept continents (Asie, Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Europe, Océanie).","**Plaques tectoniques :** Fondement géologique sous-jacent aux mouvements des terres.","**Diversité climatique :** Répartition des climats et des écosystèmes à l'échelle planétaire."],
      ["Comprendre la grande organisation géographique de la Terre.","Étudier la biogéographie et l'histoire de la planète.","Cartographier les régions du monde."],
      "La définition des frontières continentales entre l'Europe et l'Asie relève souvent de conventions historiques et culturelles."
    ],
    "oceans-seas":[
      "Les océans et les mers forment l'immense étendue d'eau salée couvrant la majeure partie de la surface terrestre, jouant un rôle crucial dans le climat et la biodiversité.",
      ["**Cinq océans :** Pacifique, Atlantique, Indien, Austral et Arctique.","**Régulation climatique :** Absorption de la chaleur et du dioxyde de carbone.","**Écosystèmes marins :** Habitat d'une riche biodiversité et ressource alimentaire mondiale."],
      ["Naviguer et transporter des marchandises par voie maritime.","Étudier l'océanographie et la météorologie planétaire.","Protéger les ressources halieutiques et le littoral."],
      "Les écosystèmes marins font face à des pressions environnementales importantes nécessitant une gestion durable."
    ],
    "rivers":[
      "Les fleuves et rivières sont des cours d'eau naturels s'écoulant vers la mer, un lac ou un autre cours d'eau, alimentés par les précipitations et la fonte des neiges.",
      ["**Bassin versant :** Zone de collecte des eaux alimentant le cours d'eau.","**Ressource en eau :** Approvisionnement pour l'irrigation, l'industrie et la consommation.","**Voies navigables :** Transport fluvial et aménagements hydroélectriques."],
      ["Gérer les ressources en eau douce et l'irrigation agricole.","Produire de l'énergie hydroélectrique via des barrages.","Étudier l'hydrologie et l'écologie fluviale."],
      "La gestion des crues et la prévention de la pollution des cours d'eau sont des enjeux majeurs de développement."
    ],
    "3d-printing":[
      "L'impression 3D (fabrication additive) est un ensemble de techniques permettant de créer des objets tridimensionnels par superposition de couches successive de matière à partir d'un fichier numérique.",
      ["**Procédés :** Dépôt de fil fondu (FDM), stéréolithographie (SLA), frittage laser (SLS), etc.","**Matériaux :** Plastiques, résines, métaux et composites divers.","**Prototypage rapide :** Fabrication de pièces sur mesure sans outillage lourd."],
      ["Prototyper rapidement des pièces mécaniques et des objets design.","Fabriquer des composants sur mesure pour la médecine ou l'industrie.","Créer des objets artistiques ou pédagogiques."],
      "Les paramètres d'impression (température, vitesse, remplissage) influencent directement la résistance mécanique de la pièce finale."
    ],
    "raw-materials":[
      "Les matières premières sont les substances de base issues de la nature (minéraux, produits agricoles, énergies fossiles) utilisées dans la fabrication de biens et de produits finis.",
      ["**Catégories :** Énergies, métaux, produits agricoles et matériaux de construction.","**Marchés mondiaux :** Négociées sur des bourses de matières premières avec des fluctuations de prix.","**Transformation :** Nécessitent des procédés industriels pour devenir utilisables."],
      ["Alimenter les industries manufacturières et énergétiques.","Évaluer les coûts de production et l'inflation par les matières premières.","Gérer les chaînes d'approvisionnement mondiales."],
      "L'accès et la disponibilité des matières premières stratégiques sont au cœur des politiques économiques et géopolitiques."
    ],
    "industrial-machines":[
      "Les machines industrielles regroupent les équipements mécaniques et automatisés (presses, robots, tours, fraises) utilisés dans les usines pour la production en série.",
      ["**Automatisation :** Pilotage par des automates programmables (PLC) et des commandes numériques (CNC).","**Sécurité :** Dispositifs de protection stricts pour les opérateurs (normes ISO).","**Productivité :** Répétitivité et précision élevées pour la fabrication industrielle."],
      ["Usiner, assembler et façonner des pièces métalliques ou plastiques.","Automatiser les chaînes de montage et de conditionnement.","Assurer la production de masse de biens industriels."],
      "La maintenance préventive des machines industrielles est indispensable pour éviter les arrêts de production non planifiés."
    ],
    "technical-specifications":[
      "Les spécifications techniques sont l'ensemble des exigences, dimensions, performances et caractéristiques détaillées d'un produit, d'un matériau ou d'un service.",
      ["**Rigueur et précision :** Données chiffrées, tolérances et normes applicables.","**Comparabilité :** Permettent de comparer objectivement différents produits ou solutions.","**Validation :** Référence pour le contrôle qualité et la conformité."],
      ["Rédiger des appels d'offres et des cahiers des charges industriels.","Vérifier la conformité de composants livrés.","Choisir le matériel adapté à un besoin technique précis."],
      "Vérifiez toujours les conditions de mesure et les normes de référence associées aux spécifications."
    ],
    "olympic-sports":[
      "Les sports olympiques regroupent l'ensemble des disciplines sportives reconnues par le Comité International Olympique (CIO) et disputées lors des Jeux olympiques d'été ou d'hiver.",
      ["**Diversité :** Sports individuels et collectifs régis par des fédérations internationales.","**Éthique et équité :** Respect de la Charte olympique et lutte contre le dopage.","**Règlement :** Arbitrage et conditions de compétition normalisés."],
      ["Pratiquer et encourager l'excellence sportive mondiale.","Organiser des compétitions internationales de haut niveau.","Promouvoir les valeurs de fair-play et d'éducation."],
      "Les programmes des épreuves olympiques peuvent évoluer d'une édition à l'autre selon les décisions du CIO."
    ],
    "football-rules":[
      "Le règlement du football définit les règles officielles régissant la pratique du football association, édictées par l'IFAB et gérées par la FIFA.",
      ["**Principes fondamentaux :** Matchs de deux mi-temps de 45 minutes, onze joueurs par équipe, interdiction d'utiliser les mains (sauf le gardien).","**Arbitrage :** Rôle de l'arbitre central, des assistants et de l'assistance vidéo à l'arbitrage (VAR).","**Sanctions :** Coups francs, cartons jaunes et cartons rouges."],
      ["Jouer et arbitrer des matchs de football dans le respect des règles.","Comprendre les décisions arbitrales et le déroulement du jeu.","Organiser des tournois et des compétitions officielles."],
      "Les lois du jeu sont régulièrement mises à jour par l'IFAB pour clarifier les situations de jeu."
    ],
    "sports-equipment":[
      "L'équipement sportif englobe l'ensemble des vêtements, protections, ballons et accessoires utilisés pour pratiquer les différents sports en toute sécurité.",
      ["**Sécurité et protection :** Casques, protège-tibias, rembourrages et chaussures adaptées.","**Homologation :** Conformité aux exigences des fédérations sportives internationales.","**Performance :** Matériaux techniques légers et ergonomiques."],
      ["Pratiquer les sports en minimisant les risques de blessure.","Optimiser les performances athlétiques en compétition.","Choisir le matériel adapté à son niveau et à sa discipline."],
      "Remplacez les équipements de protection endommagés ; aucun équipement ne garantit une protection absolue contre toutes les blessures."
    ],
    "video-games":[
      "Les jeux vidéo sont des œuvres logicielles interactives fondées sur les choix du joueur, des règles, des simulations et des défis, fonctionnant sur ordinateurs, consoles ou mobiles.",
      ["**Boucle de jeu :** Le moteur traite les entrées du joueur, met à jour l'état du monde et affiche le résultat.", "**Technologie et design :** Intégration de graphismes, audio, physique, IA et mise en réseau.", "**Services et comptes :** Fonctionnalités en ligne et achats intégrés nécessitant des précautions de sécurité."],
      ["Divertissement, compétition multijoueur et e-sport.","Apprentissage, simulation et entraînement professionnel.","Développement de compétences créatives et de programmation."],
      "Vérifiez les classifications par âge, les politiques de confidentialité et les achats intégrés avant de laisser les enfants jouer."
    ]
  };
  for (const [id, data] of Object.entries(frDetails)) {
    if (!entries[id]) continue;
    entries[id].overviewFr = data[0];
    entries[id].pointsFr = data[1];
    entries[id].usesFr = data[2];
    entries[id].noteFr = data[3];
  }

const esDetails={
    "scientific-terminology":[
      "La terminología científica es el vocabulario preciso utilizado para describir fenómenos, materiales, fuerzas, procesos y resultados. Su valor va más allá de memorizar definiciones: un término establece el significado exacto dentro de una disciplina y reduce la ambigüedad al leer investigaciones o comparar datos. Una misma palabra puede tener un sentido cotidiano y otro más específico en física, biología o química, por lo que el contexto resulta esencial.",
      ["**Contexto y significado:** Una definición expresa el sentido previsto, mientras que el contexto identifica la disciplina y sus supuestos.","**Símbolos y unidades:** Conviene distinguir el nombre de la magnitud, su símbolo y su unidad de medida.","**Relaciones:** Los términos suelen agruparse en pares o sistemas como causa y efecto o estructura y función."],
      ["Leer artículos científicos y planes de estudio.","Interpretar gráficos, resultados y especificaciones técnicas.","Comunicar y explicar conceptos entre especialistas y estudiantes."],
      "El alcance de un término puede variar entre disciplinas; conserva su contexto y fuente original y evita traducciones literales que alteren el sentido."
    ],
    "technical-concepts":[
      "Los conceptos técnicos explican cómo se diseñan los sistemas digitales, dispositivos y servicios y cómo interactúan sus componentes. Conectan la teoría con la práctica: comprender el procesamiento, la memoria y las redes ayuda a interpretar el comportamiento de un equipo, diagnosticar fallos y comparar soluciones. Conocer el principio general no revela todos los detalles de un producto concreto, ya que la implementación varía según fabricante y versión.",
      ["**Entradas, procesamiento y salidas:** Los sistemas reciben datos o instrucciones, los procesan y generan un resultado o servicio.","**Componentes e interfaces:** Las soluciones integran hardware, software e interfaces de comunicación.","**Fiabilidad:** La calidad abarca estabilidad, seguridad, facilidad de mantenimiento y escalabilidad, no solo velocidad."],
      ["Comprender el funcionamiento de ordenadores y dispositivos.","Evaluar servicios y soluciones tecnológicas.","Facilitar la comunicación entre desarrollo, soporte técnico y usuarios."],
      "Separa el principio general de las especificaciones concretas de un producto o versión y consulta siempre la documentación del fabricante."
    ],
    "economic-terms":[
      "Los términos económicos describen cómo se producen, distribuyen y consumen bienes y servicios, y cómo interactúan los precios, los ingresos, el empleo, la inversión y las políticas públicas. Ayudan a interpretar noticias e indicadores, pero ninguna métrica aislada explica toda una economía; los resultados suelen reflejar múltiples factores que actúan en distinto grado.",
      ["**Variables:** Precios, producción, ingresos, desempleo, tipos de interés y comercio cuentan con metodologías de medición propias.","**Nivel micro y macro:** La microeconomía estudia hogares, empresas y mercados; la macroeconomía analiza los agregados de la economía en su conjunto.","**Relaciones:** Que dos indicadores evolucionen juntos no demuestra causalidad; el contexto, el tiempo y otros factores son determinantes."],
      ["Comprender datos de inflación, crecimiento y empleo.","Leer informes y estadísticas económicas.","Interpretar decisiones de empresas, consumidores y mercados."],
      "Los indicadores varían según el país, la metodología y el periodo; verifica siempre la entidad emisora antes de interpretar una cifra reciente."
    ],
    "legal-concepts":[
      "Los conceptos jurídicos ayudan a comprender las normas que regulan relaciones, derechos, obligaciones y procedimientos. Aclaran la posición de una persona u organización dentro de una relación legal, pero no sustituyen al texto íntegro ni a la identificación de la jurisdicción aplicable, ya que el alcance depende del ordenamiento jurídico y los hechos.",
      ["**Derechos y deberes:** La ley determina qué puede exigirse y qué debe cumplirse.","**Fuente y jurisdicción:** Las normas varían entre constituciones, leyes, reglamentos, resoluciones y países.","**Texto y aplicación:** Definiciones, excepciones, condiciones y procedimientos deben leerse en conjunto y no de forma aislada."],
      ["Comprender contratos y relaciones civiles o mercantiles.","Leer reglamentos, trámites y derechos aplicables.","Familiarizarse con la terminología antes de consultar a un profesional."],
      "Este contenido es educativo y no constituye asesoramiento legal. Deben identificarse el país, la fecha, el texto vigente y los hechos antes de extraer conclusiones."
    ],
    "samsung":[
      "Samsung es un grupo empresarial surcoreano activo en sectores tecnológicos e industriales, conocido por el público a través de teléfonos, tabletas, televisores, electrodomésticos y componentes electrónicos. Conviene distinguir el conglomerado general de sus filiales y líneas de producto, pues cada área cuenta con mercados, soporte técnico y coberturas de garantía distintos.",
      ["**Áreas de negocio:** Abarca dispositivos de consumo, componentes y tecnologías electrónicas; un producto no representa a todo el grupo.","**Ecosistema:** La experiencia del dispositivo depende del hardware, el sistema operativo, las cuentas, las aplicaciones, la sincronización y las actualizaciones.","**Soporte:** Las garantías, la disponibilidad de modelos y los archivos de soporte varían según el país y el número de modelo exacto."],
      ["Comparar gamas de teléfonos, tabletas y televisores.","Conocer líneas de electrodomésticos y componentes.","Acceder al soporte y descargas oficiales por número de modelo."],
      "Comprueba el código de modelo completo y el país antes de comparar especificaciones, garantía o controladores; el nombre comercial por sí solo no basta."
    ],
    "apple":[
      "Apple desarrolla dispositivos, software y servicios digitales interconectados, incluidos ordenadores, teléfonos, tabletas, relojes y servicios en la nube. Un dispositivo no se evalúa de forma aislada: la compatibilidad entre hardware, sistema operativo, cuenta, servicios y accesorios condiciona el uso diario y la transferencia de datos entre equipos.",
      ["**Dispositivos y sistemas:** Cada modelo tiene requisitos específicos de sistema operativo, actualizaciones y compatibilidad.","**Servicios y cuentas:** Las cuentas, copias de seguridad, sincronización y tiendas de aplicaciones enlazan los equipos.","**Compatibilidad y reparación:** Revisa modelos compatibles, accesorios y políticas de mantenimiento antes de comprar o actualizar."],
      ["Comparar equipos Mac, iPhone e iPad.","Comprender la sincronización y las copias de seguridad.","Verificar compatibilidad de aplicaciones, accesorios y actualizaciones."],
      "Los productos, versiones del sistema y listas de compatibilidad cambian con el tiempo; consulta la página oficial de Apple para tu modelo y región."
    ],
    "hp":[
      "HP ofrece ordenadores, impresoras y soluciones tanto para usuarios particulares como para organizaciones. Cada equipo varía según categoría, modelo y mercado: un portátil, una impresora y una estación de trabajo no comparten los mismos requisitos de soporte. Conviene identificar el nombre exacto del producto y su número de modelo o serie antes de buscar software, piezas o controladores.",
      ["**Categorías de producto:** Cada gama dispone de páginas de soporte e información de compatibilidad propias.","**Identificación del modelo:** Nombres parecidos pueden ocultar componentes distintos; el número de producto exacto identifica el archivo correcto.","**Software de soporte:** Puede incluir controladores, firmware y utilidades de diagnóstico; elige siempre el sistema operativo y arquitectura correctos."],
      ["Encontrar el controlador de una impresora o equipo concreto.","Comparar gamas domésticas y profesionales.","Consultar garantía, mantenimiento y manuales de usuario."],
      "No instales un controlador solo por coincidencia aproximada de nombre; verifica el número de producto, sistema y región y descarga desde el soporte oficial."
    ],
    "microsoft":[
      "Microsoft desarrolla software, servicios en la nube y dispositivos, incluidos sistemas operativos, suites de productividad, herramientas para desarrolladores y servicios empresariales. Aunque muchos productos integran un ecosistema común, cada uno mantiene sus condiciones de licencia, actualización, soporte y compatibilidad, por lo que conviene distinguir aplicación, servicio en la nube, sistema operativo y plan de suscripción.",
      ["**Software y plataformas:** Windows, aplicaciones de productividad y herramientas de desarrollo tienen requisitos distintos por versión y licencia.","**Servicios en la nube:** Dependen de cuentas, conectividad, directivas de organización y ubicación de datos.","**Soporte:** Revisa el ciclo de vida del producto y su canal de actualización antes de adoptarlo en entornos de trabajo."],
      ["Elegir una edición de sistema operativo o aplicación de productividad.","Comprender almacenamiento y colaboración en la nube.","Comprobar licencias y fechas de soporte por versión."],
      "Las modalidades de licencia, disponibilidad y ciclos de soporte varían; toma como referencia la página oficial del producto y sus términos vigentes."
    ],
    "cpu-processor":[
      "La unidad central de procesamiento (CPU) ejecuta las instrucciones de los programas y coordina gran parte del funcionamiento del ordenador. Recibe datos e instrucciones de la memoria, realiza operaciones aritméticas y lógicas y distribuye resultados hacia el resto de componentes. Sus características influyen en la fluidez, la multitarea y el consumo, aunque el rendimiento real también depende de la refrigeración, la memoria, el software y la carga de trabajo.",
      ["**Núcleos e hilos:** Permiten ejecutar tareas paralelas según la arquitectura del procesador y el diseño del software.","**Memoria caché:** Almacena datos próximos a las unidades de ejecución para reducir la latencia de acceso.","**Arquitectura y energía:** El conjunto de instrucciones y el diseño determinan sus capacidades y el equilibrio entre rendimiento y calor."],
      ["Comparar equipos antes de adquirirlos.","Diagnosticar aplicaciones lentas o uso elevado de CPU.","Seleccionar el procesador adecuado para cada carga de trabajo."],
      "Compara dentro de una misma generación, gama y tipo de prueba, sin basarte únicamente en la frecuencia o el número de núcleos."
    ],
    "computer-printer":[
      "Una impresora transforma un documento o imagen digital en una copia física sobre papel u otro soporte. La tarea parte del ordenador o teléfono, el controlador interpreta los ajustes de página, color y calidad, y el mecanismo de impresión deposita tinta o tóner sobre el soporte. Las tecnologías de inyección de tinta, láser y térmicas varían en calidad, velocidad, coste operativo y uso recomendado.",
      ["**Tecnología de impresión:** Las impresoras de inyección emplean gotas de tinta líquida, mientras que las láser utilizan tóner y un proceso de fusión térmica.","**Ruta del trabajo:** Participan la aplicación, el sistema operativo, el controlador, la conexión y la impresora; el fallo puede darse en cualquier eslabón.","**Consumibles:** Cartuchos, papel, cabezales y mantenimiento influyen en la calidad final y en el coste por página."],
      ["Imprimir documentos, fotografías y etiquetas.","Elegir impresora según volumen de trabajo y coste de consumibles.","Resolver incidencias de conexión, atascos y calidad de impresión."],
      "Verifica el número exacto de modelo, la interfaz de conexión y los soportes compatibles; un controlador genérico de serie puede no cubrir todas las funciones."
    ],
    "scanner":[
      "El escáner es un dispositivo de entrada que convierte documentos en papel e imágenes en datos digitales almacenables, editables y buscables. Un sensor capta la luz reflejada o transmitida y la transforma en imagen. Los escáneres planos, de alimentación automática y portátiles se diferencian por velocidad, resolución y manejo del papel; además, los ajustes y el software influyen en la nitidez y el tamaño del archivo.",
      ["**Sensor y resolución:** Aumentar la resolución incrementa el tamaño del archivo, pero no mejora un original deteriorado ni supera el límite óptico.","**Alimentación:** La superficie plana protege libros y fotografías delicadas; el alimentador automático agiliza lotes de varias hojas.","**Procesamiento y OCR:** El software corrige inclinación y contraste, mientras el reconocimiento óptico genera texto buscable sujeto a revisión."],
      ["Digitalizar y archivar documentos y facturas.","Conservar fotografías e ilustraciones.","Crear archivos buscables mediante OCR."],
      "Elige ajustes adecuados al original, revisa manualmente el texto reconocido y protege los archivos que incluyan datos personales o confidenciales."
    ],
    "router":[
      "Un router conecta distintas redes y encamina los paquetes de datos hacia su destino. En hogares y oficinas enlaza la red local con internet, pudiendo integrar enrutamiento, conmutación y punto de acceso inalámbrico. La calidad de la conexión depende del estándar Wi-Fi, la banda de frecuencia, la ubicación, las interferencias, la capacidad contratada y los dispositivos conectados, no solo de la velocidad teórica anunciada.",
      ["**Enrutamiento y direcciones:** Dirige paquetes entre redes y suele gestionar direcciones locales por DHCP junto con NAT.","**Red inalámbrica:** Paredes, distancia, interferencias y frecuencia condicionan la cobertura; los puntos de acceso adicionales pueden ampliarla.","**Seguridad:** Requiere contraseñas robustas, cifrado moderno, firmware actualizado y desactivar servicios innecesarios."],
      ["Configurar una red doméstica o de oficina.","Conectar equipos por cable e inalámbricamente a internet.","Separar redes de invitados y dispositivos del hogar conectado."],
      "Las opciones y capacidades varían según el modelo. No abras puertos ni desactives el cortafuegos sin comprender las implicaciones de seguridad."
    ],
    "printer-drivers":[
      "El controlador de impresora actúa como software intermediario que traduce las órdenes de impresión en instrucciones comprensibles para el equipo. Permite configurar tamaño de papel, orientación, color, calidad y bandejas, además de ofrecer avisos de estado o mantenimiento. No equivale necesariamente al paquete completo de gestión: el escaneo o las actualizaciones de firmware pueden requerir software aparte.",
      ["**Compatibilidad:** Haz coincidir el modelo exacto, el sistema operativo, su versión y la arquitectura.","**Tipos de paquete:** Los fabricantes ofrecen paquetes completos, básicos, universales o de escáner con prestaciones distintas.","**Pruebas:** Tras instalarlo, comprueba la impresión normal y funciones específicas como doble cara o bandejas adicionales."],
      ["Solucionar casos en los que el sistema no detecta la impresora.","Habilitar opciones avanzadas de papel, color y calidad.","Actualizar el controlador tras cambiar de versión del sistema operativo."],
      "Descarga desde la página oficial de soporte, evita sitios recopiladores de terceros y no uses el controlador de un modelo cercano sin confirmación del fabricante."
    ],
    "audio-drivers":[
      "El controlador de audio comunica el sistema operativo con el hardware de sonido, como controladores integrados, altavoces, salidas de auriculares y micrófonos. Permite que las aplicaciones reproduzcan y capturen audio ajustando niveles, y en ocasiones añade utilidades o efectos propios del fabricante. La falta de controlador o su incompatibilidad puede ocultar dispositivos o limitar sus funciones.",
      ["**Ruta de señal:** El audio viaja desde la aplicación por el sistema operativo y el controlador hasta el procesador de sonido.","**Entrada y salida:** Altavoces, micrófonos e interfaces externas exigen seleccionar el dispositivo predeterminado adecuado.","**Paquetes específicos:** El controlador proporcionado por el fabricante del equipo suele soportar mejor funciones propias del modelo que uno genérico."],
      ["Resolver problemas de ausencia de sonido o micrófono.","Habilitar conectores y funciones de audio avanzadas.","Mejorar la compatibilidad con aplicaciones de videollamada y grabación."],
      "Comprueba el modelo, el chip de audio y el sistema operativo; en muchos casos el fallo se debe al volumen o dispositivo seleccionado y no al controlador."
    ],
    "network-drivers":[
      "El controlador de red permite que el sistema operativo se comunique con adaptadores Ethernet, Wi-Fi u otras interfaces de conexión. Gestiona el intercambio de datos con el hardware e influye en la estabilidad, velocidad y consumo energético. Ante un corte de conexión conviene distinguir entre un fallo del controlador, el router, el cable, la configuración del sistema o el proveedor antes de reinstalar software.",
      ["**Tipo de adaptador:** Ethernet, Wi-Fi y Bluetooth emplean controladores diferentes y un equipo suele integrar varios adaptadores.","**Compatibilidad:** Verifica el chipset o identificador de hardware, el sistema y la arquitectura, no solo la marca del equipo.","**Diagnóstico:** El estado del adaptador, los registros de eventos y los ajustes de red ayudan a localizar el origen del fallo."],
      ["Restablecer la conectividad Wi-Fi o Ethernet.","Solucionar adaptadores ausentes o desconexiones intermitentes.","Actualizar el adaptador para mejorar estabilidad y compatibilidad."],
      "Guarda una copia del instalador del controlador antes de desinstalar el actual, especialmente si necesitas red para descargar el reemplazo."
    ],
    "firmware":[
      "El firmware es software de bajo nivel almacenado en la memoria interna de un dispositivo o componente, encargado del arranque, funciones básicas de control y comunicación directa con el hardware. Está presente en ordenadores, impresoras, routers, unidades de almacenamiento y cámaras. A diferencia de las aplicaciones y controladores del sistema, puede ejecutarse antes del sistema operativo.",
      ["**Arranque y control:** Inicializa los componentes y ejecuta comprobaciones esenciales como el diagnóstico de hardware.","**Actualizaciones:** Pueden corregir fallos de seguridad o compatibilidad, pero también cambiar ajustes o comportamientos del equipo.","**Recuperación:** Actualizar requiere el archivo exacto, seguir instrucciones del fabricante, suministro eléctrico estable y plan de recuperación."],
      ["Actualizar el firmware BIOS o UEFI de un ordenador.","Actualizar el firmware de impresoras o routers.","Corregir vulnerabilidades y problemas de compatibilidad."],
      "No utilices archivos de un modelo similar ni fuentes no oficiales; un firmware incorrecto o un corte eléctrico puede inutilizar el equipo."
    ],
    "design-software":[
      "El software de diseño transforma ideas en piezas visuales destinadas a pantallas, impresión o publicación digital. Incluye edición vectorial, mapa de bits, maquetación editorial, modelado 3D y diseño de interfaces. Cada herramienta aborda formas, imágenes y tipografía de manera distinta; la elección depende del resultado previsto, control técnico, formatos, colaboración, coste y licencia.",
      ["**Vectores y mapas de bits:** El diseño vectorial trabaja con formas escalables sin pérdida, mientras las imágenes de mapa de bits se componen de píxeles.","**Composición:** Retículas, alineación, capas y perfiles de color estructuran el diseño.","**Entrega:** Selecciona un formato que conserve la calidad para impresión, web o entrega al equipo."],
      ["Diseñar logotipos e identidades visuales.","Maquetar publicaciones y material editorial o promocional.","Crear gráficos, prototipos e interfaces digitales."],
      "Verifica las licencias de tipografías, fotografías y recursos empleados, así como los formatos de exportación requeridos."
    ],
    "photo-editing":[
      "La edición fotográfica modifica una imagen para corregir imperfecciones, ajustar la exposición, componer elementos o prepararla para su uso final. Puede ir desde recortes y ajustes básicos de luz hasta trabajo avanzado con capas, máscaras, curvas y gestión del color. Conviene conservar siempre el archivo original intacto y un proyecto editable.",
      ["**Corrección básica:** Abarca recorte, enderezado, exposición, contraste y balance de blancos.","**Edición no destructiva:** Las capas y máscaras mantienen los ajustes separados y reversibles.","**Color y exportación:** Los perfiles cromáticos, profundidad de bits y compresión JPEG, PNG o TIFF condicionan el resultado final."],
      ["Mejorar retratos y fotografía de producto.","Preparar imágenes para publicación web e impresa.","Ajustar color, eliminar defectos y realizar fotocomposiciones."],
      "No presentes una fotografía manipulada como prueba documental si los cambios alteran su sentido y respeta la privacidad y derechos de imagen."
    ],
    "video-editing":[
      "La edición de vídeo organiza tomas, audio, rótulos y efectos en una línea de tiempo para construir una pieza audiovisual coherente. Comienza clasificando y seleccionando clips, continúa con montaje, sincronización de audio, etalonaje y grafismo, y culmina en la exportación. Los requisitos dependen de la resolución, tasa de fotogramas, códec, duración y plataforma destino.",
      ["**Línea de tiempo:** Clips, pistas de audio y títulos se organizan en capas que pueden recortarse, desplazarse y sincronizarse.","**Audio y color:** Un diálogo nítido, niveles equilibrados y color uniforme elevan la calidad final.","**Exportación:** Resolución, fotogramas por segundo, tasa de bits y códec equilibran fidelidad, tamaño y compatibilidad."],
      ["Producir tutoriales, clases y contenido educativo o divulgativo.","Crear piezas promocionales y cortometrajes.","Sincronizar locuciones y añadir subtítulos y títulos."],
      "Conserva los archivos de proyecto junto con los brutos originales y verifica las licencias de música, clips y tipografías antes de publicar."
    ],
    "developer-tools":[
      "Las herramientas de desarrollo facilitan escribir, compilar, probar, revisar, desplegar y supervisar código. Comprenden editores, entornos integrados, control de versiones, marcos de pruebas, gestores de paquetes y depuradores. Ninguna herramienta sirve por igual a todo proyecto; la elección depende del lenguaje, plataforma, tamaño del equipo, requisitos de seguridad e integraciones.",
      ["**Edición y compilación:** Los editores aportan autocompletado, análisis estático e integración con sistemas de compilación.","**Control de versiones:** Sistemas como Git registran cambios, ramas, revisiones y trabajo colaborativo.","**Pruebas y depuración:** Las pruebas automatizadas y depuradores detectan defectos antes de pasar a producción."],
      ["Desarrollar aplicaciones web, móviles y de escritorio.","Coordinar equipos de trabajo y revisar código.","Probar rendimiento, corregir fallos y verificar seguridad."],
      "Revisa la procedencia y permisos de extensiones y paquetes; no incluyas nunca claves API ni contraseñas en repositorios públicos."
    ],
    "windows-11":[
      "Windows 11 administra los recursos del ordenador, aplicaciones, periféricos e interfaz de usuario, coordinando archivos, memoria, procesos, cuentas, redes, seguridad y actualizaciones. El nombre comercial por sí solo no define la compatibilidad: versiones anuales, compilaciones, canales de actualización, requisitos de hardware y ciclos de soporte cambian con el tiempo.",
      ["**Versión y compilación:** Identifican el conjunto exacto de funciones y parches instalados.","**Requisitos:** Comprenden procesador compatible, memoria, almacenamiento, funciones de seguridad como TPM 2.0 y controladores.","**Soporte:** Las fechas de fin de soporte y directivas varían según versión, edición y canal de actualización."],
      ["Elegir edición para un PC nuevo o existente.","Comprobar requisitos de actualización y controladores.","Dar seguimiento a actualizaciones de seguridad y ciclo de vida."],
      "Consulta la página oficial de Microsoft para verificar la compilación vigente y su estado de soporte antes de tomar decisiones de seguridad o migración."
    ],
    "macos":[
      "macOS es el sistema operativo de los ordenadores Mac y gestiona archivos, procesos, cuentas, dispositivos, conectividad y aplicaciones. Al estar diseñado para hardware de Apple, su política de actualizaciones y soporte difiere de los PC multimarca. Para cada versión conviene comprobar los Mac compatibles, el espacio libre necesario, las copias de seguridad y el soporte de aplicaciones.",
      ["**Compatibilidad por modelo:** No todos los Mac admiten todas las versiones; la elegibilidad depende de generación y procesador.","**Aplicaciones y permisos:** Cada aplicación presenta requisitos y solicita permisos específicos sobre archivos, cámara o micrófono.","**Copias de seguridad:** Respalda tus datos y comprueba aplicaciones críticas antes de una actualización mayor."],
      ["Administrar equipos Mac y su almacenamiento.","Instalar aplicaciones y mantener el sistema actualizado.","Evaluar un Mac de segunda mano según su vigencia de soporte."],
      "Revisa la lista de modelos compatibles de Apple antes de actualizar; poder instalar una versión no implica que todas sus funciones estén disponibles en tu equipo."
    ],
    "linux":[
      "Linux es el núcleo en torno al cual se articulan numerosas distribuciones y sistemas operativos. Una distribución combina el núcleo con utilidades del sistema, gestor de paquetes, entorno de escritorio, repositorios y política de actualizaciones. No existe un único entorno Linux: las distribuciones de escritorio, servidor y embebidas difieren en administración, soporte y ritmo de versiones.",
      ["**Núcleo y distribución:** El núcleo gestiona recursos y hardware; la distribución aporta paquetes, servicios y herramientas de uso.","**Repositorios:** El software procede de repositorios oficiales firmados o fuentes externas que conviene verificar.","**Ciclo de lanzamientos:** Algunas distribuciones priorizan estabilidad a largo plazo y otras incorporan cambios frecuentes."],
      ["Operar ordenadores personales y servidores.","Desarrollar software y gestionar contenedores.","Construir sistemas personalizados o embebidos."],
      "Consulta la documentación de tu distribución y evita ejecutar órdenes administrativas procedentes de fuentes no verificadas."
    ],
    "android-ios":[
      "Android e iOS son los sistemas operativos móviles principales encargados de gestionar aplicaciones, conectividad, cámaras, archivos, notificaciones y seguridad. Difieren en distribución, personalización, tiendas de aplicaciones, permisos e integración con otros dispositivos. Compararlos exige valorar necesidades de uso, disponibilidad de apps, parches de seguridad y migración de datos.",
      ["**Aplicaciones y distribución:** Los métodos de instalación, revisión y actualización varían, así como la disponibilidad por país y modelo.","**Permisos:** El sistema regula el acceso de las apps a ubicación, fotos, micrófono y datos.","**Actualizaciones:** La duración del soporte depende del fabricante, modelo y región."],
      ["Elegir un teléfono inteligente o tableta.","Comparar disponibilidad de aplicaciones y migración de datos.","Gestionar privacidad, copias de seguridad y seguridad móvil."],
      "Las actualizaciones y funciones varían según modelo y país; consulta las páginas oficiales de soporte antes de comprar o cambiar de plataforma."
    ],
    "artificial-intelligence":[
      "La inteligencia artificial estudia sistemas diseñados para realizar tareas vinculadas a percepción, predicción, comprensión del lenguaje o toma de decisiones. Incluye sistemas basados en reglas, aprendizaje automático y modelos generativos. Llamar inteligente a un sistema no significa que comprenda el mundo como una persona; su desempeño depende de datos, diseño, contexto y límites de tarea.",
      ["**Sistemas basados en reglas:** Aplican instrucciones y relaciones definidas de antemano.","**Sistemas de aprendizaje:** Infieren patrones a partir de datos y requieren entrenamiento, evaluación y seguimiento.","**Resultados y responsabilidad:** Pueden cometer errores, reflejar sesgos o generar información infundada, por lo que la supervisión humana es indispensable."],
      ["Apoyar investigación y análisis documental.","Reconocer imágenes, voz y lenguaje natural.","Asistir en predicción y automatización con controles adecuados."],
      "Evalúa procedencia de datos, privacidad, precisión real y límites de uso; no tomes resultados automáticos como hechos verificados sin contrastarlos."
    ],
    "machine-learning":[
      "El aprendizaje automático es una rama de la IA en la que los modelos aprenden patrones a partir de datos para hacer predicciones, clasificaciones o recomendaciones. Un modelo ajusta relaciones estadísticas con ejemplos de entrenamiento y se evalúa con datos nuevos. Los resultados dependen de la representación de datos, evaluación rigurosa y adecuación al problema, no solo de la complejidad del modelo.",
      ["**Aprendizaje supervisado:** Se entrena con ejemplos etiquetados o respuestas conocidas.","**Aprendizaje no supervisado:** Busca agrupaciones o estructuras en los datos sin etiquetas previas.","**Evaluación y generalización:** Se valida con datos independientes vigilando sesgos, sobreajuste y deriva de datos."],
      ["Filtrar mensajes y detectar anomalías o fraude.","Estimar demanda o fallos en equipos.","Reconocer imágenes, textos y patrones de uso."],
      "La precisión durante el entrenamiento no garantiza un buen desempeño real; revisa la calidad de los datos, su equilibrio y los errores en casos poco frecuentes."
    ],
    "cloud-computing":[
      "La computación en la nube proporciona servidores, almacenamiento, bases de datos, redes y aplicaciones bajo demanda a través de internet o redes privadas. Permite escalar recursos sin adquirir todo el hardware en local, pero no elimina costes ni deberes operativos: configuración, copias de seguridad, control de acceso y gobierno de datos siguen siendo responsabilidades compartidas.",
      ["**Modelos de servicio:** Infraestructura, plataforma y software ofrecen distintos grados de control y gestión.","**Despliegue y escalado:** Los entornos pueden ser públicos, privados o híbridos y adaptarse a la demanda.","**Responsabilidad y coste:** La facturación depende del uso, transferencia de datos, almacenamiento y respaldos."],
      ["Alojar sitios web y aplicaciones.","Guardar archivos, copias de seguridad y trabajo colaborativo.","Ejecutar bases de datos y análisis bajo demanda."],
      "Revisa condiciones del servicio, ubicación de datos, disponibilidad y borrado, además de estimar costes variables y plan de salida."
    ],
    "cybersecurity":[
      "La ciberseguridad integra prácticas y tecnologías para proteger sistemas, redes, cuentas y datos frente a accesos no autorizados, interrupciones o manipulaciones. Va más allá del antivirus: abarca actualizaciones, control de accesos, copias de seguridad, concienciación, respuesta ante incidentes y análisis de riesgos según el valor de los activos y amenazas.",
      ["**Prevención:** Actualizaciones al día, contraseñas robustas, autenticación multifactor y mínimo privilegio.","**Detección y respuesta:** Registros, alertas y planes de incidente permiten detectar y contener brechas.","**Recuperación:** Las copias de seguridad probadas y planes de restauración protegen la continuidad tras fallos o ataques."],
      ["Proteger cuentas personales y dispositivos.","Asegurar redes empresariales y sitios web.","Prevenir fraudes por suplantación (phishing) e ingeniería social."],
      "La seguridad es un proceso continuo. Nunca compartas contraseñas ni códigos de verificación y acude a especialistas ante incidentes graves."
    ],
    "economic-inflation":[
      "La inflación es el aumento sostenido del nivel general de precios de bienes y servicios durante un periodo, lo que reduce el poder adquisitivo medio de la moneda. No se mide por el encarecimiento de un único producto, sino mediante una cesta representativa del gasto; su composición, ponderaciones y periodo base condicionan la lectura e interpretación del índice.",
      ["**Índice de precios:** Los institutos estadísticos combinan variaciones de precios con ponderaciones y metodologías publicadas.","**Indicadores:** Ciertas métricas excluyen componentes muy volátiles para mostrar la tendencia subyacente; los criterios varían.","**Causas y efectos:** Pueden combinarse costes de producción, demanda, tipo de cambio, oferta y política monetaria."],
      ["Analizar la evolución del poder adquisitivo.","Interpretar datos oficiales de precios y política monetaria.","Comparar costes de vida a lo largo del tiempo."],
      "Comprueba siempre país, periodo y tipo de índice; no compares tasas mensuales con anuales ni cestas distintas como si fueran equivalentes."
    ],
    "currency-exchange":[
      "El tipo de cambio expresa el valor de una moneda en términos de otra. Varía en función de la oferta y demanda, balanza comercial, tipos de interés, expectativas, flujos de capital y política monetaria. Los tipos oficiales, interbancarios y de proveedores de transferencia suelen diferir, por lo que conviene identificar modalidad, hora de referencia y comisiones antes de operar.",
      ["**Par de divisas:** Define moneda base, moneda cotizada y sentido de la conversión.","**Fuente del tipo:** Las cotizaciones de referencia difieren de los tipos bancarios o de envío, que suelen incluir diferencial y tarifas.","**Factores:** Datos macroeconómicos, política monetaria, estabilidad, expectativas y liquidez influyen en la cotización."],
      ["Convertir precios internacionales y pagos exteriores.","Consultar estadísticas bancarias y del mercado cambiario.","Comparar costes de envío entre plataformas y bancos."],
      "Utiliza un tipo fechado con fuente clara e incluye diferenciales y comisiones; nunca apliques una cotización antigua a una operación actual."
    ],
    "stocks":[
      "Una acción es un valor mobiliario que representa una participación en el capital de una empresa. Los derechos asociados dependen de la clase de acción, la ley aplicable y los documentos de emisión, pudiendo incluir voto o dividendos si se acuerdan. Ser accionista no garantiza beneficios ni repartos; el precio fluctúa con expectativas, resultados, coyuntura económica, liquidez y riesgo.",
      ["**Derechos del accionista:** Voto, dividendos y prelación pueden variar entre clases de acciones.","**Precio y valor:** El precio de mercado refleja la negociación actual; las estimaciones de valor dependen de supuestos y análisis.","**Riesgos:** Incluyen volatilidad, riesgo de empresa, sectorial, de liquidez y de mercado; puede perderse capital."],
      ["Comprender estados financieros e informes corporativos.","Conocer el funcionamiento bursátil y los derechos del accionista.","Comparar indicadores financieros y perfiles de riesgo."],
      "Contenido estrictamente educativo; no constituye recomendación de compra ni venta. Revisa folletos informativos, reguladores, comisiones y riesgos."
    ],
    "accounting":[
      "La contabilidad identifica, mide, registra, clasifica, sintetiza e informa sobre las operaciones financieras para reflejar el rendimiento, la situación patrimonial y los flujos de efectivo de una entidad. Requiere comprobantes, criterios, controles internos y revisión; no consiste solo en introducir cifras en un programa, y sus reglas dependen de la entidad, normas y legislación vigente.",
      ["**Documentos y asientos:** Toda operación se respalda con evidencia documental y se clasifica de forma coherente.","**Estados financieros:** Balance, cuenta de resultados y flujos de efectivo muestran dimensiones complementarias de la salud financiera.","**Control:** Conciliaciones, segregación de funciones y revisiones ayudan a detectar errores y usos indebidos."],
      ["Elaborar contabilidad e informes periódicos.","Controlar gastos, ingresos y cuentas por cobrar.","Analizar resultados y respaldar decisiones de gestión."],
      "El tratamiento contable y las obligaciones fiscales cambian según país, marco normativo y tipo de entidad; acude a profesionales para presentaciones oficiales."
    ],
    "physics":[
      "La física estudia la materia, la energía, el movimiento, las fuerzas y las interacciones que rigen los fenómenos naturales, desde partículas subatómicas hasta estructuras cósmicas. Se apoya en observación, medición, experimentación y modelos matemáticos para explicar y predecir comportamientos, abarcando mecánica, electromagnetismo, termodinámica, óptica y física moderna.",
      ["**Modelos y medición:** Los modelos simplifican sistemas reales fijando variables y supuestos que luego se contrastan con mediciones.","**Leyes:** Describen relaciones regulares entre magnitudes dentro de condiciones y límites bien definidos.","**Incertidumbre:** Todo resultado incluye precisión instrumental, variabilidad experimental y alcance del modelo."],
      ["Comprender movimiento, energía, electricidad y luz.","Explicar el principio de funcionamiento de equipos e ingeniería.","Construir modelos para ensayos y aplicaciones industriales."],
      "Verifica siempre unidades, hipótesis de partida y dominio de validez antes de aplicar una fórmula a una situación real."
    ],
    "chemistry":[
      "La química estudia la composición, estructura y propiedades de la materia, así como las transformaciones que experimenta en reacciones o ante cambios de condición. Explica los enlaces atómicos y moleculares, el intercambio de energía y la formación de nuevas sustancias en ramas como química orgánica, inorgánica, analítica, física y bioquímica.",
      ["**Materia y enlaces:** Átomos, moléculas y tipos de enlace determinan gran parte de las propiedades de cada sustancia.","**Reacciones y energía:** Las ecuaciones representan transformaciones; termodinámica y cinética estudian energía y velocidad de reacción.","**Análisis y seguridad:** Los métodos analíticos determinan composición y concentración bajo estrictas normas de laboratorio."],
      ["Comprender composición y propiedades de los materiales.","Desarrollar fármacos y materiales industriales.","Analizar la calidad de alimentos, agua y entorno."],
      "No mezcles sustancias químicas sin formación ni fichas de seguridad fiables; pueden producirse reacciones térmicas, gases o sustancias peligrosas."
    ],
    "biology":[
      "La biología estudia los seres vivos, su organización, funciones, diversidad, evolución e interacción con el entorno. Abarca desde moléculas y células hasta tejidos, órganos, organismos y ecosistemas, combinando observación, experimentación, genética y análisis estadístico en estrecha relación con medicina, agricultura, ecología y biotecnología.",
      ["**Niveles de organización:** La vida se analiza en escala molecular, celular, orgánica y ecosistémica.","**Genética y evolución:** El material genético explica la herencia y la evolución analiza cambios poblacionales a lo largo de generaciones.","**Homeostasis y ecología:** Los organismos intercambian materia y energía e interactúan con factores bióticos y abióticos."],
      ["Comprender la fisiología humana y la salud pública.","Estudiar agricultura, cultivos y biodiversidad.","Desarrollar aplicaciones médicas y biotecnológicas."],
      "Distingue entre hallazgos científicos consolidados e hipótesis preliminares, y nunca conviertas una explicación biológica general en un diagnóstico médico."
    ],
    "astronomy":[
      "La astronomía estudia los cuerpos y fenómenos situados fuera de la atmósfera terrestre, incluidos planetas, estrellas, galaxias, nebulosas y radiación cósmica. Emplea observaciones en múltiples longitudes de onda, mediciones y modelos físicos para comprender el origen, evolución y dinámica del cosmos apoyándose en telescopios, sondas espaciales y análisis de datos.",
      ["**Observación y espectros:** La luz aporta datos sobre temperatura, composición química, movimiento y distancia.","**Escalas cósmicas:** Las enormes distancias y tiempos exigen unidades y modelos específicos.","**Modelos y evidencia:** Las hipótesis se contrastan con observaciones independientes y se perfeccionan conforme mejora la instrumentación."],
      ["Conocer el sistema solar, estrellas y galaxias.","Comprender fenómenos celestes y eventos astronómicos.","Aprovechar datos espaciales en docencia e investigación."],
      "Comprueba la fecha de observación y la fuente de los datos; las imágenes procesadas o en falso color no siempre reflejan lo visible a simple vista."
    ],
    "university-majors":[
      "Una carrera o grado universitario es un área académica estructurada que se cursa mediante un plan de estudios con requisitos de acceso y graduación. Programas con denominación similar pueden diferir en asignaturas, prácticas, acreditación oficial y salidas profesionales, por lo que deben evaluarse por su contenido, resultados de aprendizaje y contexto laboral del país.",
      ["**Plan de estudios:** Establece materias obligatorias y optativas, requisitos previos, prácticas externas y trabajo final.","**Acreditación:** La validez oficial del título debe corresponder al país, nivel y disciplina.","**Competencias y salidas:** Combina base teórica y práctica; ciertas profesiones requieren colegiación o licencias adicionales."],
      ["Comparar programas y universidades antes de matricularse.","Conocer las materias y competencias adquiridas.","Valorar requisitos para posgrados y ejercicio profesional."],
      "Basate en planes docentes publicados, guías de admisión y acreditaciones oficiales; las previsiones laborales nunca equivalen a una garantía de empleo."
    ],
    "academic-degrees":[
      "Un título académico es una titulación expedida por una institución de educación superior tras superar un programa de asignaturas, investigación, prácticas y evaluación. Sus denominaciones, duración y reconocimiento varían entre países, por lo que conviene distinguir grados, posgrados, certificaciones profesionales y cursos breves, verificando siempre la acreditación oficial.",
      ["**Nivel:** Grados universitarios y estudios de posgrado difieren en profundidad y autonomía investigadora.","**Requisitos de obtención:** Pueden incluir créditos lectivos, proyectos, tesis, prácticas y defensa pública.","**Reconocimiento:** Depende de la institución emisora, su acreditación, el país y el organismo evaluador."],
      ["Distinguir entre grado, máster y doctorado.","Comprobar homologación o reconocimiento internacional para estudiar o trabajar.","Comparar requisitos de acceso y graduación."],
      "El nombre de un título no basta para confirmar su equivalencia; consulta siempre al organismo oficial de homologación o reconocimiento del país."
    ],
    "scientific-method":[
      "El método científico construye conocimiento mediante preguntas claras, hipótesis comprobables, recogida de evidencias, análisis y revisión. La investigación no siempre sigue una línea recta: los resultados pueden llevar a reformular la pregunta, repetir un ensayo o proponer otra explicación, fortaleciendo las conclusiones cuando los métodos son transparentes y reproducibles.",
      ["**Pregunta e hipótesis:** La cuestión se formula con precisión y la hipótesis plantea una predicción verificable.","**Diseño y datos:** Muestras, instrumentos y variables se eligen para responder a la pregunta reduciendo sesgos.","**Análisis y revisión:** Los hallazgos se interpretan dentro de sus límites documentando procedimientos para su escrutinio."],
      ["Diseñar experimentos y estudios.","Evaluar la solidez de evidencias y afirmaciones.","Fomentar el pensamiento crítico y la resolución de problemas."],
      "Un estudio aislado no demuestra cualquier afirmación; revisa tamaño muestral, limitaciones, posibles conflictos de interés y replicabilidad."
    ],
    "inventions":[
      "Un invento es una solución, dispositivo o procedimiento novedoso que resuelve un problema o aporta una función distinta. Suele surgir de investigación científica, ingeniería u observación práctica, avanzando hacia prototipos, pruebas y mejoras; sin embargo, convertirlo en producto viable exige evaluar seguridad, costes, fabricación y necesidad real del usuario.",
      ["**Problema y novedad:** La idea parte de una necesidad o restricción y se contrasta con el estado de la técnica.","**Prototipo y ensayo:** Permite verificar funcionamiento, durabilidad y usabilidad en condiciones definidas.","**Protección y despliegue:** Pueden aplicarse derechos de propiedad industrial, mientras la comercialización exige producción, marketing y soporte."],
      ["Resolver problemas cotidianos o industriales.","Desarrollar herramientas, dispositivos y procesos productivos.","Evaluar prototipos y viabilidad técnica o comercial."],
      "Las reglas de novedad y protección varían según el país; infórmate sobre opciones de propiedad intelectual antes de divulgar un invento públicamente."
    ],
    "countries-capitals":[
      "El estudio de países y capitales aborda entidades políticas y geográficas, su ubicación, fronteras, principales ciudades y sedes de gobierno. Una capital suele albergar el gobierno, parlamento u órganos soberanos, aunque algunas funciones pueden repartirse entre ciudades. Nombres, fronteras y estatus internacional pueden cambiar o ser objeto de disputa, requiriendo fuente y fecha.",
      ["**Ubicación y fronteras:** Los mapas representan límites terrestres y marítimos que pueden reflejar criterios distintos ante disputas.","**Capital y funciones:** Distingue entre capital oficial, sedes institucionales y capital administrativa o económica.","**Denominaciones y reconocimiento:** Las fuentes internacionales pueden aplicar convenciones y clasificaciones diferentes."],
      ["Estudiar geografía y lectura cartográfica.","Interpretar noticias y estadísticas internacionales.","Planificar viajes, comercio y análisis de mercados regionales."],
      "Indica siempre la fecha de los datos y la fuente cartográfica, y no presentes territorios en disputa como si existiera consenso unánime."
    ],
    "continents":[
      "Los continentes son grandes divisiones geográficas de tierra firme empleadas para organizar el estudio físico, demográfico, ambiental e histórico del planeta. No todos los modelos coinciden en su número o límites: algunos separan Europa y Asia y otros hablan de Eurasia, y también varía el criterio para islas y regiones polares, por lo que conviene especificar el modelo utilizado.",
      ["**Criterios:** Los límites pueden seguir masas continentales, placas tectónicas o convenciones históricas y culturales.","**Diversidad interna:** Cada continente reúne climas, relieves, recursos y poblaciones muy heterogéneos.","**Comparación:** Usa un mismo criterio y fecha de referencia al comparar superficie o población."],
      ["Estudiar mapas y grandes unidades de relieve.","Comparar datos demográficos, climáticos y de recursos.","Contextualizar la geografía histórica y cultural."],
      "Menciona el modelo geográfico empleado al citar el número o fronteras de los continentes, especialmente en materiales educativos comparativos."
    ],
    "oceans-seas":[
      "Océanos y mares son grandes masas de agua salada que cubren la mayor parte de la Tierra e influyen decisivamente en el clima, el ciclo hidrológico, los ecosistemas, el transporte y el comercio. Los océanos suelen ser mayores y más profundos, mientras que los mares suelen integrarse en ellos o quedar semicerrados, variando sus propiedades según profundidad, temperatura, salinidad y corrientes.",
      ["**Salinidad y temperatura:** Condicionan la densidad del agua, la circulación marina y la distribución de la vida.","**Corrientes y mareas:** Las corrientes transportan calor y nutrientes; las mareas responden a la gravedad lunar y solar y al litoral.","**Ecosistemas:** Arrecifes, costas y fondos profundos son vulnerables a la contaminación y la sobreexplotación."],
      ["Comprender el clima global y el ciclo del agua.","Estudiar navegación, puertos y comercio marítimo.","Conocer la biodiversidad y conservación marina."],
      "Temperatura, nivel del mar y condiciones cambian según lugar y época; no generalices una media amplia a toda una región marina."
    ],
    "rivers":[
      "Un río es una corriente natural de agua que fluye desde zonas elevadas hacia cotas más bajas, normalmente desde su nacimiento hasta un lago, mar u otro río. Su curso lo moldean el relieve, el clima, la geología, el caudal y los sedimentos, influyendo en agricultura, asentamientos, transporte y ecosistemas dentro de toda su cuenca hidrográfica.",
      ["**Cuenca y afluentes:** La cuenca capta agua de una amplia superficie alimentada por lluvias, deshielo, manantiales y afluentes.","**Caudal y sedimentos:** El flujo varía según estaciones y los sedimentos modelan cauces, deltas y llanuras aluviales.","**Uso y gestión:** Riego, abastecimiento, energía y ecosistemas exigen una gestión coordinada del recurso hídrico."],
      ["Estudiar geografía física y recursos hídricos.","Planificar riego, embalses y prevención de crecidas.","Proteger hábitats y ecosistemas fluviales."],
      "Caudales, niveles y calidad cambian con el tiempo; consulta mediciones fechadas y valora el impacto ambiental y social de cada actuación."
    ],
    "3d-printing":[
      "La impresión 3D o fabricación aditiva construye un objeto físico a partir de un modelo digital añadiendo material de forma progresiva, habitualmente capa a capa, a diferencia del mecanizado sustractivo o el moldeo tradicional. Emplea polímeros, resinas o metales mediante procesos que determinan precisión, velocidad, resistencia, coste y acabado.",
      ["**Modelo y preparación:** Un diseño CAD pasa por un programa laminador que define capas, soportes y trayectorias.","**Proceso y material:** Filamento fundido, fotopolimerización de resina y fusión en lecho de polvo difieren en mecánica, seguridad y propiedades.","**Posprocesado:** Las piezas pueden requerir retirada de soportes, lavado, curado, tratamiento térmico o acabado superficial."],
      ["Fabricar prototipos rápidos.","Producir piezas a medida y utillajes auxiliares.","Aplicaciones educativas, diseño industrial y usos médicos regulados."],
      "El material y los parámetros afectan a la resistencia y seguridad; no uses piezas impresas en aplicaciones críticas sin ensayos y normas aplicables."
    ],
    "raw-materials":[
      "Las materias primas son recursos o insumos básicos empleados en la industria y la transformación para obtener componentes o productos finales. Pueden ser recursos naturales —como minerales, madera, petróleo o cultivos— o insumos industriales semielaborados, cuyo valor depende de pureza, disponibilidad, ubicación, transporte, energía, extracción e impacto ambiental.",
      ["**Origen y procesado:** Un material puede atravesar fases de extracción, clasificación, refino y tratamiento.","**Calidad:** Pureza, composición química, humedad, granulometría y propiedades mecánicas determinan su idoneidad.","**Cadena de suministro:** Transporte, almacenamiento, demanda y factores geopolíticos afectan a precio y disponibilidad."],
      ["Comprender los insumos esenciales de cada industria.","Comparar especificaciones de proveedores y calidad de lotes.","Analizar sostenibilidad, reciclaje y gestión de recursos."],
      "El nombre genérico de un material no acredita su calidad; verifica certificados de análisis, norma aplicable, método de ensayo y trazabilidad."
    ],
    "industrial-machines":[
      "Las máquinas industriales ejecutan operaciones productivas como corte, conformado, mezcla, envasado, elevación, transporte y ensamblaje mediante sistemas mecánicos, eléctricos, hidráulicos o de control numérico computarizado. Su selección depende del proceso, capacidad productiva, precisión exigida, materiales, entorno operativo, requisitos de seguridad y plan de mantenimiento.",
      ["**Accionamiento y control:** Integran motores, actuadores, sensores y controladores programables que coordinan cada movimiento.","**Producción y calidad:** Velocidad, precisión, repetibilidad y tiempos de parada determinan productividad y uniformidad.","**Seguridad y mantenimiento:** Resguardos físicos, paradas de emergencia, inspecciones y bloqueo energético previo son esenciales."],
      ["Seleccionar equipamiento para líneas de producción.","Comprender operación, puesta a punto y mantenimiento preventivo.","Mejorar seguridad industrial y rendimiento reduciendo paradas."],
      "La operación y el mantenimiento deben correr a cargo de personal cualificado siguiendo el manual del fabricante y las normas locales de seguridad."
    ],
    "technical-specifications":[
      "Las especificaciones técnicas describen las características, prestaciones y límites operativos de un producto o material: dimensiones, peso, potencia, tensión eléctrica, interfaces, materiales, precisión, condiciones ambientales y compatibilidad. Permiten comparar alternativas con rigor siempre que cada cifra vaya acompañada de su método de ensayo y condiciones de prueba.",
      ["**Valores y unidades:** Lee siempre las cifras junto con sus unidades, rangos, tolerancias y procedimiento de medida.","**Condiciones de ensayo:** Los resultados varían según temperatura, carga, materiales y configuración.","**Normas y compatibilidad:** Confirma que la norma, certificación o versión de interfaz corresponde al modelo exacto."],
      ["Comparar equipos antes de decidir una compra.","Comprobar compatibilidad de componentes y accesorios.","Redactar pliegos técnicos y requisitos de inspección."],
      "Consulta la ficha técnica oficial del modelo y revisión exactos; no compares valores obtenidos bajo ensayos o unidades distintos."
    ],
    "olympic-sports":[
      "Los deportes olímpicos integran el programa oficial de los Juegos Olímpicos según los criterios y decisiones de los organismos rectores competentes. El programa distingue deportes, disciplinas y pruebas que pueden variar entre ediciones de verano e invierno, por lo que conviene consultar siempre a la federación internacional y al comité organizador para reglas y clasificación.",
      ["**Deporte, disciplina y prueba:** Un mismo deporte puede abarcar disciplinas con distancias, pesos o formatos propios.","**Clasificación y arbitraje:** Las federaciones fijan reglamentos, criterios de elegibilidad, arbitraje y validación de resultados.","**Cambios de programa:** Pueden incorporarse o modificarse deportes y pruebas entre ediciones olímpicas."],
      ["Explorar las modalidades de competición olímpica.","Comprender sistemas de clasificación y categorías.","Consultar resultados y reglamentos en fuentes oficiales."],
      "Los reglamentos y programas cambian entre ediciones; especifica siempre la edición olímpica y la federación al presentar datos competitivos."
    ],
    "football-rules":[
      "Las reglas del fútbol regulan el desarrollo del partido, deberes de los jugadores, decisiones arbitrales, reanudaciones, goles e infracciones. Permiten interpretar lo que ocurre en el terreno de juego, aunque incluyen excepciones y directrices técnicas que se actualizan periódicamente; por ello conviene diferenciar las Reglas de Juego oficiales de interpretaciones informales.",
      ["**Estructura del partido:** Regula jugadores, terreno, balón, duración, saque inicial y reanudaciones.","**Infracciones y disciplina:** Distingue faltas, conducta antideportiva y sanciones disciplinarias.","**Arbitraje y tecnología:** El árbitro aplica el reglamento pudiendo apoyarse en el VAR bajo protocolo definido."],
      ["Comprender decisiones arbitrales durante un encuentro.","Aprender fundamentos de arbitraje y dirección técnica.","Interpretar reglamentos oficiales de competiciones."],
      "Consulta la edición más reciente de las Reglas de Juego de IFAB y el reglamento específico de cada torneo, que puede añadir disposiciones organizativas."
    ],
    "sports-equipment":[
      "El equipamiento deportivo abarca el calzado, vestimenta, protecciones y material específico utilizados en la actividad física. Los requisitos varían según deporte, nivel, edad, entorno y reglamento federativo; talla, materiales, peso y absorción de impactos influyen en comodidad, rendimiento y seguridad más allá de la estética o la marca.",
      ["**Ajuste adecuado:** El material debe adaptarse a la anatomía, nivel técnico y gesto deportivo de quien lo usa.","**Materiales y protección:** Transpirabilidad, amortiguación y resistencia a impactos responden a cada disciplina.","**Normativa y mantenimiento:** Las federaciones pueden exigir homologaciones; todo equipo requiere revisión y sustitución periódica."],
      ["Elegir calzado, ropa y material de entrenamiento.","Conocer el papel del equipo de protección en cada deporte.","Comparar materiales y tallas según uso previsto."],
      "Sigue las recomendaciones de seguridad y de cada federación sustituyendo el material dañado; ninguna protección elimina por completo el riesgo de lesión."
    ],
    "video-games":[
      "Los videojuegos son obras de software interactivas basadas en entradas del jugador, reglas, simulación y objetivos o retos. Funcionan en ordenadores, consolas y dispositivos móviles en modos locales o conectados en red, combinando programación, gráficos, sonido, inteligencia artificial y sistemas de progreso con consideraciones específicas de privacidad y compras.",
      ["**Bucle de juego:** El motor procesa la entrada del usuario, actualiza el estado del mundo y muestra el resultado.","**Diseño y tecnología:** Puede integrar gráficos, audio, física, IA, guardado y red.","**Servicios y cuentas:** Servidores en línea, micropagos y funciones sociales conllevan ajustes de seguridad y privacidad."],
      ["Aplicaciones educativas, entrenamiento y simulación.","Entretenimiento, juego cooperativo y torneos competitivos.","Desarrollo de competencias de diseño, programación y arte digital."],
      "Revisa la clasificación por edades, política de privacidad, compras integradas y requisitos de conexión, activando controles parentales cuando sea necesario."
    ]
  };
  for (const [id, data] of Object.entries(esDetails)) {
    if (!entries[id]) continue;
    entries[id].overviewEs = data[0];
    entries[id].pointsEs = data[1];
    entries[id].usesEs = data[2];
    entries[id].noteEs = data[3];
  }
  window.FUNCTIVO_TOPIC_DETAILS=entries;
})();
