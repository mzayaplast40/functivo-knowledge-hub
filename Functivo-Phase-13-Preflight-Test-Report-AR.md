# تقرير اختبارات بوابة النشر — المرحلة 13

**التاريخ:** 21 ديسمبر 2026  
**بيئة الاختبار:** Linux container، Node.js v22.16.0، Python المتاح في بيئة التنفيذ.

## الاختبارات الجديدة

```bash
node --test tests/phase13-deployment-readiness.test.cjs
```

النتيجة: **8/8 ناجحة**.

| الاختبار | النتيجة |
|---|---|
| منع التشغيل عند غياب مصدر Functivo الأصلي | ناجح |
| رفض SHA-256 غير المطابق | ناجح |
| رفض نطاق Staging محلي أو غير HTTPS | ناجح |
| مطابقة كل ملفات migrations | ناجح |
| مطابقة أدلة Staging والنسخ الاحتياطي | ناجح |
| طلب موافقة إنتاج منفصلة | ناجح |
| منع ظهور المفاتيح والمسارات الخاصة في التقرير | ناجح |
| إثبات أن اجتياز الفحص لا ينفذ النشر | ناجح |

## اختبارات الانحدار المرتبطة

```bash
node --test tests/phase13-deployment-readiness.test.cjs tests/phase-11-readiness-gate.test.cjs tests/phase14-maintenance-audit.test.mjs tests/phase12-operations.test.mjs
```

النتيجة: **24/24 ناجحة**.

## اختبارات Python المحافظة على Phase 14

```bash
python -m pytest -q tests/test_knowledge_image_sync.py tests/test_responsive_images.py tests/test_software_release_notes_schema.py
```

النتيجة: **22/22 ناجحة**.

```bash
python -m unittest discover -s tests -p 'test_*.py'
```

النتيجة: **42/42 ناجحة**.

## فحص الصياغة والمزامنة

```bash
node --check scripts/check-phase13-deployment-readiness.cjs
python scripts/sync_knowledge_images.py --dry-run
```

- فحص صياغة JavaScript: ناجح.
- Dry-run للصور: **13/13 إدخالًا**، دون تنزيل أو تعديل ملفات.

## اختبار بوابة المشروع الفعلية

| الهدف | رمز الخروج | الشروط الجاهزة | الموانع | غير منطبق |
|---|---:|---:|---:|---:|
| Staging | 2 | 0 | 10 | 1 |
| Production | 2 | 0 | 11 | 0 |

رمز الخروج `2` متوقع عند عدم توفر المدخلات. لا يعني فشل اختبار الوحدة؛ بل يعكس عدم جاهزية بيئة النشر الحقيقية.

## ما لم يُختبر

- لم يتم الاتصال بأي مزود استضافة أو DNS أو Supabase.
- لم يتم تشغيل HTTP health check على Staging.
- لم يتم إجراء Browser/Lighthouse اختبار على موقع منشور.
- لم يتم تطبيق ترحيلات أو تنفيذ Backup/Restore حقيقي.
- لم يتم اختبار Rollback على خادم فعلي.

**النتيجة:** جميع الاختبارات المحلية المحددة ناجحة. النشر الحقيقي لا يزال محجوبًا إلى أن تُقدّم المدخلات والأدلة المسجلة في تقرير التنفيذ.
