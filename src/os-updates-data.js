/* Phase 08 — Operating-system release snapshots and official update records.
   Source snapshots verified on 2026-12-16. No live update feed is implied. */
(() => {
  "use strict";
  const P = window.FUNCTIVO_PHASE4;
  if (!P) throw new Error("Phase 04 catalog must load before Phase 08 OS data.");
  const additions = [
  {
    "id": "windows-11-24h2-ee",
    "type": "os",
    "category": "operating-systems",
    "family": "Windows",
    "familyEn": "Windows",
    "title": "Windows 11 Enterprise / Education",
    "titleEn": "Windows 11 Enterprise / Education",
    "version": "24H2",
    "build": "26100.10253 (KB5143899)",
    "buildEn": "26100.10253 (KB5143899)",
    "channel": "إصدار عام — نطاق المؤسسات والتعليم",
    "channelEn": "General Availability — Enterprise/Education scope",
    "releaseDate": "2024-10-01",
    "architecture": [
      "x64",
      "ARM64"
    ],
    "supportUntil": "12 أكتوبر 2027 — Enterprise / Education فقط",
    "supportUntilEn": "October 12, 2027 — Enterprise / Education only",
    "summary": "سجل إصدار 24H2 هنا مقيّد بنطاق Enterprise/Education في تحديث KB5143899؛ لا يُمثل أهلية Home أو Pro لهذا التحديث.",
    "summaryEn": "This 24H2 snapshot is scoped to Enterprise/Education for KB5143899; it does not represent Home or Pro applicability for that update.",
    "requirements": "تحقق من Edition والبناء المثبت قبل استخدام مرجع KB5143899. صفحة Microsoft تحدد نطاق التحديث لهذه النسخ فقط.",
    "requirementsEn": "Check the installed edition and build before using KB5143899. Microsoft scopes this update to these editions only.",
    "officialUrl": "https://www.microsoft.com/software-download/windows11",
    "infoUrl": "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
    "tags": [
      "Windows 11",
      "24H2",
      "Enterprise",
      "Education",
      "KB5143899"
    ],
    "notes": "تُراجع المشكلات المعروفة وفق النص الحالي ونطاق كل إصدار في صفحة دعم Microsoft.",
    "notesEn": "Consult the current Microsoft support article for the latest known-issue scope; no previous installation-code note is carried forward here.",
    "sources": [
      {
        "title": "KB5143899 — Windows 11 24H2/25H2/26H2",
        "publisher": "Microsoft Support",
        "url": "https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update",
        "usedFor": "نطاق الإصدارات، ورقم البناء ⁦26100.10253⁩، ونطاق المشكلة المعروفة لإصدار ⁦24H2 Enterprise/Education⁩.",
        "usedForEn": "Edition scope, build 26100.10253 and the known issue scope for 24H2 Enterprise/Education.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Windows 11 release information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
        "usedFor": "تواريخ دورة حياة الإصدار ⁦24H2⁩ وسياق الإطلاق.",
        "usedForEn": "24H2 lifecycle dates and release context.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "debian-13-8",
    "type": "os",
    "category": "operating-systems",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Debian",
    "titleEn": "Debian",
    "version": "13.8 — Trixie",
    "build": "13.8",
    "buildEn": "13.8",
    "channel": "إصدار مستقر نقطي",
    "channelEn": "Stable point release",
    "releaseDate": "2026-11-21",
    "architecture": [
      "amd64",
      "arm64",
      "armhf",
      "ppc64el",
      "riscv64",
      "s390x"
    ],
    "supportUntil": "الدعم الكامل حتى 9 أغسطس 2028؛ LTS حتى 30 يونيو 2030",
    "supportUntilEn": "Full support until August 9, 2028; LTS until June 30, 2030",
    "summary": "تحديث نقطي مستقر لـDebian 13 يتضمن تصحيحات أمنية وإصلاحات للمشكلات الجادة؛ لا يمثل إصدارًا رئيسيًا جديدًا.",
    "summaryEn": "A stable point update for Debian 13 containing security fixes and corrections for serious problems; it is not a new major release.",
    "requirements": "تختلف المتطلبات حسب بيئة سطح المكتب والمعمارية والحزم المختارة. راجع ملاحظات الإصدار الرسمية وقائمة المعماريات.",
    "requirementsEn": "Requirements depend on desktop environment, architecture and selected packages. Review the official release notes and architecture list.",
    "officialUrl": "https://www.debian.org/distrib/",
    "infoUrl": "https://www.debian.org/releases/trixie/",
    "tags": [
      "Debian",
      "13.8",
      "Trixie",
      "Linux",
      "Stable"
    ],
    "notes": "تاريخ الدعم المعروض هو لدورة Debian 13 العامة وLTS، وليس ضمانًا لكل حزمة أو جهاز. تحقّق من حالة حزمك الخاصة.",
    "notesEn": "The displayed support period is for the Debian 13 release cycle and LTS, not a guarantee for every package or device. Check package-specific support.",
    "sources": [
      {
        "title": "Debian 13.8 released",
        "publisher": "Debian Project",
        "url": "https://www.debian.org/News/2026/20261121",
        "usedFor": "تاريخ الإصدار ونطاق التحديث النقطي.",
        "usedForEn": "Release date and point-release scope.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Debian 13 release information",
        "publisher": "Debian Project",
        "url": "https://www.debian.org/releases/trixie/",
        "usedFor": "تواريخ دورة الحياة والمعماريات المدعومة.",
        "usedForEn": "Lifecycle dates and supported architectures.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "macos-27-3-golden-gate",
    "type": "os",
    "category": "operating-systems",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Golden Gate",
    "titleEn": "macOS Golden Gate",
    "version": "27.3",
    "build": "26C62",
    "buildEn": "26C62",
    "channel": "تحديث نظام",
    "channelEn": "OS update",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple Silicon"
    ],
    "supportUntil": "تحقق حسب طراز Mac المدعوم",
    "supportUntilEn": "Check supported Mac model",
    "summary": "تحديث macOS Golden Gate 27.3 الصادر في 14 ديسمبر 2026؛ أهلية التحديث تعتمد على طراز Mac المدعوم.",
    "summaryEn": "macOS Golden Gate 27.3 released on December 14, 2026; update eligibility depends on supported Mac model.",
    "requirements": "تحقق من قائمة أجهزة Mac المتوافقة لدى Apple واستخدم Software Update لعرض التحديث المتاح لطرازك.",
    "requirementsEn": "Check Apple’s compatible Mac list and use Software Update to see the update available for your model.",
    "officialUrl": "https://support.apple.com/en-us/127255",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "macOS",
      "27.3",
      "Golden Gate",
      "26C62"
    ],
    "notes": "لا يُعرض تاريخ نهاية دعم موحد هنا؛ دعم macOS مرتبط بأجهزة Apple وإصداراتها المحددة.",
    "notesEn": "No single end-of-support date is shown; macOS support is tied to Apple’s supported devices and releases.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ إصدار ⁦macOS 27.3⁩ وإدراج النشرة الأمنية.",
        "usedForEn": "macOS 27.3 release date and security release listing.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "macOS 27.3 build 26C62",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "رقم البناء وتاريخ الإصدار.",
        "usedForEn": "Build number and release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "macos-26-7-4-tahoe",
    "type": "os",
    "category": "operating-systems",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Tahoe",
    "titleEn": "macOS Tahoe",
    "version": "26.7.4",
    "build": "غير محدد في ملخص السجل",
    "buildEn": "Not stated in the summary record",
    "channel": "تحديث أمني",
    "channelEn": "Security update",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple Silicon",
      "Intel Mac (supported models only)"
    ],
    "supportUntil": "بحسب قائمة أجهزة Mac المدعومة",
    "supportUntilEn": "According to supported Mac models",
    "summary": "تحديث أمني لفرع macOS Tahoe أدرجته Apple في 14 ديسمبر 2026.",
    "summaryEn": "A security update for the macOS Tahoe branch listed by Apple on December 14, 2026.",
    "requirements": "تختلف أهلية التحديث حسب طراز Mac. راجع محتوى الأمان ودعم الجهاز لدى Apple.",
    "requirementsEn": "Update eligibility differs by Mac model. Review Apple security content and device support.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "macOS Tahoe",
      "26.7.4",
      "Security"
    ],
    "notes": "رقم البناء التفصيلي غير مثبت في السجل المختصر؛ لا نستنتجه.",
    "notesEn": "The detailed build number is not established in this summary record and is not inferred.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ إصدار ⁦macOS Tahoe 26.7.4⁩.",
        "usedForEn": "macOS Tahoe 26.7.4 release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "macos-15-8-4-sequoia",
    "type": "os",
    "category": "operating-systems",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Sequoia",
    "titleEn": "macOS Sequoia",
    "version": "15.8.4",
    "build": "غير محدد في ملخص السجل",
    "buildEn": "Not stated in the summary record",
    "channel": "تحديث أمني",
    "channelEn": "Security update",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple Silicon",
      "Intel Mac (supported models only)"
    ],
    "supportUntil": "بحسب قائمة أجهزة Mac المدعومة",
    "supportUntilEn": "According to supported Mac models",
    "summary": "تحديث أمني لفرع macOS Sequoia نشرته Apple في 14 ديسمبر 2026.",
    "summaryEn": "A security update for the macOS Sequoia branch released by Apple on December 14, 2026.",
    "requirements": "تحقق من توافق طراز Mac من صفحة Apple، لأن التحديثات القديمة قد تكون مخصصة لأجهزة لا يدعمها الفرع الأحدث.",
    "requirementsEn": "Check Mac model eligibility with Apple; older branches may target devices not supported by the newest branch.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "macOS Sequoia",
      "15.8.4",
      "Security"
    ],
    "notes": "رقم البناء التفصيلي غير مثبت في السجل المختصر؛ لا نستنتجه.",
    "notesEn": "The detailed build number is not established in this summary record and is not inferred.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ إصدار ⁦macOS Sequoia 15.8.4⁩.",
        "usedForEn": "macOS Sequoia 15.8.4 release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ios-27-3",
    "type": "os",
    "category": "operating-systems",
    "family": "iOS",
    "familyEn": "iOS",
    "title": "iOS",
    "titleEn": "iOS",
    "version": "27.3",
    "build": "24C69",
    "buildEn": "24C69",
    "channel": "تحديث نظام",
    "channelEn": "OS update",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple mobile devices"
    ],
    "supportUntil": "حسب قائمة أجهزة iPhone المدعومة",
    "supportUntilEn": "According to supported iPhone list",
    "summary": "إصدار iOS 27.3 بتاريخ 14 ديسمبر 2026، والبناء 24C69 وفق قائمة Apple.",
    "summaryEn": "iOS 27.3 dated December 14, 2026, build 24C69 according to Apple release listings.",
    "requirements": "يظهر التحديث للأجهزة المؤهلة فقط. تحقق من قائمة الأجهزة المدعومة لدى Apple.",
    "requirementsEn": "The update is offered only to eligible devices. Check Apple’s supported device list.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "iOS",
      "27.3",
      "24C69",
      "iPhone"
    ],
    "notes": "النسخة السابقة 26.7.4 مخصصة لبعض الأجهزة الأقدم؛ لا تفترض أن كل جهاز يحصل على 27.3.",
    "notesEn": "The older 26.7.4 branch is intended for some older devices; do not assume every device receives 27.3.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ إصدار ⁦iOS 27.3⁩ والتحديث الأمني.",
        "usedForEn": "iOS 27.3 release date and security update.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "iOS 27.3 build 24C69",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "رقم البناء وتاريخ الإصدار.",
        "usedForEn": "Build and release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ios-26-7-4",
    "type": "os",
    "category": "operating-systems",
    "family": "iOS",
    "familyEn": "iOS",
    "title": "iOS",
    "titleEn": "iOS",
    "version": "26.7.4",
    "build": "غير مثبت في سجل المصدر المختصر",
    "buildEn": "Not established in the short source record",
    "channel": "تحديث أمني لفرع سابق",
    "channelEn": "Security update for an earlier branch",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple mobile devices"
    ],
    "supportUntil": "حسب الأجهزة المؤهلة لهذا الفرع",
    "supportUntilEn": "According to devices eligible for this branch",
    "summary": "تحديث أمني لفرع iOS 26.7.4 لبعض أجهزة iPhone الأقدم حسب قائمة Apple.",
    "summaryEn": "A security update for iOS 26.7.4 for some older iPhone devices according to Apple.",
    "requirements": "تحقق من أن طراز iPhone ضمن قائمة الأجهزة التي تتلقى هذا الفرع.",
    "requirementsEn": "Confirm that the iPhone model is included in devices receiving this branch.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "iOS",
      "26.7.4",
      "Security"
    ],
    "notes": "لا توجد هنا قائمة مستقلة بالطرازات؛ راجع صفحة Apple الرسمية قبل افتراض الاستحقاق.",
    "notesEn": "This record does not include a model-by-model list; consult Apple’s official page before assuming eligibility.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ الإصدار الأمني لـ⁦iOS 26.7.4⁩.",
        "usedForEn": "iOS 26.7.4 security release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ipados-27-3",
    "type": "os",
    "category": "operating-systems",
    "family": "iPadOS",
    "familyEn": "iPadOS",
    "title": "iPadOS",
    "titleEn": "iPadOS",
    "version": "27.3",
    "build": "24C69",
    "buildEn": "24C69",
    "channel": "تحديث نظام",
    "channelEn": "OS update",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple iPad devices"
    ],
    "supportUntil": "حسب قائمة أجهزة iPad المدعومة",
    "supportUntilEn": "According to supported iPad list",
    "summary": "إصدار iPadOS 27.3 بتاريخ 14 ديسمبر 2026، والبناء 24C69.",
    "summaryEn": "iPadOS 27.3 released on December 14, 2026, build 24C69.",
    "requirements": "يظهر التحديث للأجهزة المؤهلة فقط. تحقق من قائمة أجهزة iPad المتوافقة.",
    "requirementsEn": "The update is offered only to eligible devices. Check compatible iPad models.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "iPadOS",
      "27.3",
      "24C69",
      "iPad"
    ],
    "notes": "لا يُفترض أن تتطابق أهلية iOS وiPadOS في جميع الطرازات؛ تحقق من قائمة Apple الخاصة بكل نظام.",
    "notesEn": "iOS and iPadOS eligibility should not be assumed identical across all models; check Apple’s list for each platform.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ إصدار ⁦iPadOS 27.3⁩ وإدراج النشرة الأمنية.",
        "usedForEn": "iPadOS 27.3 release date and security listing.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "iPadOS 27.3 build 24C69",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "رقم البناء وتاريخ الإصدار.",
        "usedForEn": "Build and release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ipados-26-7-4",
    "type": "os",
    "category": "operating-systems",
    "family": "iPadOS",
    "familyEn": "iPadOS",
    "title": "iPadOS",
    "titleEn": "iPadOS",
    "version": "26.7.4",
    "build": "غير مثبت في سجل المصدر المختصر",
    "buildEn": "Not established in the short source record",
    "channel": "تحديث أمني لفرع سابق",
    "channelEn": "Security update for an earlier branch",
    "releaseDate": "2026-12-14",
    "architecture": [
      "Apple iPad devices"
    ],
    "supportUntil": "حسب الأجهزة المؤهلة لهذا الفرع",
    "supportUntilEn": "According to devices eligible for this branch",
    "summary": "تحديث أمني لفرع iPadOS 26.7.4 لبعض أجهزة iPad الأقدم حسب قائمة Apple.",
    "summaryEn": "A security update for iPadOS 26.7.4 for some older iPad devices according to Apple.",
    "requirements": "تحقق من طراز iPad المدعوم قبل اعتماد هذا التحديث له.",
    "requirementsEn": "Check the supported iPad model before assigning this update to it.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://support.apple.com/en-us/100100",
    "tags": [
      "Apple",
      "iPadOS",
      "26.7.4",
      "Security"
    ],
    "notes": "لا توجد قائمة طرازات كاملة داخل هذا السجل المختصر؛ صفحة Apple هي المرجع النهائي.",
    "notesEn": "A complete model list is not included in this snapshot; Apple’s page remains authoritative.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ الإصدار الأمني لـ⁦iPadOS 26.7.4⁩.",
        "usedForEn": "iPadOS 26.7.4 security release date.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "android-17",
    "type": "os",
    "category": "operating-systems",
    "family": "Android",
    "familyEn": "Android",
    "title": "Android",
    "titleEn": "Android",
    "version": "17",
    "build": "AOSP tag android-17.0.0_r2 · CP4A.261205.010",
    "buildEn": "AOSP tag android-17.0.0_r2 · CP4A.261205.010",
    "channel": "إصدار منصة",
    "channelEn": "Platform release",
    "releaseDate": "2026-06-10",
    "architecture": [
      "حسب الشركة المصنعة والجهاز"
    ],
    "architectureEn": [
      "Vendor/device dependent"
    ],
    "supportUntil": "تحدد الشركة المصنعة مدة التحديث لكل طراز",
    "supportUntilEn": "Each manufacturer defines update support per model",
    "summary": "Android 17 منصة أُطلقت في 2026؛ وصول التحديثات إلى الأجهزة وتواريخها يختلف حسب الشركة والطراز والمنطقة.",
    "summaryEn": "Android 17 is a 2026 platform release; device rollout and update timing vary by manufacturer, model and region.",
    "requirements": "تحقق من صفحة الشركة المصنعة لجهازك، ولا تعتبر إصدار AOSP متاحًا تلقائيًا لكل هاتف Android.",
    "requirementsEn": "Check your device manufacturer’s support page. An AOSP release does not mean it is available for every Android phone.",
    "officialUrl": "https://source.android.com/",
    "infoUrl": "https://developer.android.com/about/versions/17",
    "tags": [
      "Android",
      "Android 17",
      "AOSP",
      "Google",
      "Security patch"
    ],
    "notes": "يشير مستوى تصحيح الأمان 2026-12-05 إلى معالجة مستوى التصحيحات المحدد في نشرة Android، لكنه لا يثبت أن كل جهاز تلقى التحديث.",
    "notesEn": "Security patch level 2026-12-05 corresponds to the Android bulletin level; it does not prove every device has received the update.",
    "sources": [
      {
        "title": "Android 17 AOSP build tags",
        "publisher": "Android Open Source Project",
        "url": "https://source.android.com/docs/setup/reference/build-numbers",
        "usedFor": "وسم ⁦Android 17⁩ ومرجع البناء ⁦CP4A.261205.010⁩.",
        "usedForEn": "Android 17 tag and CP4A.261205.010 build reference.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Android 17 release notes",
        "publisher": "Android Developers",
        "url": "https://developer.android.com/about/versions/17",
        "usedFor": "إصدار المنصة وسياق إطلاق الميزات.",
        "usedForEn": "Platform version and feature-release context.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "chromeos-16868-39-0",
    "type": "os",
    "category": "operating-systems",
    "family": "ChromeOS",
    "familyEn": "ChromeOS",
    "title": "ChromeOS Stable",
    "titleEn": "ChromeOS Stable",
    "version": "16868.39.0",
    "build": "OS 16868.39.0 · Chrome 158.0.8127.135",
    "buildEn": "OS 16868.39.0 · Chrome 158.0.8127.135",
    "channel": "القناة المستقرة",
    "channelEn": "Stable channel",
    "releaseDate": "2026-12-09",
    "architecture": [
      "حسب جهاز Chromebook"
    ],
    "supportUntil": "تاريخ AUE يختلف حسب طراز الجهاز",
    "supportUntilEn": "AUE date varies by Chromebook model",
    "summary": "نظام التشغيل المملوك من Google لأجهزة Chromebook والمصمم لسير عمل يعتمد على السحابة والأمان؛ مشتق من ChromiumOS مفتوح المصدر ذي جذور Linux وأول إصدار له كان في 15 يونيو 2011. (تحديث القناة المستقرة 9 ديسمبر 2026؛ تختلف أهلية الأجهزة ومدة الدعم حسب الطراز.)",
    "summaryEn": "Google's proprietary operating system for Chromebooks, designed around cloud-first workflows and security; derived from open-source ChromiumOS with Linux roots (first released June 15, 2011). (Stable snapshot December 9, 2026; eligibility varies by model.)",
    "requirements": "تحقق من تاريخ Auto Update Expiration (AUE) لطراز Chromebook المحدد. لا توجد نهاية دعم واحدة لكل أجهزة ChromeOS.",
    "requirementsEn": "Check the Auto Update Expiration (AUE) for the exact Chromebook model. ChromeOS has no single end-of-support date for all devices.",
    "officialUrl": "https://chromeos.google",
    "infoUrl": "https://www.chromium.org",
    "tags": [
      "ChromeOS",
      "ChromiumOS",
      "Linux",
      "16868.39.0",
      "Chrome 158",
      "Stable",
      "Chromebook"
    ],
    "notes": "أول إصدار لنظام ChromeOS كان بتاريخ 15 يونيو 2011 وهو مشتق من ChromiumOS مفتوح المصدر. أشار سجل Stable المؤرخ 9 ديسمبر 2026 إلى CVE-2026-148024 ضمن CacheStorage بدرجة High.",
    "notesEn": "ChromeOS first released on June 15, 2011 and is derived from open-source ChromiumOS (Linux roots). The December 9, 2026 Stable release notes listed CVE-2026-148024 in CacheStorage with High severity.",
    "sources": [
      {
        "title": "ChromeOS Official Website",
        "publisher": "Google",
        "url": "https://chromeos.google",
        "usedFor": "الصفحة الرسمية لنظام ChromeOS وأجهزة Chromebook.",
        "verifiedAt": "2026-12-30"
      },
      {
        "title": "Chromium Projects Official Website",
        "publisher": "Chromium",
        "url": "https://www.chromium.org",
        "usedFor": "توثيق المشروع مفتوح المصدر ChromiumOS ذي الجذور في Linux.",
        "verifiedAt": "2026-12-30"
      },
      {
        "title": "Chrome Releases — Stable Channel Update",
        "publisher": "Google Chrome",
        "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-chromeos_01698210247.html",
        "usedFor": "إصدار نظام التشغيل ⁦ChromeOS 16868.39.0⁩، وإصدار المتصفح ⁦158.0.8127.135⁩، وتاريخ 9 ديسمبر، والمشكلة الأمنية.",
        "usedForEn": "ChromeOS OS version 16868.39.0, browser version 158.0.8127.135, Dec 9, and security issue.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-30",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "fedora-45",
    "type": "os",
    "category": "operating-systems",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Fedora Workstation",
    "titleEn": "Fedora Workstation",
    "version": "45",
    "build": "45 (GNOME 51)",
    "buildEn": "45 (GNOME 51)",
    "channel": "إصدار مستقر",
    "channelEn": "Stable release",
    "releaseDate": "2026-11-03",
    "architecture": [
      "x86_64",
      "aarch64"
    ],
    "supportUntil": "2027-12-08",
    "supportUntilEn": "2027-12-08",
    "summary": "إصدار سطح المكتب من توزيعة Fedora Linux المجتمعية برعاية Red Hat؛ صدر Fedora Linux 45 في 3 نوفمبر 2026 مع Workstation 45 وبيئة GNOME 51.",
    "summaryEn": "The desktop edition of Fedora Linux, a community-supported Linux distribution sponsored by Red Hat; Fedora Linux 45 released November 3, 2026 ships Workstation 45 with GNOME 51.",
    "requirements": "تحقق من توافق العتاد وبطاقات الرسوميات ومعماريات x86_64 أو ARM64 قبل الترقية أو التثبيت النظيف.",
    "requirementsEn": "Verify hardware, GPU driver support, and x86_64 or aarch64 architecture compatibility before upgrading.",
    "officialUrl": "https://www.fedoraproject.org/en/workstation/",
    "infoUrl": "https://docs.fedoraproject.org/en-US/release-notes/f45/",
    "tags": [
      "Fedora",
      "Fedora 45",
      "GNOME 51",
      "Red Hat",
      "Linux",
      "Workstation",
      "RPM"
    ],
    "notes": "حتى 2026-12-30: يشحن Fedora Linux 45 (3 نوفمبر 2026) إصدار Workstation 45 مع GNOME 51. الإصدار السابق هو Fedora 44 (أبريل 2026). تاريخ نهاية الدعم المدرج لـFedora 45 هو 2027-12-08.",
    "notesEn": "As of 2026-12-30: Fedora Linux 45 (November 3, 2026) ships Workstation 45 with GNOME 51. Fedora 44 (April 2026) is the previous release. Fedora 45 end of life is listed as 2027-12-08.",
    "sources": [
      {
        "title": "Fedora Workstation Official Page",
        "publisher": "Fedora Project",
        "url": "https://www.fedoraproject.org/en/workstation/",
        "usedFor": "الصفحة الرسمية لإصدار Fedora Workstation المدعوم مجتمعياً وبرعاية Red Hat.",
        "verifiedAt": "2026-12-30"
      },
      {
        "title": "Fedora Linux 45 Release Notes",
        "publisher": "Fedora Project",
        "url": "https://docs.fedoraproject.org/en-US/release-notes/f45/",
        "usedFor": "توثيق Fedora Linux 45 مع GNOME 51 وتاريخ نهاية الدعم 2027-12-08.",
        "verifiedAt": "2026-12-30"
      }
    ],
    "lastVerified": "2026-12-30",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "linux-mint-27-adrien",
    "type": "os",
    "category": "operating-systems",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Linux Mint LTS",
    "titleEn": "Linux Mint LTS",
    "version": "27 — Adrien",
    "build": "27 (Ubuntu Resolute)",
    "buildEn": "27 (Ubuntu Resolute)",
    "channel": "دعم طويل الأمد (LTS)",
    "channelEn": "Long-term support (LTS)",
    "releaseDate": "2026-12-18",
    "architecture": [
      "x86_64"
    ],
    "supportUntil": "2031",
    "supportUntilEn": "2031",
    "summary": "توزيعة Linux مكتبية مبنية على Ubuntu؛ صدر Linux Mint 27 \"Adrien\" في 18 ديسمبر 2026 كإصدار دعم طويل الأمد (LTS) مدعوم حتى 2031 على قاعدة Ubuntu Resolute.",
    "summaryEn": "Ubuntu-based desktop Linux distribution; Linux Mint 27 \"Adrien\" was released December 18, 2026 as an LTS release supported until 2031 on an Ubuntu Resolute package base.",
    "requirements": "مخصص لأجهزة x86_64؛ تحقق من بصمة ملف ISO الرسمية وتوقيع GPG قبل إنشاء وسيط التثبيت.",
    "requirementsEn": "Targets x86_64 systems; verify the official ISO checksum and GPG signature before creating installation media.",
    "officialUrl": "https://linuxmint.com",
    "infoUrl": "https://linuxmint.com/download.php",
    "tags": [
      "Linux Mint",
      "Adrien",
      "Linux Mint 27",
      "Ubuntu Resolute",
      "22.3 Zena",
      "LTS",
      "Linux"
    ],
    "notes": "حتى 2026-12-30: يستند Linux Mint 27 \"Adrien\" إلى قاعدة حزم Ubuntu Resolute مع دعم حتى 2031. يظل Linux Mint 22.3 \"Zena\" مدعوماً حتى أبريل 2029 وتتوفر مسارات ترقية من 22.3 إلى 27.",
    "notesEn": "As of 2026-12-30: Linux Mint 27 \"Adrien\" uses an Ubuntu Resolute package base with LTS support until 2031. Linux Mint 22.3 \"Zena\" remains supported until April 2029, and upgrades from 22.3 to 27 are available.",
    "sources": [
      {
        "title": "Linux Mint Official Website",
        "publisher": "Linux Mint",
        "url": "https://linuxmint.com",
        "usedFor": "الصفحة الرسمية لتوزيعة Linux Mint وإعلان دعم 27 \"Adrien\" حتى 2031.",
        "verifiedAt": "2026-12-30"
      },
      {
        "title": "Linux Mint Official Downloads",
        "publisher": "Linux Mint",
        "url": "https://linuxmint.com/download.php",
        "usedFor": "صفحة التنزيل الرسمية لإصدار Linux Mint 27 وتوفر الترقية من 22.3 \"Zena\".",
        "verifiedAt": "2026-12-30"
      }
    ],
    "lastVerified": "2026-12-30",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ubuntu-24-04-5-lts",
    "type": "os",
    "category": "operating-systems",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Ubuntu LTS",
    "titleEn": "Ubuntu LTS",
    "version": "24.04.5 LTS — Noble Numbat",
    "build": "24.04.5",
    "buildEn": "24.04.5",
    "channel": "دعم طويل الأمد (LTS)",
    "channelEn": "Long-term support (LTS)",
    "releaseDate": "2026-09-10",
    "architecture": [
      "Intel/AMD 64-bit",
      "ARM64"
    ],
    "supportUntil": "دعم قياسي 5 سنوات من الإطلاق (مايو 2029) + تغطية إضافية عبر Ubuntu Pro",
    "supportUntilEn": "5-year standard support from launch (May 2029), extendable via Ubuntu Pro",
    "summary": "تحديث نقطي مستقر لسلسلة Ubuntu 24.04 LTS من تطوير Canonical، بدعم قياسي 5 سنوات حتى مايو 2029 وما يزال مستخدماً على نطاق واسع في الخوادم وأجهزة العمل.",
    "summaryEn": "Stable point release of Canonical's Ubuntu 24.04 LTS branch with 5-year standard support through May 2029, widely deployed across servers and workstations.",
    "requirements": "لا يمثل إصداراً رئيسياً جديداً؛ اختر صورة amd64 أو arm64 المطابقة من أرشيف Canonical الرسمي.",
    "requirementsEn": "Point release rather than a major upgrade; select the matching amd64 or arm64 image from Canonical's official archive.",
    "officialUrl": "https://releases.ubuntu.com/24.04/",
    "infoUrl": "https://ubuntu.com/about/release-cycle",
    "tags": [
      "Ubuntu",
      "Ubuntu 24.04 LTS",
      "Canonical",
      "24.04.5",
      "Noble Numbat",
      "LTS",
      "Linux"
    ],
    "notes": "أُطلق معه تحديث سريع 24.04.5.1 LTS؛ راجع ملاحظات Canonical عند التثبيت الجديد.",
    "notesEn": "Accompanied by the quick-fix refresh 24.04.5.1 LTS; check Canonical release notes for fresh installations.",
    "sources": [
      {
        "title": "Ubuntu 24.04 LTS Releases Archive",
        "publisher": "Canonical",
        "url": "https://releases.ubuntu.com/24.04/",
        "usedFor": "تأكيد تحديث النقطة 24.04.5 LTS وتاريخ نشره في 10 سبتمبر 2026.",
        "verifiedAt": "2026-12-23"
      },
      {
        "title": "Ubuntu Release Cycle",
        "publisher": "Canonical",
        "url": "https://ubuntu.com/about/release-cycle",
        "usedFor": "توثيق مدة الدعم القياسي لنسخ LTS.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "windows-server-2025",
    "type": "os",
    "category": "operating-systems",
    "family": "Windows Server",
    "familyEn": "Windows Server",
    "title": "Windows Server",
    "titleEn": "Windows Server",
    "version": "2025 (LTSC)",
    "build": "26100",
    "buildEn": "26100",
    "channel": "قناة الخدمة طويلة الأمد (LTSC)",
    "channelEn": "Long-Term Servicing Channel (LTSC)",
    "releaseDate": "2024-11-01",
    "architecture": [
      "x64"
    ],
    "supportUntil": "الأساسي: 2029-11-13 · الممتد: 2034-11-14",
    "supportUntilEn": "Mainstream: 2029-11-13 · Extended: 2034-11-14",
    "summary": "نظام تشغيل خوادم من Microsoft ضمن قناة LTSC، مخصص للبنية التحتية المؤسسية وخدمات الدليل والمحاكاة الافتراضية.",
    "summaryEn": "Microsoft's LTSC server operating system built for enterprise infrastructure, directory services, and virtualization.",
    "requirements": "تحقق من قائمة الأجهزة المعتمدة (Windows Server Catalog) ومتطلبات الترقية والترخيص قبل النشر في بيئة إنتاج.",
    "requirementsEn": "Validate certified server hardware and licensing requirements prior to production deployment.",
    "officialUrl": "https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-release-info",
    "infoUrl": "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025",
    "tags": [
      "Windows Server",
      "2025",
      "LTSC",
      "Build 26100",
      "Microsoft",
      "Server"
    ],
    "notes": "نظام خوادم منفصل تماماً عن إصدارات سطح المكتب Windows 11، وتخضع تحديثاته الشهرية لسياسة دعم LTSC.",
    "notesEn": "Distinct enterprise server platform separate from Windows 11 client releases, serviced on the LTSC lifecycle.",
    "sources": [
      {
        "title": "Windows Server Release Information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-release-info",
        "usedFor": "تاريخ الإتاحة (1 نوفمبر 2024) ورقم البناء الأولي 26100 ودورة حياة LTSC.",
        "verifiedAt": "2026-12-23"
      },
      {
        "title": "Windows Server 2025 Lifecycle",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025",
        "usedFor": "تواريخ انتهاء الدعم الأساسي (2029-11-13) والممتد (2034-11-14).",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "freebsd-15-2-release",
    "type": "os",
    "category": "operating-systems",
    "family": "BSD",
    "familyEn": "BSD",
    "title": "FreeBSD",
    "titleEn": "FreeBSD",
    "version": "15.2-RELEASE",
    "build": "15.2-RELEASE",
    "buildEn": "15.2-RELEASE",
    "channel": "إصدار إنتاج مستقر",
    "channelEn": "Production release",
    "releaseDate": "2026-12-15",
    "architecture": [
      "amd64",
      "arm64",
      "riscv64",
      "powerpc64"
    ],
    "supportUntil": "تحقق من جدول دعم فروع FreeBSD الرسمي",
    "supportUntilEn": "Check the official FreeBSD security support lifecycle table",
    "summary": "نظام تشغيل شبيه بـ Unix مفتوح المصدر ومستقل عن نواة Linux، يُستخدم في الخوادم والشبكات والتخزين ZFS.",
    "summaryEn": "An open-source Unix-like BSD operating system independent of the Linux kernel, widely used for servers, networking, and ZFS storage.",
    "requirements": "راجع قائمة توافق العتاد الخاصة بفرع 15.2 قبل الترقية أو التثبيت على خوادم الإنتاج.",
    "requirementsEn": "Review the official 15.2 hardware compatibility notes before deploying on production servers.",
    "officialUrl": "https://www.freebsd.org/releases/15.2R/",
    "infoUrl": "https://www.freebsd.org/security/",
    "tags": [
      "FreeBSD",
      "15.2-RELEASE",
      "BSD",
      "Unix",
      "ZFS",
      "Server"
    ],
    "notes": "يتبع FreeBSD ترخيص BSD ويمثل عائلة أنظمة تشغيل مستقلة تماماً عن توزيعات Linux.",
    "notesEn": "Licensed under BSD terms and represents an OS family distinct from Linux distributions.",
    "sources": [
      {
        "title": "FreeBSD 15.2-RELEASE Announcement & Information",
        "publisher": "The FreeBSD Project",
        "url": "https://www.freebsd.org/releases/15.2R/",
        "usedFor": "تأكيد رقم الإصدار 15.2-RELEASE وتاريخ إطلاقه في 15 ديسمبر 2026.",
        "verifiedAt": "2026-12-23"
      },
      {
        "title": "FreeBSD Security & Supported Releases",
        "publisher": "The FreeBSD Project",
        "url": "https://www.freebsd.org/security/",
        "usedFor": "مرجع سياسة الدعم والتحديثات الأمنية الرسمية.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "debian-12-15",
    "type": "os",
    "category": "operating-systems",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Debian 12 (Bookworm)",
    "titleEn": "Debian 12 (Bookworm)",
    "version": "12.15 — Bookworm",
    "build": "12.15 (LTS)",
    "buildEn": "12.15 (LTS)",
    "channel": "دعم طويل الأمد (LTS)",
    "channelEn": "Long-term support (LTS)",
    "releaseDate": "2026-07-11",
    "architecture": [
      "amd64",
      "arm64",
      "armhf",
      "i386",
      "ppc64el"
    ],
    "supportUntil": "الدعم القياسي انتهى في 11 يوليو 2026 · دعم LTS حتى 30 يونيو 2028",
    "supportUntilEn": "Regular support ended July 11, 2026 · LTS until June 30, 2028",
    "summary": "توزيعة Debian 12 (Bookworm) من Debian Project (أُطلقت في 10 يونيو 2023، وآخر إصدار نقطي قياسي 12.15 بتاريخ 11 يوليو 2026) مع تغطية LTS مستمرة حتى يونيو 2028.",
    "summaryEn": "Debian 12 (Bookworm) by the Debian Project (initially launched June 10, 2023; final standard point release 12.15 on July 11, 2026) with ongoing LTS support through June 2028.",
    "requirements": "تشمل معماريات Debian 12 LTS الرسمية كلاً من amd64 وi386 وarm64 وarmhf وppc64el؛ استخدم أداة debian-security-support لفحص حالة الحزم.",
    "requirementsEn": "Official Debian 12 LTS covers amd64, i386, arm64, armhf, and ppc64el; use debian-security-support to audit installed package coverage.",
    "officialUrl": "https://www.debian.org/releases/bookworm/",
    "infoUrl": "https://wiki.debian.org/LTS",
    "tags": [
      "Debian",
      "Debian 12",
      "Bookworm",
      "12.15",
      "Debian Project",
      "LTS",
      "Linux"
    ],
    "notes": "بدأ الإطلاق الأولي لـ Debian 12 في 10 يونيو 2023، وانتقل رسمياً إلى فريق Debian LTS في 12 يوليو 2026 بعد الإصدار النقطي 12.15 حتى 30 يونيو 2028.",
    "notesEn": "Debian 12 initially launched on June 10, 2023, and handed over to the Debian LTS team on July 12, 2026 following point release 12.15, running through June 30, 2028.",
    "sources": [
      {
        "title": "Debian 12 (Bookworm) Release Information",
        "publisher": "Debian Project",
        "url": "https://www.debian.org/releases/bookworm/",
        "usedFor": "توثيق سلسلة Debian 12 Bookworm والإصدار النقطي النهائي 12.15 وتواريخ الدعم الرسمية.",
        "verifiedAt": "2026-12-28"
      },
      {
        "title": "Debian Long Term Support (LTS)",
        "publisher": "Debian Project",
        "url": "https://wiki.debian.org/LTS",
        "usedFor": "تأكيد دورة دعم Debian 12 LTS حتى 30 يونيو 2028 والمعماريات المشمولة في LTS.",
        "verifiedAt": "2026-12-28"
      }
    ],
    "lastVerified": "2026-12-28",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "android-15",
    "type": "os",
    "category": "operating-systems",
    "family": "Android",
    "familyEn": "Android",
    "title": "Android 15",
    "titleEn": "Android 15",
    "version": "15 (API 35)",
    "build": "AOSP API 35 — Vanilla Ice Cream",
    "buildEn": "AOSP API 35 — Vanilla Ice Cream",
    "channel": "إصدار منصة",
    "channelEn": "Platform release",
    "releaseDate": "2024-09-03",
    "architecture": [
      "ARM64 (vendor/device dependent)",
      "x86_64 (emulator)"
    ],
    "supportUntil": "تحدد Google وشركات تصنيع الأجهزة مدة التحديثات الأمنية لكل طراز؛ يستهدف Google Play مستوى API 35 بدءاً من أغسطس 2025",
    "supportUntilEn": "Security lifecycle varies by OEM and Pixel model policy; Google Play target API 35 baseline effective August 31, 2025",
    "summary": "نظام Android 15 (مستوى API 35) من تطوير Google؛ أُتيح مصدر AOSP في 3 سبتمبر 2024 وطُرح لأجهزة Pixel في 15 أكتوبر 2024 مع تحسينات الأمان وEdge-to-Edge.",
    "summaryEn": "Android 15 (API level 35) developed by Google; released to AOSP on September 3, 2024 and rolled out to Pixel devices on October 15, 2024 with security and edge-to-edge updates.",
    "requirements": "يعتمد توفر التحديث على جدول الشركة المصنعة والطراز وشركة الاتصالات؛ راجع بوابة مطوري Android لمتطلبات API 35.",
    "requirementsEn": "Update delivery depends on the OEM, device model, and carrier schedule; consult Android Developers for API 35 compatibility rules.",
    "officialUrl": "https://source.android.com/",
    "infoUrl": "https://developer.android.com/about/versions/15",
    "tags": [
      "Android",
      "Android 15",
      "Google",
      "API 35",
      "AOSP",
      "Vanilla Ice Cream"
    ],
    "notes": "فُتحت شيفرة Android 15 في مستودع AOSP بتاريخ 3 سبتمبر 2024، وتُدار التحديثات الشهرية لاحقاً عبر نشرات أمان Android وسياسة دعم كل مُصنّع.",
    "notesEn": "Android 15 source code dropped in AOSP on September 3, 2024; ongoing security patches follow monthly Android Security Bulletins and per-vendor support windows.",
    "sources": [
      {
        "title": "Android 15 Overview & Release Notes",
        "publisher": "Google / Android Developers",
        "url": "https://developer.android.com/about/versions/15",
        "usedFor": "رقم الإصدار Android 15 ومستوى API 35 وملاحظات المنصة الرسمية.",
        "verifiedAt": "2026-12-28"
      },
      {
        "title": "Android 15 is released to AOSP",
        "publisher": "Google / Android Developers Blog",
        "url": "https://android-developers.googleblog.com/2024/09/android-15-is-released-to-aosp.html",
        "usedFor": "تأكيد تاريخ إطلاق مصدر AOSP في 3 سبتمبر 2024 وبدء دورة التوزيع.",
        "verifiedAt": "2026-12-28"
      }
    ],
    "lastVerified": "2026-12-28",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  },
  {
    "id": "ios-18-7-13",
    "type": "os",
    "category": "operating-systems",
    "family": "iOS",
    "familyEn": "iOS",
    "title": "iOS 18",
    "titleEn": "iOS 18",
    "version": "18.7.13",
    "build": "فرع iOS 18 الأمني",
    "buildEn": "iOS 18 security branch",
    "channel": "تحديث أمني لفرع iOS 18",
    "channelEn": "iOS 18 security branch",
    "releaseDate": "2026-12-21",
    "architecture": [
      "Apple mobile devices (A-series ARM64)"
    ],
    "supportUntil": "تحديثات أمان دورية من Apple للأجهزة المؤهلة على فرع iOS 18 وفق نشرة support.apple.com/100100",
    "supportUntilEn": "Ongoing Apple security updates for eligible devices on the iOS 18 branch per support.apple.com/100100",
    "summary": "نظام iOS 18 من شركة Apple (أُطلق أول مرة في 16 سبتمبر 2024، ووصل فرعه الأمني إلى 18.7.13 بتاريخ 21 ديسمبر 2026 لتصحيحات الأمان المستمرة).",
    "summaryEn": "Apple iOS 18 (initially released September 16, 2024, with security maintenance branch reaching 18.7.13 on December 21, 2026 for eligible devices).",
    "requirements": "تقتصر أهلية التحديث على طرازات iPhone المدعومة من Apple؛ راجع جدول تحديثات أمان Apple قبل الترقية.",
    "requirementsEn": "Eligibility is scoped to Apple-supported iPhone models; consult Apple Security Releases to verify model and patch status.",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "infoUrl": "https://developer.apple.com/news/releases/",
    "tags": [
      "Apple",
      "iOS",
      "iOS 18",
      "18.7.13",
      "iPhone",
      "Security"
    ],
    "notes": "أُطلق iOS 18.0 في 16 سبتمبر 2024، وتواصل Apple إصدار تحديثات أمنية لفرع 18.7.x (مثل 18.7.13 في 21 ديسمبر 2026) للأجهزة التي تبقى على هذا الفرع.",
    "notesEn": "iOS 18.0 debuted on September 16, 2024, and Apple continues issuing backported 18.7.x security patches such as 18.7.13 (December 21, 2026) for eligible devices.",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Inc.",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "توثيق فرع iOS 18 وإصدار التحديث الأمني 18.7.13 بتاريخ 21 ديسمبر 2026.",
        "verifiedAt": "2026-12-28"
      },
      {
        "title": "Apple Releases — Developer Portal",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "سجل إصدارات منصة Apple وملاحظات الأنظمة الرسمية.",
        "verifiedAt": "2026-12-28"
      }
    ],
    "lastVerified": "2026-12-28",
    "status": "source-snapshot",
    "detailTemplate": "os-release-detail",
    "historyType": "release"
  }
];
  const i18nOs = window.FUNCTIVO_PHASE4_I18N?.operatingSystems || {};
  const LOCALES = ["es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const cap = (l) => l.charAt(0).toUpperCase() + l.slice(1);
  const existing = new Set((P.operatingSystems || []).map(item => item.id));
  for (const item of additions) {
    const trans = i18nOs[item.id];
    if (trans) {
      for (const l of LOCALES) {
        const pair = trans[l];
        if (!pair) continue;
        const C = cap(l);
        item[`title${C}`] = pair[0];
        item[`summary${C}`] = pair[1];
      }
    }
    if (!existing.has(item.id)) P.operatingSystems.push(item);
  }
  P.osUpdates = [
  {
    "id": "windows-kb5143899-2026-12",
    "updateId": "KB5143899",
    "family": "Windows",
    "familyEn": "Windows",
    "title": "Windows 11 — KB5143899",
    "titleEn": "Windows 11 — KB5143899",
    "publishedOn": "2026-12-11",
    "classification": "non_security",
    "updateType": "out-of-band cumulative",
    "osReleaseIds": [
      "windows-11-26h2",
      "windows-11-25h2",
      "windows-11-24h2-ee"
    ],
    "affectedBuilds": [
      "26300.10253 (26H2)",
      "26200.10253 (25H2)",
      "26100.10253 (24H2 Enterprise/Education only)"
    ],
    "summary": "تحديث تراكمي خارج النطاق غير أمني. ينطبق على Windows 11 26H2 و25H2 بكل النسخ، وعلى 24H2 بنسختي Enterprise/Education فقط.",
    "summaryEn": "Non-security out-of-band cumulative update. Applies to Windows 11 26H2 and 25H2 across editions, and 24H2 Enterprise/Education only.",
    "changes": [
      {
        "type": "fix",
        "text": "معالجة مشكلة مرتبطة بملفات تعريف Bluetooth Hands-Free Profile وPhone Link.",
        "textEn": "Addresses an issue involving Bluetooth Hands-Free Profile and Phone Link."
      },
      {
        "type": "fix",
        "text": "معالجة مشكلة Autodesk Desktop Connector ضمن النطاق الموضح في مقال الدعم.",
        "textEn": "Addresses an Autodesk Desktop Connector issue within the scope described by the support article."
      }
    ],
    "knownIssues": [
      {
        "text": "قد تصبح بعض الملفات التي يزامنها Autodesk Desktop Connector غير قابلة للقراءة بعد تحديثها. توثق Microsoft المشكلة لكل من 26H2 و25H2، وكذلك 24H2 Enterprise/Education فقط ضمن نطاق 24H2.",
        "textEn": "Some files synchronized through Autodesk Desktop Connector may become unreadable after updates. Microsoft documents the issue for 26H2 and 25H2, and for 24H2 Enterprise/Education only within the 24H2 scope.",
        "appliesTo": ["windows-11-26h2", "windows-11-25h2", "windows-11-24h2-ee"]
      }
    ],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update",
    "sources": [
      {
        "title": "KB5143899 — Windows 11 24H2/25H2/26H2",
        "publisher": "Microsoft Support",
        "url": "https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update",
        "usedFor": "نطاق انطباق التحديث وتصنيفه وتاريخ نشره وأرقام البناء والإصلاحات والمشكلة المعروفة المحدودة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "windows-kb5143901-2026-12",
    "updateId": "KB5143901",
    "family": "Windows",
    "familyEn": "Windows",
    "title": "Windows 11 26H1 — KB5143901",
    "titleEn": "Windows 11 26H1 — KB5143901",
    "publishedOn": "2026-12-11",
    "classification": "non_security",
    "updateType": "out-of-band",
    "osReleaseIds": [
      "windows-11-26h1"
    ],
    "affectedBuilds": [
      "28000.3784"
    ],
    "summary": "تحديث خارج النطاق غير أمني لنسخة Windows 11 26H1، بناء 28000.3784.",
    "summaryEn": "Non-security out-of-band update for Windows 11 version 26H1, build 28000.3784.",
    "changes": [
      {
        "type": "fix",
        "text": "إصلاح مشكلة مكالمات Bluetooth Hands-Free Profile (HFP-HF) التي قد تؤثر في Microsoft Phone Link.",
        "textEn": "Fixes a Bluetooth Hands-Free Profile (HFP-HF) calling issue that could affect Microsoft Phone Link."
      }
    ],
    "knownIssues": [
      {
        "text": "قد تصبح بعض الملفات المزامنة عبر Autodesk Desktop Connector غير قابلة للقراءة في ظروف محددة؛ راجع وصف Microsoft ونطاقه.",
        "textEn": "Some files synchronized through Autodesk Desktop Connector may become unreadable under specific conditions; review Microsoft's description and scope.",
        "appliesTo": ["windows-11-26h1"]
      }
    ],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update",
    "sources": [
      {
        "title": "KB5143901 — Windows 11 26H1",
        "publisher": "Microsoft Support",
        "url": "https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update",
        "usedFor": "نطاق انطباق التحديث ورقم البناء وتاريخه وتصنيفه.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-macos-27-3",
    "updateId": "macOS 27.3",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Golden Gate 27.3",
    "titleEn": "macOS Golden Gate 27.3",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "macos-27-3-golden-gate"
    ],
    "affectedBuilds": [
      "26C62"
    ],
    "summary": "تحديث أمني لـmacOS Golden Gate 27.3 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for macOS Golden Gate 27.3, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦macOS 27.3⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-ios-27-3",
    "updateId": "iOS 27.3",
    "family": "iOS",
    "familyEn": "iOS",
    "title": "iOS 27.3",
    "titleEn": "iOS 27.3",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "ios-27-3"
    ],
    "affectedBuilds": [
      "24C69"
    ],
    "summary": "تحديث أمني لـiOS 27.3 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for iOS 27.3, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦iOS 27.3⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-ipados-27-3",
    "updateId": "iPadOS 27.3",
    "family": "iPadOS",
    "familyEn": "iPadOS",
    "title": "iPadOS 27.3",
    "titleEn": "iPadOS 27.3",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "ipados-27-3"
    ],
    "affectedBuilds": [
      "24C69"
    ],
    "summary": "تحديث أمني لـiPadOS 27.3 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for iPadOS 27.3, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦iPadOS 27.3⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-ios-26-7-4",
    "updateId": "iOS 26.7.4",
    "family": "iOS",
    "familyEn": "iOS",
    "title": "iOS 26.7.4",
    "titleEn": "iOS 26.7.4",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "ios-26-7-4"
    ],
    "affectedBuilds": [],
    "summary": "تحديث أمني لـiOS 26.7.4 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for iOS 26.7.4, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦iOS 26.7.4⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-ipados-26-7-4",
    "updateId": "iPadOS 26.7.4",
    "family": "iPadOS",
    "familyEn": "iPadOS",
    "title": "iPadOS 26.7.4",
    "titleEn": "iPadOS 26.7.4",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "ipados-26-7-4"
    ],
    "affectedBuilds": [],
    "summary": "تحديث أمني لـiPadOS 26.7.4 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for iPadOS 26.7.4, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦iPadOS 26.7.4⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-macos-tahoe-26-7-4",
    "updateId": "macOS 26.7.4",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Tahoe 26.7.4",
    "titleEn": "macOS Tahoe 26.7.4",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "macos-26-7-4-tahoe"
    ],
    "affectedBuilds": [],
    "summary": "تحديث أمني لـmacOS Tahoe 26.7.4 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for macOS Tahoe 26.7.4, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦macOS 26.7.4⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "apple-macos-sequoia-15-8-4",
    "updateId": "macOS 15.8.4",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Sequoia 15.8.4",
    "titleEn": "macOS Sequoia 15.8.4",
    "publishedOn": "2026-12-14",
    "classification": "security",
    "updateType": "security release",
    "osReleaseIds": [
      "macos-15-8-4-sequoia"
    ],
    "affectedBuilds": [],
    "summary": "تحديث أمني لـmacOS Sequoia 15.8.4 منشور في 14 ديسمبر 2026 حسب صفحة Apple لتحديثات الأمان.",
    "summaryEn": "Security update for macOS Sequoia 15.8.4, released on December 14, 2026, according to Apple security releases.",
    "changes": [
      {
        "type": "security",
        "text": "راجِع محتوى الأمان الرسمي لمعرفة الثغرات والإصلاحات والإصدارات المتأثرة.",
        "textEn": "Consult the official security content for vulnerabilities, fixes and affected versions."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/100100",
    "sources": [
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ نشر التحديث الأمني لنظام ⁦macOS 15.8.4⁩ وفرع المنصة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "android-security-bulletin-2026-12",
    "updateId": "Android Security Bulletin 2026-12",
    "family": "Android",
    "familyEn": "Android",
    "title": "نشرة أمان Android — ديسمبر 2026",
    "titleEn": "Android Security Bulletin — December 2026",
    "publishedOn": "2026-12-07",
    "classification": "security",
    "updateType": "monthly security bulletin",
    "osReleaseIds": [
      "android-17"
    ],
    "affectedBuilds": [
      "Security patch level 2026-12-05 or later"
    ],
    "summary": "نشرة الأمان الشهرية المنشورة في 7 ديسمبر 2026. مستويات التصحيح 2026-12-05 أو أحدث تعالج المشكلات الواردة بالنشرة، مع اختلاف وصولها حسب الشركة والطراز.",
    "summaryEn": "Monthly bulletin published December 7, 2026. Security patch level 2026-12-05 or later addresses the listed issues; rollout varies by manufacturer and model.",
    "changes": [
      {
        "type": "security",
        "text": "تتضمن النشرة إصلاحات أمنية بمستويات تصحيح 5 ديسمبر 2026 أو أحدث.",
        "textEn": "The bulletin contains security fixes at patch level December 5, 2026 or later."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://source.android.com/docs/security/bulletin/2026/2026-12-01",
    "sources": [
      {
        "title": "Android Security Bulletin — December 2026",
        "publisher": "Android Open Source Project",
        "url": "https://source.android.com/docs/security/bulletin/2026/2026-12-01",
        "usedFor": "تاريخ النشر ومستوى التصحيح ونطاق المعالجة الأمنية.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "android-pixel-dec-2026",
    "updateId": "Pixel Update — December 2026",
    "family": "Android",
    "familyEn": "Android",
    "title": "تحديث أجهزة Pixel — ديسمبر 2026",
    "titleEn": "Pixel Update — December 2026",
    "publishedOn": "2026-12-07",
    "classification": "security",
    "updateType": "device-specific monthly rollout",
    "osReleaseIds": [
      "android-17"
    ],
    "affectedBuilds": [
      "CP4A.261205.008.B2 — Pixel 6a / 7 / 7 Pro / 7a",
      "CP4A.261205.008.A2 — Pixel Tablet / Pixel 11 Pro family (listed variants)"
    ],
    "summary": "إطلاق تحديث Pixel لشهر ديسمبر على مراحل لأجهزة مدعومة؛ تختلف النسخة وموعد الوصول حسب الطراز وشركة الاتصالات.",
    "summaryEn": "December Pixel update rolls out in phases to supported devices; build and arrival time vary by model and carrier.",
    "changes": [
      {
        "type": "fix",
        "text": "تذكر Google إصلاحات لمشكلات الصوت والشحن والكاميرا والعرض وواجهة المستخدم وWi-Fi، مع اختلاف انطباق بعض الإصلاحات حسب الطراز.",
        "textEn": "Google lists fixes for audio, charging, camera, display, user interface and Wi-Fi; applicability of some fixes varies by device model."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.google.com/pixelphone/thread/479958812",
    "sources": [
      {
        "title": "Google Pixel Community — December 2026 update",
        "publisher": "Google",
        "url": "https://support.google.com/pixelphone/thread/479958812",
        "usedFor": "طرح التحديث للأجهزة وتمييز الطرازات والبناءات والإصلاحات المدرجة.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "chromeos-stable-16868-39",
    "updateId": "ChromeOS Stable 16868.39.0",
    "family": "ChromeOS",
    "familyEn": "ChromeOS",
    "title": "ChromeOS Stable — OS 16868.39.0",
    "titleEn": "ChromeOS Stable — OS 16868.39.0",
    "publishedOn": "2026-12-09",
    "classification": "security",
    "updateType": "stable channel update",
    "osReleaseIds": [
      "chromeos-16868-39-0"
    ],
    "affectedBuilds": [
      "ChromeOS 16868.39.0",
      "Chrome 158.0.8127.135"
    ],
    "summary": "تحديث Stable منشور في 9 ديسمبر 2026. يذكر سجل Chrome Releases مشكلة CVE-2026-148024 في CacheStorage بدرجة High.",
    "summaryEn": "Stable update published December 9, 2026. Chrome Releases lists CVE-2026-148024 in CacheStorage as High severity.",
    "changes": [
      {
        "type": "security",
        "text": "معالجة/إدراج المشكلة الأمنية CVE-2026-148024 في CacheStorage وفق سجل القناة المستقرة.",
        "textEn": "Security item CVE-2026-148024 in CacheStorage is listed in the Stable channel release notes."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-chromeos_01698210247.html",
    "sources": [
      {
        "title": "Chrome Releases — December 2026 Stable",
        "publisher": "Google Chrome",
        "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-chromeos_01698210247.html",
        "usedFor": "إصدار النظام والمتصفح في القناة المستقرة وتاريخ النشر ومرجع الثغرات ⁦CVE⁩.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "ubuntu-26-10-platform-release",
    "updateId": "Ubuntu 26.10 Release",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Ubuntu 26.10 — إصدار المنصة",
    "titleEn": "Ubuntu 26.10 — Platform release",
    "publishedOn": "2026-10-15",
    "classification": "feature",
    "updateType": "platform release",
    "osReleaseIds": [
      "ubuntu-26-10"
    ],
    "affectedBuilds": [
      "Ubuntu 26.10",
      "Linux kernel 7.3 image"
    ],
    "summary": "إصدار Ubuntu مرحلي صدر في 15 أكتوبر 2026 وبدورة دعم تسعة أشهر حتى يوليو 2027.",
    "summaryEn": "Ubuntu interim release published October 15, 2026, with a nine-month support window through July 2027.",
    "changes": [
      {
        "type": "feature",
        "text": "تسجل ملاحظات الإصدار تغييرات إصدار 26.10 ومكونات سطح المكتب والنواة.",
        "textEn": "Release notes document Ubuntu 26.10 desktop and kernel changes."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://documentation.ubuntu.com/release-notes/26.10/",
    "sources": [
      {
        "title": "Ubuntu 26.10 Release Notes",
        "publisher": "Canonical",
        "url": "https://documentation.ubuntu.com/release-notes/26.10/",
        "usedFor": "تاريخ الإصدار وإصدار النواة وملاحظات الإصدار.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Ubuntu Release Cycle",
        "publisher": "Canonical",
        "url": "https://ubuntu.com/about/release-cycle",
        "usedFor": "فترة الدعم المرحلي البالغة تسعة أشهر.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "ubuntu-26-04-1-point-release",
    "updateId": "Ubuntu 26.04.1 LTS",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Ubuntu 26.04.1 LTS — تحديث نقطة",
    "titleEn": "Ubuntu 26.04.1 LTS — Point Release",
    "publishedOn": "2026-08-27",
    "classification": "other",
    "updateType": "point release",
    "osReleaseIds": [
      "ubuntu-26-04-1-lts"
    ],
    "affectedBuilds": [
      "26.04.1 LTS"
    ],
    "summary": "إصدار نقطة يجمع تحديثات وتصحيحات منذ 26.04 LTS حتى تاريخ نشره؛ ليس إصدارًا رئيسيًا جديدًا.",
    "summaryEn": "A point release bringing fixes and updates since 26.04 LTS; it is not a new major release.",
    "changes": [
      {
        "type": "fix",
        "text": "تتضمن ملاحظات 26.04.1 إصلاحات تحديثات وتغييرات أمان حتى 25 أغسطس 2026.",
        "textEn": "The 26.04.1 notes incorporate fixes and security updates through August 25, 2026."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://documentation.ubuntu.com/release-notes/26.04/1/",
    "sources": [
      {
        "title": "Ubuntu 26.04.1 Release Notes",
        "publisher": "Canonical",
        "url": "https://documentation.ubuntu.com/release-notes/26.04/1/",
        "usedFor": "تاريخ الإصدار الفرعي والإصلاحات والتحديثات الأمنية المضمنة.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Ubuntu Release Schedule",
        "publisher": "Canonical",
        "url": "https://ubuntu.com/about/release-cycle",
        "usedFor": "إصدار الدعم طويل الأمد (⁦LTS⁩) ودورة الدعم.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "debian-13-8-point-release",
    "updateId": "Debian 13.8",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Debian 13.8 — تحديث نقطي",
    "titleEn": "Debian 13.8 — Point Release",
    "publishedOn": "2026-11-21",
    "classification": "other",
    "updateType": "stable point release",
    "osReleaseIds": [
      "debian-13-8"
    ],
    "affectedBuilds": [
      "Debian 13.8 (Trixie)"
    ],
    "summary": "تحديث نقطي مستقر يجمع تحديثات الأمان والتصحيحات المهمة منذ إصدار 13.7؛ لا يغير الفرع الرئيسي.",
    "summaryEn": "A stable point update bundling security updates and important fixes since 13.7; it does not change the major branch.",
    "changes": [
      {
        "type": "fix",
        "text": "تصحيحات أمنية وإصلاحات لمشكلات جادة ضمن الحزم المحددة في الإعلان.",
        "textEn": "Security updates and corrections for serious issues in the packages listed in the announcement."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://www.debian.org/News/2026/20261121",
    "sources": [
      {
        "title": "Debian 13.8 released",
        "publisher": "Debian Project",
        "url": "https://www.debian.org/News/2026/20261121",
        "usedFor": "تاريخ الإصدار وتفاصيل الإصدار الفرعي.",
        "verifiedAt": "2026-12-16"
      }
    ],
    "lastVerified": "2026-12-16",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "fedora-45-platform-release",
    "updateId": "Fedora 45 Release",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Fedora Linux 45 — إصدار رئيسي",
    "titleEn": "Fedora Linux 45 — Major release",
    "publishedOn": "2026-11-03",
    "classification": "feature",
    "updateType": "platform release",
    "osReleaseIds": [
      "fedora-45"
    ],
    "affectedBuilds": [
      "Fedora Linux 45"
    ],
    "summary": "إصدار Fedora Linux 45 المستقر الصادر في 3 نوفمبر 2026 ضمن دورة الإصدار نصف السنوية لمشروع Fedora.",
    "summaryEn": "Fedora Linux 45 stable release published November 3, 2026 on the Fedora Project six-month release cycle.",
    "changes": [
      {
        "type": "feature",
        "text": "إطلاق الإصدار المستقر Fedora 45 لمحطات العمل والأجهزة المتوافقة؛ راجع وثائق Fedora الرسمية لقائمة التغييرات التفصيلية.",
        "textEn": "Initial stable release of Fedora 45 for supported workstations; consult official Fedora documentation for full changes."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://docs.fedoraproject.org/en-US/releases/",
    "sources": [
      {
        "title": "Fedora Linux Releases Documentation",
        "publisher": "Fedora Project",
        "url": "https://docs.fedoraproject.org/en-US/releases/",
        "usedFor": "تاريخ الإصدار وسياق دورة الحياة لنظام ⁦Fedora 45⁩.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "linux-mint-27-adrien-release",
    "updateId": "Linux Mint 27 Adrien",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Linux Mint 27 (Adrien) — إصدار LTS",
    "titleEn": "Linux Mint 27 (Adrien) — LTS release",
    "publishedOn": "2026-12-18",
    "classification": "feature",
    "updateType": "platform release",
    "osReleaseIds": [
      "linux-mint-27-adrien"
    ],
    "affectedBuilds": [
      "Linux Mint 27 LTS"
    ],
    "summary": "إطلاق Linux Mint 27 LTS المبني على Ubuntu 26.04 LTS بدعم أمني حتى أبريل 2031.",
    "summaryEn": "Launch of Linux Mint 27 LTS based on Ubuntu 26.04 LTS with security support through April 2031.",
    "changes": [
      {
        "type": "feature",
        "text": "انتقال قاعدة Linux Mint LTS إلى Ubuntu 26.04 LTS مع دورة دعم ممتدة حتى 2031.",
        "textEn": "Moves the Linux Mint LTS base to Ubuntu 26.04 LTS with support through 2031."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://www.linuxmint.com/download_all.php",
    "sources": [
      {
        "title": "Linux Mint Releases & Support Schedule",
        "publisher": "Linux Mint",
        "url": "https://www.linuxmint.com/download_all.php",
        "usedFor": "أساس الدعم طويل الأمد (⁦LTS⁩) ودورة انتهاء الدعم حتى أبريل ⁦2031⁩.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "ubuntu-24-04-5-point-release",
    "updateId": "Ubuntu 24.04.5 LTS",
    "family": "Linux",
    "familyEn": "Linux",
    "title": "Ubuntu 24.04.5 LTS — تحديث نقطة",
    "titleEn": "Ubuntu 24.04.5 LTS — Point release",
    "publishedOn": "2026-09-10",
    "classification": "other",
    "updateType": "point release",
    "osReleaseIds": [
      "ubuntu-24-04-5-lts"
    ],
    "affectedBuilds": [
      "24.04.5 LTS",
      "24.04.5.1 LTS (quick-fix refresh)"
    ],
    "summary": "تحديث نقطي يجمع التصحيحات وتحديثات الأمان لفرع Ubuntu 24.04 LTS (Noble Numbat) حتى سبتمبر 2026.",
    "summaryEn": "Point release bundling accumulated fixes and security updates for Ubuntu 24.04 LTS (Noble Numbat) through September 2026.",
    "changes": [
      {
        "type": "fix",
        "text": "دمج تحديثات الأمان وإصلاحات الاستقرار السابقة ضمن وسائط تثبيت 24.04.5 LTS.",
        "textEn": "Rolls prior security updates and stability fixes into updated 24.04.5 LTS installation media."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://releases.ubuntu.com/24.04/",
    "sources": [
      {
        "title": "Ubuntu 24.04 LTS Releases Archive",
        "publisher": "Canonical",
        "url": "https://releases.ubuntu.com/24.04/",
        "usedFor": "تاريخ النشر وتفاصيل وسائط الإصدار الفرعي.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "windows-server-2025-ltsc-release",
    "updateId": "Windows Server 2025 LTSC",
    "family": "Windows Server",
    "familyEn": "Windows Server",
    "title": "Windows Server 2025 — خط الأساس LTSC",
    "titleEn": "Windows Server 2025 — LTSC baseline",
    "publishedOn": "2024-11-01",
    "classification": "feature",
    "updateType": "platform release",
    "osReleaseIds": [
      "windows-server-2025"
    ],
    "affectedBuilds": [
      "26100 (initial LTSC baseline)"
    ],
    "summary": "سجل خط الأساس لإصدار Windows Server 2025 ضمن قناة LTSC مع دعم أساسي حتى 2029 وممتد حتى 2034.",
    "summaryEn": "Baseline record for Windows Server 2025 LTSC with mainstream support through 2029 and extended support through 2034.",
    "changes": [
      {
        "type": "feature",
        "text": "إتاحة قناة LTSC الرسمية للخوادم بالبناء 26100 بتاريخ 1 نوفمبر 2024.",
        "textEn": "General availability of the LTSC server branch on build 26100 dated November 1, 2024."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-release-info",
    "sources": [
      {
        "title": "Windows Server Release Information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-release-info",
        "usedFor": "تاريخ الإصدار والبناء الأولي وتواريخ دورة حياة ⁦LTSC⁩.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "freebsd-15-2-platform-release",
    "updateId": "FreeBSD 15.2-RELEASE",
    "family": "BSD",
    "familyEn": "BSD",
    "title": "FreeBSD 15.2-RELEASE — إصدار إنتاج",
    "titleEn": "FreeBSD 15.2-RELEASE — Production release",
    "publishedOn": "2026-12-15",
    "classification": "feature",
    "updateType": "platform release",
    "osReleaseIds": [
      "freebsd-15-2-release"
    ],
    "affectedBuilds": [
      "15.2-RELEASE"
    ],
    "summary": "إصدار الإنتاج المستقر FreeBSD 15.2-RELEASE الصادر بتاريخ 15 ديسمبر 2026.",
    "summaryEn": "Production release FreeBSD 15.2-RELEASE published December 15, 2026.",
    "changes": [
      {
        "type": "feature",
        "text": "إطلاق الإصدار المستقر 15.2-RELEASE لمعماريات amd64 وarm64 وriscv64 وpowerpc64.",
        "textEn": "Release of FreeBSD 15.2-RELEASE across amd64, arm64, riscv64, and powerpc64 architectures."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://www.freebsd.org/releases/15.2R/",
    "sources": [
      {
        "title": "FreeBSD 15.2-RELEASE Announcement & Information",
        "publisher": "The FreeBSD Project",
        "url": "https://www.freebsd.org/releases/15.2R/",
        "usedFor": "تاريخ الإصدار وملاحظات الإصدار الرسمية.",
        "verifiedAt": "2026-12-23"
      }
    ],
    "lastVerified": "2026-12-23",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "update-windows-11-kb5135566",
    "updateId": "KB5135566",
    "family": "Windows",
    "familyEn": "Windows",
    "title": "Windows 11 — KB5135566 (تحديث أمان ديسمبر 2026 التراكمي)",
    "titleEn": "Windows 11 — KB5135566 (December 2026 Cumulative Security Update)",
    "publishedOn": "2026-12-08",
    "classification": "security",
    "updateType": "cumulative security update (Patch Tuesday)",
    "osReleaseIds": [
      "windows-11-26h2",
      "windows-11-25h2",
      "windows-11-24h2-ee"
    ],
    "affectedBuilds": [
      "26100.10248 (24H2)",
      "26200.10248 (25H2)",
      "26300.10248 (26H2)"
    ],
    "summary": "تحديث أمان تراكمي (تحديث الثلاثاء الشهري) من ⁦Microsoft⁩ بتاريخ ⁦2026-12-08⁩ لنظام ⁦Windows 11⁩ إصدارات ⁦24H2⁩ و⁦25H2⁩ و⁦26H2⁩ بالبناءات ⁦26100.10248⁩ و⁦26200.10248⁩ و⁦26300.10248⁩ (اعتبارًا من ⁦2026-12-31⁩). تبعته تحديثات خارج الجدول: الأمني KB5143579 بتاريخ 2026-12-10 وغير الأمني KB5143899 بتاريخ 2026-12-11. لإصدار 26H1 تحديث منفصل هو KB5135564 (بناء 28000.3779).",
    "summaryEn": "Microsoft Patch Tuesday cumulative security update dated 2026-12-08 for Windows 11 versions 24H2, 25H2, and 26H2 (builds 26100.10248, 26200.10248, and 26300.10248; as of 2026-12-31). Followed by OOB security update KB5143579 (2026-12-10) and non-security OOB update KB5143899 (2026-12-11). Windows 11 26H1 receives a separate 2026-12-08 update, KB5135564 (build 28000.3779).",
    "changes": [
      {
        "type": "security",
        "text": "تحديث الأمان التراكمي الشهري (تحديث الثلاثاء الشهري) الصادر في ⁦2026-12-08⁩ لبناءات Windows 11: 26100.10248 (24H2) و26200.10248 (25H2) و26300.10248 (26H2).",
        "textEn": "Monthly Patch Tuesday cumulative security update published 2026-12-08 for Windows 11 builds 26100.10248 (24H2), 26200.10248 (25H2), and 26300.10248 (26H2)."
      },
      {
        "type": "improvement",
        "text": "تحديثات لاحقة لنفس الإصدارات: الأمني خارج الجدول KB5143579 (2026-12-10؛ بناءات 26100.10251 و26200.10251 و26300.10251)، وغير الأمني خارج الجدول KB5143899 (2026-12-11؛ بناءات 26100.10253 و26200.10253 و26300.10253). إصدار Windows 11 26H1 له تحديث مستقل KB5135564 (بناء 28000.3779) وغير مشمول هنا.",
        "textEn": "Later updates for the same versions: security OOB KB5143579 (2026-12-10; builds 26100.10251, 26200.10251, 26300.10251) and non-security OOB KB5143899 (2026-12-11; builds 26100.10253, 26200.10253, 26300.10253). Windows 11 26H1 has its own 2026-12-08 update KB5135564 (build 28000.3779), which is not part of this record."
      }
    ],
    "knownIssues": [
      {
        "text": "قد يفشل التحديث الأمني لشهر ديسمبر ⁦2026⁩ بالخطأ ⁦0x800f081f⁩ — مُدرج بحالة «تم التخفيف منه» حيث يتيح الإصلاح التلقائي تثبيت التحديث.",
        "textEn": "December 2026 security update might fail with error 0x800f081f — listed as mitigated (automatic repair lets the update install).",
        "appliesTo": [
          "windows-11-26h2",
          "windows-11-25h2",
          "windows-11-24h2-ee"
        ]
      }
    ],
    "withdrawn": false,
    "status": "superseded",
    "officialUrl": "https://support.microsoft.com/kb/5135566",
    "tags": [
      "Windows 11",
      "24H2",
      "25H2",
      "26H2",
      "KB5135566",
      "Patch Tuesday",
      "Security Update",
      "KB5143579",
      "KB5143899",
      "as of 2026-12-31"
    ],
    "sources": [
      {
        "title": "December 8, 2026 — KB5135566",
        "publisher": "Microsoft Support",
        "url": "https://support.microsoft.com/kb/5135566",
        "usedFor": "رقم KB وتاريخ الإصدار والبناءات المتأثرة والمشكلة المعروفة 0x800f081f وحالة التخفيف.", "usedForEn": "KB number, release date, affected builds, known issue 0x800f081f, and mitigation status.",
        "verifiedAt": "2026-12-31"
      },
      {
        "title": "Windows 11 Release Information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
        "usedFor": "تأكيد سلسلة البناءات والتحديثات اللاحقة KB5143579 وKB5143899 واستقلال تحديث 26H1 (KB5135564).", "usedForEn": "Confirms the build sequence, subsequent updates KB5143579 and KB5143899, and separate 26H1 update (KB5135564).",
        "verifiedAt": "2026-12-31"
      }
    ],
    "lastVerified": "2026-12-31",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  },
  {
    "id": "update-macos-golden-gate-27-3-1",
    "updateId": "macOS Golden Gate 27.3.1",
    "family": "macOS",
    "familyEn": "macOS",
    "title": "macOS Golden Gate 27.3.1 — تحديث أمان",
    "titleEn": "macOS Golden Gate 27.3.1 — Security Update",
    "publishedOn": "2026-12-21",
    "classification": "security",
    "updateType": "security update",
    "osReleaseIds": [
      "os-macos-latest"
    ],
    "affectedBuilds": [
      "macOS Golden Gate 27.3.1"
    ],
    "summary": "تحديث أمان رسمي من ⁦Apple⁩ لإصدار ⁦macOS 27 Golden Gate⁩ برقم ⁦27.3.1⁩ صادر بتاريخ ⁦2026-12-21⁩ (اعتبارًا من ⁦2026-12-31⁩). يتضمن إصلاحات أمنية تشمل إصلاح التحقق من الشهادات في boringssl وإصلاحاً أمنياً في WebKit.",
    "summaryEn": "Official Apple security update for macOS 27 Golden Gate (version 27.3.1), released 2026-12-21 (as of 2026-12-31). Includes security fixes such as a boringssl certificate-validation fix and a WebKit fix.",
    "changes": [
      {
        "type": "security",
        "text": "إصلاح أمني في التحقق من الشهادات ضمن مكتبة boringssl وإصلاح أمني في محرك WebKit.",
        "textEn": "Security fixes including a boringssl certificate-validation fix and a WebKit fix."
      }
    ],
    "knownIssues": [],
    "withdrawn": false,
    "status": "active",
    "officialUrl": "https://support.apple.com/en-us/150285",
    "tags": [
      "macOS",
      "macOS 27",
      "Golden Gate",
      "27.3.1",
      "Security Update",
      "boringssl",
      "WebKit",
      "as of 2026-12-31"
    ],
    "sources": [
      {
        "title": "About the security content of macOS Golden Gate 27.3.1",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/150285",
        "usedFor": "توثيق محتوى الأمان وإصلاحات boringssl وWebKit في macOS Golden Gate 27.3.1.", "usedForEn": "Documents security content and boringssl/WebKit fixes in macOS Golden Gate 27.3.1.",
        "verifiedAt": "2026-12-31"
      },
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ الإصدار الرسمي 2026-12-21 ورابط النشرة الأمنية لنظام macOS Golden Gate 27.3.1.", "usedForEn": "Official release date 2026-12-21 and security advisory link for macOS Golden Gate 27.3.1.",
        "verifiedAt": "2026-12-31"
      }
    ],
    "lastVerified": "2026-12-31",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  }
];
    const frOsData = {
    "windows-11-24h2-ee": {
      titleFr: "Windows 11 Enterprise / Education",
      channelFr: "Disponibilité générale — Périmètre Enterprise/Education",
      buildFr: "26100.10253 (KB5143899)",
      architectureFr: ["x64", "ARM64"],
      supportUntilFr: "12 octobre 2027 — Enterprise / Education uniquement",
      summaryFr: "Cet instantané 24H2 est limité à Enterprise et Education pour KB5143899 ; il ne représente pas l'applicabilité de cette mise à jour pour Home ou Pro.",
      requirementsFr: "Vérifiez l'édition et la version installées avant d'appliquer KB5143899. Microsoft restreint cette mise à jour uniquement à ces éditions.",
      notesFr: "Consultez l'article de support en vigueur de Microsoft pour connaître l'étendue actuelle des problèmes connus.",
      sourcesUsedForFr: [
        "Périmètre par édition, build 26100.10253 et périmètre de problème connu pour 24H2 Enterprise/Education.",
        "Dates du cycle de vie de 24H2 et contexte de publication."
      ]
    },
    "debian-13-8": {
      titleFr: "Debian",
      channelFr: "Mise à jour de maintenance stable",
      buildFr: "13.8",
      architectureFr: ["amd64", "arm64", "armhf", "ppc64el", "riscv64", "s390x"],
      supportUntilFr: "Support complet jusqu'au 9 août 2028 ; LTS jusqu'au 30 juin 2030",
      summaryFr: "Mise à jour de maintenance stable pour Debian 13 intégrant des correctifs de sécurité et des résolutions de bugs graves ; il ne s'agit pas d'une nouvelle version majeure.",
      requirementsFr: "Les exigences dépendent de l'environnement de bureau, de l'architecture et des paquets sélectionnés. Consultez les notes de version officielles et la liste des architectures.",
      notesFr: "La période de support affichée correspond au cycle Debian 13 et sa phase LTS, et non à chaque paquet individuel. Vérifiez le support spécifique de chaque paquet.",
      sourcesUsedForFr: [
        "Date de publication et périmètre de la version mineure.",
        "Dates du cycle de vie et architectures prises en charge."
      ]
    },
    "macos-27-3-golden-gate": {
      titleFr: "macOS Golden Gate",
      channelFr: "Mise à jour du système",
      buildFr: "26C62",
      architectureFr: ["Apple Silicon"],
      supportUntilFr: "Consulter les modèles de Mac compatibles",
      summaryFr: "macOS Golden Gate 27.3 publié le 14 décembre 2026 ; l'éligibilité à la mise à jour dépend du modèle de Mac compatible.",
      requirementsFr: "Consultez la liste des Mac compatibles d'Apple et utilisez Mise à jour de logiciels pour voir la mise à jour disponible pour votre modèle.",
      notesFr: "Aucune date de fin de support unique n'est affichée ; la prise en charge de macOS dépend des appareils et versions compatibles d'Apple.",
      sourcesUsedForFr: [
        "Date de publication de macOS 27.3 et bulletin de sécurité officiel.",
        "Numéro de build et date de lancement."
      ]
    },
    "macos-26-7-4-tahoe": {
      titleFr: "macOS Tahoe",
      channelFr: "Mise à jour de sécurité",
      buildFr: "Non indiqué dans le registre résumé",
      architectureFr: ["Apple Silicon", "Mac Intel (modèles compatibles uniquement)"],
      supportUntilFr: "Selon les modèles de Mac compatibles",
      summaryFr: "Mise à jour de sécurité pour la branche macOS Tahoe publiée par Apple le 14 décembre 2026.",
      requirementsFr: "L'éligibilité varie selon le modèle de Mac. Consultez le contenu de sécurité et la compatibilité des appareils d'Apple.",
      notesFr: "Le numéro de build détaillé ne figure pas dans ce registre résumé et ne peut être déduit.",
      sourcesUsedForFr: ["Date de publication de macOS Tahoe 26.7.4."]
    },
    "macos-15-8-4-sequoia": {
      titleFr: "macOS Sequoia",
      channelFr: "Mise à jour de sécurité",
      buildFr: "Non indiqué dans le registre résumé",
      architectureFr: ["Apple Silicon", "Mac Intel (modèles compatibles uniquement)"],
      supportUntilFr: "Selon les modèles de Mac compatibles",
      summaryFr: "Mise à jour de sécurité pour la branche macOS Sequoia publiée par Apple le 14 décembre 2026.",
      requirementsFr: "Vérifiez l'éligibilité du modèle de Mac auprès d'Apple ; les branches antérieures peuvent prendre en charge des équipements non couverts par la version la plus récente.",
      notesFr: "Le numéro de build détaillé ne figure pas dans ce registre résumé.",
      sourcesUsedForFr: ["Date de publication de macOS Sequoia 15.8.4."]
    },
    "ios-27-3": {
      titleFr: "iOS",
      channelFr: "Mise à jour du système",
      buildFr: "24C69",
      architectureFr: ["Appareils mobiles Apple"],
      supportUntilFr: "Selon la liste des iPhone compatibles",
      summaryFr: "iOS 27.3 en date du 14 décembre 2026, build 24C69 selon les registres officiels de publication d'Apple.",
      requirementsFr: "La mise à jour est proposée uniquement aux appareils éligibles. Consultez la liste officielle de compatibilité d'Apple.",
      notesFr: "La branche précédente 26.7.4 est destinée à certains appareils plus anciens ; tous les modèles ne reçoivent pas 27.3.",
      sourcesUsedForFr: [
        "Date de publication d'iOS 27.3 et mise à jour de sécurité.",
        "Numéro de build et date de lancement."
      ]
    },
    "ios-26-7-4": {
      titleFr: "iOS",
      channelFr: "Mise à jour de sécurité pour une branche antérieure",
      buildFr: "Non spécifié dans le registre résumé",
      architectureFr: ["Appareils mobiles Apple"],
      supportUntilFr: "Selon les appareils éligibles pour cette branche",
      summaryFr: "Mise à jour de sécurité pour iOS 26.7.4 destinée à certains anciens modèles d'iPhone selon Apple.",
      requirementsFr: "Confirmez que le modèle d'iPhone fait partie des appareils prenant en charge cette branche.",
      notesFr: "Ce registre ne contient pas de liste détaillée par modèle ; consultez la page officielle d'Apple.",
      sourcesUsedForFr: ["Date de lancement de sécurité d'iOS 26.7.4."]
    },
    "ipados-27-3": {
      titleFr: "iPadOS",
      channelFr: "Mise à jour du système",
      buildFr: "24C69",
      architectureFr: ["Appareils iPad d'Apple"],
      supportUntilFr: "Selon la liste des iPad compatibles",
      summaryFr: "iPadOS 27.3 publié le 14 décembre 2026, build 24C69.",
      requirementsFr: "La mise à jour est proposée uniquement aux appareils éligibles. Vérifiez les modèles d'iPad compatibles.",
      notesFr: "L'éligibilité entre iOS et iPadOS ne doit pas être considérée comme identique sur tous les modèles.",
      sourcesUsedForFr: [
        "Date de lancement d'iPadOS 27.3 et liste de sécurité.",
        "Numéro de build et date de lancement."
      ]
    },
    "ipados-26-7-4": {
      titleFr: "iPadOS",
      channelFr: "Mise à jour de sécurité pour une branche antérieure",
      buildFr: "Non spécifié dans le registre résumé",
      architectureFr: ["Appareils iPad d'Apple"],
      supportUntilFr: "Selon les appareils éligibles pour cette branche",
      summaryFr: "Mise à jour de sécurité pour iPadOS 26.7.4 destinée à certains anciens modèles d'iPad selon Apple.",
      requirementsFr: "Vérifiez si le modèle d'iPad est compatible avant d'appliquer cette mise à jour.",
      notesFr: "Cette instantanée n'inclut pas la liste complète des modèles.",
      sourcesUsedForFr: ["Date de lancement de sécurité d'iPadOS 26.7.4."]
    },
    "android-17": {
      titleFr: "Android",
      channelFr: "Version de plateforme",
      buildFr: "Étiquette AOSP android-17.0.0_r2 · CP4A.261205.010",
      architectureFr: ["Selon le fabricant et l'appareil"],
      supportUntilFr: "Chaque fabricant définit le support des mises à jour par modèle",
      summaryFr: "Android 17 est une version de plateforme de 2026 ; le déploiement et le calendrier de mise à jour varient selon le fabricant, le modèle et la région.",
      requirementsFr: "Consultez la page de support du fabricant de votre appareil. Une publication sur AOSP ne garantit pas la disponibilité immédiate sur tous les téléphones Android.",
      notesFr: "Le niveau de correctif de sécurité 2026-12-05 correspond au bulletin officiel d'Android.",
      sourcesUsedForFr: [
        "Étiquette Android 17 et référence de build CP4A.261205.010.",
        "Version de plateforme et contexte de publication."
      ]
    },
    "chromeos-16868-39-0": {
      titleFr: "ChromeOS Stable",
      channelFr: "Canal stable",
      buildFr: "OS 16868.39.0 · Chrome 158.0.8127.135",
      architectureFr: ["Selon le modèle de Chromebook"],
      supportUntilFr: "La date AUE varie selon le modèle de Chromebook",
      summaryFr: "Système d'exploitation propriétaire de Google pour appareils Chromebook, conçu pour la sécurité et le cloud ; dérivé de ChromiumOS avec base Linux (lancé le 15 juin 2011). Instantanée stable du 9 décembre 2026.",
      requirementsFr: "Consultez la date de fin de mises à jour automatiques (AUE) du modèle exact de Chromebook.",
      notesFr: "ChromeOS a débuté le 15 juin 2011. L'instantané du 9 décembre 2026 a enregistré la vulnérabilité CVE-2026-148024 dans CacheStorage (gravité haute).",
      sourcesUsedForFr: [
        "Page officielle de ChromeOS et appareils Chromebook.",
        "Documentation officielle du projet de code source ouvert ChromiumOS basé sur Linux.",
        "Version ChromeOS 16868.39.0, navigateur 158.0.8127.135, date du 9 décembre et avis de sécurité."
      ]
    },
    "fedora-45": {
      titleFr: "Fedora Workstation",
      channelFr: "Version stable",
      buildFr: "45 (GNOME 51)",
      architectureFr: ["x86_64", "aarch64"],
      supportUntilFr: "2027-12-08",
      summaryFr: "Édition de bureau de Fedora Linux, distribution communautaire parrainée par Red Hat ; Fedora Linux 45, publié le 3 novembre 2026, intègre Workstation 45 avec GNOME 51.",
      requirementsFr: "Vérifiez la compatibilité du matériel, des pilotes graphiques et de l'architecture x86_64 ou aarch64 avant la mise à niveau.",
      notesFr: "Au 30 décembre 2026 : Fedora Linux 45 (3 novembre 2026) intègre Workstation 45 avec GNOME 51. Fin de cycle fixée au 2027-12-08.",
      sourcesUsedForFr: [
        "Page officielle de Fedora Workstation avec soutien communautaire et de Red Hat.",
        "Notes officielles de Fedora Linux 45 avec GNOME 51 et fin de cycle le 2027-12-08."
      ]
    },
    "linux-mint-27-adrien": {
      titleFr: "Linux Mint LTS",
      channelFr: "Support à long terme (LTS)",
      buildFr: "27 (Ubuntu Resolute)",
      architectureFr: ["x86_64"],
      supportUntilFr: "2031",
      summaryFr: "Distribution de bureau basée sur Ubuntu ; Linux Mint 27 « Adrien » a été publiée le 18 décembre 2026 en tant qu'édition LTS avec support jusqu'en 2031 sur une base de paquets Ubuntu Resolute.",
      requirementsFr: "Destiné aux systèmes x86_64 ; vérifiez la somme de contrôle ISO et la signature GPG officielles.",
      notesFr: "Au 30 décembre 2026 : Linux Mint 27 « Adrien » utilise la base Ubuntu Resolute avec support LTS jusqu'en 2031.",
      sourcesUsedForFr: [
        "Page officielle de Linux Mint avec le calendrier de support de 27 « Adrien » jusqu'en 2031.",
        "Page officielle de téléchargement de Linux Mint 27 et parcours de mise à niveau depuis 22.3 « Zena »."
      ]
    },
    "ubuntu-24-04-5-lts": {
      titleFr: "Ubuntu LTS",
      channelFr: "Support à long terme (LTS)",
      buildFr: "24.04.5",
      architectureFr: ["Intel/AMD 64 bits", "ARM64"],
      supportUntilFr: "5 ans de support standard depuis le lancement (mai 2029), extensible avec Ubuntu Pro",
      summaryFr: "Version de maintenance stable de la branche Ubuntu 24.04 LTS de Canonical avec 5 ans de support standard jusqu'en mai 2029, largement déployée sur serveurs et stations de travail.",
      requirementsFr: "Il s'agit d'une version de maintenance et non d'un saut majeur ; sélectionnez l'image amd64 ou arm64 correspondante.",
      notesFr: "Accompagnée de la révision de correction rapide 24.04.5.1 LTS ; consultez les notes de Canonical.",
      sourcesUsedForFr: [
        "Confirmation de la version de maintenance 24.04.5 LTS et date de publication du 10 septembre 2026.",
        "Documentation officielle du cycle de support standard pour les éditions LTS."
      ]
    },
    "windows-server-2025": {
      titleFr: "Windows Server",
      channelFr: "Canal de maintenance à long terme (LTSC)",
      buildFr: "26100",
      architectureFr: ["x64"],
      supportUntilFr: "Principal : 2029-11-13 · Étendu : 2034-11-14",
      summaryFr: "Système d'exploitation de serveur LTSC de Microsoft orienté vers l'infrastructure d'entreprise, les services d'annuaire et la virtualisation.",
      requirementsFr: "Validez la certification du matériel serveur et les exigences de licence avant le déploiement en production.",
      notesFr: "Plateforme serveur d'entreprise indépendante des éditions client de Windows 11.",
      sourcesUsedForFr: [
        "Date de disponibilité générale (1er novembre 2024), build initial 26100 et cycle LTSC.",
        "Dates de fin de support principal (2029-11-13) et étendu (2034-11-14)."
      ]
    },
    "freebsd-15-2-release": {
      titleFr: "FreeBSD",
      channelFr: "Version de production",
      buildFr: "15.2-RELEASE",
      architectureFr: ["amd64", "arm64", "riscv64", "powerpc64"],
      supportUntilFr: "Consulter le tableau officiel du cycle de support de sécurité de FreeBSD",
      summaryFr: "Système d'exploitation Unix libre dérivé de BSD et indépendant du noyau Linux, très utilisé sur les serveurs, réseaux et stockage ZFS.",
      requirementsFr: "Consultez les notes officielles de compatibilité matérielle de la version 15.2.",
      notesFr: "Distribué sous licence BSD, constituant une famille de systèmes distincte des distributions Linux.",
      sourcesUsedForFr: [
        "Confirmation de la version 15.2-RELEASE et date de lancement le 15 décembre 2026.",
        "Référence officielle de la politique de support et des mises à jour de sécurité."
      ]
    },
    "debian-12-15": {
      titleFr: "Debian 12 (Bookworm)",
      channelFr: "Support à long terme (LTS)",
      buildFr: "12.15 (LTS)",
      architectureFr: ["amd64", "arm64", "armhf", "i386", "ppc64el"],
      supportUntilFr: "Support ordinaire achevé le 11 juillet 2026 · LTS jusqu'au 30 juin 2028",
      summaryFr: "Debian 12 (Bookworm) du Projet Debian (lancé le 10 juin 2023 ; dernière version mineure ordinaire 12.15 le 11 juillet 2026) avec support LTS en vigueur jusqu'en juin 2028.",
      requirementsFr: "Debian 12 LTS officiel couvre amd64, i386, arm64, armhf et ppc64el.",
      notesFr: "Debian 12 a basculé vers l'équipe Debian LTS le 12 juillet 2026 après la version 12.15.",
      sourcesUsedForFr: [
        "Documentation de la série Debian 12 Bookworm, version mineure finale 12.15 et dates officielles de support.",
        "Confirmation du cycle Debian 12 LTS jusqu'au 30 juin 2028 et architectures incluses."
      ]
    },
    "android-15": {
      titleFr: "Android 15",
      channelFr: "Version de plateforme",
      buildFr: "AOSP API 35 — Vanilla Ice Cream",
      architectureFr: ["ARM64 (selon le fabricant et l'appareil)", "x86_64 (émulateur)"],
      supportUntilFr: "Le cycle de sécurité varie selon le fabricant et la politique Pixel ; niveau minimal d'API cible 35 sur Google Play depuis le 31 août 2025",
      summaryFr: "Android 15 (niveau d'API 35) développé par Google ; publié sur AOSP le 3 septembre 2024 et déployé sur les appareils Pixel le 15 octobre 2024 avec améliorations de sécurité.",
      requirementsFr: "La livraison des mises à jour dépend du fabricant, du modèle et de l'opérateur.",
      notesFr: "Le code source d'Android 15 est arrivé sur AOSP le 3 septembre 2024.",
      sourcesUsedForFr: [
        "Version Android 15, niveau d'API 35 et notes officielles de la plateforme.",
        "Confirmation du lancement du code source sur AOSP le 3 septembre 2024."
      ]
    },
    "ios-18-7-13": {
      titleFr: "iOS 18",
      channelFr: "Branche de sécurité d'iOS 18",
      buildFr: "Branche de sécurité d'iOS 18",
      architectureFr: ["Appareils mobiles Apple (ARM64 série A)"],
      supportUntilFr: "Mises à jour continues de sécurité d'Apple pour les équipements compatibles de la branche iOS 18",
      summaryFr: "Apple iOS 18 (lancé le 16 septembre 2024, avec branche de maintenance de sécurité en version 18.7.13 du 21 décembre 2026 pour les modèles éligibles).",
      requirementsFr: "L'éligibilité est limitée aux modèles d'iPhone pris en charge par Apple.",
      notesFr: "iOS 18.0 a débuté le 16 septembre 2024 et Apple maintient des correctifs rétroportés 18.7.x comme le 18.7.13.",
      sourcesUsedForFr: [
        "Documentation de la branche iOS 18 et publication de sécurité 18.7.13 du 21 décembre 2026.",
        "Registre officiel des publications et notes de plateforme pour développeurs d'Apple."
      ]
    }
  };
  for (const item of P.operatingSystems) {
    const tr = frOsData[item.id];
    if (!tr) continue;
    item.titleFr = tr.titleFr;
    item.channelFr = tr.channelFr;
    item.buildFr = tr.buildFr;
    item.architectureFr = tr.architectureFr;
    item.supportUntilFr = tr.supportUntilFr;
    item.summaryFr = tr.summaryFr;
    item.requirementsFr = tr.requirementsFr;
    item.notesFr = tr.notesFr;
    (item.sources || []).forEach((s, i) => {
      if (tr.sourcesUsedForFr && tr.sourcesUsedForFr[i]) s.usedForFr = tr.sourcesUsedForFr[i];
    });
  }

  const frUpdData = {
    "windows-kb5143899-2026-12": {
      titleFr: "Windows 11 — KB5143899",
      summaryFr: "Mise à jour cumulative hors bande (OOB) sans modification de sécurité. Applicable à Windows 11 26H2 et 25H2 dans toutes les éditions, et uniquement à 24H2 Enterprise/Education.",
      updateTypeFr: "mise à jour cumulative hors bande",
      changesFr: [
        "Corrige un problème lié au profil mains libres Bluetooth (HFP) et Lien avec Windows.",
        "Corrige un problème d'Autodesk Desktop Connector dans le périmètre décrit dans l'article de support."
      ],
      knownIssuesFr: [
        "Certains fichiers synchronisés via Autodesk Desktop Connector peuvent devenir illisibles après la mise à jour. Microsoft documente le problème sous 26H2 et 25H2, et uniquement sous 24H2 Enterprise/Education."
      ],
      sourcesUsedForFr: ["Périmètre d'application, classification, date de publication, builds, corrections et problème connu restreint."]
    },
    "windows-kb5143901-2026-12": {
      titleFr: "Windows 11 26H1 — KB5143901",
      summaryFr: "Mise à jour hors bande (OOB) sans modification de sécurité pour Windows 11 version 26H1, build 28000.3784.",
      updateTypeFr: "mise à jour hors bande",
      changesFr: ["Corrige une erreur d'appels via le profil mains libres Bluetooth (HFP-HF) pouvant affecter Lien avec Windows."],
      knownIssuesFr: ["Certains fichiers synchronisés avec Autodesk Desktop Connector peuvent devenir illisibles sous certaines conditions."],
      sourcesUsedForFr: ["Périmètre d'application, numéro de build, date et classification de la mise à jour."]
    },
    "apple-macos-27-3": {
      titleFr: "macOS Golden Gate 27.3",
      summaryFr: "Mise à jour de sécurité pour macOS Golden Gate 27.3, publiée le 14 décembre 2026 selon les notes officielles de sécurité d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité pour examiner les vulnérabilités et correctifs."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 27.3."]
    },
    "apple-ios-27-3": {
      titleFr: "iOS 27.3",
      summaryFr: "Mise à jour de sécurité pour iOS 27.3, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iOS 27.3."]
    },
    "apple-ipados-27-3": {
      titleFr: "iPadOS 27.3",
      summaryFr: "Mise à jour de sécurité pour iPadOS 27.3, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iPadOS 27.3."]
    },
    "apple-ios-26-7-4": {
      titleFr: "iOS 26.7.4",
      summaryFr: "Mise à jour de sécurité pour iOS 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iOS 26.7.4."]
    },
    "apple-ipados-26-7-4": {
      titleFr: "iPadOS 26.7.4",
      summaryFr: "Mise à jour de sécurité pour iPadOS 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iPadOS 26.7.4."]
    },
    "apple-macos-tahoe-26-7-4": {
      titleFr: "macOS Tahoe 26.7.4",
      summaryFr: "Mise à jour de sécurité pour macOS Tahoe 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 26.7.4."]
    },
    "apple-macos-sequoia-15-8-4": {
      titleFr: "macOS Sequoia 15.8.4",
      summaryFr: "Mise à jour de sécurité pour macOS Sequoia 15.8.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 15.8.4."]
    },
    "android-security-bulletin-2026-12": {
      titleFr: "Bulletin de sécurité Android — décembre 2026",
      summaryFr: "Bulletin mensuel publié le 7 décembre 2026. Le niveau de correctif de sécurité 2026-12-05 ou ultérieur traite les failles indiquées.",
      updateTypeFr: "bulletin mensuel de sécurité",
      changesFr: ["Le bulletin inclut des correctifs de sécurité au niveau du 5 décembre 2026."],
      sourcesUsedForFr: ["Date de publication, niveau de correctif et périmètre des correctifs."]
    },
    "android-pixel-dec-2026": {
      titleFr: "Mise à jour Pixel — décembre 2026",
      summaryFr: "La mise à jour Pixel de décembre est déployée progressivement sur les appareils compatibles.",
      updateTypeFr: "déploiement mensuel par appareil",
      changesFr: ["Google détaille des correctifs pour l'audio, la charge, la caméra, l'écran et le Wi-Fi."],
      sourcesUsedForFr: ["Déploiement sur appareils et distinction entre modèles et builds."]
    },
    "chromeos-stable-16868-39": {
      titleFr: "ChromeOS Stable — OS 16868.39.0",
      summaryFr: "Mise à jour du canal stable publiée le 9 décembre 2026. CVE-2026-148024 signalée dans CacheStorage (gravité haute).",
      updateTypeFr: "mise à jour du canal stable",
      changesFr: ["L'avis CVE-2026-148024 figure dans les notes officielles du canal stable."],
      sourcesUsedForFr: ["Version de système et de navigateur, date de publication et référence CVE."]
    },
    "ubuntu-26-10-platform-release": {
      titleFr: "Ubuntu 26.10 — Publication de plateforme",
      summaryFr: "Version intermédiaire d'Ubuntu publiée le 15 octobre 2026 avec un support de neuf mois jusqu'en juillet 2027.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Les notes de version documentent les nouveautés de bureau et de noyau d'Ubuntu 26.10."],
      sourcesUsedForFr: [
        "Date de publication, version du noyau et notes de version.",
        "Période de support intermédiaire de neuf mois."
      ]
    },
    "ubuntu-26-04-1-point-release": {
      titleFr: "Ubuntu 26.04.1 LTS — Version de maintenance",
      summaryFr: "Mise à jour de maintenance regroupant correctifs et correctifs de sécurité publiés depuis 26.04 LTS.",
      updateTypeFr: "version de maintenance",
      changesFr: ["Les notes de 26.04.1 intègrent des correctifs et mises à jour jusqu'au 25 août 2026."],
      sourcesUsedForFr: [
        "Date de la version mineure et correctifs inclus.",
        "Édition LTS et calendrier de support."
      ]
    },
    "debian-13-8-point-release": {
      titleFr: "Debian 13.8 — Version de maintenance",
      summaryFr: "Mise à jour stable de maintenance regroupant correctifs de sécurité et correctifs importants depuis 13.7.",
      updateTypeFr: "version stable de maintenance",
      changesFr: ["Mises à jour de sécurité et résolutions de bugs graves."],
      sourcesUsedForFr: ["Date de lancement et détails de la version de maintenance."]
    },
    "fedora-45-platform-release": {
      titleFr: "Fedora Linux 45 — Version principale",
      summaryFr: "Publication stable de Fedora Linux 45 intervenue le 3 novembre 2026.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Lancement initial stable de Fedora 45 pour stations de travail compatibles."],
      sourcesUsedForFr: ["Date de lancement et contexte du cycle de vie de Fedora 45."]
    },
    "linux-mint-27-adrien-release": {
      titleFr: "Linux Mint 27 (Adrien) — Version LTS",
      summaryFr: "Publication de Linux Mint 27 LTS basée sur Ubuntu 26.04 LTS avec support jusqu'en avril 2031.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Met à jour la base LTS de Linux Mint vers Ubuntu 26.04 LTS."],
      sourcesUsedForFr: ["Base de support à long terme (LTS) et couverture jusqu'en avril 2031."]
    },
    "ubuntu-24-04-5-point-release": {
      titleFr: "Ubuntu 24.04.5 LTS — Version de maintenance",
      summaryFr: "Version de maintenance regroupant les correctifs accumulés pour Ubuntu 24.04 LTS jusqu'en septembre 2026.",
      updateTypeFr: "version de maintenance",
      changesFr: ["Intègre les correctifs de sécurité et de stabilité dans les supports d'installation actualisés."],
      sourcesUsedForFr: ["Date de publication et détails des supports d'installation."]
    },
    "windows-server-2025-ltsc-release": {
      titleFr: "Windows Server 2025 — Référence de base LTSC",
      summaryFr: "Registre de base de Windows Server 2025 LTSC avec support principal jusqu'en 2029 et étendu jusqu'en 2034.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Disponibilité générale de la branche LTSC serveur (build 26100) le 1er novembre 2024."],
      sourcesUsedForFr: ["Date de lancement, build initial et dates du cycle de vie LTSC."]
    },
    "freebsd-15-2-platform-release": {
      titleFr: "FreeBSD 15.2-RELEASE — Version de production",
      summaryFr: "Version de production FreeBSD 15.2-RELEASE publiée le 15 décembre 2026.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Publication de FreeBSD 15.2-RELEASE pour amd64, arm64, riscv64 et powerpc64."],
      sourcesUsedForFr: ["Date de lancement et notes officielles de la version."]
    },
    "update-windows-11-kb5135566": {
      titleFr: "Windows 11 — KB5135566 (Mise à jour de sécurité cumulative de décembre 2026)",
      summaryFr: "Mise à jour de sécurité cumulative mensuelle de Microsoft publiée le 8 décembre 2026 pour Windows 11 24H2, 25H2 et 26H2 (builds 26100.10248, 26200.10248 et 26300.10248 ; en vigueur au 31 décembre 2026). Suivie par la mise à jour OOB KB5143579 (2026-12-10) et l'OOB non sécuritaire KB5143899 (2026-12-11). Windows 11 26H1 reçoit à part KB5135564 (build 28000.3779).",
      updateTypeFr: "mise à jour de sécurité cumulative mensuelle",
      changesFr: [
        "Mise à jour cumulative mensuelle de sécurité publiée le 2026-12-08 pour Windows 11.",
        "Mises à jour ultérieures : OOB de sécurité KB5143579 et OOB non sécuritaire KB5143899."
      ],
      knownIssuesFr: [
        "La mise à jour de sécurité de décembre 2026 peut échouer avec l'erreur 0x800f081f — signalée comme atténuée (la réparation automatique permet de terminer l'installation)."
      ],
      sourcesUsedForFr: [
        "Numéro de KB, date de publication, builds affectés, problème connu 0x800f081f et état d'atténuation.",
        "Confirme la séquence de builds, les mises à jour ultérieures KB5143579 et KB5143899."
      ]
    },
    "update-macos-golden-gate-27-3-1": {
      titleFr: "macOS Golden Gate 27.3.1 — Mise à jour de sécurité",
      summaryFr: "Mise à jour officielle de sécurité d'Apple pour macOS 27 Golden Gate (version 27.3.1), publiée le 21 décembre 2026 (en vigueur au 31 décembre 2026). Comprend des correctifs dans boringssl pour la validation des certificats et un correctif dans WebKit.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Correctifs de sécurité incluant la validation des certificats dans boringssl et un correctif dans WebKit."],
      sourcesUsedForFr: [
        "Documente le contenu de sécurité et les correctifs dans boringssl et WebKit de macOS Golden Gate 27.3.1.",
        "Date de lancement officiel du 2026-12-21 et lien vers le bulletin de sécurité."
      ]
    }
  };
  for (const item of P.osUpdates) {
    const tr = frUpdData[item.id];
    if (!tr) continue;
    item.titleFr = tr.titleFr;
    item.summaryFr = tr.summaryFr;
    if (tr.updateTypeFr) item.updateTypeFr = tr.updateTypeFr;
    if (tr.changesFr) {
      (item.changes || []).forEach((c, i) => {
        if (tr.changesFr[i]) c.textFr = tr.changesFr[i];
      });
    }
    if (tr.knownIssuesFr) {
      (item.knownIssues || []).forEach((k, i) => {
        if (tr.knownIssuesFr[i]) k.textFr = tr.knownIssuesFr[i];
      });
    }
    if (tr.sourcesUsedForFr) {
      (item.sources || []).forEach((s, i) => {
        if (tr.sourcesUsedForFr[i]) s.usedForFr = tr.sourcesUsedForFr[i];
      });
    }
  }

const esOsData = {
    "windows-11-24h2-ee": {
      titleEs: "Windows 11 Enterprise / Education",
      channelEs: "Disponibilidad general — Ámbito Enterprise/Education",
      buildEs: "26100.10253 (KB5143899)",
      architectureEs: ["x64", "ARM64"],
      supportUntilEs: "12 de octubre de 2027 — Solo Enterprise / Education",
      summaryEs: "Esta instantánea de 24H2 está limitada a Enterprise y Education para KB5143899; no representa la aplicabilidad de esa actualización para Home o Pro.",
      requirementsEs: "Verifica la edición y compilación instaladas antes de aplicar KB5143899. Microsoft restringe esta actualización únicamente a dichas ediciones.",
      notesEs: "Consulta el artículo de soporte vigente de Microsoft para conocer el alcance actual de los problemas conocidos.",
      sourcesUsedForEs: [
        "Alcance por edición, compilación 26100.10253 y ámbito de problema conocido para 24H2 Enterprise/Education.",
        "Fechas del ciclo de vida de 24H2 y contexto de lanzamiento."
      ]
    },
    "debian-13-8": {
      titleEs: "Debian",
      channelEs: "Versión de mantenimiento estable",
      buildEs: "13.8",
      architectureEs: ["amd64", "arm64", "armhf", "ppc64el", "riscv64", "s390x"],
      supportUntilEs: "Soporte completo hasta el 9 de agosto de 2028; LTS hasta el 30 de junio de 2030",
      summaryEs: "Actualización de mantenimiento estable para Debian 13 que incorpora correcciones de seguridad y soluciones a fallos graves; no es una nueva versión principal.",
      requirementsEs: "Los requisitos dependen del entorno de escritorio, la arquitectura y los paquetes seleccionados. Revisa las notas oficiales de la versión y las arquitecturas compatibles.",
      notesEs: "El periodo de soporte mostrado corresponde al ciclo de Debian 13 y su fase LTS, no a todos los paquetes individuales. Verifica el soporte específico de cada paquete.",
      sourcesUsedForEs: [
        "Fecha de publicación y alcance de la versión menor.",
        "Fechas del ciclo de vida y arquitecturas compatibles."
      ]
    },
    "macos-27-3-golden-gate": {
      titleEs: "macOS Golden Gate",
      channelEs: "Actualización del sistema",
      buildEs: "26C62",
      architectureEs: ["Apple Silicon"],
      supportUntilEs: "Consultar los modelos de Mac compatibles",
      summaryEs: "macOS Golden Gate 27.3 publicado el 14 de diciembre de 2026; la elegibilidad de actualización depende del modelo de Mac compatible.",
      requirementsEs: "Consulta la lista de equipos Mac compatibles de Apple y usa Actualización de software para ver la actualización disponible para tu modelo.",
      notesEs: "No se muestra una fecha única de fin de soporte; la cobertura de macOS depende de los dispositivos y versiones compatibles de Apple.",
      sourcesUsedForEs: [
        "Fecha de publicación de macOS 27.3 y entrada de seguridad oficial.",
        "Número de compilación y fecha de lanzamiento."
      ]
    },
    "macos-26-7-4-tahoe": {
      titleEs: "macOS Tahoe",
      channelEs: "Actualización de seguridad",
      buildEs: "No indicado en el registro resumido",
      architectureEs: ["Apple Silicon", "Mac Intel (solo modelos compatibles)"],
      supportUntilEs: "Según los modelos de Mac compatibles",
      summaryEs: "Actualización de seguridad para la rama macOS Tahoe publicada por Apple el 14 de diciembre de 2026.",
      requirementsEs: "La elegibilidad varía según el modelo de Mac. Revisa el contenido de seguridad y la compatibilidad de dispositivos de Apple.",
      notesEs: "El número detallado de compilación no figura en este registro resumido y no se deduce.",
      sourcesUsedForEs: ["Fecha de publicación de macOS Tahoe 26.7.4."]
    },
    "macos-15-8-4-sequoia": {
      titleEs: "macOS Sequoia",
      channelEs: "Actualización de seguridad",
      buildEs: "No indicado en el registro resumido",
      architectureEs: ["Apple Silicon", "Mac Intel (solo modelos compatibles)"],
      supportUntilEs: "Según los modelos de Mac compatibles",
      summaryEs: "Actualización de seguridad para la rama macOS Sequoia publicada por Apple el 14 de diciembre de 2026.",
      requirementsEs: "Comprueba la elegibilidad del modelo de Mac con Apple; las ramas anteriores pueden dar soporte a equipos no cubiertos por la versión más reciente.",
      notesEs: "El número detallado de compilación no figura en este registro resumido y no se deduce.",
      sourcesUsedForEs: ["Fecha de publicación de macOS Sequoia 15.8.4."]
    },
    "ios-27-3": {
      titleEs: "iOS",
      channelEs: "Actualización del sistema",
      buildEs: "24C69",
      architectureEs: ["Dispositivos móviles Apple"],
      supportUntilEs: "Según la lista de iPhone compatibles",
      summaryEs: "iOS 27.3 con fecha del 14 de diciembre de 2026, compilación 24C69 según los registros oficiales de lanzamiento de Apple.",
      requirementsEs: "La actualización se ofrece únicamente a dispositivos elegibles. Consulta la lista oficial de compatibilidad de Apple.",
      notesEs: "La rama anterior 26.7.4 está orientada a ciertos dispositivos más antiguos; no todos los modelos reciben 27.3.",
      sourcesUsedForEs: [
        "Fecha de publicación de iOS 27.3 y actualización de seguridad.",
        "Número de compilación y fecha de lanzamiento."
      ]
    },
    "ios-26-7-4": {
      titleEs: "iOS",
      channelEs: "Actualización de seguridad para una rama anterior",
      buildEs: "No especificado en el registro resumido",
      architectureEs: ["Dispositivos móviles Apple"],
      supportUntilEs: "Según los dispositivos elegibles para esta rama",
      summaryEs: "Actualización de seguridad para iOS 26.7.4 destinada a determinados modelos anteriores de iPhone según Apple.",
      requirementsEs: "Confirma que el modelo de iPhone forma parte de los dispositivos que reciben esta rama.",
      notesEs: "Este registro no incluye una lista detallada por modelo; consulta la página oficial de Apple antes de asumir compatibilidad.",
      sourcesUsedForEs: ["Fecha de lanzamiento de seguridad de iOS 26.7.4."]
    },
    "ipados-27-3": {
      titleEs: "iPadOS",
      channelEs: "Actualización del sistema",
      buildEs: "24C69",
      architectureEs: ["Dispositivos iPad de Apple"],
      supportUntilEs: "Según la lista de iPad compatibles",
      summaryEs: "iPadOS 27.3 publicado el 14 de diciembre de 2026, compilación 24C69.",
      requirementsEs: "La actualización se ofrece únicamente a dispositivos elegibles. Verifica los modelos de iPad compatibles.",
      notesEs: "La elegibilidad entre iOS e iPadOS no debe asumirse idéntica en todos los modelos; revisa la lista oficial de Apple para cada plataforma.",
      sourcesUsedForEs: [
        "Fecha de lanzamiento de iPadOS 27.3 y listado de seguridad.",
        "Número de compilación y fecha de lanzamiento."
      ]
    },
    "ipados-26-7-4": {
      titleEs: "iPadOS",
      channelEs: "Actualización de seguridad para una rama anterior",
      buildEs: "No especificado en el registro resumido",
      architectureEs: ["Dispositivos iPad de Apple"],
      supportUntilEs: "Según los dispositivos elegibles para esta rama",
      summaryEs: "Actualización de seguridad para iPadOS 26.7.4 orientada a determinados modelos anteriores de iPad según Apple.",
      requirementsEs: "Comprueba si el modelo de iPad es compatible antes de asignarle esta actualización.",
      notesEs: "Esta instantánea no incluye el listado completo de modelos; la documentación oficial de Apple sigue siendo la referencia.",
      sourcesUsedForEs: ["Fecha de lanzamiento de seguridad de iPadOS 26.7.4."]
    },
    "android-17": {
      titleEs: "Android",
      channelEs: "Versión de plataforma",
      buildEs: "Etiqueta AOSP android-17.0.0_r2 · CP4A.261205.010",
      architectureEs: ["Según el fabricante y el dispositivo"],
      supportUntilEs: "Cada fabricante define el soporte de actualizaciones por modelo",
      summaryEs: "Android 17 es una versión de plataforma de 2026; el despliegue y calendario de actualización varían según fabricante, modelo y región.",
      requirementsEs: "Consulta la página de soporte del fabricante de tu dispositivo. Una publicación en AOSP no implica disponibilidad inmediata en todos los teléfonos Android.",
      notesEs: "El nivel de parche de seguridad 2026-12-05 corresponde al boletín oficial de Android; no garantiza que todos los dispositivos hayan recibido la actualización.",
      sourcesUsedForEs: [
        "Etiqueta de Android 17 y referencia de compilación CP4A.261205.010.",
        "Versión de plataforma y contexto del lanzamiento."
      ]
    },
    "chromeos-16868-39-0": {
      titleEs: "ChromeOS Stable",
      channelEs: "Canal estable",
      buildEs: "OS 16868.39.0 · Chrome 158.0.8127.135",
      architectureEs: ["Según el modelo de Chromebook"],
      supportUntilEs: "La fecha AUE varía según el modelo de Chromebook",
      summaryEs: "Sistema operativo propietario de Google para dispositivos Chromebook, diseñado para flujos centrados en la nube y seguridad; deriva de ChromiumOS con base Linux (lanzado el 15 de junio de 2011). Instantánea estable del 9 de diciembre de 2026; la elegibilidad varía por modelo.",
      requirementsEs: "Consulta la fecha de vencimiento de actualizaciones automáticas (AUE) del modelo exacto de Chromebook. ChromeOS no tiene una única fecha de fin de soporte para todos los equipos.",
      notesEs: "ChromeOS debutó el 15 de junio de 2011 y deriva de ChromiumOS. Las notas del canal estable del 9 de diciembre de 2026 registraron la vulnerabilidad CVE-2026-148024 en CacheStorage con gravedad alta.",
      sourcesUsedForEs: [
        "Página oficial de ChromeOS y equipos Chromebook.",
        "Documentación oficial del proyecto de código abierto ChromiumOS con base Linux.",
        "Versión de ChromeOS 16868.39.0, navegador 158.0.8127.135, fecha del 9 de diciembre y aviso de seguridad."
      ]
    },
    "fedora-45": {
      titleEs: "Fedora Workstation",
      channelEs: "Versión estable",
      buildEs: "45 (GNOME 51)",
      architectureEs: ["x86_64", "aarch64"],
      supportUntilEs: "2027-12-08",
      summaryEs: "Edición de escritorio de Fedora Linux, distribución comunitaria patrocinada por Red Hat; Fedora Linux 45, publicado el 3 de noviembre de 2026, incluye Workstation 45 con GNOME 51.",
      requirementsEs: "Verifica la compatibilidad del hardware, los controladores gráficos y la arquitectura x86_64 o aarch64 antes de actualizar.",
      notesEs: "Al 30 de diciembre de 2026: Fedora Linux 45 (3 de noviembre de 2026) incorpora Workstation 45 con GNOME 51. Fedora 44 (abril de 2026) es la versión previa y el fin de ciclo de Fedora 45 está fijado para el 2027-12-08.",
      sourcesUsedForEs: [
        "Página oficial de Fedora Workstation con respaldo comunitario y de Red Hat.",
        "Notas oficiales de Fedora Linux 45 con GNOME 51 y fin de ciclo el 2027-12-08."
      ]
    },
    "linux-mint-27-adrien": {
      titleEs: "Linux Mint LTS",
      channelEs: "Soporte a largo plazo (LTS)",
      buildEs: "27 (Ubuntu Resolute)",
      architectureEs: ["x86_64"],
      supportUntilEs: "2031",
      summaryEs: "Distribución de escritorio basada en Ubuntu; Linux Mint 27 «Adrien» se publicó el 18 de diciembre de 2026 como edición LTS con soporte hasta 2031 sobre base de paquetes Ubuntu Resolute.",
      requirementsEs: "Dirigido a sistemas x86_64; verifica la suma de comprobación ISO y la firma GPG oficiales antes de preparar el medio de instalación.",
      notesEs: "Al 30 de diciembre de 2026: Linux Mint 27 «Adrien» usa la base Ubuntu Resolute con soporte LTS hasta 2031. Linux Mint 22.3 «Zena» mantiene soporte hasta abril de 2029 y dispone de ruta de actualización a la versión 27.",
      sourcesUsedForEs: [
        "Página oficial de Linux Mint con el calendario de soporte de 27 «Adrien» hasta 2031.",
        "Página oficial de descargas de Linux Mint 27 y disponibilidad de actualización desde 22.3 «Zena»."
      ]
    },
    "ubuntu-24-04-5-lts": {
      titleEs: "Ubuntu LTS",
      channelEs: "Soporte a largo plazo (LTS)",
      buildEs: "24.04.5",
      architectureEs: ["Intel/AMD de 64 bits", "ARM64"],
      supportUntilEs: "5 años de soporte estándar desde el lanzamiento (mayo de 2029), ampliable con Ubuntu Pro",
      summaryEs: "Versión de mantenimiento estable de la rama Ubuntu 24.04 LTS de Canonical con 5 años de soporte estándar hasta mayo de 2029, ampliamente implantada en servidores y estaciones de trabajo.",
      requirementsEs: "Es una versión de mantenimiento, no un salto mayor; selecciona la imagen amd64 o arm64 correspondiente desde el archivo oficial de Canonical.",
      notesEs: "Acompañada por la revisión de corrección rápida 24.04.5.1 LTS; consulta las notas de Canonical antes de realizar instalaciones nuevas.",
      sourcesUsedForEs: [
        "Confirmación de la versión de mantenimiento 24.04.5 LTS y fecha de publicación del 10 de septiembre de 2026.",
        "Documentación oficial del ciclo de soporte estándar para ediciones LTS."
      ]
    },
    "windows-server-2025": {
      titleEs: "Windows Server",
      channelEs: "Canal de mantenimiento a largo plazo (LTSC)",
      buildEs: "26100",
      architectureEs: ["x64"],
      supportUntilEs: "Principal: 2029-11-13 · Extendido: 2034-11-14",
      summaryEs: "Sistema operativo de servidor LTSC de Microsoft orientado a infraestructura empresarial, servicios de directorio y virtualización.",
      requirementsEs: "Valida la certificación de hardware de servidor y los requisitos de licenciamiento antes del despliegue en producción.",
      notesEs: "Plataforma de servidor empresarial independiente de las ediciones cliente de Windows 11 y mantenida bajo el ciclo LTSC.",
      sourcesUsedForEs: [
        "Fecha de disponibilidad general (1 de noviembre de 2024), compilación inicial 26100 y ciclo LTSC.",
        "Fechas de fin de soporte principal (2029-11-13) y extendido (2034-11-14)."
      ]
    },
    "freebsd-15-2-release": {
      titleEs: "FreeBSD",
      channelEs: "Versión de producción",
      buildEs: "15.2-RELEASE",
      architectureEs: ["amd64", "arm64", "riscv64", "powerpc64"],
      supportUntilEs: "Consultar la tabla oficial del ciclo de soporte de seguridad de FreeBSD",
      summaryEs: "Sistema operativo Unix libre derivado de BSD e independiente del núcleo Linux, muy utilizado en servidores, redes y almacenamiento ZFS.",
      requirementsEs: "Revisa las notas oficiales de compatibilidad de hardware de la versión 15.2 antes de desplegar en servidores de producción.",
      notesEs: "Distribuido bajo licencia BSD, conforma una familia de sistemas distinta de las distribuciones Linux.",
      sourcesUsedForEs: [
        "Confirmación de la versión 15.2-RELEASE y fecha de lanzamiento el 15 de diciembre de 2026.",
        "Referencia oficial de la política de soporte y actualizaciones de seguridad."
      ]
    },
    "debian-12-15": {
      titleEs: "Debian 12 (Bookworm)",
      channelEs: "Soporte a largo plazo (LTS)",
      buildEs: "12.15 (LTS)",
      architectureEs: ["amd64", "arm64", "armhf", "i386", "ppc64el"],
      supportUntilEs: "Soporte ordinario finalizado el 11 de julio de 2026 · LTS hasta el 30 de junio de 2028",
      summaryEs: "Debian 12 (Bookworm) del Proyecto Debian (lanzado inicialmente el 10 de junio de 2023; última versión menor ordinaria 12.15 el 11 de julio de 2026) con soporte LTS vigente hasta junio de 2028.",
      requirementsEs: "Debian 12 LTS oficial cubre amd64, i386, arm64, armhf y ppc64el; utiliza debian-security-support para revisar la cobertura de paquetes instalados.",
      notesEs: "Debian 12 se publicó el 10 de junio de 2023 y pasó al equipo Debian LTS el 12 de julio de 2026 tras la versión 12.15, con vigencia hasta el 30 de junio de 2028.",
      sourcesUsedForEs: [
        "Documentación de la serie Debian 12 Bookworm, versión menor final 12.15 y fechas oficiales de soporte.",
        "Confirmación del ciclo Debian 12 LTS hasta el 30 de junio de 2028 y arquitecturas incluidas."
      ]
    },
    "android-15": {
      titleEs: "Android 15",
      channelEs: "Versión de plataforma",
      buildEs: "AOSP API 35 — Vanilla Ice Cream",
      architectureEs: ["ARM64 (según fabricante y dispositivo)", "x86_64 (emulador)"],
      supportUntilEs: "El ciclo de seguridad varía según fabricante y política Pixel; nivel mínimo de API objetivo 35 en Google Play desde el 31 de agosto de 2025",
      summaryEs: "Android 15 (nivel de API 35) desarrollado por Google; publicado en AOSP el 3 de septiembre de 2024 y desplegado en dispositivos Pixel el 15 de octubre de 2024 con mejoras de seguridad y pantalla de borde a borde.",
      requirementsEs: "La entrega de actualizaciones depende del fabricante, el modelo y el operador; consulta Android Developers para reglas de compatibilidad de API 35.",
      notesEs: "El código fuente de Android 15 llegó a AOSP el 3 de septiembre de 2024; los parches continuos siguen los boletines mensuales de seguridad y las ventanas de cada fabricante.",
      sourcesUsedForEs: [
        "Versión Android 15, nivel de API 35 y notas oficiales de la plataforma.",
        "Confirmación del lanzamiento del código fuente en AOSP el 3 de septiembre de 2024."
      ]
    },
    "ios-18-7-13": {
      titleEs: "iOS 18",
      channelEs: "Rama de seguridad de iOS 18",
      buildEs: "Rama de seguridad de iOS 18",
      architectureEs: ["Dispositivos móviles Apple (ARM64 serie A)"],
      supportUntilEs: "Actualizaciones continuas de seguridad de Apple para equipos compatibles en la rama iOS 18 según support.apple.com/100100",
      summaryEs: "Apple iOS 18 (lanzado el 16 de septiembre de 2024, con rama de mantenimiento de seguridad en la versión 18.7.13 del 21 de diciembre de 2026 para modelos elegibles).",
      requirementsEs: "La elegibilidad se limita a los modelos de iPhone admitidos por Apple; consulta las publicaciones de seguridad de Apple para verificar modelo y nivel de parche.",
      notesEs: "iOS 18.0 debutó el 16 de septiembre de 2024 y Apple mantiene parches retroportados 18.7.x como el 18.7.13 (21 de diciembre de 2026) para dispositivos compatibles.",
      sourcesUsedForEs: [
        "Documentación de la rama iOS 18 y publicación de seguridad 18.7.13 del 21 de diciembre de 2026.",
        "Registro oficial de lanzamientos y notas de plataforma para desarrolladores de Apple."
      ]
    }
  };
  for (const item of P.operatingSystems) {
    const tr = esOsData[item.id];
    if (!tr) continue;
    item.titleEs = tr.titleEs;
    item.channelEs = tr.channelEs;
    item.buildEs = tr.buildEs;
    item.architectureEs = tr.architectureEs;
    item.supportUntilEs = tr.supportUntilEs;
    item.summaryEs = tr.summaryEs;
    item.requirementsEs = tr.requirementsEs;
    item.notesEs = tr.notesEs;
    (item.sources || []).forEach((s, i) => {
      if (tr.sourcesUsedForEs && tr.sourcesUsedForEs[i]) s.usedForEs = tr.sourcesUsedForEs[i];
    });
  }
  const esUpdData = {
    "windows-kb5143899-2026-12": {
      titleEs: "Windows 11 — KB5143899",
      summaryEs: "Actualización acumulativa fuera de banda (OOB) sin cambios de seguridad. Aplicable a Windows 11 26H2 y 25H2 en todas las ediciones, y solo a 24H2 Enterprise/Education.",
      updateTypeEs: "actualización acumulativa fuera de banda",
      changesEs: [
        "Corrige un fallo relacionado con el perfil manos libres Bluetooth (HFP) y Enlace Móvil.",
        "Corrige un fallo en Autodesk Desktop Connector dentro del alcance descrito en el artículo de soporte."
      ],
      knownIssuesEs: [
        "Algunos archivos sincronizados mediante Autodesk Desktop Connector pueden quedar ilegibles tras actualizar. Microsoft documenta el fallo en 26H2 y 25H2, y únicamente en 24H2 Enterprise/Education."
      ],
      sourcesUsedForEs: ["Alcance de aplicación, clasificación, fecha de publicación, compilaciones, correcciones y fallo conocido acotado."]
    },
    "windows-kb5143901-2026-12": {
      titleEs: "Windows 11 26H1 — KB5143901",
      summaryEs: "Actualización fuera de banda (OOB) sin cambios de seguridad para Windows 11 versión 26H1, compilación 28000.3784.",
      updateTypeEs: "actualización fuera de banda",
      changesEs: ["Corrige un error en llamadas mediante perfil manos libres Bluetooth (HFP-HF) que podía afectar a Enlace Móvil de Microsoft."],
      knownIssuesEs: ["Algunos archivos sincronizados con Autodesk Desktop Connector pueden volverse ilegibles bajo ciertas condiciones; revisa el alcance oficial publicado por Microsoft."],
      sourcesUsedForEs: ["Alcance de aplicación, número de compilación, fecha y clasificación de la actualización."]
    },
    "apple-macos-27-3": {
      titleEs: "macOS Golden Gate 27.3",
      summaryEs: "Actualización de seguridad para macOS Golden Gate 27.3, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de macOS 27.3 y rama de plataforma."]
    },
    "apple-ios-27-3": {
      titleEs: "iOS 27.3",
      summaryEs: "Actualización de seguridad para iOS 27.3, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de iOS 27.3 y rama de plataforma."]
    },
    "apple-ipados-27-3": {
      titleEs: "iPadOS 27.3",
      summaryEs: "Actualización de seguridad para iPadOS 27.3, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de iPadOS 27.3 y rama de plataforma."]
    },
    "apple-ios-26-7-4": {
      titleEs: "iOS 26.7.4",
      summaryEs: "Actualización de seguridad para iOS 26.7.4, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de iOS 26.7.4 y rama de plataforma."]
    },
    "apple-ipados-26-7-4": {
      titleEs: "iPadOS 26.7.4",
      summaryEs: "Actualización de seguridad para iPadOS 26.7.4, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de iPadOS 26.7.4 y rama de plataforma."]
    },
    "apple-macos-tahoe-26-7-4": {
      titleEs: "macOS Tahoe 26.7.4",
      summaryEs: "Actualización de seguridad para macOS Tahoe 26.7.4, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de macOS 26.7.4 y rama de plataforma."]
    },
    "apple-macos-sequoia-15-8-4": {
      titleEs: "macOS Sequoia 15.8.4",
      summaryEs: "Actualización de seguridad para macOS Sequoia 15.8.4, publicada el 14 de diciembre de 2026 según las notas oficiales de seguridad de Apple.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Consulta el contenido oficial de seguridad para revisar vulnerabilidades, correcciones y versiones afectadas."],
      sourcesUsedForEs: ["Fecha de publicación de la actualización de seguridad de macOS 15.8.4 y rama de plataforma."]
    },
    "android-security-bulletin-2026-12": {
      titleEs: "Boletín de seguridad de Android — diciembre de 2026",
      summaryEs: "Boletín mensual publicado el 7 de diciembre de 2026. El nivel de parche de seguridad 2026-12-05 o posterior aborda los fallos indicados; el despliegue varía según fabricante y modelo.",
      updateTypeEs: "boletín mensual de seguridad",
      changesEs: ["El boletín incluye correcciones de seguridad en el nivel de parche del 5 de diciembre de 2026 o posterior."],
      sourcesUsedForEs: ["Fecha de publicación, nivel de parche y alcance de las correcciones de seguridad."]
    },
    "android-pixel-dec-2026": {
      titleEs: "Actualización Pixel — diciembre de 2026",
      summaryEs: "La actualización Pixel de diciembre se despliega de forma gradual en dispositivos compatibles; la compilación y fecha de llegada varían según modelo y operador.",
      updateTypeEs: "despliegue mensual por dispositivo",
      changesEs: ["Google detalla correcciones para audio, carga, cámara, pantalla, interfaz de usuario y Wi-Fi; su aplicación concreta depende del modelo."],
      sourcesUsedForEs: ["Despliegue en dispositivos y distinción entre modelos, compilaciones y correcciones incluidas."]
    },
    "chromeos-stable-16868-39": {
      titleEs: "ChromeOS Estable — OS 16868.39.0",
      summaryEs: "Actualización del canal estable publicada el 9 de diciembre de 2026. Chrome Releases recoge la vulnerabilidad CVE-2026-148024 en CacheStorage con gravedad alta.",
      updateTypeEs: "actualización del canal estable",
      changesEs: ["El aviso CVE-2026-148024 en CacheStorage figura en las notas oficiales del canal estable."],
      sourcesUsedForEs: ["Versión de sistema y navegador en el canal estable, fecha de publicación y referencia CVE."]
    },
    "ubuntu-26-10-platform-release": {
      titleEs: "Ubuntu 26.10 — Lanzamiento de plataforma",
      summaryEs: "Versión intermedia de Ubuntu publicada el 15 de octubre de 2026 con una ventana de soporte de nueve meses hasta julio de 2027.",
      updateTypeEs: "lanzamiento de plataforma",
      changesEs: ["Las notas de versión documentan las novedades de escritorio y núcleo de Ubuntu 26.10."],
      sourcesUsedForEs: [
        "Fecha de lanzamiento, versión del núcleo y notas de versión.",
        "Periodo de soporte intermedio de nueve meses."
      ]
    },
    "ubuntu-26-04-1-point-release": {
      titleEs: "Ubuntu 26.04.1 LTS — Versión de mantenimiento",
      summaryEs: "Actualización de mantenimiento que reúne correcciones y parches publicados desde 26.04 LTS; no constituye una nueva versión principal.",
      updateTypeEs: "versión de mantenimiento",
      changesEs: ["Las notas de 26.04.1 incorporan correcciones y actualizaciones de seguridad hasta el 25 de agosto de 2026."],
      sourcesUsedForEs: [
        "Fecha de la versión menor y correcciones y parches de seguridad incluidos.",
        "Edición de soporte a largo plazo (LTS) y calendario de soporte."
      ]
    },
    "debian-13-8-point-release": {
      titleEs: "Debian 13.8 — Versión de mantenimiento",
      summaryEs: "Actualización estable de mantenimiento que agrupa parches de seguridad y correcciones importantes desde 13.7 sin modificar la rama principal.",
      updateTypeEs: "versión estable de mantenimiento",
      changesEs: ["Actualizaciones de seguridad y soluciones a fallos graves en los paquetes listados en el anuncio oficial."],
      sourcesUsedForEs: ["Fecha de lanzamiento y detalles de la versión de mantenimiento."]
    },
    "fedora-45-platform-release": {
      titleEs: "Fedora Linux 45 — Versión principal",
      summaryEs: "Lanzamiento estable de Fedora Linux 45 publicado el 3 de noviembre de 2026 dentro del ciclo semestral del Proyecto Fedora.",
      updateTypeEs: "lanzamiento de plataforma",
      changesEs: ["Lanzamiento estable inicial de Fedora 45 para estaciones de trabajo compatibles; consulta la documentación oficial de Fedora para el detalle completo."],
      sourcesUsedForEs: ["Fecha de lanzamiento y contexto del ciclo de vida de Fedora 45."]
    },
    "linux-mint-27-adrien-release": {
      titleEs: "Linux Mint 27 (Adrien) — Versión LTS",
      summaryEs: "Lanzamiento de Linux Mint 27 LTS basado en Ubuntu 26.04 LTS con soporte de seguridad hasta abril de 2031.",
      updateTypeEs: "lanzamiento de plataforma",
      changesEs: ["Actualiza la base LTS de Linux Mint a Ubuntu 26.04 LTS con cobertura hasta 2031."],
      sourcesUsedForEs: ["Base de soporte a largo plazo (LTS) y cobertura de soporte hasta abril de 2031."]
    },
    "ubuntu-24-04-5-point-release": {
      titleEs: "Ubuntu 24.04.5 LTS — Versión de mantenimiento",
      summaryEs: "Versión de mantenimiento que agrupa correcciones acumuladas y parches de seguridad para Ubuntu 24.04 LTS (Noble Numbat) hasta septiembre de 2026.",
      updateTypeEs: "versión de mantenimiento",
      changesEs: ["Integra los parches de seguridad y estabilidad previos en medios de instalación actualizados de 24.04.5 LTS."],
      sourcesUsedForEs: ["Fecha de publicación y detalles de los medios de instalación."]
    },
    "windows-server-2025-ltsc-release": {
      titleEs: "Windows Server 2025 — Línea base LTSC",
      summaryEs: "Registro base de Windows Server 2025 LTSC con soporte principal hasta 2029 y soporte extendido hasta 2034.",
      updateTypeEs: "lanzamiento de plataforma",
      changesEs: ["Disponibilidad general de la rama LTSC de servidor en la compilación 26100 con fecha del 1 de noviembre de 2024."],
      sourcesUsedForEs: ["Fecha de lanzamiento, compilación inicial y fechas del ciclo de vida LTSC."]
    },
    "freebsd-15-2-platform-release": {
      titleEs: "FreeBSD 15.2-RELEASE — Versión de producción",
      summaryEs: "Versión de producción FreeBSD 15.2-RELEASE publicada el 15 de diciembre de 2026.",
      updateTypeEs: "lanzamiento de plataforma",
      changesEs: ["Publicación de FreeBSD 15.2-RELEASE para arquitecturas amd64, arm64, riscv64 y powerpc64."],
      sourcesUsedForEs: ["Fecha de lanzamiento y notas oficiales de la versión."]
    },
    "update-windows-11-kb5135566": {
      titleEs: "Windows 11 — KB5135566 (Actualización de seguridad acumulativa de diciembre de 2026)",
      summaryEs: "Actualización de seguridad acumulativa mensual de Microsoft publicada el 8 de diciembre de 2026 para Windows 11 24H2, 25H2 y 26H2 (compilaciones 26100.10248, 26200.10248 y 26300.10248; vigente al 31 de diciembre de 2026). Seguida por la actualización de seguridad OOB KB5143579 (2026-12-10) y la OOB no de seguridad KB5143899 (2026-12-11). Windows 11 26H1 recibe aparte KB5135564 (compilación 28000.3779).",
      updateTypeEs: "actualización de seguridad acumulativa mensual",
      changesEs: [
        "Actualización acumulativa mensual de seguridad publicada el 2026-12-08 para Windows 11 en compilaciones 26100.10248 (24H2), 26200.10248 (25H2) y 26300.10248 (26H2).",
        "Actualizaciones posteriores para esas versiones: OOB de seguridad KB5143579 (2026-12-10; compilaciones 26100.10251, 26200.10251 y 26300.10251) y OOB no de seguridad KB5143899 (2026-12-11; compilaciones 26100.10253, 26200.10253 y 26300.10253). Windows 11 26H1 cuenta con la actualización separada KB5135564 (2026-12-08, compilación 28000.3779), no incluida en este registro."
      ],
      knownIssuesEs: [
        "La actualización de seguridad de diciembre de 2026 puede fallar con el error 0x800f081f — figurando como mitigado (la reparación automática permite completar la instalación)."
      ],
      sourcesUsedForEs: [
        "Número de KB, fecha de publicación, compilaciones afectadas, problema conocido 0x800f081f y estado de mitigación.",
        "Confirma la secuencia de compilaciones, las actualizaciones posteriores KB5143579 y KB5143899, y la actualización separada de 26H1 (KB5135564)."
      ]
    },
    "update-macos-golden-gate-27-3-1": {
      titleEs: "macOS Golden Gate 27.3.1 — Actualización de seguridad",
      summaryEs: "Actualización oficial de seguridad de Apple para macOS 27 Golden Gate (versión 27.3.1), publicada el 21 de diciembre de 2026 (vigente al 31 de diciembre de 2026). Incluye correcciones en boringssl para validación de certificados y un parche de seguridad en WebKit.",
      updateTypeEs: "actualización de seguridad",
      changesEs: ["Correcciones de seguridad que incluyen validación de certificados en boringssl y un parche en WebKit."],
      sourcesUsedForEs: [
        "Documenta el contenido de seguridad y las correcciones en boringssl y WebKit de macOS Golden Gate 27.3.1.",
        "Fecha de lanzamiento oficial del 2026-12-21 y enlace al boletín de seguridad de macOS Golden Gate 27.3.1."
      ]
    }
  };
  for (const item of P.osUpdates) {
    const tr = esUpdData[item.id];
    if (!tr) continue;
    item.titleEs = tr.titleEs;
    item.summaryEs = tr.summaryEs;
    if (tr.updateTypeEs) item.updateTypeEs = tr.updateTypeEs;
    if (tr.changesEs) {
      (item.changes || []).forEach((c, i) => {
        if (tr.changesEs[i]) c.textEs = tr.changesEs[i];
      });
    }
    if (tr.knownIssuesEs) {
      (item.knownIssues || []).forEach((k, i) => {
        if (tr.knownIssuesEs[i]) k.textEs = tr.knownIssuesEs[i];
      });
    }
    if (tr.sourcesUsedForEs) {
      (item.sources || []).forEach((s, i) => {
        if (tr.sourcesUsedForEs[i]) s.usedForEs = tr.sourcesUsedForEs[i];
      });
    }
  }
  const i18nUpdates = window.FUNCTIVO_PHASE4_I18N?.osUpdates || {};
  for (const item of P.osUpdates) {
    const trans = i18nUpdates[item.id];
    if (!trans) continue;
    for (const l of LOCALES) {
      const pair = trans[l];
      if (!pair) continue;
      const C = cap(l);
      item[`title${C}`] = pair[0];
      item[`summary${C}`] = pair[1];
    }
  }
  P.osUpdateSchemaVersion = 1;
  P.osUpdatesVerifiedAt = "2026-12-16";
})();
