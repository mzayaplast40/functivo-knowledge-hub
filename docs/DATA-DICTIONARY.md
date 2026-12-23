# قاموس البيانات ومعايير الجودة — Functivo Knowledge Hub

**ملف التحقق البرمجي الموحّد:** `src/data-schemas.js`  
**ملف اختبارات الجودة والانحدار:** `tests/phase-01-data-architecture.test.cjs`  
**المرجع التصميمي السابق (SQLite — 21 كيانًا):** `docs/architecture/DATA-DICTIONARY-AR.md` ومخططات `docs/architecture/schemas/`

> **تنبيه معماري:** يوثق هذا الملف **بيانات التشغيل الفعلية الحالية** في المشروع ويضبطها بقواعد تحقق آلية، ولا يعدّل أي سجل أو قاعدة بيانات أو ملف تصميم سابق.

---

## 1. مبادئ الحوكمة والجودة العامة

1. **ثبات الهوية:** لكل كيان معرف ثابت وفريد (`id`)، ولكل سجل عام رابط URL فريد وصالح (`slug`: أحرف لاتينية صغيرة وأرقام وشرطات فقط).
2. **ثنائية اللغة:** كل سجل معرفي يحمل اسمًا محليًا عربيًا (`title`) واسمًا أصليًا/إنجليزيًا (`titleEn`) وملخصًا بكلتا اللغتين.
3. **إلزامية المصادر الموثقة:** يجب أن تكون جميع روابط المصادر (`url`, `officialUrl`, `sourceUrl`) بصيغة `https://` صالحة. لا تُقبل الروابط غير الآمنة أو الفارغة.
4. **فصل التواريخ الزمنية:**
   - **تاريخ الإصدار / النشر الأصلي:** `releaseDate` (أو `publishedOn` في تحديثات أنظمة التشغيل).
   - **تاريخ التحقق / المراجعة الفنية:** `lastVerified` (أو `verifiedAt` في المصادر وعلاقات التوافق).
   - **تاريخ المراجعة التحريرية:** `lastReviewedAt` (عند توفره).
   - **يُمنع** دمج هذه التواريخ أو اختراع تاريخ إصدار عند عدم توفره في المصدر الرسمي (مثل صفحات منتقي التعريفات الديناميكية).
5. **عزل النشر (`Published` vs `In Review`):**
   - القيم المسموحة لحقل `contentStatus`: `Draft`, `In Review`, `Approved`, `Published`, `Needs Update`, `Archived`.
   - تفرض `src/content-policy.js` و`scripts/build-public-records.mjs` و`server/knowledge-base.mjs` عدم كشف أي سجل في الواجهة العامة ما لم تكن قيمته الحرفية `contentStatus === "Published"`.
6. **الفصل بين الأخطاء الحرجة والفجوات الإرثية:**
   - **`errors`:** مخالفات لا تُقبل (معرف مكرر، `slug` خاطئ، رابط غير `https://`، تاريخ بصيغة غير صالحة، غياب حقل إلزامي، مرجع توافق مكسور).
   - **`warnings`:** فجوات حوكمية موثقة حاليًا يُحافظ على سقفها الأقصى عبر الاختبارات الآلية إلى حين استكمالها في مراحل لاحقة من مصادر موثوقة.

---

## 2. النماذج المستقلة العشرة (بالإضافة لامتداد `OSUpdate`)

| النموذج | `type` | موقع البيانات الفعلي | الحقول الإلزامية | حقول الحوكمة الموصى بها |
|---|---|---|---|---|
| **`Definition`** | `definition` | `server/private/records-data.json` / `src/records-data.js` (`467`) | `id, slug, type, category, title, titleEn, summary, summaryEn, description, descriptionEn, sources (≥2), lastVerified, contentStatus` | `lastReviewedAt, verificationStatus, createdAt, updatedAt, relatedIds, sections, fields, aliases, tags` |
| **`Company`** | `company` | `records-data.*` (`3`) | `id, slug, type, category, title, titleEn, summary, summaryEn, sources (≥1), lastVerified, contentStatus` | `lastReviewedAt, verificationStatus, releaseDate, createdAt, updatedAt, primaryUrl, relatedIds, sections, fields, image` |
| **`Brand`** | `brand` | `records-data.*` (`4`) | نفس حقول `Company` | نفس حقول `Company` |
| **`Device`** | `device` | `records-data.*` (`3`) | نفس حقول `Company` | نفس حقول `Company` مع `imageGallery` |
| **`Product`** | `product` | `records-data.*` (`3`) | نفس حقول `Company` | نفس حقول `Company` مع `imageGallery` |
| **`DriverPackage`** | `driver` | `src/phase4-data.js` (`9`) | `id, type, category, title, titleEn, summary, summaryEn, driverName, driverNameEn, device, deviceEn, manufacturer, manufacturerEn, version, architectures, operatingSystems, officialUrl, lastVerified, sources (≥1), status` | `releaseDate, contentStatus, verificationStatus, slug, sha256, checksum` |
| **`Software`** | `software` | `src/phase4-data.js` (`6`) | `id, type, category, title, titleEn, summary, summaryEn, version, publisher, publisherEn, license, licenseEn, platforms, architectures, officialUrl, releaseDate, lastVerified, sources (≥1), status` | `contentStatus, verificationStatus, slug, sha256, checksum` |
| **`OperatingSystemRelease`** | `os` | `src/phase4-data.js` (`17`) | `id, type, category, title, titleEn, summary, summaryEn, family, familyEn, version, build, channel, architecture, officialUrl, releaseDate, lastVerified, supportUntil, sources (≥1), status` | `contentStatus, verificationStatus, slug, latestUpdate, latestUpdateUrl` |
| **`Source`** | `source` | مدمج في مصفوفات `sources` | `title, publisher, url (https://), verifiedAt (YYYY-MM-DD)` + في السجلات المعرفية: `id, status, usedFor` | `accessedAt, sourceType, license, publishedAt` |
| **`CompatibilityRelation`** | `compatibility` | `src/phase4-data.js` (`5`) | `id, driverId, device, operatingSystem, architecture, status, sourceUrl (https://), verifiedAt (YYYY-MM-DD)` | `osId, sources, contentStatus, verificationStatus, lastVerified` |
| **`OSUpdate`** *(امتداد)* | `os-update` | `src/os-updates-data.js` (`15`) | `id, updateId, family, familyEn, title, titleEn, summary, summaryEn, publishedOn, lastVerified, officialUrl, osReleaseIds, sources (≥1), status` | `contentStatus, verificationStatus, slug` |

---

## 3. مصفوفة الفجوات الحالية (خط الأساس بتاريخ 2026-12-22)

هذه الأعداد مستخرجة مباشرة من الملفات الفعلية ومثبّتة كسقف أعلى في `tests/phase-01-data-architecture.test.cjs` لمنع تدهور الجودة:

| المجموعة / الحقل | الفجوة المرصودة | السبب والتوصية |
|---|---:|---|
| `records`: `verificationStatus` | `35/480` (`22` تعريف + `3` شركة + `4` علامة + `3` جهاز + `3` منتج) | سجلات تاريخية مبكرة؛ تُستكمل بعد المراجعة التحريرية الرسمية. |
| `records`: `lastReviewedAt` | `402/480` (كلها في `definition`) | تواريخ مراجعة تحريرية منفصلة لم تُسجّل بعد لكل الدفعات. |
| `records`: `releaseDate` / `createdAt` / `updatedAt` | `480/480` | لم تُفرض سابقًا على مستوى السجل المفرد (تُحفظ حاليًا على مستوى الملف). |
| `records.sources`: `accessedAt` و`sourceType` | `1,003/1,003` | حقول حوكمة موصى بها لاستيفاء مطابقة `Source` الكاملة. |
| `records.sources`: `license` | `255/1,003` | يُوصى بتوثيق ترخيص المصدر حيثما ينطبق. |
| `phase4`: `contentStatus`, `verificationStatus`, `slug` | كل عناصر `software` (`6`) و`drivers` (`9`) و`operatingSystems` (`17`) و`osUpdates` (`15`) | لم تُضف بعد إلى ملفات المرحلة الرابعة المستقلة. |
| `phase4.drivers`: `releaseDate` | `4/9` | صفحات منتقي تعريفات ديناميكية (HP/NVIDIA/Intel/AMD) بلا إصدار ثابت؛ **لا يُخترع لها تاريخ**. |
| `phase4.compatibility`: `osId` | `5/5` (`null`) | تعتمد على نص `osScope` لأن صفحة المورد لا تحدد الإصدار الفرعي بدقة. |
| `phase4.compatibility`: `sources` | `5/5` | تستخدم `sourceUrl` مفردًا بدل مصفوفة `sources`. |

---

## 4. تشغيل التحقق الآلي

```bash
node --check src/data-schemas.js
node --test tests/phase-01-data-architecture.test.cjs
```

يجب أن تنجح جميع الاختبارات دون أي أخطاء حرجة قبل قبول أي دفعة بيانات أو تعديل مستقبلي.
