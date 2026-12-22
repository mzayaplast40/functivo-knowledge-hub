# تقرير محاولة تشغيل Staging المحلي — 18 ديسمبر 2026

**المشروع:** Functivo Knowledge Hub  
**المرحلة:** المرحلة الثانية — CMS وسير العمل التحريري والمصادر  
**النتيجة:** تحقق برمجي محلي ناجح، لكن تشغيل Supabase/PostgreSQL الفعلي متعذر في بيئة التنفيذ الحالية. لم يتم تفعيل CMS.

## 1. حدود التنفيذ

- العمل على نسخة مفكوكة من `Functivo-Knowledge-Hub-Phase-02-CMS-Readiness-Update-2026-12-18.zip` فقط.
- لم يُستخدم `supabase link`.
- لم يُنفذ `supabase db push` على مشروع مستضاف.
- لم تُستخدم قاعدة إنتاجية ولم تُجرَ تغييرات على موقع Functivo الأصلي.
- بقي `CMS_ENABLED=false`، كما بقيت التحليلات والمجتمع والمساعد والميزات الاختيارية معطلة.

## 2. فحص أدوات بيئة التنفيذ

| الأداة | النتيجة |
|---|---|
| Node.js | متاح: v22.16.0 |
| npm | متاح: 10.9.2 |
| Python | متاح: 3.13.5 |
| Docker | غير موجود (`docker: command not found`) |
| Podman | غير موجود |
| PostgreSQL / psql / initdb | غير موجودة |
| Supabase CLI | غير موجود |
| حزم PostgreSQL في APT | لا يوجد Candidate متاح في فهارس الحزم المحلية |

وفقًا لدليل التشغيل، Docker وSupabase CLI وPostgreSQL/خدمات Supabase المحلية متطلبات أساسية لتشغيل Staging. لذلك لم يكن من الآمن الادعاء بتطبيق الترحيلات أو اختبار RLS دون محرك PostgreSQL فعلي وخدمات Auth/PostgREST.

## 3. الاختبارات المنفذة من النسخة المستخرجة

| الأمر / الاختبار | النتيجة |
|---|---:|
| `node --test tests/*.test.cjs` | 122 ناجحًا، 0 إخفاق |
| `node --test tests/phase02-cms-workflow.test.mjs` | 16 ناجحًا، 0 إخفاق |
| `node --test tests/phase11a-auth.test.mjs tests/phase11b-platform.test.mjs tests/phase11-community.test.mjs` | 25 ناجحًا، 0 إخفاق |
| `python -m pytest -q` | 63 ناجحًا، 0 إخفاق |
| `python -m unittest discover -s tests -p 'test_*.py' -v` | 42 ناجحًا، 0 إخفاق |

**الإجمالي في المجموعات أعلاه: 268 اختبارًا ناجحًا دون إخفاق.** هذه اختبارات محلية واختبارات API/عقود؛ لا تمثل اختبارًا على PostgreSQL أو Supabase فعلي.

### اختبار تشغيل الخادم محليًا

تم تشغيل:

```bash
HOST=127.0.0.1 PORT=18765 AUTH_ENABLED=false CMS_ENABLED=false node server/server.mjs
```

النتيجة: بدأ الخادم على `127.0.0.1:18765`، وحُمّلت 122 مدخلة معرفة في مسار استرجاع المساعد المحلي.

أعاد `GET /api/cms/status`:

- `ok: true`
- `schemaReady: false`
- `cmsSchemaReady: false`
- `enabled: false`
- `sessionReady: false`
- متطلبات مفقودة تشمل `CMS_ENABLED=true` و`PHASE_11B_20_MIGRATION` و`SIGN_IN`.

وأعادت المسارات التالية HTTP 503 في الوضع الآمن:

- `/api/cms/items`
- `/api/cms/users`
- `/api/cms/audit`

وهذا يؤكد أن CMS لا يفتح عند غياب اتصال/مخطط قاعدة المنصة أو عند إيقاف الميزة.

## 4. محاولة مجموعة اختبارات ESM الكاملة

بدأ الأمر `node --test tests/*.test.mjs` لكنه لم يكتمل ضمن مهلة التنفيذ المتاحة؛ لذلك لم تُحتسب هذه المجموعة ضمن الإجمالي. عُوّض اختبار الجزء المرتبط بالمرحلة الثانية بتشغيل اختبارات CMS والهوية والمنصة والمجتمع المحددة أعلاه كلٌ على حدة.

## 5. ما لم يُنفذ — ولا يجوز اعتباره ناجحًا

- `supabase start` و`supabase status` بسبب غياب Docker وSupabase CLI.
- تطبيق الترحيلات الستة على PostgreSQL/Supabase فعلي.
- تنفيذ `fkh_cms_schema_ready()` على قاعدة حقيقية.
- إنشاء مستخدمين حقيقيين واختبار الأدوار عبر Supabase Auth.
- اختبار RLS مباشرة عبر PostgREST/Data API بحسابات مستقلة.
- إثبات ذرية معاملات PostgreSQL عمليًا عند فشل المصدر أو الترجمة.
- اختبار نشر حقيقي أو جدولة.
- اختبار Backup/Restore فعلي.
- تفعيل `CMS_ENABLED`.

## 6. القرار الفني

**حالة المرحلة الثانية: غير مكتملة تشغيليًا / جاهزية الكود محسّنة.** لا توصف بأنها مفعّلة أو معتمدة على Staging. لا تنتقل خارطة التنفيذ إلى المرحلة الثالثة قبل تنفيذ قسم Staging في `LOCAL-STAGING-RUNBOOK-AR.md` على جهاز تتوفر فيه Docker Desktop وSupabase CLI، ثم إرفاق مخرجات الترحيلات ونتائج RLS وAuth والنسخ الاحتياطي والاستعادة.

## 7. الخطوات المطلوبة على جهاز Windows

1. تثبيت وتشغيل Docker Desktop.
2. تثبيت Supabase CLI والتحقق عبر `supabase --version`.
3. فك حزمة المشروع في مجلد تجريبي مستقل.
4. اتباع `docs/phase02/LOCAL-STAGING-RUNBOOK-AR.md` من جذر المشروع.
5. تشغيل `supabase start` ثم مراجعة العناوين والمفاتيح المحلية التي يعرضها `supabase status`.
6. تنفيذ `supabase db reset` فقط على قاعدة Supabase المحلية التجريبية الفارغة وبعد التأكد من عدم وجود بيانات مهمة؛ لا يُستخدم على أي مشروع مستضاف.
7. اختبار الأدوار والـRLS ودورة المحتوى والاستيراد والتصدير والنسخ الاحتياطي والاستعادة كما هو موضح في الدليل.
8. إبقاء CMS معطلًا حتى اجتياز جميع معايير القبول ومراجعة النتائج.

