# دليل تشغيل CMS على بيئة Staging محلية — Functivo Knowledge Hub

**النطاق:** تشغيل Supabase محليًا لاختبار المرحلة الثانية فقط.  
**حالة هذا الدليل:** إعداد إجرائي؛ لم يُنفذ في بيئة البناء الحالية لعدم توفر Docker أو Supabase CLI أو PostgreSQL.

## 1. حدود الأمان

- استخدم مجلدًا مستخرجًا من نسخة المشروع، وليس مجلد الإنتاج أو ملفات Functivo الأصلي.
- لا تستخدم `supabase link` في هذا الاختبار.
- لا تستخدم `supabase db push` على مشروع مستضاف.
- أوامر `supabase db reset` تمسح قاعدة Supabase المحلية وتعيد بناءها؛ لا تشغّلها إلا على مشروع محلي تجريبي لا يحتوي بيانات تريد الاحتفاظ بها.
- لا تضف `service_role` key إلى `.env` الخاص بتطبيق المتصفح، ولا ترسله إلى HTML أو JavaScript. لا يحتاج تدفق CMS العادي إلى هذا المفتاح.
- اترك `CMS_ENABLED=false` حتى تتأكد من ظهور `cmsSchemaReady=true` ومن نجاح تسجيل الدخول.
- هذا الدليل لا يمنح إذنًا بتشغيل CMS على Production أو تفعيل الجدولة أو الإعلانات أو المجتمع.

## 2. المتطلبات المحلية

1. Windows 10/11 أو macOS/Linux.
2. Node.js 20 أو أحدث.
3. Docker Desktop مثبت ويعمل.
4. Supabase CLI مثبت.
5. منفذ 8080 و54321–54323 متاحة افتراضيًا، أو استخدم المنافذ التي يعرضها `supabase status` إذا اختلفت.

تحقق من الأدوات:

```bash
node --version
docker --version
docker info
supabase --version
```

إذا فشل `docker info` فلا تبدأ Supabase المحلي. لا توجد قاعدة PostgreSQL بديلة مضمنة في حزمة الموقع.

## 3. تشغيل Supabase المحلي

من جذر المشروع:

```bash
supabase start
supabase status
```

اقرأ قيم Local API URL وanon/publishable key وStudio URL من مخرجات CLI. لا تنسخ `service_role` key إلى التطبيق.

لتطبيق كل الترحيلات من جديد على قاعدة محلية فارغة فقط:

```bash
supabase db reset
```

هذا أمر هدّام لبيانات قاعدة Supabase المحلية الحالية. لا تستخدمه على مشروع مستضاف، ولا على قاعدة محلية فيها بيانات تريد الاحتفاظ بها. إذا كانت لديك قاعدة محلية ذات بيانات مهمة، خذ نسخة احتياطية أولًا واستخدم إجراء ترحيل متدرج بدل reset.

تحقق من سجل الترحيلات:

```bash
supabase migration list
```

يجب أن تظهر بالترتيب الزمني، وتنتهي بالترحيل:

`20261218000001_functivo_cms_schema_readiness.sql`

## 4. إعداد خادم Functivo المحلي

أنشئ نسخة محلية من `.env.example` باسم `.env`، ثم أدخل القيم المحلية فقط. مثال توضيحي:

```dotenv
HOST=127.0.0.1
PORT=8080
APP_ORIGIN=http://127.0.0.1:8080
AUTH_ENABLED=true
AUTH_COOKIE_SECURE=false
AUTH_CSRF_SECRET=<random-secret-at-least-32-bytes>
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_ANON_KEY=<local-anon-or-publishable-key-from-supabase-status>
CMS_ENABLED=false
ANALYTICS_ENABLED=false
COMMUNITY_ENABLED=false
KNOWLEDGE_GRAPH_ENABLED=false
ASSISTANT_ENABLED=false
```

استخدم عنوان API ومفتاح anon/publishable المحليين اللذين أظهرهما CLI. لا تستخدم URL أو مفتاح مشروع إنتاجي. ولإنشاء سر CSRF محلي:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

شغّل الخادم:

```bash
node server/server.mjs
```

## 5. فحص الجاهزية قبل فتح CMS

افتح:

`http://127.0.0.1:8080/api/cms/status`

بعد تطبيق ترحيلات الهوية والمنصة وCMS كاملة يجب أن تتضمن الاستجابة:

- `schemaReady: true`
- `cmsSchemaReady: true`
- `enabled: false` لأن `CMS_ENABLED` لا يزال مغلقًا
- `missingRequirements` تتضمن `CMS_ENABLED=true` و/أو `SIGN_IN` حسب حالة الجلسة.

إذا كانت `schemaReady=true` و`cmsSchemaReady=false` فلا تفتح CMS. راجع `supabase migration list` ورسائل SQL قبل أي محاولة أخرى. يقوم الخادم الآن برفض جميع مسارات `/api/cms/*` عندما تكون ترحيلات CMS ناقصة، حتى لو كانت جداول المنصة الأساسية موجودة.

## 6. إنشاء حسابات اختبار محلية

أنشئ حسابات اختبار منفصلة من Supabase Studio المحلي، مثل:

- مالك تجريبي.
- مدير محتوى تجريبي.
- محرر تجريبي.
- مراجع تجريبي.
- مترجم تجريبي.
- قارئ تجريبي.

لا تستخدم بريدًا أو كلمة مرور حقيقية. يجب أن تنشئ آلية Auth ملف المستخدم ودور `member` الافتراضي.

لإسناد دور المالك في قاعدة الاختبار المحلية فقط، افتح SQL Editor في Studio ونفّذ بعد استبدال البريد بعنوان الاختبار المحلي:

```sql
insert into public.fkh_user_roles (user_id, role, granted_by)
select id, 'owner'::public.fkh_role, id
from auth.users
where lower(email) = lower('cms-owner@example.test')
on conflict (user_id, role) do nothing;
```

أضف بقية الأدوار التجريبية بالطريقة نفسها مع تغيير البريد والدور إلى قيمة معتمدة من `public.fkh_role`. لا تمنح `owner` أو `content_admin` لأي مستخدم حقيقي أو في بيئة مشتركة.

## 7. تفعيل CMS على البيئة المحلية فقط

بعد التحقق من `cmsSchemaReady=true` وتسجيل الدخول بحساب الاختبار، غيّر في `.env` المحلي فقط:

```dotenv
CMS_ENABLED=true
```

أعد تشغيل Node server. لا تغير `.env.example` ولا تُضمّن `.env` في ZIP أو Git.

## 8. سيناريوهات القبول اليدوية

نفّذ كل سيناريو بحساب مستقل، وسجّل النتيجة والوقت ومعرّف السجل التجريبي:

1. Editor ينشئ مسودة بترجمة عربية وإنجليزية ومصدر HTTPS؛ يجب أن تنشأ الحالة `draft` والمصدر `unverified`.
2. Editor يحاول مراجعة سجله بنفسه؛ يجب أن يُرفض.
3. Reviewer يراجع سجلًا أسنده إليه Content Manager؛ جرّب الموافقة والرفض وطلب التحديث.
4. Editor يحاول النشر أو إدارة الأدوار؛ يجب أن يُرفض.
5. Reviewer يتحقق من المصدر والوسيط؛ لا يقبل النظام التحقق دون متطلبات المصدر والترخيص وALT.
6. Manager ينشر سجلًا معتمدًا مستوفيًا لبوابات الترجمة والمصدر والوسائط؛ يجب أن يظهر في الإسقاط العام بعد إعادة بنائه.
7. Translator يعدّل لغة مسموحة فقط؛ يجب ألا يغير `slug` الأساسي أو المصادر أو حالة النشر.
8. Viewer يقرأ فقط ولا ينشئ أو يعدل.
9. Import صالح بحد أقصى 50 سجلًا ينشئ مسودات فقط؛ لا تنتقل حالات النشر المستوردة إلى قاعدة الاختبار.
10. Import غير صالح يفشل دون إنشاء أي سجل جزئي.
11. راجع سجل التدقيق بعد الإنشاء والتعديل والمراجعة والتحقق والنشر وتغيير الدور.
12. اختبر الاستعادة من revision، وسجّل حدود ما تستعيده العملية؛ لا تفترض أنها تستعيد كل المصادر أو الوسائط أو العلاقات.

## 9. النسخ الاحتياطي والاستعادة

قبل أي اختبار استيراد واسع أو تغيير ترحيل، خذ dump من قاعدة Supabase المحلية باستخدام أدوات CLI/PostgreSQL المتوافرة لديك، واحفظه خارج مجلد النشر. لا تضف ملفات النسخ الاحتياطي أو بيانات المستخدمين إلى ZIP التسليم.

يجب تنفيذ اختبار restore فعلي على قاعدة اختبار محلية منفصلة، ثم مقارنة عدد الجداول والسجلات ونتائج RLS. وجود ملف dump وحده لا يثبت إمكانية الاستعادة.

## 10. معايير إنهاء المرحلة الثانية

لا تعتبر المرحلة الثانية مكتملة تشغيليًا حتى:

- نجاح جميع الترحيلات على Supabase محلي فعلي.
- نجاح فحص `fkh_cms_schema_ready()` بعد التطبيق.
- اختبار حساب منفصل لكل دور وحالات السماح والمنع.
- اختبار RLS مباشرة عبر Data API/PostgREST، وليس عبر mocked API فقط.
- اختبار الذرية: فشل مصدر/ترجمة يجب أن يتسبب في Rollback كامل.
- اختبار المراجعة والنشر والتحقق من المصدر والوسائط.
- اختبار import/export وBackup/Restore.
- حفظ سجل الاختبارات ونسخة احتياطية وManifest SHA-256.

بعد ذلك فقط يمكن تقديم قرار مستقل لتفعيل CMS على Staging مستضاف. لا تنقل إعدادات البيئة المحلية إلى Production.
