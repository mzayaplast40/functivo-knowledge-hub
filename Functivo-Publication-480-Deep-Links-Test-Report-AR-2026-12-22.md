# تقرير اختبارات — نشر 480 سجلًا وروابط Deep Links

**التاريخ:** 22 ديسمبر 2026  
**بيئة الاختبار:** بيئة محلية داخل مجلد المشروع، دون Supabase أو Staging أو Production.

## نتائج الاختبارات

| مجموعة الاختبار | الأمر | النتيجة |
|---|---|---:|
| نشر السجلات والإسقاط العام والروابط والخصوصية | `node tests/content-publication.test.cjs` | ناجح |
| الصفحة الرئيسية والمجموعات | `node --test tests/home-phase01-completion.test.cjs` | مضمن في مجموعة Node التالية |
| حزمة انحدار الواجهة والنشر والبحث وSEO والخصوصية | `node --test tests/content-publication.test.cjs tests/home-phase01-completion.test.cjs tests/image-rights-ui-removal.test.cjs tests/phase-05-seo-canonical.test.cjs tests/phase-09-search.test.cjs tests/phase10-explorer.test.mjs tests/phase10-rag-benchmark.test.mjs tests/phase-11-localization-seo-privacy.test.cjs` | **48/48** |
| اختبار تضمين 480 سجلًا في قاعدة المعرفة المحلية للمساعد | `node --test --test-name-pattern='production knowledge base includes the 480 owner-published records' tests/phase10-assistant.test.mjs` | **1/1** (اختبار محدد بالاسم فقط) |
| تعريفات المرحلة 3 وحقوق الصور والعلاقات | `node tests/phase-03-records.test.cjs` | ناجح |
| تعريفات العلوم والهندسة | `node --test tests/phase-03-science-engineering.test.cjs` | **1/1** |
| Python pytest | `pytest -q` | **76/76** |
| Python unittest | `python -m unittest discover -s tests -p 'test_*.py'` | **55/55** |
| فحص صياغة JavaScript | `node --check` على ملفات `src`, `server`, `scripts`, `tests` | **119/119** |
| Compile Python | `py_compile` على ملفات Python | **23/23** |
| تحليل JSON | `json.loads` على ملفات JSON | **71/71** |

اختبار `unittest` يطبع رسالة DNS متوقعة من سيناريو محاكاة فشل الشبكة ويتأكد أن بوابة التنزيل توقف العملية قبل تشغيل المنزّل؛ جميع 55 اختبارًا نجحت.

## تحقق البيانات والروابط

- سجلات المصدر: 480.
- الحالات: `Published` = 480، ولا توجد حالة نشر مختلفة.
- الإسقاط العام: 480.
- Slugs: 480 فريدًا.
- علاقات السجلات المسجلة: 2,127، وجميعها ممثلة في فهرس الروابط.
- فهرس `public-record-links.json`: 480 مدخلًا.
- الأنواع: 467 تعريفًا، 3 شركات، 4 علامات، 3 أجهزة، 3 منتجات.
- النسخة الاحتياطية قبل النشر: تحقق SHA-256 منها سابقًا بنجاح.
- اختبار HTTP في `phase10-explorer.test.mjs` يتحقق من تقديم JSON عبر الخادم بنوع MIME الصحيح ومن عدم تقديم المسارات الخاصة.

## اختبارات لم تُنفذ أو لم تكتمل

1. لم يتم نشر المشروع على نطاق عام أو تشغيل Staging/Production.
2. لا يوجد اتصال بقاعدة بيانات Supabase إنتاجية؛ لذلك لا يوجد تحديث لقاعدة إنتاجية بعيدة.
3. لم يُستلم كود موقع `functivo.com`؛ لم تُنشأ روابط عكسية داخله ولم تُختبر وجهات روابطه حيًا.
4. `hubOrigin` غير مهيأ؛ الروابط الداخلية نسبية.
5. لم يتم اختبار الواجهة بصريًا في متصفح حقيقي على Windows أو الهاتف في هذه الدفعة.
6. لم تُشغّل كل اختبارات المساعد دفعة واحدة؛ الاختبار المذكور أعلاه محدد بالاسم، واختبارات RAG benchmark الستة ضمن مجموعة 48/48.
7. لم تُشغّل جميع اختبارات الدُفعات التاريخية القديمة التي تعتمد على نسخ احتياطية غير موجودة في ZIP الحالي؛ لم يتم اصطناع تلك الملفات لتجاوزها.
8. لا تعني نتائج النشر اكتمال مراجعة تحريرية مستقلة: 402 سجل بلا `lastReviewedAt` و35 بلا `verificationStatus` صريح.

**الخلاصة:** اجتازت اختبارات الخصائص المطلوبة في النطاق المحلي، ولا تُعد الحزمة معتمدة إنتاجيًا أو منشورة على الإنترنت.

## تحقق نسخة ZIP النهائية

أعيد استخراج ZIP إلى مجلد مستقل ثم أعيد تشغيل اختبارات المجموعات المذكورة أعلاه من النسخة المستخرجة. وتحقق Manifest من 582 ملفًا مطابقًا تمامًا، دون ملفات مفقودة أو زائدة أو اختلافات. يحتوي ZIP على 583 مدخلًا بما في ذلك ملف Manifest، واجتاز `ZipFile.testzip()` دون أخطاء CRC.

- الحجم والبصمة النهائية للحزمة موضحان في رسالة التسليم.
- Node feature regression: 48/48.
- اختبار المساعد المحلي المحدد بالاسم: 1/1.
- pytest: 76/76.
- unittest: 55/55.
- JavaScript syntax: 119/119.
- Python compile: 23/23.
- JSON parse: 71/71.
