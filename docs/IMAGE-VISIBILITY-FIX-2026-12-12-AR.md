# إصلاح ظهور صور دليل المحتوى المعرفي — Functivo

**التاريخ:** 12 ديسمبر 2026  
**الحالة:** إصلاح مسارات العرض والتشغيل التلقائي جاهز؛ تنزيل الملفات الثنائية لم يُنفّذ داخل بيئة إعداد الحزمة بسبب تعذّر الاتصال الخارجي.

## 1. المشكلة التي تم التحقق منها

- مجلدا `assets/knowledge-images/` و`assets/knowledge-image-thumbs/` لم يكونا يحتويان ملفات JPEG فعلية في الحزمة السابقة.
- بيانات السجلات كانت تحتوي مسارات محلية متوقعة، لكن أداة المزامنة لم تكن تُشغّل تلقائيًا من ملف تشغيل الموقع العادي.
- بعض روابط Wikimedia المباشرة القديمة كانت تعتمد على مسارات رفع ثابتة غير صحيحة بعد تحديث اختيار ملفات المصدر.
- كان من الصعب على الزائر تمييز حالة التحميل المحلية عن فشل المصدر الخارجي.

## 2. ما تغير في هذه النسخة

1. استبدلت روابط `upload.wikimedia.org` ذات مسارات hash الثابتة بروابط `Special:Redirect/file/` على Wikimedia Commons. يتم حل الصورة من اسم الملف بدل افتراض مسار hash قديم. تدعم Wikimedia مسارات إعادة التوجيه وطلبات أحجام مشتقة؛ كما أن واجهة Imageinfo الرسمية تعيد رابط الملف ومعلومات الأبعاد وMIME والبيانات الوصفية، وتدعم `iiurlwidth` و`iiurlheight` لإنشاء صور مصغّرة. راجع [MediaWiki API:Imageinfo](https://www.mediawiki.org/wiki/API:Imageinfo/en).
2. أضفت `scripts/sync_knowledge_images.py`، ويستعلم من MediaWiki Action API بالاسم الدقيق لملف Commons، ثم يتحقق من أن الملف ما زال موجودًا، وأن الترخيص الحالي CC0 1.0، وأن MIME هو JPEG، وأن أبعاد المصدر تطابق السجل، وأن المضيف النهائي موثوق.
3. ينزّل السكربت مشتق عرض 4K+ ومشتق بطاقة 1280px، ثم يقرأ أبعاد JPEG الفعلية من الملف المنزّل. لا يقبل التكبير الاصطناعي أو اختلاف الدقة أو مسارات الحفظ خارج المشروع.
4. تُكتب الملفات إلى `.part` ثم تُنقل ذريًا إلى وجهتها بعد نجاح التحقق، لتجنب ترك ملف صورة جزئي على الموقع.
5. يضيف `start-windows.bat` مزامنة الصور تلقائيًا قبل فتح الموقع. وتُطبق الخطوة نفسها على `start-windows-assistant.bat` و`start-assistant.sh`.
6. أداة التشغيل تشغّل المزامنة عبر Python 3.10+، ثم تواصل تشغيل الموقع إذا تعذّر التنزيل مع طباعة تحذير واضح.
7. أضفت حالة مرئية لتحميل الصور: محلي، من المصدر الخارجي، أو غير متاح. إذا فشل المحلي ينتقل المتصفح إلى مصدر Commons، وإذا فشل المصدران تظهر رسالة واضحة بدل إطار صورة مكسور.
8. تم الاحتفاظ بروابط المصدر الفردية وبيانات المصور والترخيص والتاريخ. صُحح ملف صورة AMD إلى صورة die-shot التي يذكر عنوانها صراحةً Ryzen 5 9600X، بدل الملف السابق ذي المسار القديم.

## 3. الصور التي يغطيها مسار المزامنة

يوجد 9 سجلات صور معتمدة حاليًا. هذه صور لأمثلة محددة وليست ادعاء بأنها تمثل أحدث طراز في كل فئة:

| السجل | الملف الدقيق | الدقة الأصلية المسجلة | الترخيص |
|---|---|---:|---|
| JavaScript / مساحة عمل | Desk setup dc.jpg | 4000×3000 | CC0 1.0 |
| حاسوب VIT P2400 | Laptop VIT P2400 01.jpg | 4160×3120 | CC0 1.0 |
| شريحة Ryzen 5 9600X | ملف DSCx14 الخاص بـ Ryzen 5 9600X | 7849×6737 | CC0 1.0 |
| Apple Park | Apple Park aerial view, June 2024 | 8064×6048 | CC0 1.0 |
| مكتب Bill Hewlett | Bill Hewlett's office.jpg | 4080×3060 | CC0 1.0 |
| Canon EOS R1 | Canon EOS R1 12 apr 2025g.jpg | 2753×4185 | CC0 1.0 |
| iPhone 17 | Black iPhone 17.jpg | 4160×6240 | CC0 1.0 |
| HP Laptop 15s-eq1319ur | ملف HP Laptop 15s-eq1319ur | 4080×3072 | CC0 1.0 |
| Canon EOS R5 Mark II | Canon EOS R5 Mark II (front, no body cap).jpg | 5496×4121 | CC0 1.0 |

مصادر الملفات الفردية:

- [Desk setup dc](https://commons.wikimedia.org/wiki/File:Desk_setup_dc.jpg)
- [Laptop VIT P2400](https://commons.wikimedia.org/wiki/File:Laptop_VIT_P2400_01.jpg)
- [AMD Ryzen 5 9600X DSCx14](https://commons.wikimedia.org/wiki/File:AMD@4nmCCD(6nmIOD)@Zen5@Granite_Ridge@Ryzen_5_9600X@100-000001405_BY_2429SUY_9AEQ579S40073_DSCx14_CCD_poly@5xExt.jpg)
- [Apple Park](https://commons.wikimedia.org/wiki/File:Apple_Park_aerial_view,_June_2024.jpg)
- [Bill Hewlett's office](https://commons.wikimedia.org/wiki/File:Bill_Hewlett%27s_office.jpg)
- [Canon EOS R1](https://commons.wikimedia.org/wiki/File:Canon_EOS_R1_12_apr_2025g.jpg)
- [Black iPhone 17](https://commons.wikimedia.org/wiki/File:Black_iPhone_17.jpg)
- [HP Laptop 15s-eq1319ur](https://commons.wikimedia.org/wiki/File:15.6%22_%D0%9D%D0%BE%D1%83%D1%82%D0%B1%D1%83%D0%BA_HP_Laptop_15s-eq1319ur_%D1%87%D1%91%D1%80%D0%BD%D1%8B%D0%B9.jpg)
- [Canon EOS R5 Mark II](https://commons.wikimedia.org/wiki/File:Canon_EOS_R5_Mark_II_(front,_no_body_cap).jpg)

توثيق الأبعاد والترخيص لهذه الملفات مستند إلى صفحات الملفات نفسها؛ على سبيل المثال تظهر صفحة صورة Ryzen 5 9600X أبعاد الأصل 7849×6737، وتظهر صفحة iPhone 17 أبعاد الأصل 4160×6240، وتظهر صفحة Canon R5 Mark II أبعاد الأصل 5496×4121. [Ryzen 5 9600X](https://commons.wikimedia.org/wiki/File:AMD@4nmCCD(6nmIOD)@Zen5@Granite_Ridge@Ryzen_5_9600X@100-000001405_BY_2429SUY_9AEQ579S40073_DSCx14_CCD_poly@5xExt.jpg) · [iPhone 17](https://commons.wikimedia.org/wiki/File:Black_iPhone_17.jpg) · [Canon R5 Mark II](https://commons.wikimedia.org/wiki/File:Canon_EOS_R5_Mark_II_(front,_no_body_cap).jpg).

## 4. خمس صور لم تُعتمد بعد

لم أستبدل هذه السجلات بصور قريبة أو بصور غير موثّقة الترخيص:

1. HP LaserJet (الصورة العامة للعائلة).
2. MacBook Pro 14-inch M4 (2024).
3. HP LaserJet Pro MFP 4103fdw (2Z629A).
4. Apple M4 chip.
5. HP LaserJet Pro 4000 Series.

السبب: لا يوجد في الأدلة التي راجعتها ملف فوتوغرافي يطابق الطراز بدقة 4K+ مع حق إعادة استخدام مناسب ومثبت. تظل روابط صفحات الشركات الرسمية ظاهرة داخل ملفات السجلات، وتظل حالة الصورة معلّقة بوضوح.

## 5. ما هو موجود فعليًا داخل ملف ZIP؟

**مهم: لا يحتوي ملف ZIP المُعدّ في هذه البيئة على ملفات JPEG التسعة نفسها.** حاولت تنزيل الملفات، لكن بيئة البناء أعادت خطأ DNS عند الاتصال بمضيف Wikimedia. لذلك لن أدّعي أن الصور أصبحت مضمنة أو أنها ظهرت بالفعل على جهاز المستخدم.

الحزمة تحتوي على:

- بيانات السجلات ومراجع الصور المصححة.
- صفحة العرض التي تبدأ بالملف المحلي ثم تستخدم مصدر Commons كخيار احتياطي.
- أداة مزامنة تلقائية تتحقق من الترخيص والأبعاد والملف الفعلي.
- ربط أداة المزامنة بملفات التشغيل حتى تعمل تلقائيًا عند بدء الموقع على جهاز Windows متصل بالإنترنت.
- تقرير المزامنة بعد تشغيلها على الجهاز المستهدف في `assets/knowledge-image-sync-status.json`.

بعد تنزيل ناجح على الجهاز المستهدف، ستوجد ملفات JPEG في:

- `assets/knowledge-images/` لصور صفحات التفاصيل 4K+.
- `assets/knowledge-image-thumbs/` لصور بطاقات الدليل 1280px.

إذا فشل التنزيل، لا تنشئ الأداة ملفات نجاح وهمية. ستسجل الأخطاء وتطبع تحذيرًا، ويظل المصدر الخارجي بديلًا إذا كان اتصال المتصفح متاحًا.

## 6. تشغيل Windows

1. فك ضغط مجلد المشروع كاملًا.
2. ثبّت Python 3.10 أو أحدث.
3. اتصل بالإنترنت.
4. شغّل `start-windows.bat`.
5. ينتظر ملف التشغيل انتهاء المزامنة ثم يشغّل الموقع على `http://127.0.0.1:8080`.

يمكن تشغيل المزامنة يدويًا دون فتح الموقع عبر `sync-knowledge-images-windows.bat`.

قبل تنزيل الصور، يمكن فحص السجلات والمسارات محليًا دون شبكة:

```bash
python scripts/sync_knowledge_images.py --dry-run
```

ولإعادة تنزيل الصور بعد نجاح سابق:

```bash
python scripts/sync_knowledge_images.py --force
```

## 7. الاختبارات المنفذة في هذه البيئة

- التحقق من بنية 14 سجلًا: 9 صور و5 مراجع صور معلّقة.
- التحقق من أسماء ملفات Commons وروابط التحويل وأحجام 3840 و1280 المطلوبة.
- التحقق من أن جميع وجهات الحفظ داخل المشروع.
- `--dry-run` على الأداة Python والـ Node wrapper.
- اختبارات وحدة بمحاكاة API تتحقق من قبول CC0 ورفض الترخيص المتغير ورفض اختلاف الدقة ورفض مشتق دون 4K.
- فحوص صياغة JavaScript.

**غير منفذ:** تنزيل JPEG الفعلي وفحص ملفاته على هذه البيئة، لأن اتصال DNS الخارجي غير متاح. هذا يجب أن يُثبت بعد تشغيل `start-windows.bat` على الجهاز المتصل بالإنترنت عبر `assets/knowledge-image-sync-status.json`.
