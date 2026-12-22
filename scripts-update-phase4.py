from pathlib import Path

root = Path('/mnt/data/functivo_phase04_work')
data_path = root / 'src/phase4-data.js'
s = data_path.read_text(encoding='utf-8')

# Refresh the evidence snapshot date after rechecking the official vendor pages.
s = s.replace('generatedAt: "2026-12-11"', 'generatedAt: "2026-12-14"', 1)
s = s.replace('verifiedAt: "2026-12-11"', 'verifiedAt: "2026-12-14"', 1)
s = s.replace('verifiedAt: "2026-12-11"', 'verifiedAt: "2026-12-14"')
s = s.replace('lastVerified: "2026-12-11"', 'lastVerified: "2026-12-14"')

# The Microsoft release-health snapshot was refreshed on Dec 11, after the previous Dec 10 values.
replacements = {
    'build: "26300.10251 (تحديث 2026-12-10)", buildEn: "26300.10251 (updated 2026-12-10)"':
    'build: "26300.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26300.10253 (KB5143899 — out-of-band update 2026-12-11)"',
    'build: "26200.10251 (تحديث 2026-12-10)", buildEn: "26200.10251 (updated 2026-12-10)"':
    'build: "26200.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26200.10253 (KB5143899 — out-of-band update 2026-12-11)"',
    'build: "28000.3782 (تحديث 2026-12-10)", buildEn: "28000.3782 (updated 2026-12-10)"':
    'build: "28000.3784 (KB5143901 — تحديث خارج النطاق 2026-12-11)", buildEn: "28000.3784 (KB5143901 — out-of-band update 2026-12-11)"',
    'infoUrl: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information"':
    'infoUrl: "https://learn.microsoft.com/ar-sa/windows/release-health/windows11-release-information"',
}
for old, new in replacements.items():
    if old not in s:
        raise SystemExit(f'Missing expected source text: {old}')
    s = s.replace(old, new, 1)

# Enrich each Windows snapshot with its precise out-of-band update identifier and official KB page.
needle_26h2 = 'build: "26300.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26300.10253 (KB5143899 — out-of-band update 2026-12-11)", channel:'
s = s.replace(needle_26h2, needle_26h2.replace(', channel:', ', latestUpdate: "KB5143899 — تحديث تراكمي خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", channel:'), 1)
needle_25h2 = 'build: "26200.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26200.10253 (KB5143899 — out-of-band update 2026-12-11)", channel:'
s = s.replace(needle_25h2, needle_25h2.replace(', channel:', ', latestUpdate: "KB5143899 — تحديث تراكمي خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", channel:'), 1)
needle_26h1 = 'build: "28000.3784 (KB5143901 — تحديث خارج النطاق 2026-12-11)", buildEn: "28000.3784 (KB5143901 — out-of-band update 2026-12-11)", channel:'
s = s.replace(needle_26h1, needle_26h1.replace(', channel:', ', latestUpdate: "KB5143901 — تحديث خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143901 — non-security out-of-band update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/ar-sa/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update", channel:'), 1)

# Reflect the exact update type and current Windows snapshot in the editorial notes.
s = s.replace(
    'تشير Microsoft إلى أن 26H1 مخصص لأجهزة جديدة ولا يُعرض كتحديث موضعي من 24H2 أو 25H2 على الأجهزة الموجودة. تأكد من الطراز وقناة التحديث.',
    'آخر لقطة موثقة: البناء 28000.3784 مع KB5143901 خارج النطاق بتاريخ 11 ديسمبر 2026. توضح Microsoft أن 26H1 مخصص لأجهزة جديدة ولا يُعرض كتحديث موضعي من 24H2 أو 25H2 على الأجهزة الموجودة؛ تحقق من أهلية الطراز قبل الترقية.'
)
s = s.replace(
    'Microsoft states that 26H1 is scoped to new devices and is not offered as an in-place update from 24H2 or 25H2 on existing devices. Check the model and update channel.',
    'Latest verified snapshot: build 28000.3784 with out-of-band KB5143901 dated December 11, 2026. Microsoft scopes 26H1 to new devices and does not offer it as an in-place feature update from 24H2 or 25H2 on existing devices; check model eligibility before upgrading.'
)

# Update Windows source descriptions so the official KB pages are explicit.
s = s.replace(
    'تاريخ الإتاحة والبناء وتواريخ انتهاء الدعم وملاحظة أهلية 26H1.',
    'تاريخ الإتاحة وآخر بناء منشور وتواريخ انتهاء الدعم وملاحظة أهلية 26H1؛ تمت مراجعة اللقطة في 14 ديسمبر 2026.'
)
# Add the exact KB page to the 26H1 record source list.
old = '{ title: "Download Windows 11", publisher: "Microsoft", url: "https://www.microsoft.com/software-download/windows11", usedFor: "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.", verifiedAt: "2026-12-14" }'
new = old + ', { title: "KB5143901 — Windows 11 26H1 out-of-band update", publisher: "Microsoft Support", url: "https://support.microsoft.com/ar-sa/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update", usedFor: "تأكيد البناء 28000.3784 وتاريخ التحديث 11 ديسمبر 2026 وتصنيفه كتحديث خارج النطاق غير أمني.", verifiedAt: "2026-12-14" }'
if old not in s:
    raise SystemExit('Could not find Windows 26H1 source insertion point')
s = s.replace(old, new, 1)
# Add exact KB page for the 26H2 and 25H2 records. Match only the corresponding Download Windows 11 sources.
source_26h2 = '{ title: "Download Windows 11", publisher: "Microsoft", url: "https://www.microsoft.com/software-download/windows11", usedFor: "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.", verifiedAt: "2026-12-14" }'
for _ in range(2):
    if source_26h2 not in s:
        break
    s = s.replace(source_26h2, source_26h2 + ', { title: "KB5143899 — Windows 11 26H2/25H2 out-of-band update", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", usedFor: "تأكيد البناء 26300.10253 أو 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني.", verifiedAt: "2026-12-14" }', 1)

# Do not claim vendor pages prove a specific Windows feature release when they only say Windows 11.
s = s.replace('osId: "windows-11-26h2", device: "Epson EcoTank L3250", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl:', 'osId: null, osScope: "Windows 11 x64 — رقم إصدار الميزات غير محدد في صفحة المورد", osScopeEn: "Windows 11 x64 — feature release not specified by vendor", device: "Epson EcoTank L3250", operatingSystem: "Windows 11 x64 (الإصدار الفرعي غير محدد)", architecture: "x64", status: "listed-by-vendor", sourceUrl:', 1)
s = s.replace('osId: "windows-11-26h2", device: "Epson EcoTank L3250", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl:', 'osId: null, osScope: "Windows 11 x64 — رقم إصدار الميزات غير محدد في صفحة المورد", osScopeEn: "Windows 11 x64 — feature release not specified by vendor", device: "Epson EcoTank L3250", operatingSystem: "Windows 11 x64 (الإصدار الفرعي غير محدد)", architecture: "x64", status: "listed-by-vendor", sourceUrl:', 1)
s = s.replace('osId: "windows-11-26h2", device: "HP LaserJet Pro MFP 4103fdw", operatingSystem: "Windows 11", architecture: "تُحدد حسب الحزمة", status: "os-selector", sourceUrl:', 'osId: null, osScope: "Windows 11 — إصدار النظام والمعمارية يحددهما محدد HP وقت الاختيار", osScopeEn: "Windows 11 — OS release and architecture are determined by HP selector", device: "HP LaserJet Pro MFP 4103fdw", operatingSystem: "Windows 11 (يتطلب اختيار الإصدار)", architecture: "تُحدد حسب الحزمة", status: "os-selector", sourceUrl:', 1)

# Add a precise NVIDIA current driver snapshot next to the general selector.
needle = '''    {
      id: "intel-driver-support-assistant", type: "driver", category: "drivers", title: "Intel Driver & Support Assistant", titleEn: "Intel Driver & Support Assistant",'''
nvidia = '''    {
      id: "nvidia-geforce-game-ready-62147", type: "driver", category: "drivers", title: "NVIDIA GeForce Game Ready Driver 621.47", titleEn: "NVIDIA GeForce Game Ready Driver 621.47",
      summary: "إصدار WHQL من تعريف GeForce Game Ready، منشور في 1 ديسمبر 2026 لأنظمة Windows 10 64-bit وWindows 11؛ يجب مراجعة قائمة البطاقات المدعومة على صفحة NVIDIA.",
      summaryEn: "A WHQL GeForce Game Ready release published on December 1, 2026 for Windows 10 64-bit and Windows 11; review NVIDIA's supported-products list on the release page.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "بطاقات GeForce المدعومة في صفحة الإصدار", deviceEn: "GeForce products listed on the release page",
      driverName: "GeForce Game Ready Driver", driverNameEn: "GeForce Game Ready Driver", version: "621.47 WHQL", releaseDate: "2026-12-01", fileSize: "987.63 MB", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "تسجل صفحة NVIDIA إصدار 621.47 WHQL بتاريخ 1 ديسمبر 2026 لنظامي Windows 10 64-bit وWindows 11. لا يعني ذلك توافقه مع كل بطاقات GeForce؛ راجع قائمة المنتجات المدعومة. توصي NVIDIA لمحمولات الألعاب بمراجعة تعريف الشركة المصنّعة للجهاز عند توفر تعريف معتمد خاص بالطراز.",
      compatibilityEn: "NVIDIA lists version 621.47 WHQL dated December 1, 2026 for Windows 10 64-bit and Windows 11. This does not imply support for every GeForce GPU; review the supported-products list. For gaming notebooks, NVIDIA recommends checking the OEM for model-certified drivers.",
      officialUrl: "https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/", alternateUrl: "https://www.nvidia.com/Download/index.aspx",
      tags: ["NVIDIA", "GeForce", "Game Ready", "621.47", "WHQL", "Windows 11", "Windows 10", "GPU"],
      notes: "الإصدار والحجم والتاريخ من صفحة NVIDIA الخاصة بهذا الإصدار. افتح قسم Supported products قبل التثبيت، ولا تستخدمه لمنتج غير مدرج.",
      notesEn: "Version, size and date are taken from NVIDIA's release page. Review Supported Products before installation and do not use it for an unlisted device.",
      sources: [{ title: "GeForce Game Ready Driver 621.47 WHQL", publisher: "NVIDIA", url: "https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/", usedFor: "رقم الإصدار 621.47 WHQL وتاريخ 1 ديسمبر 2026 وحجم 987.63 MB وأنظمة Windows 10 64-bit وWindows 11 وتحذير تعريفات أجهزة المحمول OEM.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "versioned"
    },
    {
      id: "intel-driver-support-assistant", type: "driver", category: "drivers", title: "Intel Driver & Support Assistant", titleEn: "Intel Driver & Support Assistant",'''
if needle not in s:
    raise SystemExit('Could not find NVIDIA insertion point')
s = s.replace(needle, nvidia, 1)

# Add a product-specific AMD Adrenalin snapshot without replacing the general AMD driver selector.
needle = '''  ],
  operatingSystems: [
    {'''
amd = '''    {
      id: "amd-ryzen-5-9600x-adrenalin-26-11-2", type: "driver", category: "drivers", title: "AMD Ryzen 5 9600X — Adrenalin 26.11.2", titleEn: "AMD Ryzen 5 9600X — Adrenalin 26.11.2",
      summary: "حزمة AMD Software: Adrenalin Edition 26.11.2 WHQL موصى بها، كما تظهر في صفحة الدعم الخاصة بمعالج Ryzen 5 9600X، مع تعريف الرسوميات Radeon المدمجة على المنصات المدعومة.",
      summaryEn: "AMD Software: Adrenalin Edition 26.11.2 WHQL Recommended, listed on the Ryzen 5 9600X support page for supported Radeon graphics configurations.",
      manufacturer: "AMD", manufacturerEn: "AMD", device: "Ryzen 5 9600X — Radeon Graphics", deviceEn: "Ryzen 5 9600X — Radeon Graphics",
      driverName: "AMD Software: Adrenalin Edition", driverNameEn: "AMD Software: Adrenalin Edition", version: "26.11.2 WHQL (Recommended)", releaseDate: "2026-11-18", fileSize: "941 MB", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit"], architectures: ["x64"],
      compatibility: "تظهر الحزمة ضمن صفحة الدعم الرسمية لمعالج Ryzen 5 9600X لنظامي Windows 11 وWindows 10 بنسخة 64-bit. هذه حزمة Adrenalin للرسوميات المتوافقة وليست تعريف Chipset عامًا؛ توصي AMD لأجهزة المحمول وAll-in-One باستخدام تعريفات OEM المخصصة.",
      compatibilityEn: "The Ryzen 5 9600X official support page lists this package for 64-bit Windows 11 and Windows 10. This is the Adrenalin graphics package, not a generic chipset driver; AMD recommends OEM-customized drivers for laptops and all-in-one PCs.",
      officialUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", alternateUrl: "https://www.amd.com/en/support/download/drivers.html",
      tags: ["AMD", "Ryzen 5 9600X", "Adrenalin", "26.11.2", "WHQL", "Radeon Graphics", "Windows 11", "Windows 10"],
      notes: "صفحة AMD الخاصة بـ Ryzen 5 9600X تعرض Adrenalin 26.11.2 WHQL بحجم 941 MB وتاريخ 18 نوفمبر 2026. تحقق من قسم نظام التشغيل في الصفحة قبل التنزيل.",
      notesEn: "AMD's Ryzen 5 9600X page lists Adrenalin 26.11.2 WHQL at 941 MB, dated November 18, 2026. Confirm the OS section on the vendor page before downloading.",
      sources: [{ title: "AMD Ryzen 5 9600X Drivers and Downloads", publisher: "AMD", url: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", usedFor: "إصدار Adrenalin 26.11.2 WHQL وحجم 941 MB وتاريخ 18 نوفمبر 2026 ودعم Windows 11/10 64-bit وتحذير تعريفات OEM.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "versioned"
    }
  ],
  operatingSystems: [
    {'''
# This needle appears once at the transition from drivers to OS records.
if needle not in s:
    raise SystemExit('Could not find AMD insertion point')
s = s.replace(needle, amd, 1)

# Add AMD compatibility rows, with family-level OS scope rather than falsely linking a specific feature release.
old_tail = '''    { id: "compat-hp-4103fdw-win11", driverId: "hp-laserjet-4103fdw-driver-selector", osId: null, osScope: "Windows 11 — إصدار النظام والمعمارية يحددهما محدد HP وقت الاختيار", osScopeEn: "Windows 11 — OS release and architecture are determined by HP selector", device: "HP LaserJet Pro MFP 4103fdw", operatingSystem: "Windows 11 (يتطلب اختيار الإصدار)", architecture: "تُحدد حسب الحزمة", status: "os-selector", sourceUrl: "https://support.hp.com/emea_middle_east-ar/drivers/hp-laserjet-pro-mfp-4101-4104dw-fdn-fdw-printer-series/model/38348000", verifiedAt: "2026-12-14" }
  ]'''
new_tail = '''    { id: "compat-hp-4103fdw-win11", driverId: "hp-laserjet-4103fdw-driver-selector", osId: null, osScope: "Windows 11 — إصدار النظام والمعمارية يحددهما محدد HP وقت الاختيار", osScopeEn: "Windows 11 — OS release and architecture are determined by HP selector", device: "HP LaserJet Pro MFP 4103fdw", operatingSystem: "Windows 11 (يتطلب اختيار الإصدار)", architecture: "تُحدد حسب الحزمة", status: "os-selector", sourceUrl: "https://support.hp.com/emea_middle_east-ar/drivers/hp-laserjet-pro-mfp-4101-4104dw-fdn-fdw-printer-series/model/38348000", verifiedAt: "2026-12-14" },
    { id: "compat-amd-9600x-win11-x64", driverId: "amd-ryzen-5-9600x-adrenalin-26-11-2", osId: null, osScope: "Windows 11 64-bit — دون تحديد إصدار ميزات محدد", osScopeEn: "Windows 11 64-bit — no specific feature release stated", device: "AMD Ryzen 5 9600X — Radeon Graphics", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", verifiedAt: "2026-12-14" },
    { id: "compat-amd-9600x-win10-x64", driverId: "amd-ryzen-5-9600x-adrenalin-26-11-2", osId: null, osScope: "Windows 10 64-bit — دون تحديد إصدار محدد", osScopeEn: "Windows 10 64-bit — no specific release stated", device: "AMD Ryzen 5 9600X — Radeon Graphics", operatingSystem: "Windows 10 64-bit", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", verifiedAt: "2026-12-14" }
  ]'''
if old_tail not in s:
    raise SystemExit('Could not find compatibility array tail')
s = s.replace(old_tail, new_tail, 1)

data_path.write_text(s, encoding='utf-8')

# Improve OS release cards: include KB/OOB metadata and a direct Microsoft KB reference.
js_path = root / 'src/phase4.js'
js = js_path.read_text(encoding='utf-8')
js = js.replace('support: "الدعم حتى", architecture: "المعمارية", requirements:', 'support: "الدعم حتى", architecture: "المعمارية", latestUpdate: "آخر تحديث موثق", updateDetails: "تفاصيل التحديث الرسمية", requirements:', 1)
js = js.replace('support: "Support until", architecture: "Architecture", requirements:', 'support: "Support until", architecture: "Architecture", latestUpdate: "Latest verified update", updateDetails: "Official update details", requirements:', 1)
old_meta = '${meta(text("support"), local(item,"supportUntil","supportUntilEn"))}${meta(text("architecture"), list(item.architecture))}'
new_meta = '${meta(text("support"), local(item,"supportUntil","supportUntilEn"))}${meta(text("architecture"), list(item.architecture))}${item.latestUpdate ? meta(text("latestUpdate"), local(item,"latestUpdate","latestUpdateEn")) : ""}'
if old_meta not in js:
    raise SystemExit('OS metadata render snippet not found')
js = js.replace(old_meta, new_meta, 1)
old_actions = '${safeLink(item.officialUrl,text("official"))}${safeLink(item.infoUrl,text("information"))}'
new_actions = '${safeLink(item.officialUrl,text("official"))}${safeLink(item.infoUrl,text("information"))}${item.latestUpdateUrl ? safeLink(item.latestUpdateUrl,text("updateDetails")) : ""}'
if old_actions not in js:
    raise SystemExit('OS actions render snippet not found')
js = js.replace(old_actions, new_actions, 1)
# Fix the header saved-count calculation: the old render path overwrote the unified count and ignored phase-4 saved entries.
old_count = '''    try {
      const keys = ["functivo-knowledge-hub:saved-v1","functivo-knowledge-hub:saved-topics-v2","functivo-knowledge-hub:saved-records-v1"];
      const count = keys.reduce((sum,key)=>{ const parsed=JSON.parse(localStorage.getItem(key)||"[]"); return sum + (Array.isArray(parsed)?parsed.length:0); },0);
      const saved = $("#savedCount"); if (saved) saved.textContent = String(count);
    } catch { /* Ignore unavailable storage. */ }'''
new_count = '''    updateSavedCount();'''
if old_count not in js:
    raise SystemExit('Old saved counter block not found')
js = js.replace(old_count, new_count, 1)
js_path.write_text(js, encoding='utf-8')

# Strengthen stage-4 tests around fresh versions, source recency, and honest family-level compatibility.
test_path = root / 'tests/phase-04-catalog.test.cjs'
t = test_path.read_text(encoding='utf-8')
t = t.replace("assert.equal(data.verifiedAt, '2026-12-11');", "assert.equal(data.verifiedAt, '2026-12-14');")
t = t.replace("assert.ok(data.drivers.length >= 7, 'at least seven driver references');", "assert.ok(data.drivers.length >= 9, 'at least nine driver references including current versioned driver snapshots');")
t = t.replace("assert.ok(ids.has(row.osId), `compatibility OS reference missing: ${row.osId}`);", "if (row.osId) assert.ok(ids.has(row.osId), `compatibility OS reference missing: ${row.osId}`);\n  else assert.ok(row.osScope && row.osScopeEn, `family-level compatibility must declare its scope: ${row.id}`);")
t = t.replace("assert.ok(windows.build.includes('26300.10251'), 'Windows 11 26H2 build must match the latest Microsoft snapshot checked on 2026-12-11');", "assert.ok(windows.build.includes('26300.10253') && windows.build.includes('KB5143899'), 'Windows 11 26H2 must use the Dec 11 OOB build and KB');\nassert.equal(windows.latestUpdateUrl, 'https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update');")
t = t.replace("assert.ok(windows25 && windows25.build.includes('26200.10251'), 'Windows 11 25H2 must include the current source-listed build');", "assert.ok(windows25 && windows25.build.includes('26200.10253') && windows25.build.includes('KB5143899'), 'Windows 11 25H2 must include the Dec 11 OOB build and KB');")
t = t.replace("assert.ok(windows26h1.build.includes('28000.3782'), 'Windows 11 26H1 build must match the current Microsoft snapshot');", "assert.ok(windows26h1.build.includes('28000.3784') && windows26h1.build.includes('KB5143901'), 'Windows 11 26H1 must include the Dec 11 OOB build and KB');")
insert = '''const nvidiaSnapshot = data.drivers.find(x => x.id === 'nvidia-geforce-game-ready-62147');
assert.equal(nvidiaSnapshot.version, '621.47 WHQL');
assert.equal(nvidiaSnapshot.releaseDate, '2026-12-01');
assert.ok(nvidiaSnapshot.operatingSystems.includes('Windows 11') && nvidiaSnapshot.operatingSystems.includes('Windows 10 64-bit'));
assert.ok(nvidiaSnapshot.notes.includes('Supported products'));
const amdSnapshot = data.drivers.find(x => x.id === 'amd-ryzen-5-9600x-adrenalin-26-11-2');
assert.equal(amdSnapshot.version, '26.11.2 WHQL (Recommended)');
assert.equal(amdSnapshot.releaseDate, '2026-11-18');
assert.ok(amdSnapshot.operatingSystems.includes('Windows 11 64-bit'));
assert.equal(data.compatibility.find(x => x.id === 'compat-epson-l3250-win11-x64').osId, null, 'Epson page specifies Windows 11 x64 but not a feature release');
assert.equal(data.compatibility.find(x => x.id === 'compat-hp-4103fdw-win11').osId, null, 'HP selector does not establish one fixed OS release');
assert.ok(data.compatibility.find(x => x.id === 'compat-amd-9600x-win11-x64'));
'''
anchor = "const hp = data.drivers.find(x => x.id === 'hp-laserjet-4103fdw-driver-selector');"
if anchor not in t:
    raise SystemExit('Test insertion anchor missing')
t = t.replace(anchor, insert + anchor, 1)
t = t.replace("assert.ok(schema.includes(`CREATE TABLE IF NOT EXISTS ${table}`), `SQL schema table missing: ${table}`);", "assert.ok(schema.includes(`CREATE TABLE IF NOT EXISTS ${table}`), `SQL schema table missing: ${table}`);")
# Ensure the saved counter cannot regress by omitting the Phase 04 storage key.
t += "\nconst p4Controller = fs.readFileSync(path.join(root, 'src/phase4.js'), 'utf8');\nassert.ok(p4Controller.includes('SAVED_PHASE4_KEY') && p4Controller.includes('updateSavedCount();'), 'Phase 04 saved items must contribute to the shared header counter');\n"
test_path.write_text(t, encoding='utf-8')

# Update phase docs and changelog with the refreshed snapshot and known limitations.
model_path = root / 'docs/PHASE-04-DATA-MODEL.md'
model = model_path.read_text(encoding='utf-8')
model = model.replace('**تاريخ لقطة البيانات:** 11 ديسمبر 2026', '**تاريخ لقطة البيانات:** 14 ديسمبر 2026')
model = model.replace('| تعريفات الأجهزة (`drivers.html`) | 7 |', '| تعريفات الأجهزة (`drivers.html`) | 9 |')
model = model.replace('Windows 11 26H2: البناء 26300.10251، وتحديث 10 ديسمبر 2026.\n- Windows 11 25H2: البناء 26200.10251، وتحديث 10 ديسمبر 2026.\n- Windows 11 26H1: البناء 28000.3782، وتحديث 10 ديسمبر 2026.', 'Windows 11 26H2: البناء 26300.10253 مع KB5143899، تحديث OOB غير أمني بتاريخ 11 ديسمبر 2026.\n- Windows 11 25H2: البناء 26200.10253 مع KB5143899، تحديث OOB غير أمني بتاريخ 11 ديسمبر 2026.\n- Windows 11 26H1: البناء 28000.3784 مع KB5143901، تحديث OOB غير أمني بتاريخ 11 ديسمبر 2026؛ يظل الإصدار مخصصًا لفئة الأجهزة الجديدة.')
model = model.replace('HP وNVIDIA وAMD: تستخدم سجلات محدد الشركة عندما يتطلب الإصدار والطراز ونظام التشغيل اختيارًا تفاعليًا؛ لا يُختلق رقم إصدار.', 'HP وNVIDIA وAMD: تحتفظ بسجلات محدد الشركة عند الحاجة، مع إضافة لقطات إصدارات مثبتة عند وجود صفحة رسمية محددة (NVIDIA 621.47 WHQL وAMD Adrenalin 26.11.2 WHQL). لا تعني هذه اللقطات دعم كل طراز؛ اتبع قائمة المنتجات المدعومة وتحذيرات OEM.')
model = model.replace('تاريخ التحقق الموجود في بيانات المصدر هو 2026-12-11.', 'تمت مراجعة مصادر العينة في 2026-12-14. Windows: KB5143899 للإصدارات 26H2 و25H2، وKB5143901 للإصدار 26H1. الروابط والإصدارات لقطات مصدرية وليست مزامنة تلقائية.')
model = model.replace('- Microsoft Windows 11: <https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information>', '- Microsoft Windows 11: <https://learn.microsoft.com/ar-sa/windows/release-health/windows11-release-information>\n- Windows 11 KB5143899 (26H2/25H2): <https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update>\n- Windows 11 KB5143901 (26H1): <https://support.microsoft.com/ar-sa/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update>')
model = model.replace('- NVIDIA: <https://www.nvidia.com/Download/index.aspx>', '- NVIDIA selector: <https://www.nvidia.com/Download/index.aspx>\n- NVIDIA GeForce Game Ready 621.47: <https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/>')
model = model.replace('- AMD: <https://www.amd.com/en/support/download/drivers.html>', '- AMD selector: <https://www.amd.com/en/support/download/drivers.html>\n- AMD Ryzen 5 9600X Adrenalin 26.11.2: <https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html>')
model_path.write_text(model, encoding='utf-8')

report_path = root / 'docs/PHASE-04-TEST-REPORT.md'
report = report_path.read_text(encoding='utf-8')
report = report.replace('**تاريخ لقطة المصادر:** 11 ديسمبر 2026', '**تاريخ لقطة المصادر:** 14 ديسمبر 2026')
report = report.replace('| مركز التعريفات | 7 سجلات,', '| مركز التعريفات | 9 سجلات,')
report = report.replace('| مركز التعريفات | 7 سجلات،', '| مركز التعريفات | 9 سجلات،')
report = report.replace('Windows 11 26H2 و25H2 و26H1،', 'Windows 11 26H2 و25H2 و26H1،')
report = report.replace('تاريخ التحقق', 'تاريخ التحقق')
report = report.replace('تم استكمال واجهات وأساس بيانات المرحلة الرابعة فوق المشروع السابق، مع الحفاظ على الصفحات والبيانات والاختبارات الخاصة بالمراحل 1–3 ومكوّن البطاقات.', 'تمت مراجعة وتحسين واجهات وبيانات المرحلة الرابعة فوق المشروع السابق، مع الحفاظ على الصفحات والبيانات والاختبارات الخاصة بالمراحل 1–3 ومكوّن البطاقات. أُحدثت لقطة Windows إلى 11 ديسمبر، وأُضيفت لقطتا NVIDIA وAMD المحددتان، وأُصلح عداد المحفوظات ونطاق علاقات التوافق.')
report = report.replace('مطابقة أبنية Windows 11 الثلاثة مع لقطة Microsoft في 10 ديسمبر 2026، وإظهار تواريخ الدعم.', 'مطابقة أبنية Windows 11 الثلاثة مع لقطة Microsoft في 11 ديسمبر 2026: 26H2/25H2 build 10253، و26H1 build 3784، مع أرقام KB الصحيحة وتواريخ الدعم.')
report = report.replace('عدم توسيع توافق macOS 27 إلى أجهزة Intel، وعدم إضافة Windows 11 إلى قائمة Intel DSA دون تأكيد المصدر المستخدم.', 'عدم توسيع توافق macOS 27 إلى أجهزة Intel، وعدم إضافة Windows 11 إلى قائمة Intel DSA دون تأكيد المصدر المستخدم. عدم نسبة دعم Windows 11 26H2 تحديدًا إلى سجلات Epson/HP عندما لا يحدد المورد إصدار الميزات.')
report = report.replace('- سجلات محددات الشركات مثل HP وNVIDIA وAMD لا تعني وجود رقم تنزيل ثابت؛ يجب إدخال الطراز والنظام في صفحة المورد للحصول على الحزمة الدقيقة.', '- سجلات محددات الشركات مثل HP وNVIDIA وAMD لا تعني وجود رقم تنزيل ثابت؛ يجب إدخال الطراز والنظام في صفحة المورد للحصول على الحزمة الدقيقة. أضيفت لقطتا NVIDIA 621.47 WHQL وAMD Adrenalin 26.11.2 WHQL كنطاقين محددين، ولا تحلان محل المحدد العام.')
report = report.replace('**المرحلة الرابعة مكتملة ضمن نطاق النسخة الأمامية الثابتة والبيانات المرجعية الموثقة.**', '**المرحلة الرابعة محدثة ضمن نطاق النسخة الأمامية الثابتة والبيانات المرجعية الموثقة.**')
report_path.write_text(report, encoding='utf-8')

change_path = root / 'CHANGELOG.md'
change = change_path.read_text(encoding='utf-8') if change_path.exists() else '# سجل التغييرات\n'
change += '''\n## 2026-12-14 — Phase 04 current-source refresh\n\n- Updated Windows 11 26H2/25H2 to build 26300.10253/26200.10253 (KB5143899) and 26H1 to build 28000.3784 (KB5143901), based on Microsoft’s Dec 11 OOB release notes.\n- Added official versioned driver snapshots: NVIDIA GeForce Game Ready 621.47 WHQL and AMD Adrenalin 26.11.2 WHQL for Ryzen 5 9600X.\n- Corrected compatibility relationships to remain OS-family-level when vendors do not specify a Windows feature release.\n- Fixed the Phase 04 header saved counter so Phase 04 local bookmarks remain included after page render.\n- Re-verified release records against official vendor pages as of 2026-12-14.\n'''
change_path.write_text(change, encoding='utf-8')

print('Updated Phase 04 data, UI, tests, docs and changelog.')
