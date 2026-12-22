# تقرير اختبارات — Phase 14-A

**التاريخ:** 22 ديسمبر 2026  
**البيئة:** Linux container، Python 3.13.5، Pillow 12.3.0، Node.js (نسخة الحزمة).  
**التركيز:** بوابة مزامنة الصور والخصوصية والتحقق من المشتقات المتجاوبة.

## الاختبارات المنفذة

| الأمر | النتيجة |
|---|---:|
| `python -m unittest tests.test_phase14a_image_pipeline -v` | 8/8 PASS |
| `python -m unittest tests.test_knowledge_image_sync -v` | 22/22 PASS |
| `python -m pytest -q` | 76/76 PASS |
| `python -m unittest discover -s tests -p 'test*.py' -v` | 55/55 PASS |
| `node --test tests/image-rights-quarantine.test.mjs tests/image-rights-ui-removal.test.cjs tests/phase13-deployment-readiness.test.cjs tests/phase14-maintenance-audit.test.mjs tests/knowledge-image-refresh.test.cjs` | 21/21 PASS |
| `node --check src/pages.js` | PASS |
| `python -m py_compile scripts/phase14a_image_pipeline.py scripts/sync_knowledge_images.py scripts/build-responsive-images.py tests/test_phase14a_image_pipeline.py tests/test_knowledge_image_sync.py` | PASS |
| `python scripts/phase14a_image_pipeline.py --preflight-only` | BLOCKED عند DNS؛ لا كتابة صور أو تعديل سجل الحالة |
| `python scripts/sync_knowledge_images.py --dry-run` | 12 موضعًا، 10 ملفات فريدة، صورة طلاب محجوبة مستبعدة؛ دون شبكة/كتابة |
| `python scripts/build-responsive-images.py --dry-run` | 0 مصدر محلي مؤهل؛ دون كتابة |

## تحقق الحزمة بعد فك الضغط

- أُنشئت نسخة ZIP مستقلة وفُك ضغطها إلى مجلد تحقق جديد.
- `ZipFile.testzip()`: لا توجد أخطاء CRC، وإجمالي العناصر 574.
- SHA-256 Manifest: **573/573** متطابقة.
- `.env.example` موجود و`.env` الحقيقي غير موجود.
- أُعيد تشغيل مجموعات pytest وunittest وNode وفحوص الصياغة من المجلد المستخرج نفسه.

## ما تغطيه الاختبارات الثمانية الجديدة

1. خطة الصور: 11 استخدامًا أساسيًا + 1 سياقي + 10 ملفات فريدة.
2. استبعاد صورة الطلاب المحجوبة من الخطة.
3. منع المسارات الخاصة ومسارات الحجر واجتياز جذر المشروع.
4. كشف فشل DNS لكل من Commons ومضيف الصور.
5. إثبات أن فشل DNS يوقف المنزّل ويحافظ على سجل المزامنة التاريخي.
6. التحقق من تنسيق WebP والأبعاد ونسبة العرض وعدم التكبير.
7. رفض مشتق WebP المكبّر فوق أبعاد المصدر.
8. التحقق من ملفات JPEG المحلية فعليًا ومطابقة الأبعاد والحجم وSHA-256 وخطة الحقوق، ورفض أي صورة محجوبة داخل سجل المزامنة.

كما أُضيف اختبار مزامنة انحداري إضافي يثبت أن السجلين اللذين يشتركان في الملف والمسارين المحليين نفسيهما ينفذان تنزيلًا واحدًا فقط، وأن السجل الثاني يعيد استخدام الأصل المتحقق منه (`shared-asset-reused`).

## نتيجة الاتصال والمزامنة

- تعذر حل `commons.wikimedia.org` و`upload.wikimedia.org` في الحاوية (`Temporary failure in name resolution`).
- فشل الوصول المباشر عبر `curl` و`container.download`.
- لم تُنفذ مزامنة فعلية، ولم يتم تعديل الملف التاريخي `assets/knowledge-image-sync-status.json`.
- لا توجد ملفات صور عامة جديدة من الدفعة، ولا مشتقات WebP عامة جديدة؛ لذلك اختبار الصورة الثنائية بعد التنزيل ما زال غير منفذ.
- فحص DNS الفعلي أعاد `Temporary failure in name resolution` لكلا المضيفين. خرج المسار 2 بوصفه حالة منع متوقعة، مع بقاء بصمة `assets/knowledge-image-sync-status.json` كما هي قبل التشغيل وبعده.

## حد التحقق

اجتياز اختبارات pipeline بمحاكاة محلية يثبت منطق التحقق والحجب، ولا يثبت أن ملفات Commons نُقلت إلى المشروع. يلزم تشغيل المسار على Windows متصل بالإنترنت، ثم تنفيذ اختبارات الانحدار والصور على الناتج الفعلي.


## تحديث اختبارات تصحيح أبعاد Apple ومشاركة Canon

أُضيفت اختبارات انحدار للتحقق من طلب مشتق Apple بحد 5,760 بكسل واستقبال الأبعاد 3,840×5,760، وللتأكد من مشاركة صورة Canon نفسها بين سجلات الشركة والعلامة والجهاز دون تنزيل مكرر. كما تم تحديث العدد المتوقع إلى 9 ملفات مصدر فريدة.

**تنبيه:** نجاح اختبارات المنطق لا يحل محل وجود ملفات WebP العامة وبيانها الفعلي؛ تبقى نتيجة Phase 14-A النهائية معلقة حتى التحقق من الأصول الثنائية المفقودة ونجاح مسار Pipeline كاملًا.


---

# إعادة الاختبار بعد الإغلاق النهائي — 22 ديسمبر 2026

| مجموعة الاختبار | النتيجة |
|---|---:|
| `python -m pytest -q` | 80/80 PASS |
| اختبارات Phase 14-A ومزامنة الصور المستهدفة | 34/34 PASS |
| اكتشاف اختبارات Python | 59/59 PASS |
| اختبارات Node للحقوق والواجهة والجاهزية والصيانة | 21/21 PASS |
| `node --check src/pages.js` و`src/image-variants.js` | PASS |
| `python -m py_compile` للملفات المعدلة | PASS |

أضيفت تغطية لاختبار مشاركة صورة Apple Inc.، والتحقق من بوابة Cache المحلية، ورفض Cache المصدر المنتهي. كما تحققت اختبارات Node من 16 مصدرًا في Manifest و72 ملف WebP عام فعليًا ومن عدم تضمين أي مسار حجر.
