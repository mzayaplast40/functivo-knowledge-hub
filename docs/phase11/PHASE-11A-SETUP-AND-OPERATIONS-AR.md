# Functivo Knowledge Hub — المرحلة 11-A
## أساس الهوية وقاعدة البيانات والصلاحيات والنسخ الاحتياطي

**حالة الحزمة:** ملفات التكامل جاهزة محليًا. لم يتم الاتصال بمشروع Supabase أو تطبيق الترحيل عن بُعد أو إنشاء مستخدم حقيقي.

## 1. ما الذي أضيف؟

- تكامل خادمي محدود مع Supabase Auth باستخدام واجهات Auth وPostgREST عبر `fetch` المدمج في Node.js، دون إضافة حزمة JavaScript خارجية.
- مسارات تسجيل وإنشاء حساب، وتسجيل دخول، والتحقق من الجلسة الحالية، وتسجيل خروج.
- رموز وصول وتحديث محفوظة في Cookies من نوع `HttpOnly`، مع `SameSite=Lax` و`Secure` في الإنتاج. لا يعيد الخادم الرموز إلى JavaScript.
- حماية CSRF برمز موقّع بـ HMAC، ومقارنة رمز الطلب بالـ Cookie، والتحقق من Origin، وحد محاولات محلي لكل عنوان IP ومسار.
- ترحيل PostgreSQL معزول بأسماء `fkh_` لإنشاء ملف المستخدم، وأدوار المنصة، وسجل أمني.
- سياسات RLS تمنح المستخدم قراءة صفه الشخصي وصفوف أدواره فقط. لا يستطيع المستخدم منح نفسه صلاحية أو تعديل دور.
- دور `member` يُنشأ تلقائيًا عند إنشاء حساب Supabase Auth. الأدوار الإدارية تُمنح يدويًا من SQL Editor فقط في هذه المرحلة.
- واجهة حساب ثنائية اللغة؛ وجود الحساب لا يفتح التعليقات أو التقييمات أو البلاغات.
- سكربتا نسخ احتياطي للأنظمة التي تستخدم Windows أو macOS/Linux.

## 2. الملفات

- `server/supabase-auth.mjs`
- `server/server.mjs`
- `account.html`
- `src/account.css`
- `src/account.js`
- `supabase/config.toml`
- `supabase/migrations/20261213000000_functivo_knowledge_identity_security.sql`
- `scripts/backup-supabase.ps1`
- `scripts/backup-supabase.sh`
- `.env.example` و`.gitignore`
- `tests/phase11a-auth.test.mjs`

## 3. إعداد Supabase

1. افتح مشروع Supabase المقصود وتأكد أنه مشروع Functivo الصحيح. الترحيل يستخدم أسماء `fkh_` لتجنب الاصطدام بالجداول الأخرى، لكن حسابات Auth في مشروع Supabase نفسه تكون مشتركة بين وحدات المشروع.
2. خذ نسخة احتياطية قبل أي تغيير على قاعدة قائمة.
3. افتح SQL Editor وشغّل ملف الترحيل:
   `supabase/migrations/20261213000000_functivo_knowledge_identity_security.sql`
4. في Authentication فعّل Email signups وConfirm email. اترك تأكيد البريد مفعّلًا؛ لا يسمح Supabase بتسجيل الدخول قبل تأكيد البريد عند ضبطه على ذلك.
5. اضبط Site URL وRedirect URLs لتطابق عنوان الموقع الفعلي. للتطوير المحلي مع هذا الخادم:
   - `http://127.0.0.1:8080/**`
   - `http://localhost:8080/**`
   واضبط Site URL على عنوان التطوير الذي ستفتحه فعليًا. عند نشر الموقع استبدلها بعنوان HTTPS الحقيقي، ولا تعتمد على localhost للإنتاج.
6. أنشئ ملف `.env` من `.env.example`، ثم أدخل:
   - `AUTH_ENABLED=true`
   - `SUPABASE_URL` من إعدادات API.
   - `SUPABASE_PUBLISHABLE_KEY` من إعدادات API (أو الاسم القديم `SUPABASE_ANON_KEY`).
   - `AUTH_CSRF_SECRET` بقيمة عشوائية طويلة لا تقل عن 32 بايت.
   - `APP_ORIGIN` بالأصل المطابق تمامًا للمتصفح، مثل `http://127.0.0.1:8080` محليًا.
   - `AUTH_COOKIE_SECURE=false` للتطوير المحلي عبر HTTP فقط. اجعلها `true` دائمًا مع HTTPS في الإنتاج.
7. لا تضف `service_role` key إلى المتصفح أو HTML أو ملفات JavaScript. هذا التكامل لا يحتاجه لتسجيل الدخول أو قراءة ملف المستخدم وأدواره.
8. شغّل خادم Node.js من `start-windows-assistant.bat` أو `node server/server.mjs` ثم افتح `account.html` من عنوان الخادم نفسه. لا تفتح الصفحة عبر `file://` ولا تستخدم `python -m http.server` للحسابات، لأنه لا يشغّل API.

### توليد السر

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

الصق الناتج في `.env` فقط. لا ترسله في المحادثة ولا تضفه إلى ZIP أو Git.

## 4. الأدوار وطريقة منح المدير

الأدوار المعرفة:

- `owner`
- `content_admin`
- `content_editor`
- `content_reviewer`
- `community_admin`
- `moderator`
- `member`
- `viewer`

كل حساب جديد يحصل على `member`. لا توجد أي واجهة تسمح للمستخدم أو للمتصفح بإنشاء الأدوار الإدارية.

بعد إنشاء حساب المالك وتأكيد بريده، نفّذ هذا الأمر مرة واحدة في SQL Editor بعد استبدال البريد بالبريد الحقيقي:

```sql
insert into public.fkh_user_roles (user_id, role, granted_by)
select id, 'owner'::public.fkh_role, id
from auth.users
where lower(email) = lower('OWNER_EMAIL@example.com')
on conflict (user_id, role) do nothing;
```

لا تمنح دور `owner` لأي حساب غير موثوق. احتفظ بحساب مالك احتياطي مؤمّن، وفعّل MFA في إعدادات Supabase للحسابات الإدارية عند توفره.

## 5. النسخ الاحتياطي

- **Supabase Free:** لا تفترض وجود نسخ يومية تلقائية متاحة للاسترجاع؛ صدّر قاعدة البيانات بانتظام باستخدام CLI واحفظ نسخة خارج الجهاز.
- **Pro:** النسخ اليومية متاحة لآخر 7 أيام.
- **Team:** النسخ اليومية متاحة لآخر 14 يومًا.
- **Enterprise:** النسخ اليومية متاحة حتى 30 يومًا.
- يمكن إضافة Point-in-Time Recovery في الخطط المؤهلة عند الحاجة إلى نقاط استعادة أدق. راجع صفحة Backups في لوحة المشروع لمعرفة ما هو مفعل فعلًا.

شغّل أحد السكربتين بعد تسجيل الدخول إلى Supabase CLI:

Windows PowerShell:

```powershell
$env:SUPABASE_PROJECT_REF = 'PROJECT_REFERENCE_ID'
.\scripts\backup-supabase.ps1
```

macOS/Linux:

```bash
export SUPABASE_PROJECT_REF='PROJECT_REFERENCE_ID'
./scripts/backup-supabase.sh
```

تُحفظ ملفات النسخ في `.backups/` المستثناة من Git. يحفظ السكربت مخطط قاعدة البيانات وبيانات `public` في أرشيف محلي. يجب تشفير الأرشيف قبل نقله إلى تخزين خارجي، وتحديد وصوله ومدة الاحتفاظ به.

**مهم:** أمر `supabase db dump` يستبعد مخططات Supabase المُدارة مثل `auth` و`storage`؛ لذلك لا يُعد الأرشيف المنطقي وحده نسخة كاملة لحسابات Auth أو ملفات Storage. استخدم النسخ المُدارة في Supabase لحماية قاعدة المشروع، وتذكر أن استعادة قاعدة البيانات لا تعيد كائنات Storage المحذوفة. اختبر الاستعادة على مشروع تجريبي قبل اعتماد أي إجراء استعادة إنتاجي.

## 6. حدود هذه الدفعة

- لا يوجد نشر أو اتصال تلقائي بمشروع Supabase من هذه البيئة.
- لم يتم تنفيذ Migration على المشروع البعيد لأن بيانات الاتصال/المفاتيح لم تُقدّم، ولأن هذا الإجراء يغيّر قاعدة بيانات خارجية.
- لم يتم إنشاء حساب المالك أو منح دور `owner`.
- المجتمع نفسه ما زال مغلقًا: لا تعليقات ولا ردود ولا تفاعلات ولا تقييمات ولا بلاغات ولا أدوات إشراف تنفيذية.
- لم تُبنَ بعد لوحة إدارة المستخدمين أو واجهة تعديل ملف الحساب.
- حد المحاولات داخل Node.js لكل عملية تشغيل؛ يجب إضافة WAF/Rate limit على مستوى الاستضافة أو API gateway قبل إطلاق عام متعدد النسخ.
- حماية الحسابات تعتمد أيضًا على إعدادات Supabase Auth والبريد وHTTPS وسياسات الاستضافة.

## 7. ترتيب التحقق بعد التطبيق

1. تطبيق الترحيل في Supabase SQL Editor.
2. إكمال إعدادات Email confirmation وSite URL/Redirect URLs.
3. إدخال قيم `.env` محليًا وعدم مشاركتها.
4. تشغيل Node.js وفتح `/api/auth/status` والتأكد من `enabled: true` وعدم وجود متطلبات ناقصة.
5. إنشاء حساب تجريبي وتأكيد البريد من رسالة Supabase.
6. تسجيل الدخول وفتح `/api/auth/me`؛ يجب أن يعرض ملفًا شخصيًا ودور `member` فقط.
7. منح دور `owner` للحساب الصحيح من SQL Editor ثم تسجيل الخروج والدخول مجددًا والتحقق من ظهور الدور.
8. اختبار مستخدم ثانٍ؛ يجب ألا يرى ملف المستخدم الأول أو أدواره.
9. تشغيل سكربت النسخ الاحتياطي والتحقق من الملف ثم تجربة الاستعادة على قاعدة اختبار منفصلة.
10. إبقاء `COMMUNITY_ENABLED=false` حتى اكتمال المرحلة 11-B والمراجعة الأمنية والموافقة الصريحة.
