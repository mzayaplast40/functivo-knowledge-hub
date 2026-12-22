# تقرير تسليم تحديث المرحلة الثانية — تشديد جاهزية CMS

**التاريخ:** 18 ديسمبر 2026  
**النسخة الأساسية:** `Functivo-Knowledge-Hub-Phase-03-Optics-Waves-2026-12-18.zip`  
**النطاق:** إصلاح بوابة جاهزية CMS وتجهيز التشغيل المحلي المعزول.  
**الحالة:** تحسين برمجي وتسليم جزئي للمرحلة الثانية؛ لم تُفعّل قاعدة Staging فعلية.

## 1. ملخص التنفيذ

كانت واجهات CMS تعتمد في حمايتها على فحص مخطط المنصة الأساسي `fkh_platform_schema_ready()`. هذا الفحص لا يثبت وحده تطبيق ترحيلات CMS الخاصة بدورة العمل والأدوار والمصادر والادعاءات والكتابة الذرية. لذلك أضيف فحص مستقل `fkh_cms_schema_ready()`، وأصبحت كل مسارات `/api/cms/*` تشترط نجاح فحص المنصة وفحص CMS معًا.

يظل `CMS_ENABLED=false` و`AUTH_ENABLED=false` في `.env.example`. لم تُفعّل المصادقة أو خدمات خارجية ولم تُطبق الترحيلات على أي قاعدة بيانات.

## 2. التغييرات

- إضافة `supabase/migrations/20261218000001_functivo_cms_schema_readiness.sql`.
- فحص وجود 11 جدولًا حساسًا/تحريريًا وفحص RLS عليها.
- فحص وجود 20 وظيفة CMS رئيسية تشمل إدارة المستخدمين والمراجعين وسجل التدقيق والكتابة الذرية والمراجعة والنشر والاستيراد والأدلة.
- فحص وجود امتدادي الدور `content_manager` و`content_translator`.
- إضافة ذاكرة تخزين مؤقت منفصلة لفحص CMS في `server/platform-routes.mjs`.
- إضافة `cmsSchemaReady` ومتطلب `PHASE_02_CMS_WORKFLOW_MIGRATION` إلى `GET /api/cms/status`.
- ربط جميع مسارات `/api/cms/*` بفحص CMS الجديد، مع إبقاء المجتمع والتحليلات العامة على فحص المنصة الخاص بها.
- إضافة اختبارين لحالة نقص ترحيلات CMS ولعقد الترحيل الجديد.
- إضافة `docs/phase02/LOCAL-STAGING-RUNBOOK-AR.md` لتشغيل Supabase المحلي وإنشاء حسابات اختبار والتحقق من RLS.

## 3. ما تم اختباره

| الاختبار | الأمر/البيئة | النتيجة |
|---|---|---:|
| اختبارات CommonJS كاملة | `node --test tests/*.test.cjs` | 122/122 ناجح |
| اختبارات CMS المركزة | `node --test tests/phase02-cms-workflow.test.mjs` | 16/16 ناجح |
| اختبارات MJS إضافية مختارة | Analytics, Explorer, RAG benchmark, Community, Auth, Platform | 41/41 ناجح |
| pytest | `python -m pytest -q` | 63/63 ناجح |
| unittest | `python -m unittest discover -s tests -p '*test*.py'` | 42/42 ناجح |
| فحص JavaScript | `node --check` لكل ملفات JS/MJS/CJS ضمن server وsrc وtests | ناجح |
| فحص HTTP محلي | Node server دون إعداد DB، مع CMS_ENABLED=true للاختبار فقط | status=200، CMS items=503، cms.html=200 |
| فحص عقد الجاهزية | تحقق من أسماء الدوال الـ20 في جميع الترحيلات السابقة | 20/20 موجودة |

**ملاحظة اختبارية:** محاولة إعادة تشغيل ملف `phase10-assistant.test.mjs` منفردًا وحزمة MJS كاملة لم تنته ضمن مهلة التنفيذ في هذه الجلسة؛ لم أحتسب تلك المجموعة ضمن نتائج النجاح أعلاه. هذا الملف لا يعتمد على التغيير في بوابة CMS، لكن لا أدّعي إعادة اجتيازه في هذه الجولة.

## 4. ما لم يتم اختباره أو تفعيله

- لا تتوفر في بيئة التنفيذ أدوات Docker أو Podman أو PostgreSQL أو `psql` أو `initdb` أو Supabase CLI.
- تعذر الوصول إلى مستودعات الحزم بسبب فشل DNS؛ لذلك لم يمكن تجهيز PostgreSQL أو Supabase محليًا أثناء هذه الجولة.
- لم تُطبق أي migration على PostgreSQL حقيقي.
- لم يُختبر Supabase Auth بحسابات حقيقية.
- لم تُختبر RLS/PostgREST بحساب منفصل لكل دور.
- لم يُختبر إنشاء/تحديث ذري عبر معاملة PostgreSQL حقيقية أو Rollback فعلي.
- لم تُختبر عملية Backup/Restore على قاعدة حقيقية.
- لم يتم تفعيل `CMS_ENABLED` أو `AUTH_ENABLED` في `.env.example` أو في بيئة إنتاج.

## 5. قرار الحالة

**تم إنجاز تشديد الإغلاق الآمن لبوابة CMS وإضافة دليل Staging. لم تكتمل المرحلة الثانية تشغيليًا.** لا يجوز وصف CMS بأنه مفعّل أو جاهز للإنتاج قبل تشغيل Supabase محليًا أو على Staging معتمد، وتطبيق الترحيلات بالترتيب، واختبار RLS ودورة المحتوى والنسخ الاحتياطي والاستعادة.

## 6. الملفات المعدلة/المضافة

- `server/platform-routes.mjs`
- `tests/phase02-cms-workflow.test.mjs`
- `supabase/migrations/20261218000001_functivo_cms_schema_readiness.sql`
- `docs/phase02/LOCAL-STAGING-RUNBOOK-AR.md`
- `docs/phase02/PHASE-02-CMS-ARCHITECTURE-AND-RBAC-AR.md`
- `README.md`
- `CHANGELOG.md`
- `Functivo-Phase-02-CMS-Readiness-Gate-Delivery-Report-AR.md`
- `Functivo-Phase-02-CMS-Readiness-Gate-Test-Report-AR.md`

لم يتم حذف أو استبدال أي ملف بيانات أو وظيفة سابقة.
