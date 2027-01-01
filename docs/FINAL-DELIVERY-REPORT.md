# تقرير التسليم النهائي — حزمة الإصدار المحدّثة (Functivo Knowledge Hub)

**تاريخ التحديث والإصدار:** 2027-01-01  
**المشروع:** Functivo Knowledge Hub (`https://knowledge.functivo.com`)  
**الحالة:** جاهز فنيًا للتسليم والمراجعة النهائية قبل الإطلاق الإنتاجي (Technical Release Candidate — بعد استكمال المرحلة **16A** ودفعات توسعة التعريفات **1–3 من 10**)  
**ملف التحقق من السلامة:** `SHA256SUMS.txt` في جذر المشروع (يضم بصمات SHA-256 وعدد الملفات والحجم الإجمالي، مع استبعاد `node_modules` و`.git` وملف `SHA256SUMS.txt` نفسه).

---

## 1. الملخص التنفيذي

تم استكمال بناء وتدقيق **Functivo Knowledge Hub** وفق متطلبات المخطط الرئيسي (Master Prompt) حتى المرحلة 14B والدفعات الإضافية **15A–15C** والمرحلة **16A** (التفاصيل الموحّدة ونمط السجل التاريخي + ملاحظات إصدارات Firefox 162 وVLC 3.0.24)، بما يشمل قاعدة المعرفة متعددة اللغات (16 لغة مع دعم كامل لـ RTL في العربية والأردية)، أدلة البرامج والتعريفات وأنظمة التشغيل وتحديثاتها، أداة **المقارنة جنبًا إلى جنب (Side-by-Side Comparison Tool)**، وتجهيزات SEO وملفات النشر والأمان، دون المساس بالهوية البصرية أو القوائم أو التوجيهات أو بنية اللغات الـ 16.

---

## 2. الجرد الفعلي الموثّق (Verified Live Inventory)

الأرقام التالية مستخرجة مباشرةً من ملفات البيانات الحية داخل المستودع بتاريخ `2027-01-01` بعد إتمام الدفعات `15A–15C` والمرحلة `16A` ودفعات توسعة التعريفات `1–3 من 10`:

| البند | العدد الموثّق | المصدر الرئيسي |
| --- | ---: | --- |
| **السجلات المعرفية العامة** | **620** | `src/records-data.js` (`1,288` مصدرًا موثّقًا، 100% مغطاة بـ `detailTemplate` و`historyType`) |
| — التعريفات والمفاهيم (`definition`) | 564 | `src/records-data.js` |
| — الأجهزة والعتاد (`device`) | **29** | `src/records-data.js` |
| — الشركات (`company`) | **14** | `src/records-data.js` |
| — العلامات التجارية (`brand`) | 7 | `src/records-data.js` |
| — المنتجات (`product`) | 6 | `src/records-data.js` |
| **المجالات المعرفية (`categories`)** | 13 | `src/data.js` |
| **الموضوعات (`topics`)** | 52 | `src/taxonomy.js` |
| **البرامج والتطبيقات (`software`)** | **16** | `src/phase4-data.js` (بما فيها ملاحظات Firefox `162.0..162.0.2` وVLC `3.0.24`) |
| **التعريفات والبرمجيات الثابتة (`drivers`)** | **43** | `src/phase4-data.js` |
| — تعريفات تتضمن معرّفات عتاد موثّقة (`hardwareIds`) | 2 | `nvidia-geforce-game-ready-62147` و`driver-intel-wifi-6e-ax211-win11` |
| **إصدارات أنظمة التشغيل (`operatingSystems`)** | **26** | `src/phase4-data.js` |
| **تحديثات وتصحيحات أنظمة التشغيل (`osUpdates`)** | **22** | `src/os-updates-data.js` |
| **اللغات المدعومة (`locales`)** | **16** | `src/i18n.js` (`ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id, ur`) |
| **مفاتيح واجهة المستخدم لكل لغة** | **194** | `src/i18n.js` (منها **32** مفتاحًا لأداة المقارنة و**6** مفاتيح لتصنيفات السجل التاريخي `historyType*`) |
| **عناوين خريطة الموقع (`sitemap.xml`)** | **769** | `sitemap.xml` (بإضافة صفحات التعريفات الجديدة وتحديث `lastmod: 2027-01-01`) |
| **فهرس البحث الفوري (`Ctrl+K`)** | **802** | `src/phase9-search.js` |
| **ملفات الاختبارات البرمجية (JS)** | **120** | `tests/` (بإجمالي **514** اختبارات ناجحة) |

### ملخص التوسعات الأخيرة (الدفعات 15A – 15C والمرحلة 16A)
- **الدفعة 15A (الأمن السيبراني ومرجعيات CVE):** إضافة 4 سجلات مرجعية دفاعية موثّقة تحت تصنيف `technology` (`cve-system`, `cve-2024-3094-xz-utils`, `cve-2021-44228-log4shell`, `tls-1-3`) مع روابط ثنائية الاتجاه وإغفال أي نسخ غير موثّقة، واجتياز `tests/phase-58-cybersecurity-cve-batch15a.test.cjs`.
- **الدفعة 15B (الشركات التقنية العالمية):** تخطي السجلات المكررة الموجودة مسبقًا (`advanced-micro-devices`, `intel-corporation`, `nvidia-corporation`)، وإضافة ملف الشركة الموثّق `company-qualcomm` (`QUALCOMM Incorporated`) مع روابط ثنائية الاتجاه عبر `central-processing-unit` و`device-dell-xps-13-9345`، واجتياز `tests/phase-59-companies-batch15b.test.cjs`.
- **الدفعة 15C (المعدات الطبية والصناعية):** إضافة 4 سجلات مرجعية تعليمية (`device-pulse-oximeter` و`device-mri-scanner` في `science` مع إخلاء المسؤولية الطبية باللغات الـ 16، و`device-cnc-milling-machine` و`device-programmable-logic-controller` في `industry`) مع روابط ثنائية الاتجاه والتحقق عبر `tests/phase-60-medical-industrial-batch15c.test.cjs`.
- **المرحلة 16A (التفاصيل الموحّدة ونمط السجل التاريخي + Firefox 162 وVLC 3.0.24):**
  - استكمال ملاحظات إصدار **Mozilla Firefox** لقناة Stable (`162.0.2` بتاريخ `2026-12-21` و`162.0.1` بتاريخ `2026-12-15` و`162.0` بتاريخ `2026-12-08` دون أي إدخال ESR) وملاحظات **VLC 3.0.24 ("Vetinari")** (`2026-09-22` — الإصدار 25 من فرع 3.0، ترقية FFmpeg المدمجة `4.4 -> 8.1.2`، دعم `Flatpak` وبقاء `VLC 4.0` قيد التطوير) مع تغطية كاملة باللغات الـ 16 في `src/phase4-i18n.js` و`src/software-release-notes.js`.
  - تعميم الحقلين `detailTemplate` و`historyType` على جميع السجلات المعرفية الـ 620، وجميع عناصر Phase 4 الـ 71، وجميع تحديثات أنظمة التشغيل الـ 22، مع إضافة سجل مراجعات معياري موثّق لملفَي `tls-1-3` (`RFC 8996`, `RFC 8446`) و`device-pulse-oximeter` (`ISO 80601-2-61`) وعرضه مترجمًا داخل لوحة التفاصيل عبر `src/pages.js` دون عرض تسمية «ملاحظات إصدارات البرامج» على السجلات غير البرمجية.

- **توسعة التعريفات — الدفعة 1 من 10 (+5 تعريفات، `29 -> 34`):** إضافة حزم تعريفات ومرجع Vulkan SDK الموثّقة باللغات الـ 16 دون اختلاق معرّفات عتاد أو أحجام ملفات.
- **توسعة التعريفات — الدفعة 2 من 10: الطابعات والماسحات الضوئية (+5 تعريفات، `34 -> 39`):** إضافة `driver-epson-universal-print-driver`, `driver-brother-hl-l2350dw-suite`, `driver-canon-canoscan-lide400`, `driver-epson-ecotank-l3250-suite`, `driver-canon-imageclass-mf455dw` (`V7.20 (needs version re-check)`) باللغات الـ 16.
- **توسعة التعريفات — الدفعة 3 من 10: الشبكات (Wi-Fi / Bluetooth / Ethernet) (+4 تعريفات، `39 -> 43`):**
  - **تخطي مكرر:** `driver-intel-wireless-wifi-latest` (Intel Wireless Wi-Fi v24.90.0، 2026-12-08، download ID 19351) لمطابقته التامة مع السجل الموجود `driver-intel-wifi-6e-ax211-win11`.
  - **مضاف باللغات الـ 16 (`lastmod: 2027-01-01`):** `driver-intel-wireless-bluetooth-latest` (24.90.0، ID 18649)، `driver-intel-ethernet-complete-pack` (31.4، ID 15084، `Combo Package`)، `driver-intel-killer-performance-suite` (50.26.1103.2762، ID 19779، `Windows 11` فقط، `Combo Package`)، `driver-realtek-pcie-gbe-ethernet` (11.034.50 NetAdapterCx لنظام `Windows 11` مع الإشارة إلى 11.034.20 دون ذكر طرازات شرائح فردية).
  - **مؤجل لعدم توفر بيانات موثّقة:** `driver-realtek-usb-ethernet`, `driver-realtek-rtl8852-wifi`, `driver-realtek-bluetooth-5-driver`, `driver-mediatek-mt792x-wifi`, `driver-broadcom-wireless-bluetooth-ref`.

### ملاحظة تدقيق حول معرّفات العتاد (`hardwareIds`)
يحتوي دليل التعريفات على **43** سجلًا رسميًا، ومن بينها سجلّان يتضمنان حقول `hardwareIds` موثّقة فعليًا (مع عدم تخمين أو اختلاق أي معرّف لباقي السجلات):
- `nvidia-geforce-game-ready-62147`: `PCI\VEN_10DE&DEV_2B85`
- `driver-intel-wifi-6e-ax211-win11`: `PCI\VEN_8086&DEV_51F0`, `PCI\VEN_8086&DEV_51F1`, `PCI\VEN_8086&DEV_7AF0`

### أداة المقارنة جنبًا إلى جنب (Phase 14B)
- **الملفات:** `src/compare.js` و`src/compare.css` (أنماط معزولة ببادئة `.cmp-*` وخصائص CSS منطقية كاملة لدعم RTL دون أي تعديل على الأنماط العامة) و`tests/phase-57-comparison-tool.test.cjs`.
- **القدرات الموثّقة:** مقارنة من 2 إلى 4 عناصر من النوع نفسه (`device` أو `software`)، منع الخلط بين الأنواع والتكرار والعنصر الخامس، إبراز الفروقات بلون + نمط بصري + شارة `≠` مع تطبيع القيم والوحدات، إظهار نص بديل مترجم (`غير موثق / غير متاح`) لكل حقل مفقود دون أي بيانات مختلقة، حفظ الحالة في `sessionStorage` ورابط `?compare=...`، وإتاحة كاملة للوحة المفاتيح (`Esc`، احتجاز التركيز Focus Trap، `aria-live`، و`scope="col|row"`).
- **الصفحات المرتبطة بالأداة:** `catalog.html`, `record.html`, `software.html`, `devices.html`, `category.html`, `search.html`, `saved.html`.

### خط متابعة التحديثات الرسمية الآمن (Phase 13)
- السكربت `scripts/check-official-updates.mjs` وملف `.github/workflows/source-check.yml` يتيحان فحص المصادر الرسمية وروابطها دون كشط (non-scraping) ودون الكتابة فوق السجلات التاريخية أو النشر التلقائي.
- إعداد النطاق الإنتاجي في `src/site-config.js` مضبوط على `https://knowledge.functivo.com` مع وجود `robots.txt` و`sitemap.xml` (769 رابطًا).

---

## 3. ما تم اختباره وتأكيده (Tested & Verified)

| الفحص | النتيجة | التفاصيل |
| --- | --- | --- |
| **فحص بناء الجملة الخادمي والسكربتات (`npm run lint` / `lint_applet`)** | **ناجح (PASS)** | فحص `server/*.mjs` و`scripts/*.mjs` بنجاح تام دون أخطاء. |
| **التجميع والبناء (`compile_applet`)** | **ناجح (PASS)** | اكتمال البناء بنجاح دون أخطاء. |
| **فحص بناء جملة ملفات الواجهة والأداة (`node --check`)** | **ناجح (PASS)** | `src/i18n.js`, `src/compare.js`, `src/pages.js`, `src/phase4.js`, `src/software-release-notes.js` بدون أخطاء. |
| **مجموعة الاختبارات الآلية الكاملة (`node --test`)** | **514 / 514 PASS (0 FAIL)** | عبر **120** ملف اختبار JS، شاملةً تكافؤ اللغات الـ 16 (`194` مفتاحًا)، ونقاء العربية والأردية، وملاحظات Firefox/VLC ومراجعات المعايير، ودليل التعريفات (`43`)، وفهرس `Ctrl+K` (`802`)، وخريطة `sitemap.xml` (`769`). |
| **سلامة بصمات الملفات (`SHA256SUMS.txt`)** | **مؤكّد (Verified)** | بصمات SHA-256 كاملة مع عدد الملفات والحجم الإجمالي، وتم التحقق منها عبر `sha256sum -c --quiet SHA256SUMS.txt`. |

*ملاحظة بيئية:* لم يتم تشغيل اختبار Python الاختياري `tests/test_phase08_os_updates.py` لعدم توفر حزمة `jsonschema` في بيئة التشغيل الحالية؛ وقد تم التحقق من جميع تحديثات أنظمة التشغيل الـ 22 مقابل المخطط الرسمي باستخدام Node.js.

---

## 4. ما يتطلب قرار المالك قبل الإطلاق الإنتاجي (Owner Decisions Required)

جميع العناصر التالية **ليست أخطاء برمجية**، وإنما قرارات وإعدادات إنتاجية تتطلب اعتماد المالك وتزويد البيانات الرسمية قبل التفعيل العلني:

1. **ربط النطاق المخصص (Custom Domain & DNS):**
   - توجيه سجلات DNS للنطاق `knowledge.functivo.com` إلى بيئة الاستضافة الإنتاجية، وتأكيد شهادة SSL/TLS وإعداد متغير البيئة `PUBLIC_SITE_ORIGIN` عند الحاجة.
2. **بيانات اعتماد Supabase الحية (Live Supabase Credentials):**
   - تزويد متغيرات البيئة الإنتاجية (`SUPABASE_URL` و`SUPABASE_ANON_KEY` وأي مفاتيح خادمية عبر الخزينة الآمنة فقط) إذا تقرر تفعيل الحسابات أو الميزات الخادمية؛ الميزات المجتمعية والحسابات تبقى معطّلة افتراضيًا لحين الاعتماد.
3. **ملف `ads.txt` ومعرّف الناشر الحقيقي (Real AdSense Publisher ID):**
   - ملف `ads.txt` **غير موجود حاليًا في جذر المشروع** تفاديًا لإدراج أي معرّف وهمي. عند موافقة Google AdSense، يجب على المالك إنشاء ونشر `ads.txt` بالمعرّف الرسمي (`pub-XXXXXXXXXXXXXXXX`).
4. **تفعيل CMP وGoogle AdSense والتحليلات الاختيارية:**
   - التحليلات والإعلانات مضبوطة على الإيقاف الافتراضي (Privacy-by-default). يلزم اعتماد المالك لمنصة إدارة الموافقة (CMP) متوافقة مع GDPR/TCF قبل تفعيل إعلانات Google AdSense أو التحليلات الاختيارية في الإنتاج.
5. **المراجعة البشرية للتحديثات المقترحة:**
   - مراجعة واعتماد أي تحديثات تُسجَّل في `server/private/pending-updates.json` بواسطة `scripts/check-official-updates.mjs` قبل نشرها (لا يوجد نشر تلقائي).

---

## 5. التحقق من حزمة الإصدار

للتحقق المحلي من سلامة جميع ملفات الحزمة الأساسية (باستثناء `node_modules` و`.git`):

```bash
sha256sum -c --quiet SHA256SUMS.txt
npm run lint
```

**حالة الاعتماد الفني:** `PASS — جاهز لقرار الإطلاق الإنتاجي من المالك`
