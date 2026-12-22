# تقرير تسليم المرحلة 09 — استكمال المجالات المعرفية الأخرى

**تاريخ التسليم:** 16 ديسمبر 2026  
**الحزمة المصدر:** `Functivo-Phase-08-Operating-Systems-2026-12-16.zip`  
**المشروع:** Functivo Knowledge Hub  
**الحالة:** تم تنفيذ دفعة المرحلة 09 وتسليمها للمراجعة؛ لا يعني ذلك اعتماد المحتوى للنشر أو الجاهزية الإنتاجية.

## 1. ملخص التنفيذ

- أضيفت **19 سجلاً معرفياً** إلى المصدر التحريري الخاص، ليصبح إجمالي السجلات **97** بدلاً من 78.
- تغطي الدفعة **9 مجالات** وفق نموذج `domainProfile` مستقل لكل سجل.
- لكل سجل جديد **3 أقسام ثنائية اللغة**، و**مصدران رسميان HTTPS**، وحقائق متخصصة ثنائية اللغة، ونطاق جغرافي/مؤسسي، وحالة دورة حياة، وقيود استخدام، ودور المراجع المطلوب.
- الإجمالي المضاف: **57 قسماً ثنائي اللغة** و**38 إحالة مصدرية رسمية** (إحالتان لكل سجل). لا تعني الإحالتان بالضرورة مصدرين مستقلين؛ ففي بعض الموضوعات هما وثيقتان رسميتان للجهة نفسها، كما أن صفحة WHO الإنجليزية للثقافة الصحية نسخة لغوية من صفحة عربية وليست إثباتاً مستقلاً إضافياً.
- جميع السجلات الجديدة بحالة `In Review`، و`lastReviewedAt` فارغ، و`specialistReviewRequired: true`.
- أضيف JSON Schema خاص بالملف المرجعي، واختبارات تحقق، وعرض للحقائق المتخصصة والجهة والإصدار والتواريخ والنطاق والحدود، وإدخال الحقائق في فهرس البحث العربي والإنجليزي.

## 2. نطاق السجلات المضافة

### التقنية والذكاء الاصطناعي

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| إطار NIST لإدارة مخاطر الذكاء الاصطناعي AI RMF 1.0 | `nist-ai-risk-management-framework-1-0` | National Institute of Standards and Technology (NIST)؛ NIST |
| مسودة إطار NIST لإدارة مخاطر الذكاء الفائق 2.0 | `nist-superintelligence-risk-framework-draft-2-0` | National Institute of Standards and Technology (NIST) |
| إطار الأمن السيبراني NIST CSF 2.0 | `nist-cybersecurity-framework-2-0` | National Institute of Standards and Technology (NIST)؛ NIST |

### المال والاقتصاد والأعمال

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| التضخم Inflation | `inflation-price-level-change` | International Monetary Fund (IMF)؛ Organisation for Economic Co-operation and Development (OECD) |
| الناتج المحلي الإجمالي GDP | `gross-domestic-product-gdp` | U.S. Bureau of Economic Analysis (BEA) |

### العلوم

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| العنصر الكيميائي Chemical Element | `chemical-element-iupac-definition` | International Union of Pure and Applied Chemistry (IUPAC) |
| النظام الدولي للوحدات SI | `international-system-of-units-si` | Bureau International des Poids et Mesures (BIPM) |

### الصحة والتثقيف الصحي

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| الثقافة الصحية Health Literacy | `who-health-literacy` | منظمة الصحة العالمية WHO؛ World Health Organization (WHO) |
| تعزيز الصحة Health Promotion | `who-health-promotion` | World Health Organization (WHO) |

### التعليم والمعرفة

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| التصنيف الدولي الموحّد للتعليم ISCED 2011 | `unesco-isced-2011` | UNESCO Institute for Statistics (UIS) |
| التعلم مدى الحياة Lifelong Learning | `unesco-lifelong-learning` | UNESCO Institute for Lifelong Learning (UIL)؛ UNESCO |

### الدول والأماكن والجغرافيا

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| رموز البلدان والمناطق الإحصائية للأمم المتحدة M49 | `un-m49-statistical-country-area-codes` | United Nations Statistics Division (UNSD) |
| النظام الجيوديسي العالمي WGS 84 | `wgs84-geodetic-reference-system` | National Geospatial-Intelligence Agency (NGA) |

### الصناعة وإدارة الجودة

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| مبادئ إدارة الجودة السبعة ISO | `iso-quality-management-principles` | International Organization for Standardization (ISO) |
| التصنيع الذكي Smart Manufacturing | `nist-smart-manufacturing` | National Institute of Standards and Technology (NIST) |

### الرياضة والمواثيق الرياضية

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| قوانين كرة القدم IFAB 2026/27 | `ifab-laws-of-the-game-2026-27` | International Football Association Board (IFAB) |
| الميثاق الأولمبي 2026 | `olympic-charter-2026` | International Olympic Committee (IOC) |

### الترفيه وتصنيف الألعاب

| السجل | المعرّف | الجهة المرجعية |
|---|---|---|
| نظام تصنيف الألعاب ESRB | `esrb-video-game-rating-system` | Entertainment Software Rating Board (ESRB) |
| نظام تصنيف الألعاب PEGI | `pegi-game-rating-system` | Pan European Game Information (PEGI) |


## 3. المصادر المستخدمة

تم الرجوع إلى مراجع المؤسسات والجهات الأصلية للموضوعات التالية. تسجل البيانات داخل كل سجل الادعاءات أو الأقسام التي يدعمها كل رابط وتاريخ التحقق 2026-12-16.

- **إطار NIST لإدارة مخاطر الذكاء الاصطناعي AI RMF 1.0** (`nist-ai-risk-management-framework-1-0`): [National Institute of Standards and Technology (NIST)](https://www.nist.gov/itl/ai-risk-management-framework)؛ [NIST](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10)
- **مسودة إطار NIST لإدارة مخاطر الذكاء الفائق 2.0** (`nist-superintelligence-risk-framework-draft-2-0`): [National Institute of Standards and Technology (NIST)](https://www.nist.gov/news-events/news/2026/12/nist-drafts-updated-super-intelligence-risk-management-framework-seeks)؛ [National Institute of Standards and Technology (NIST)](https://www.nist.gov/itl/ai-risk-management-framework)
- **إطار الأمن السيبراني NIST CSF 2.0** (`nist-cybersecurity-framework-2-0`): [National Institute of Standards and Technology (NIST)](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)؛ [NIST](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957258)
- **التضخم Inflation** (`inflation-price-level-change`): [International Monetary Fund (IMF)](https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Inflation)؛ [Organisation for Economic Co-operation and Development (OECD)](https://www.oecd.org/en/data/indicators/inflation-cpi.html)
- **الناتج المحلي الإجمالي GDP** (`gross-domestic-product-gdp`): [U.S. Bureau of Economic Analysis (BEA)](https://www.bea.gov/help/glossary/gross-domestic-product-gdp)؛ [U.S. Bureau of Economic Analysis (BEA)](https://bea.gov/news/gdp-release-additional-information)
- **العنصر الكيميائي Chemical Element** (`chemical-element-iupac-definition`): [International Union of Pure and Applied Chemistry (IUPAC)](https://goldbook.iupac.org/terms/view/C01022.html)؛ [International Union of Pure and Applied Chemistry (IUPAC)](https://iupac.org/what-we-do/periodic-table-of-elements/)
- **النظام الدولي للوحدات SI** (`international-system-of-units-si`): [Bureau International des Poids et Mesures (BIPM)](https://www.bipm.org/en/si-brochure-9)؛ [Bureau International des Poids et Mesures (BIPM)](https://www.bipm.org/en/publications/si-brochure)
- **الثقافة الصحية Health Literacy** (`who-health-literacy`): [منظمة الصحة العالمية WHO](https://www.who.int/ar/news-room/fact-sheets/detail/health-literacy)؛ [World Health Organization (WHO)](https://www.who.int/news-room/fact-sheets/detail/health-literacy)
- **تعزيز الصحة Health Promotion** (`who-health-promotion`): [World Health Organization (WHO)](https://www.who.int/news-room/questions-and-answers/item/health-promotion)؛ [World Health Organization (WHO)](https://www.who.int/health-topics/health-promotion)
- **التصنيف الدولي الموحّد للتعليم ISCED 2011** (`unesco-isced-2011`): [UNESCO Institute for Statistics (UIS)](https://www.uis.unesco.org/en/methods-and-tools/isced)؛ [UNESCO Institute for Statistics (UIS)](https://uis.unesco.org/sites/default/files/documents/international-standard-classification-of-education-isced-2011-en.pdf)
- **التعلم مدى الحياة Lifelong Learning** (`unesco-lifelong-learning`): [UNESCO Institute for Lifelong Learning (UIL)](https://www.uil.unesco.org/en/unesco-institute/mandate/lifelong-learning)؛ [UNESCO](https://vocabularies.unesco.org/unesco/en/page/concept1488)
- **رموز البلدان والمناطق الإحصائية للأمم المتحدة M49** (`un-m49-statistical-country-area-codes`): [United Nations Statistics Division (UNSD)](https://unstats.un.org/unsd/methodology/M49)؛ [United Nations Statistics Division (UNSD)](https://unstats.un.org/unsd/methodology/m49/overview/)
- **النظام الجيوديسي العالمي WGS 84** (`wgs84-geodetic-reference-system`): [National Geospatial-Intelligence Agency (NGA)](https://earth-info.nga.mil/?action=wgs84&dir=wgs84)؛ [National Geospatial-Intelligence Agency (NGA)](https://earth-info.nga.mil/php/download.php?file=%28U%29WGS+84%28G2139%29.pdf)
- **مبادئ إدارة الجودة السبعة ISO** (`iso-quality-management-principles`): [International Organization for Standardization (ISO)](https://www.iso.org/quality-management/principles)؛ [International Organization for Standardization (ISO)](https://www.iso.org/standard/9000)
- **التصنيع الذكي Smart Manufacturing** (`nist-smart-manufacturing`): [National Institute of Standards and Technology (NIST)](https://www.nist.gov/topics/smart-manufacturing)؛ [National Institute of Standards and Technology (NIST)](https://www.nist.gov/programs-projects/measurement-science-robotics-and-autonomous-systems-program)
- **قوانين كرة القدم IFAB 2026/27** (`ifab-laws-of-the-game-2026-27`): [International Football Association Board (IFAB)](https://www.theifab.com/documents/)؛ [International Football Association Board (IFAB)](https://downloads.theifab.com/downloads/laws-of-the-game-202627-double-pages?l=en)
- **الميثاق الأولمبي 2026** (`olympic-charter-2026`): [International Olympic Committee (IOC)](https://www.olympics.com/ioc/olympic-charter)؛ [International Olympic Committee (IOC)](https://stillmed.olympics.com/media/Documents/International-Olympic-Committee/IOC-Publications/EN-Olympic-Charter.pdf?displayAsWebView=true%2Ctrue)
- **نظام تصنيف الألعاب ESRB** (`esrb-video-game-rating-system`): [Entertainment Software Rating Board (ESRB)](https://www.esrb.org/ratings-guide/)؛ [Entertainment Software Rating Board (ESRB)](https://www.esrb.org/ratings/ratings-process/)
- **نظام تصنيف الألعاب PEGI** (`pegi-game-rating-system`): [Pan European Game Information (PEGI)](https://pegi.info/what-do-the-labels-mean)؛ [Pan European Game Information (PEGI)](https://pegi.info/page/how-we-rate-games)

## 4. ضوابط الدقة والنطاق

1. **مسودة NIST للذكاء الفائق:** سجلت كمسودة غير نهائية، بإعلان 9 ديسمبر 2026 وموعد تعليقات 8 فبراير 2027 وفق إعلان NIST الذي تم الاطلاع عليه. لا تُعرض كمعيار نهائي أو إلزامي، ويجب إعادة التحقق من صفحة NIST عند أي استخدام لاحق.
2. **الاقتصاد:** سجلا التضخم والناتج المحلي تعريفان ومنهجيتان، وليسا أسعار صرف أو مؤشرات لحظية ولا يقدمان توصية مالية.
3. **الصحة:** المحتوى تثقيفي وتعريفي عن الثقافة الصحية وتعزيز الصحة، وليس تشخيصاً أو علاجاً أو جرعات أو إرشادات سريرية.
4. **التعليم:** ISCED أداة تصنيف إحصائي للمقارنة، ولا ينتج عنها اعتراف أو معادلة تلقائية للمؤهلات.
5. **الجغرافيا:** UN M49 ترميز إحصائي ولا يقرر وضعاً سياسياً أو سيادياً؛ وWGS 84 مرجع جيوديسي وليس بديلاً عن توثيق دقة القياس أو مصدر الإحداثيات.
6. **الصناعة:** مبادئ إدارة الجودة مرجع إداري، وصفحة NIST للتصنيع الذكي تعرض مجالاً وبرامج قياس؛ لم يُعامل أي منهما كتعريف قانوني شامل لكل قطاع.
7. **الرياضة:** قوانين IFAB مرتبطة بإصدار 2026/27 وتاريخ نفاذه، والميثاق الأولمبي بمرجع إصدار 2026؛ لا ينبغي تعميم تعليمات مسابقات محلية دون ذكر منظمتها.
8. **الترفيه:** ESRB وPEGI نظاما تصنيف إقليميان مختلفان؛ لا يجوز اعتبار تصنيف أحدهما تصنيفاً عالمياً أو استبدال أحدهما بالآخر.
9. **الصور:** موضوعات الدفعة مفاهيم ومعايير وأنظمة تصنيف، ولذلك عُلّمت `conceptual-no-photograph`. لا توجد صورة منتج/شخص/جهة مزعومة أو صورة مولدة مقدمة على أنها صورة رسمية.
10. **تصنيف الموقع الحالي:** جرى ربط الصحة بفئة `science` والترفيه بفئة `sports` لأن تصنيف الموقع الحالي يدمج هذين الزوجين. احتفظ `domainProfile.domain` بالفصل الدقيق؛ ولم تتم إضافة فئات رئيسية جديدة أو تغيير بنية التنقل.

## 5. التغييرات التقنية

- `server/private/records-data.json`: إضافة 19 سجلًا مع معرفات ثابتة؛ لم تحذف السجلات السابقة.
- `docs/architecture/schemas/phase-09-domain-profile.schema.json`: مخطط JSON Schema Draft 2020-12 لبيانات المجال والنطاق والحقائق والمصادر وحدود المحتوى ودور المراجع.
- `tests/test_phase09_domain_batch.py`: 13 اختباراً متخصصاً للتحقق من السجلات والمخطط والمصادر والعلاقات والحالة والترجمة وحماية النشر.
- `src/pages.js`: عرض البيانات المتخصصة في صفحة السجل، مع ترميز النصوص قبل العرض.
- `src/pages.css` و`src/phase8.css`: تنسيق متجاوب للوضع الداكن والفاتح.
- `src/phase9-search.js`: إضافة حقائق المجال ومعلومات الجهة والإصدار والحدود إلى حقول البحث العربي والإنجليزي.
- `server/knowledge-base.mjs`: إضافة `used` إلى كلمات التوقف الإنجليزية لتحسين استرجاع استعلامات مثل “what is NVMe used for”، دون تغيير بوابة النشر.
- تحديث اختبارات توقعات حجم البيانات القديمة بعد زيادة مجموعة السجلات.
- `src/records-data.js`: أعيد توليده بأداة الإسقاط العامة، والنتيجة `0/97` سجل منشور. أي سجل غير معتمد لا يظهر للزائر.

## 6. ما تم اختباره وما لم يتم

الاختبارات المنفذة ونتائجها موضحة بالأوامر في `PHASE-09-OTHER-DOMAINS-TEST-REPORT-AR.md`.

**لم يُنفذ:** اختبار بصري يدوي بمتصفح حقيقي على الهاتف والكمبيوتر، أو اختبار قارئ شاشة، أو اختبار نشر Staging/Production، أو اختبار تحميل حي آلي لجميع روابط المصادر، أو مراجعة بشرية متخصصة للمحتوى. فحوص JavaScript وPython لا تحل محل هذه الاختبارات.

## 7. الخدمات والخصوصية والنشر

- لم تُفعّل قاعدة بيانات أو Supabase أو تخزين سحابي أو مزود AI أو تحليلات أو إعلانات.
- بقيت مفاتيح `.env.example` دون تغيير، ولا يتضمن التسليم أسراراً جديدة.
- بقيت `AUTH_ENABLED=false` و`CMS_ENABLED=false` كما في الحزمة المصدرية.
- لم يُنشر أي سجل جديد، ولم يتم تعديل موقع Functivo الأصلي أو دمج المشروعين.
- ملف السجلات الكامل يظل في `server/private/records-data.json`؛ ويجب تشغيل خادم Node الآمن وعدم استخدام خادم ملفات ثابتة على جذر المشروع.

## 8. قرار المرحلة التالية

المرحلة 09 جاهزة **لمراجعة المالك وقبول التسليم**. قبل أي نشر، يلزم تعيين/إجراء مراجعة متخصصة لكل مجال، ثم نقل كل سجل على حدة عبر دورة المراجعة المعتمدة. المرحلة التالية على الخارطة هي المرحلة 10 (البحث والعلاقات والمساعد المعرفي)، لكن لا يبدأ تنفيذها قبل اعتماد هذه المرحلة صراحةً.
