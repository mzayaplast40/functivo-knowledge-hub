# سجل مصادر الصور الحديثة — Functivo Knowledge Hub

**تاريخ فحص المصادر:** 14 ديسمبر 2026  
**الغرض:** سجل تشغيلي للصور الفوتوغرافية الحديثة، الأصلية، 4K+، مع دليل حق إعادة الاستخدام.

## تحديث 12 ديسمبر 2026 — النتائج الفعلية

تم تحديث 8 سجلات صور قديمة، مع الاحتفاظ بصورة Apple Park الحديثة، فأصبح الدليل يحتوي على 9 صور رئيسية CC0 موثقة. وفي 13 ديسمبر أضيفت صورتان فوتوغرافيتان سياقيتان CC0 بدقة أصلية 4K+ إلى معرضي MacBook Pro M4 وشريحة Apple M4؛ وهذه روابط ملفات فردية، وليست نتائج بحث عامة:

| السجل | الملف على Wikimedia Commons | تاريخ الصورة | الأصل | الحق |
|---|---|---|---:|---|
| JavaScript | [Desk setup dc.jpg](https://commons.wikimedia.org/wiki/File:Desk_setup_dc.jpg) | 2026-09-19 | 4000×3000 | CC0 1.0 |
| نظام التشغيل | [Laptop VIT P2400 01.jpg](https://commons.wikimedia.org/wiki/File:Laptop_VIT_P2400_01.jpg) | 2026-08-11 | 4160×3120 | CC0 1.0 |
| CPU | [AMD Ryzen 5 9600X die-shot](https://commons.wikimedia.org/wiki/File:AMD@4nmCCD(6nmIOD)@Zen5@Granite_Ridge@Ryzen_5_9600X@100-000001405_BY_2429SUY_9AEQ579S40073_DSCx14_CCD_poly@5xExt.jpg) | 2024-10-06 | 7849×6737 | CC0 1.0 |
| Apple Inc. | [Apple Park aerial view](https://commons.wikimedia.org/wiki/File:Apple_Park_aerial_view,_June_2024.jpg) | 2024-06-24 | 8064×6048 | CC0 1.0 |
| HP Inc. | [Bill Hewlett's office](https://commons.wikimedia.org/wiki/File:Bill_Hewlett%27s_office.jpg) | 2025-07-12 | 4080×3060 | CC0 1.0 |
| Canon Inc. | [Canon EOS R1](https://commons.wikimedia.org/wiki/File:Canon_EOS_R1_12_apr_2025g.jpg) | 2025-04-12 | 2753×4185 | CC0 1.0 |
| علامة Apple | [Black iPhone 17](https://commons.wikimedia.org/wiki/File:Black_iPhone_17.jpg) | 2025-09-19 | 4160×6240 | CC0 1.0 |
| علامة HP | [HP Laptop 15s-eq1319ur](https://commons.wikimedia.org/wiki/File:15.6%22_%D0%9D%D0%BE%D1%83%D1%82%D0%B1%D1%83%D0%BA_HP_Laptop_15s-eq1319ur_%D1%87%D1%91%D1%80%D0%BD%D1%8B%D0%B9.jpg) | 2025-12-26 | 4080×3072 | CC0 1.0 |
| علامة Canon | [Canon EOS R5 Mark II](https://commons.wikimedia.org/wiki/File:Canon_EOS_R5_Mark_II_(front,_no_body_cap).jpg) | 2024-09-19 | 5496×4121 | CC0 1.0 |

### صورتان سياقيتان أضيفتا إلى المعرض — 13 ديسمبر 2026

| السجل | ملف Commons | التاريخ | الأصل | الترخيص | ملاحظة الاستخدام |
|---|---|---|---:|---|---|
| MacBook Pro 14-inch M4 | [Students using a computer laptop.jpg](https://commons.wikimedia.org/wiki/File:Students_using_a_computer_laptop.jpg) | 2024-06-13 | 6036×4020 | CC0 1.0 | صورة استخدام لحاسوب محمول، وليست صورة جهاز MacBook M4. |
| Apple M4 chip | [Micro-chips wafer.jpg](https://commons.wikimedia.org/wiki/File:Micro-chips_wafer.jpg) | 2026-07-25 (EXIF) | 4000×3000 | CC0 1.0 | صورة رقاقة أشباه موصلات عامة، وليست قالب Apple M4. |

### صور لا تزال معلقة

تظل خمسة مواضع دون استيفاء معيار الصورة الرئيسي المركب (مطابقة الموديل/العائلة، دقة أصلية 4K+، وحق إعادة استخدام مثبت): HP LaserJet؛ MacBook Pro 14-inch M4؛ HP LaserJet Pro MFP 4103fdw؛ Apple M4 chip؛ HP LaserJet Pro 4000 Series. بالنسبة إلى 4103fdw أصبحت صورة HP المطابقة ظاهرة عبر رابط مباشر إلى خادم صور HP الرسمي، لكن أبعادها الأصلية وتاريخ التقاطها وترخيص إعادة نشرها لم تثبت؛ لذا لا تُحسب صورة مرخصة محليًا أو 4K+.

### الحزمة المحلية — توضيح حالة التنفيذ

ملفات JPEG الثنائية للإحدى عشرة صورة ليست موجودة داخل ZIP الذي جرى إعداده في بيئة البناء؛ الاتصال بـWikimedia تعذر بسبب فشل DNS. أصبحت ملفات التشغيل تشغّل `scripts/sync_knowledge_images.py` تلقائيًا على Windows متصل بالإنترنت مع Python 3.10+. تتحقق الأداة من كل ملف بالاسم عبر MediaWiki Imageinfo API، ثم من CC0 وMIME والأبعاد الفعلية قبل الكتابة. لا يُعلن نجاح تنزيل الصور إلا بعد التحقق من `assets/knowledge-image-sync-status.json`. أمر `--dry-run` يتحقق من manifest المحلي فقط ولا ينزل صورًا.


## تحديث 14 ديسمبر 2026 — HP LaserJet Pro MFP 4103fdw (2Z629A)

تم العثور على صفحة المنتج والصورة المطابقة لاسم الطراز ورقم المنتج في HP Store Türkiye، وهو متجر HP الإلكتروني الرسمي في تركيا، وتذكر صفحة «من نحن» أنه يُدار بواسطة HP Official Partner: TUNGSTEN TEKNOLOJİ SANAYİ VE TİCARET A.Ş.

- صفحة HP الرسمية للموديل: [HP LaserJet Pro MFP 4103fdw (2Z629A)](https://www.hp.com/ng-en/products/printers/product-details/38348002).
- صورة المنتج على مكتبة صور HP الرسمية: [HP Widen — صورة 4103fdw](https://hp.widen.net/content/l7e1xzuwrh/png/l7e1xzuwrh.png?color=ffffff00&dpi=72&h=600&w=800).
- ورقة بيانات HP الرسمية: [2Z629A PDF](https://pcb.inc.hp.com/dc/api/productsheet/ww-en/38348002/pdf/2Z629A.pdf).
- مرجع إضافي من متجر HP الرسمي الشريك: [HP Store Türkiye — 4103fdw / 2Z629A](https://www.hpstore.com.tr/hp-laserjet-pro-mfp-4103fdw-cift-tarafli-baski-fotokopi-tarama-wi-fi-lazer-yazici-beyaz-2z629a).
- تم تفعيل الصورة المباشرة من خادم HP في بطاقة الجهاز وصفحته. رابط العرض يطلب نسخة 800×600، لكن أبعاد الملف الأصلي وتاريخ التقاطه لم يتم التحقق منهما.
- لا يوجد نص ترخيص مستقل لإعادة الاستضافة أو إعادة النشر؛ لذلك تُعرض كـHotlink من خادم HP ولا تُنسخ إلى ZIP أو خادم Functivo. يجب تأكيد الحقوق قبل التنزيل أو إعادة الاستضافة أو الاستخدام الإعلاني.
- أُزيل الرسم التوضيحي المولّد السابق من سجل 4103fdw؛ لا يعرض هذا السجل صورة عامة أو موديلًا بديلًا.

أعلنت HP بتاريخ 9 ديسمبر 2026 عن سلسلة LaserJet Enterprise MFP X700، التي تضم X728 وColor X778؛ وهذان موديلان مختلفان عن 4103fdw ولا يجوز استخدام صورتهما بدلًا منه. [إعلان HP الرسمي](https://www.hp.com/us-en/newsroom/press-releases/2026/hp-brings-ai-to-document-work-and-simplifies-enterprise-printer-management.html).

التفاصيل التنفيذية والملفات والأبعاد ونتائج الاختبار في `docs/phase12/HP-LASERJET-IMAGE-UPDATE-2026-12-14-AR.md`.

---

## ترتيب البحث

1. **صورة الموديل الحديث:** غرفة الأخبار/Press Kit لدى الشركة المصنعة للعثور على صورة صحيحة ومؤرخة. لا تُستخدم إلا إذا كان ترخيص الصورة أو الإذن المكتوب يسمح بنشرها على موقع Functivo، وبالاستخدام التجاري/الإعلاني إذا انطبق.
2. **صورة CC0/ملك عام:** Wikimedia Commons وSmithsonian Open Access وThe Met Open Access وNASA (ضمن إرشادات الاستخدام) ومجموعات Library of Congress التي تظهر لها حالة حقوق واضحة.
3. **صورة سياقية مرخصة:** Pexels أو Unsplash وفق الرخصة الفردية/الخاصة بالمنصة، عندما لا تدّعي الصورة تمثيل موديل أو منتج بعينه.
4. **إذن مباشر:** التواصل مع المصور أو صاحب الحقوق والحصول على إذن مكتوب يحدد الصفحة والاستخدام والمنطقة والمدة والتعديلات والنشر التجاري المطلوب.

## المصادر وقرار استخدامها

| المصدر | أفضل استخدام | حالة الحقوق | قرار Functivo |
|---|---|---|---|
| Wikimedia Commons | صور موضوعات متنوعة وأجهزة تاريخية | تختلف حسب الملف | مقبول بعد فحص صفحة كل ملف والأبعاد والقيود |
| Openverse | اكتشاف ملفات CC وPublic Domain | محرك بحث لا يضمن صحة بيانات الترخيص | للاكتشاف فقط؛ لا يُعتمد كدليل نهائي |
| Smithsonian Open Access | صور ومقتنيات علمية وثقافية ومتحفية | CC0 للعناصر المعلمة بذلك | مقبول للعناصر التي تحمل علامة CC0 فقط |
| The Met Open Access | أعمال ومقتنيات تاريخية وفنية | CC0 للعناصر المعلّمة Open Access | مقبول للعناصر الموسومة فقط؛ ليس مصدر أجهزة حديثة |
| NASA Media | علوم وفضاء ومهمات | معظم محتوى NASA وفق إرشاداتها، مع استثناءات طرف ثالث وشعارات وأشخاص | قبول مشروط بمراجعة عنصر الصورة وتعليمات الاستخدام |
| Library of Congress | أرشيف وصور تاريخية ووثائق | تختلف حسب العنصر؛ المكتبة لا تملك حقوق كل ما في مجموعاتها | قبول فقط عند وجود بيان حقوق واضح وبعد التحقق المستقل |
| Pexels | صور سياقية حديثة | Pexels License؛ بعض العناصر قد تكون CC0 إذا وُسمت كذلك | مقبول وفق الرخصة والقيود، وليس على أنه CC0 تلقائيًا |
| Unsplash | صور سياقية فوتوغرافية | ترخيص Unsplash هو إذن استخدام وليس CC0 | مقبول وفق الشروط مع مراجعة العلامات وحقوق الأشخاص/الملكية |
| Dell Press Kits / Media Library | صور Dell الحديثة والمواد الصحفية | مخصصة للتغطية الإعلامية؛ راجع حقوق كل ملف | مصدر للعثور على الصور، والنشر مشروط بإذن يغطي موقع Functivo |
| Intel Newsroom | صور Intel والمعالجات والمنتجات الحديثة | أصول الوسائط مجانية للتحرير الإعلامي ومقيدة لغير ذلك | يتطلب إذنًا مكتوبًا للاستخدام خارج النطاق التحريري |
| Apple Rights & Permissions | صور Apple والمواد المحمية | لا تفترض أن صور المتجر أو غرفة الأخبار حرة | اطلب إذنًا مناسبًا/استخدم Kit مصرحًا به؛ لا تنسخ الصور من موقع Apple |
| HP / Canon / Samsung / Microsoft / NVIDIA | صور أحدث المنتجات والموديلات | بحسب شروط كل ملف/مكتبة | لا نشر قبل دليل إذن واضح يغطي موقعًا ممولًا عند الاقتضاء |

## تعليمات خاصة بالمصادر

- صفحة نتائج Google أو Openverse أو أي بحث ليست دليل ترخيص.
- وجود الصورة في Wikimedia Commons لا يغني عن قراءة خانة الترخيص في صفحة الملف الفردية.
- لا تساوِ بين Pexels/Unsplash وبين CC0؛ كلاهما يقدم شروط استخدام تمنح أذونات ضمن حدود محددة.
- لا تساوِ بين «Press Kit» و«ملكية عامة». قد يكون الإذن مقصورًا على الصحافة أو التغطية الإخبارية.
- لا تضع صورًا على أنها أحدث إصدار لمجرد أن الصفحة الرسمية حديثة؛ افحص اسم الموديل وتاريخ الصورة.
- احتفظ بنسخة من نص الترخيص أو الإذن وقت الاعتماد، ولا تكتفِ برابط خارجي قابل للتغيير.

## روابط المصادر الرسمية

- https://commons.wikimedia.org/wiki/Commons:Licensing
- https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en
- https://docs.openverse.org/api/reference/made_with_ov.html
- https://www.si.edu/openaccess/faq
- https://www.metmuseum.org/policies/image-resources
- https://www.nasa.gov/nasa-brand-center/images-and-media/
- https://ask.loc.gov/faq/305466
- https://www.pexels.com/license/
- https://www.pexels.com/terms-of-service/
- https://unsplash.com/license
- https://help.unsplash.com/en/articles/2612329-releases-and-trademarks
- https://www.dell.com/en-us/newsroom/press-kits
- https://www.intel.com/content/www/us/en/newsroom/press-hub.html
- https://www.apple.com/no/legal/intellectual-property/rightsandpermissions.html

**ملاحظة:** هذه القائمة لا تعني أن جميع الصور على كل منصة متاحة تلقائيًا. القبول النهائي يكون على مستوى ملف الصورة المحدد وبعد مراجعة الترخيص والحقوق الإضافية.


## تحديث التحقق من أحدث إصدارات 2026 — توضيح مهم للصور

راجعت إصدارات 2026 الرسمية بعد اختيار الصور، حتى لا تبدو صورة حديثة الالتقاط وكأنها تمثل أحدث موديل في السوق. تاريخ الصورة وحده لا يثبت أنها صورة أحدث جهاز. أضيفت الروابط التالية إلى سجل المعرفة، وأضيفت ملاحظات صريحة داخل السجلات المتأثرة:

| المجال | أحدث إصدار 2026 تم التحقق منه | حالة الصورة التي عُثر عليها | القرار في Functivo |
|---|---|---|---|
| Apple MacBook Pro | [14-inch MacBook Pro with M6 — إعلان Apple بتاريخ 27 أكتوبر 2026](https://www.apple.com/newsroom/2026/10/apple-introduces-the-new-14-inch-macbook-pro-with-m6/) | توجد صورة CC0 عالية الدقة لطراز [14-inch M5 (2025)](https://commons.wikimedia.org/wiki/File:MacBook_Pro_(14-inch,_M5,_Space_Black).jpg) وصورة [16-inch M4 Pro (2025)](https://commons.wikimedia.org/wiki/File:MacBook_Pro_(16-inch,_M4_Pro,_Silver).jpg)، لكنهما لا تطابقان سجل 14-inch M4 ولا تمثلان جيل M6 الحالي. لم يتم التحقق من صورة M6 مطابقة بحق CC0/إذن صريح. | بقي سجل 14-inch M4 موسومًا بوضوح كطراز 2024، وأضيف رابط M6 الرسمي. لا نستخدم صورة M5 أو 16-inch M4 Pro لتصوير M6 أو طراز M4 الأصغر. |
| Apple iPhone | [iPhone 18 Pro و18 Pro Max — إعلان Apple بتاريخ 9 سبتمبر 2026](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/) | صورة iPhone 18 Pro بدقة 5,712×3,213 متاحة على Commons، لكنها CC BY-SA 4.0؛ وهذا الترخيص غير مشمول حاليًا بقائمة القبول في سجل Functivo (CC0/ملك عام/إذن صريح). | لم تُستخدم الصورة. تبقى صورة iPhone 17 CC0 مع توضيح صريح أنها ليست أحدث إصدار. |
| Canon EOS | [EOS R8 Mark II — إعلان Canon بتاريخ 15 سبتمبر 2026](https://www.usa.canon.com/newsroom/2026/20260915-consumer) | عُثر على صورة CC0 مطابقة للموديل بدقة أصلية 3,281×2,305، وأخرى 3,577×2,953؛ كلتاهما دون حد 4K+ الأصلي المعتمد (ضلع ≥3,840px و≥8.29MP). | لم تُستخدم أي منهما. صور EOS R1 (2025) وEOS R5 Mark II (2024) تبقى مسماة بموديلاتها ولا تُعرض كأحدث كاميرات Canon. |
| AMD Ryzen | [Ryzen 9 9950X3D2 — إعلان AMD بتاريخ 22 أبريل 2026](https://newsroom.amd.com/news/amd-launches-ryzen-9-9950x3d2-dual-edition-processor/) | لم يتم التحقق من صورة die-shot مطابقة لهذا الموديل بدقة 4K+ مع CC0. | تبقى صورة Ryzen 5 9600X die-shot من 2024، مع ملاحظة أنها ليست صورة Ryzen 9 9950X3D2. |

**سبب عدم إدراج أحدث صور Apple/Canon:** ليس نقص حداثة الصورة فقط؛ بل مطابقة ترخيص/دقة/طراز. صورة iPhone 18 Pro المفتوحة بدقة كافية لكن ترخيصها share-alike لا يدخل في سياسة القبول الحالية، وصورة Canon EOS R8 Mark II حرة CC0 لكنها أصغر من الحد الأدنى الأصلي. لا تُرفع الدقة بالذكاء الاصطناعي أو بالاستيفاء لتمرير شرط 4K.

**المعنى العملي:** توجد 9 صور رئيسية + صورتان سياقيتان موثقتان بترخيص CC0 ضمن نافذة الصور المعتمدة وتحققان معيار الدقة الأصلية. الصور السياقية ليست صور المنتجات الدقيقة. تظل خمسة مواضع لصورة رئيسية مطابقة بترخيص ودقة 4K+ معلقة كما هو موضح في الجدول.
