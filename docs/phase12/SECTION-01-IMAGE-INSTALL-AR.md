# تقرير تركيب صور القسم الأول — دليل المحتوى المعرفي

**تاريخ التنفيذ:** 12 ديسمبر 2026  
**القسم:** دليل المحتوى المعرفي / Definitions & Encyclopedia  
**السجلات المرتبطة:** `javascript-language`, `operating-system`, `central-processing-unit`

## ما تم تركيبه

تم فك ملف `Functivo-Section-01-Image-Upload.rar` وقراءة الصور الأصلية من المجلدات الثلاثة، ثم ربط كل صورة بسجلها المحدد في بيانات الموسوعة. لم يتم تبديل الصور بين العناوين.

| العنوان | الشركة / الموديل | دقة الأصل الفعلية | نسخة البطاقة | طريقة العرض | الملاحظة |
|---|---|---:|---:|---|---|
| JavaScript | عام — مساحة عمل مطور | 4504×2524 (11.37 MP) | 1280×717 WebP | `cover` داخل إطار البطاقة، مع الحفاظ على الأصل في صفحة التفاصيل | صورة سياقية لمساحة تطوير؛ ليست إثباتًا أن الكود الظاهر JavaScript تحديدًا |
| Operating System | جهاز لابتوب عام؛ الشركة والإصدار غير واضحين | 736×736 (0.54 MP) | 640×640 WebP | `contain` للحفاظ على كامل الصورة | ليست 4K ولا تنسب إلى Windows أو macOS أو شركة بعينها |
| CPU | رسم توضيحي عام لوحدة معالجة | 736×736 (0.54 MP) | 640×640 WebP | `contain` للحفاظ على كامل الرسم | رسم توضيحي، وليس صورة مجهرية لقالب السيليكون ولا إثباتًا أنه AMD Ryzen 5 9600X |

## مسارات الملفات المحلية

### الصور الأصلية (لم تُعدّل)

- `assets/knowledge-images/user-provided/section-01-javascript-original.jpg`
- `assets/knowledge-images/user-provided/section-01-operating-system-original.jpg`
- `assets/knowledge-images/user-provided/section-01-cpu-illustration-original.jpg`

### صور البطاقات (WebP مشتقة، دون تكبير)

- `assets/knowledge-image-thumbs/user-provided/section-01-javascript-card.webp`
- `assets/knowledge-image-thumbs/user-provided/section-01-operating-system-card.webp`
- `assets/knowledge-image-thumbs/user-provided/section-01-cpu-illustration-card.webp`

## مواضع الربط داخل الموقع

1. صفحة السجل التفصيلية في `record.html` لكل سجل من السجلات الثلاثة.
2. بطاقات دليل المحتوى في `catalog.html?type=definition`.
3. معرض الصور المرجعي في `docs/knowledge-image-gallery.html`.

تستخدم صفحات السجلات الخاصية `userProvidedImage` باعتبارها الصورة المعروضة حاليًا، مع إبقاء بيانات الصور المرخصة السابقة في الخاصية `image` دون حذف أو استبدال. هذا يحفظ بيانات المصادر السابقة ويمنع أداة مزامنة صور CC0 من الكتابة فوق صور المالك.

## قواعد المقاسات والجودة

- احتُفظ بكل ملف JPEG أصلي دون تعديل.
- أُنشئت صور البطاقات بصيغة WebP وجودة 88 مع الحفاظ على نسبة الأبعاد.
- لم تُكبّر الصور الصغيرة صناعيًا؛ لذلك لا تحمل صور Operating System وCPU وصف 4K.
- تعرض صفحة التفاصيل أبعاد الملف الأصلي الفعلية.
- يستخدم CSS `object-fit: contain` لصورة اللابتوب والرسم التوضيحي حتى لا يُقص أي جزء من الصورة.
- لا تُستخدم نسخة البطاقة محل الأصل في صفحة التفاصيل.

## الحقوق والمصدر

الملفات الثلاثة واردة من ملف رفع صاحب المشروع. لم يتضمن ملف RAR مستندات ترخيص أو بيانات منشئ مستقلة؛ لذلك تسجل البيانات حالة الحقوق `owner-supplied-rights-unverified`. لا تصف الحزمة هذه الصور بأنها CC0 أو مرخصة تجاريًا. يجب تأكيد حق إعادة الاستخدام قبل النشر التجاري العام.

## الاختبارات المنفذة

- مجموعة Node: **74/74 ناجحة**.
- اختبار أبعاد الصور والملفات الثنائية وWebP وعدم التكبير: ناجح.
- اختبار مخطط مجتمع المرحلة 11: ناجح.
- اختبارات أداة مزامنة الصور القائمة: **14/14 ناجحة**.
- معاينة تخطيط الصور باستخدام Chromium وHTML/CSS مضمّن: سطح المكتب 1440px والهاتف 390px، دون تجاوز أفقي؛ وحُمّلت الصور الست (الأصول والبطاقات) بأبعادها الطبيعية.
- اختبار HTTP للخادم المحلي: صفحات السجلات الثلاثة وجميع الصور الست أعادت HTTP 200.

**حدود الاختبار:** تعذّر على متصفح الاختبار فتح مسارات localhost بسبب `ERR_BLOCKED_BY_ADMINISTRATOR`. لذلك لم يتم اعتماد اختبار التصفح الفعلي الكامل داخل مسارات الموقع على أنه ناجح. نتائج HTTP، وفحص الملفات، ومعاينة التخطيط المنفصلة موثقة كلٌ على حدة.

## الملفات المساندة

- `docs/phase12/section01-layout-desktop.png`
- `docs/phase12/section01-layout-mobile.png`
- `docs/phase12-section01-image-install.json`
- `tests/phase12-section01-images.test.cjs`
- `tests/phase12-section01-images.py`
- `tests/render_section01_preview.py`
