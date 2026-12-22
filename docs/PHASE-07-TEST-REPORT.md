> **تنبيه تشغيلي لاحق:** أمر `python -m http.server` الوارد في تقرير الاختبار التاريخي لا يصلح لتشغيل النسخة الحالية بعد فصل البيانات الخاصة. استخدم `node scripts/build-public-records.mjs` ثم `node server/server.mjs`؛ خادم Node يحجب `/server/`.

# تقرير اختبارات المرحلة السابعة — Functivo Knowledge Hub

**التاريخ:** 14 ديسمبر 2026

| الاختبار | النتيجة |
|---|---|
| مجموعة Node.js كاملة | PASS — 111/111، صفر إخفاقات |
| اختبارات Python | PASS — 20/20 عبر pytest |
| JavaScript/MJS syntax | PASS — 35/35 ملفًا عبر `node --check` |
| اختبارات وثائق المرحلة السابعة | PASS — 4/4 ضمن مجموعة Node.js |
| مراجع HTML المحلية | PASS — 592 مرجعًا، 0 مفقود |
| صفحات HTML عبر Python static server | PASS — 20/20 HTTP 200 |
| Node server smoke test | PASS — الصفحات المختارة 200، والمسارات الخاصة `/server/` و`/docs/` و`.env` 404 |
| Security headers من Node server | PASS — nosniff, frame deny, referrer, permissions, CSP موجودة |
| صور Raster المحلية | PASS — 83 ملفًا سليمًا، 0 ملف تالف |
| SQLite Phase 04 ثم Phase 06 | PASS — 22 جدولًا، 17 فهرسًا صريحًا، `foreign_key_check` بلا مخالفات |
| SEO builder من دون نطاق HTTPS | PASS — يرفض التشغيل بالرمز 2 ولا يختلق نطاقًا |
| فحص Chromium بواسطة Playwright | NOT RUN SUCCESSFULLY — `ERR_BLOCKED_BY_ADMINISTRATOR` عند فتح localhost |
| Lighthouse / Core Web Vitals | NOT RUN — يتطلب متصفحًا وStaging منشورًا |
| فحص خارجي شامل لكل URLs | NOT RUN — تحقق عينة من مصادر رسمية فقط؛ الشبكة الخارجية في shell غير متاحة |
| مزامنة الصور الـ11 من Wikimedia | NOT COMPLETED — فشل DNS؛ راجع `assets/knowledge-image-sync-status.json` |
| Penetration test | NOT RUN — يتطلب بيئة منشورة ونموذج تهديد وموافقة اختبار |
| دمج فعلي مع Functivo الأصلي | NOT RUN — ملفات مصدر الموقع المضيف لم تُرفق |

## إعادة التشغيل

من جذر المشروع:

```bash
node --test tests/*.test.cjs tests/*.test.mjs
python -m pytest -q tests --ignore=tests/render_section01_preview.py
```

فحص صياغة ملفات JavaScript:

```bash
find src server scripts -type f \( -name '*.js' -o -name '*.mjs' \) -print0 | xargs -0 -n1 node --check
```

اختبار تشغيل صفحات HTML الثابتة:

```bash
python -m http.server 8080
```

ثم افتح `http://127.0.0.1:8080` في متصفح محلي. هذا الخادم لا يشغّل API الحسابات أو المساعد.

هذه النتائج تخص الاختبارات المسماة أعلاه فقط، ولا تمثل اعتمادًا أمنيًا أو بصريًا أو موافقة AdSense.
