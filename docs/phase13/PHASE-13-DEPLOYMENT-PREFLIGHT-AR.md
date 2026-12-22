# المرحلة 13 — بوابة التحقق قبل النشر والدمج

**الحالة:** أداة فحص محلية للقراءة فقط. لا تنشر التطبيق ولا تنفذ ترحيلات ولا تعدّل Functivo الأصلي.

## لماذا أضيفت هذه البوابة؟

بوابة المرحلة 11 تتحقق من مدخلات الإطلاق العامة، لكنها لا تثبت وحدها أن مصدر Functivo الأصلي هو الملف المقصود، أو أن بيئة Staging نُشرت فعلًا، أو أن جميع ترحيلات قاعدة البيانات طُبقت، أو أن النسخ الاحتياطي قابل للاستعادة، أو أن التراجع جُرّب. تضيف هذه الأداة فحوصًا تشغيلية صريحة لهذه الأدلة.

تقرير التنفيذ ونتيجة الفحص الحالي: `Functivo-Phase-13-Preflight-Implementation-Report-AR.md` و`PHASE-13-PREFLIGHT-CURRENT.json`.

## التشغيل

على Windows PowerShell أو CMD:

```powershell
node scripts/check-phase13-deployment-readiness.cjs --target=staging
```

لفحص متطلبات الإصدار الإنتاجي بعد اكتمال Staging:

```powershell
node scripts/check-phase13-deployment-readiness.cjs --target=production
```

رموز الخروج:

- `0`: اجتازت الأدلة المحلية كل الشروط المطلوبة للهدف المحدد. لا يعني أن النشر نُفذ.
- `2`: توجد متطلبات أو أدلة ناقصة.
- `1`: تعذر تشغيل الفحص بسبب خطأ في الإدخال أو التنفيذ.

## متغيرات البيئة المطلوبة

تُقرأ القيم من بيئة التشغيل أولًا ثم `.env` المحلي. لا تُطبع قيم المفاتيح أو كلمات المرور أو المسارات الكاملة في التقرير.

| المتغير | الغرض |
|---|---|
| `FUNCTIVO_ORIGINAL_SOURCE_PATH` | مسار ZIP مصدر Functivo الأصلي الكامل خارج أو داخل مجلد العمل |
| `FUNCTIVO_ORIGINAL_SOURCE_SHA256` | بصمة SHA-256 المعتمدة للـZIP نفسه |
| `FUNCTIVO_STAGING_ORIGIN` | أصل HTTPS مستقل لبيئة Staging |
| `FUNCTIVO_PRODUCTION_ORIGIN` | أصل HTTPS الإنتاجي، منفصل عن Staging |
| `SUPABASE_URL` | عنوان مشروع Supabase المخصص لـStaging |
| `SUPABASE_PUBLISHABLE_KEY` | المفتاح العام المخصص لذلك المشروع، دون Service Role Key |
| `FUNCTIVO_DEPLOYMENT_PROVIDER` | اسم مزود الاستضافة الذي اختاره المالك |

لا تضع Service Role Key أو مفاتيح AI أو كلمات مرور في تقارير JSON أو ZIP أو ملفات Frontend.

## ملفات الأدلة

تُحفظ الأدلة بعد تنفيذ Staging الحقيقي في `docs/phase13/`:

- `MERGE-APPROVAL.json`: موافقة منفصلة على دمج Knowledge Hub في المصدر الأصلي، مرتبطة ببصمة ZIP.
- `STAGING-VERIFICATION.json`: رقم الإصدار المنشور، أصل Staging، نتيجة `/api/health`، فحوص المتصفح والهاتف وRTL/LTR، الأداء، جميع أسماء ملفات الترحيل، والنسخ/الاستعادة والتراجع.
- `evidence/`: ستة ملفات إثبات منفصلة: `health` و`browser` و`performance` و`migrations` و`restore` و`rollback`، مع بصمة SHA-256 لكل ملف.
- `backup`: مسار أرشيف Supabase بصيغة gzip TAR يحتوي `schema.sql` و`public-data.sql`، مع SHA-256 وبيانات اختبار استعادة ناجح إلى Staging.
- `PRODUCTION-APPROVAL.json`: موافقة إنتاج منفصلة تشير إلى `releaseId` الذي اجتاز Staging.

يجب أن تحتوي `STAGING-VERIFICATION.json` على مصفوفة `checks` بقيم `true` للمفاتيح الستة التالية: `health`, `browser`, `performance`, `migrations`, `backupRestore`, `rollback`. كما يجب أن تتطابق `migrations.appliedFiles` مع جميع ملفات SQL الموجودة حاليًا في `supabase/migrations`، دون نقص أو ملفات إضافية.

تتحقق الأداة من وجود ملفات الأدلة داخل مجلد المشروع وبصماتها، ومن سلامة بنية أرشيف النسخة الاحتياطية باستخدام أداة `tar` المتاحة على النظام. لا تقبل موافقة الدمج إلا إذا تطابقت بصمة مصدر Functivo الأصلي مع بصمة الملف الموجود فعليًا.

## حدود مهمة

- فحص صياغة أصل HTTPS لا يثبت ملكية DNS أو وجود شهادة TLS أو استجابة الخادم؛ هذه تتطلب فحصًا حيًا من Staging.
- لا تُنشئ الأداة ملفات موافقة أو أدلة اختبار، ولا تملأها تلقائيًا.
- لا تطبق migrations، ولا تنفذ Backup أو Restore، ولا تنشئ DNS، ولا تفتح منافذ، ولا تشغل خادمًا.
- اجتياز فحص Staging لا يعني موافقة الإنتاج. هدف `production` يتطلب ملف موافقة منفصلًا مرتبطًا بإصدار Staging نفسه.
- الأداة لا تنفذ النشر مطلقًا؛ `deploymentExecuted` و`deploymentPermittedByThisTool` يظلان `false` دائمًا.
- لا تُستخدم قيمة `APP_ORIGIN` وحدها كدليل نشر أو كإثبات أن الموقع يعمل.

## الاختبارات

```powershell
node --test tests/phase13-deployment-readiness.test.cjs
```

الاختبارات تستخدم ملفات مؤقتة معزولة، ولا تمس سجلات المشروع أو حسابات Supabase أو موقع Functivo الأصلي.
