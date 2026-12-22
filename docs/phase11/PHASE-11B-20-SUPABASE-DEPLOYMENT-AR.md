# دليل ربط Functivo بـ Supabase — المرحلة 11-B إلى 20

هذا الدليل يجهز الربط خطوة بخطوة. **لم يتم تشغيل أي SQL على مشروع Supabase الخاص بك من هذه الحزمة.** اختبر على مشروع Supabase تجريبي أو نسخة احتياطية أولًا.

## 1. قبل البدء

- تأكد أنك داخل مشروع Supabase الصحيح الخاص بـ Functivo.
- لا تضع `service_role` أو مفاتيح سرية في المتصفح أو ملفات HTML/JS أو Git.
- خذ نسخة احتياطية من قاعدة البيانات قبل الترحيلات.
- تأكد أن مشروعك يحتفظ بأي جداول ألعاب/ساحة عالمية سابقة؛ جميع جداول المنصة الجديدة مسبوقة بـ `fkh_`، ولا يُفترض أن تستبدل جداول أخرى.

## 2. ترتيب SQL الإلزامي

افتح Supabase Dashboard ثم SQL Editor وشغّل الملفين بالترتيب:

1. `supabase/migrations/20261213000000_functivo_knowledge_identity_security.sql` — هوية المستخدمين والأدوار.
2. `supabase/migrations/20261214000000_functivo_platform_11b_20.sql` — CMS والمجتمع والتحليلات والعلاقات والجودة.

شغّل كل ملف كاملًا كما هو. لا تشغّل المرحلة 11-B/20 قبل 11-A. إذا ظهر خطأ، توقف وانسخ رسالة الخطأ كاملة؛ لا تتجاوز أو تحذف تعليمات SQL عشوائيًا.

## 3. إعداد Authentication

في Authentication > Providers فعّل Email، مع إبقاء تأكيد البريد مفعلًا. في Authentication > URL Configuration اضبط Site URL وRedirect URLs على عنوان الاختبار الذي تستخدمه فعليًا. مثال محلي:

- Site URL: `http://127.0.0.1:8080`
- Redirect URL: `http://127.0.0.1:8080/**`
- يمكن إضافة `http://localhost:8080/**` عند استخدام ذلك العنوان أيضًا.

عند النشر، استبدلها بعنوان HTTPS النهائي. لا تستخدم localhost للإنتاج.

## 4. إعداد Node.js

انسخ `.env.example` إلى `.env` في مجلد المشروع، ثم أدخل القيم التالية في `.env` فقط:

```dotenv
AUTH_ENABLED=true
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
AUTH_CSRF_SECRET=GENERATE_A_RANDOM_SECRET_AT_LEAST_32_BYTES
APP_ORIGIN=http://127.0.0.1:8080
AUTH_COOKIE_SECURE=false

CMS_ENABLED=false
COMMUNITY_ENABLED=false
ANALYTICS_ENABLED=false
KNOWLEDGE_GRAPH_ENABLED=false
```

لإنشاء سر CSRF محليًا:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

مع HTTPS في الإنتاج يجب ضبط `AUTH_COOKIE_SECURE=true` وتحديث `APP_ORIGIN` إلى أصل الدومين الحقيقي. لا ترسل ملف `.env` أو مفاتيحه عبر المحادثة.

## 5. اختبار الهوية قبل فتح المنصة

شغّل خادم Node.js:

```bash
node server/server.mjs
```

افتح:

- `/api/auth/status` — يجب أن يعرض `enabled: true` عند إكمال إعدادات Auth والترحيل.
- `/api/auth/me` بعد تسجيل الدخول — تحقق من الحساب ودور `member`.
- `/api/community/status` — يجب أن يظل `prelaunch` ما دام المجتمع غير مفعّل أو المخطط غير جاهز.
- `/api/cms/status` — يجب أن يظل CMS معطّلًا حتى تعيين دور مناسب وضبط التفعيل.

أنشئ حساب مالك عبر صفحة الحساب، أكّد البريد من الرسالة، ثم سجّل الدخول.

## 6. منح دور المالك الأول

بعد تأكيد حساب المالك، افتح SQL Editor ونفّذ الأمر التالي بعد وضع البريد الحقيقي بدل النص التجريبي:

```sql
insert into public.fkh_user_roles (user_id, role, granted_by)
select id, 'owner'::public.fkh_role, id
from auth.users
where lower(email) = lower('OWNER_EMAIL@example.com')
on conflict (user_id, role) do nothing;
```

هذا إجراء إداري موثوق في SQL Editor؛ لا تضعه في واجهة الموقع. لا تمنح دور `owner` إلا لحساب تملكه وتتحكم في بريده. فعّل MFA لحسابات الإدارة متى كان متاحًا.

يمكن منح محرر أو مراجع أو مشرف بعد مراجعة صاحب الحساب، على سبيل المثال:

```sql
-- استبدل البريد والدور بعد التأكد من هوية المستخدم.
insert into public.fkh_user_roles (user_id, role, granted_by)
select target.id, 'content_editor'::public.fkh_role, owner.id
from auth.users target
cross join auth.users owner
where lower(target.email) = lower('EDITOR_EMAIL@example.com')
  and lower(owner.email) = lower('OWNER_EMAIL@example.com')
  and exists (
    select 1 from public.fkh_user_roles r
    where r.user_id = owner.id and r.role = 'owner'::public.fkh_role
  )
on conflict (user_id, role) do nothing;
```

الأدوار المدعومة: `owner`, `content_admin`, `content_editor`, `content_reviewer`, `community_admin`, `moderator`, `member`, `viewer`.

## 7. التفعيل التدريجي المقترح

لا تغيّر جميع المفاتيح مرة واحدة.

1. **CMS أولًا:** بعد اختبار Auth والأدوار على حسابات اختبار، اضبط `CMS_ENABLED=true` وأعد تشغيل الخادم. ابدأ بمسودة تجريبية ومراجعتها، ولا تنشر محتوى عام قبل التحقق من المصادر والترجمة والصور.
2. **Quality / Knowledge Graph:** اضبط `KNOWLEDGE_GRAPH_ENABLED=true` فقط بعد إدخال علاقات لها مصادر ومراجعتها. لا تنشئ علاقات تخمينية.
3. **Analytics:** اختر سياسة الخصوصية والموافقة المناسبة للموقع، ثم `ANALYTICS_ENABLED=true`. الأحداث مصممة ببيانات محدودة ولا ينبغي تحويلها إلى تتبع فردي.
4. **Community أخيرًا:** ابدأ بحسابات moderator/community_admin، وجهّز سياسة الإشراف والتبليغ والاستجابة، ثم اختبر المجتمع على نطاق خاص. افتحه فقط بعد اختبار الإساءة والسبام والخصوصية وتأكد من جاهزية المشرفين؛ عندها اضبط `COMMUNITY_ENABLED=true`.

كل تغيير في `.env` يحتاج إعادة تشغيل Node.js. إذا كانت واجهة الحالة تعرض `schemaReady: false`، راجع نجاح الترحيل الثاني قبل تفعيل أي مفتاح.

## 8. ما لا يفعله هذا الترحيل

- لا يرفع ملفات صور فعلية إلى Supabase Storage؛ CMS الحالي يسجل بيانات الوسائط ومصادرها وتراخيصها.
- لا يجلب أسعارًا أو مواصفات أجهزة أو بيانات شركات تلقائيًا.
- لا يترجم جميع المحتويات إلى 12 لغة تلقائيًا.
- لا ينشئ حساب المالك أو المشرفين تلقائيًا.
- لا يربط Google Search Console أو Bing Webmaster Tools أو ينشر الموقع على الإنترنت.

لا تستورد بيانات واسعة قبل تحديد المصادر والحقوق ومراجعة الدقة. ولا تُدخل بيانات تجريبية في صفحات منشورة على أنها معلومات حقيقية.
