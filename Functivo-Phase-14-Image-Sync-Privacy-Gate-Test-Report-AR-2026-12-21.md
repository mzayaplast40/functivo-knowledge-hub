# تقرير الاختبارات — بوابة خصوصية مزامنة الصور

**التاريخ:** 21 ديسمبر 2026  
**البيئة:** Linux container، Node.js 22.16.0، Python 3.13.5.

| الاختبار | الأمر | النتيجة |
|---|---|---:|
| حقوق الصور وواجهة الصور وPhase 13/14 | `node --test tests/image-rights-quarantine.test.mjs tests/image-rights-ui-removal.test.cjs tests/phase13-deployment-readiness.test.cjs tests/phase14-maintenance-audit.test.mjs` | 20/20 PASS |
| مزامن الصور | `python -m unittest tests.test_knowledge_image_sync -v` | 21/21 PASS |
| مجموعة Pytest كاملة | `python -m pytest -q` | 67/67 PASS |
| مجموعة Python Unittest | `python -m unittest discover -s tests -p 'test*.py'` | 46/46 PASS |
| مزامن الصور + الصور المتجاوبة | `python -m pytest tests/test_knowledge_image_sync.py tests/test_responsive_images.py -q` | 24/24 PASS |
| مزامن الصور دون شبكة/كتابة | `python scripts/sync_knowledge_images.py --dry-run` | 12 موضعًا، 10 ملفات فريدة، 1 محجوبة مستبعدة |
| مولّد الصور المتجاوبة دون كتابة | `python scripts/build-responsive-images.py --dry-run` | 0 مصدر محلي مؤهل؛ لا كتابة |
| فاحص Phase 14 | `node scripts/phase14-maintenance-audit.mjs --json --as-of=2026-12-21` | PASS؛ 10 أخطاء مزامنة و1 حجب حقوق |
| فاحص Phase 13 | `node scripts/check-phase13-deployment-readiness.cjs` | BLOCKED كما هو متوقع؛ لا نشر أو تنفيذ |

## اختبارات الانحدار المضافة

1. لا تُدرج صورة الطلاب في قائمة المزامنة حتى إذا أعيد ضبط `syncAsset=true` بالخطأ، ما دامت `publicDisplayAllowed=false`.
2. يفشل فحص الصورة الرئيسية إذا كان تصريح العرض العام غير موجود أو false.
3. يفشل الفحص إذا كانت حالة الحقوق مركبة وتحتوي تحفظًا على الرغم من ظهور كلمة CC0.
4. لا يكتب `--dry-run` أصولًا، ولا يغير سجل المزامنة.
5. يصنف Phase 14 سجل تنزيل قديم لصورة محجوبة الآن كـ`imageSyncWithheldByRightsGate`، لا كفشل مزامنة حالي.

## قيود

- فشل DNS: `curl -I https://commons.wikimedia.org/...` لم يتمكن من حل اسم المضيف في الحاوية (`curl: (6) Could not resolve host`). لذلك لم نشغل مزامنة فعلية.
- لم يتم اختبار تنزيل JPEG فعلي من Commons أو تحقق الترخيص عبر شبكة حية في هذه الدفعة؛ توجد اختبارات محاكاة محلية لبيانات API وسيناريوهات قبول/رفض الترخيص والأبعاد.
- لا تمثل النتائج اعتمادًا مرئيًا للواجهة أو اعتماد Production.
