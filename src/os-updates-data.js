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
        "usedFor": "Edition scope, build 26100.10253 and the known issue scope for 24H2 Enterprise/Education.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Windows 11 release information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
        "usedFor": "24H2 lifecycle dates and release context.",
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
        "usedFor": "Release date and point-release scope.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Debian 13 release information",
        "publisher": "Debian Project",
        "url": "https://www.debian.org/releases/trixie/",
        "usedFor": "Lifecycle dates and supported architectures.",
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
        "usedFor": "macOS 27.3 release date and security release listing.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "macOS 27.3 build 26C62",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "Build number and release date.",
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
        "usedFor": "macOS Tahoe 26.7.4 release date.",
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
        "usedFor": "macOS Sequoia 15.8.4 release date.",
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
        "usedFor": "iOS 27.3 release date and security update.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "iOS 27.3 build 24C69",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "Build and release date.",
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
        "usedFor": "iOS 26.7.4 security release date.",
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
        "usedFor": "iPadOS 27.3 release date and security listing.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "iPadOS 27.3 build 24C69",
        "publisher": "Apple Developer",
        "url": "https://developer.apple.com/news/releases/",
        "usedFor": "Build and release date.",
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
        "usedFor": "iPadOS 26.7.4 security release date.",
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
      "حسب الشركة المصنعة والجهاز",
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
        "usedFor": "Android 17 tag and CP4A.261205.010 build reference.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Android 17 release notes",
        "publisher": "Android Developers",
        "url": "https://developer.android.com/about/versions/17",
        "usedFor": "Platform version and feature-release context.",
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
        "usedFor": "ChromeOS OS version 16868.39.0, browser version 158.0.8127.135, Dec 9, and security issue.",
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
        "usedFor": "Update applicability, classification, published date, builds, fixes and narrowly scoped known issue.",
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
        "usedFor": "Update applicability, build, date and classification.",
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
        "usedFor": "macOS 27.3 security update publication date and platform branch.",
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
        "usedFor": "iOS 27.3 security update publication date and platform branch.",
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
        "usedFor": "iPadOS 27.3 security update publication date and platform branch.",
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
        "usedFor": "iOS 26.7.4 security update publication date and platform branch.",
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
        "usedFor": "iPadOS 26.7.4 security update publication date and platform branch.",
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
        "usedFor": "macOS 26.7.4 security update publication date and platform branch.",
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
        "usedFor": "macOS 15.8.4 security update publication date and platform branch.",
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
        "usedFor": "Publication date, patch level and security remediation scope.",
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
        "usedFor": "Device rollout, model/build distinctions and listed fixes.",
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
        "usedFor": "Stable channel OS/browser version, publication date and security CVE reference.",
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
        "usedFor": "Release date, kernel and release notes.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Ubuntu Release Cycle",
        "publisher": "Canonical",
        "url": "https://ubuntu.com/about/release-cycle",
        "usedFor": "Nine-month interim support period.",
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
        "usedFor": "Point-release date and included fixes/security updates.",
        "verifiedAt": "2026-12-16"
      },
      {
        "title": "Ubuntu Release Schedule",
        "publisher": "Canonical",
        "url": "https://ubuntu.com/about/release-cycle",
        "usedFor": "LTS release and support cycle.",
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
        "usedFor": "Release date and point-release details.",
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
        "usedFor": "Release date and lifecycle context for Fedora 45.",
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
        "usedFor": "LTS base and end-of-support lifecycle through April 2031.",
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
        "usedFor": "Publication date and point-release media details.",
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
        "usedFor": "Release date, initial build, and LTSC lifecycle dates.",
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
        "usedFor": "Release date and official release notes.",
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
    "summary": "تحديث أمان تراكمي (Patch Tuesday) من Microsoft بتاريخ 2026-12-08 لنظام Windows 11 إصدارات 24H2 و25H2 و26H2 بالبناءات 26100.10248 و26200.10248 و26300.10248 (as of 2026-12-31). تبعته تحديثات خارج الجدول: الأمني KB5143579 بتاريخ 2026-12-10 وغير الأمني KB5143899 بتاريخ 2026-12-11. لإصدار 26H1 تحديث منفصل هو KB5135564 (بناء 28000.3779).",
    "summaryEn": "Microsoft Patch Tuesday cumulative security update dated 2026-12-08 for Windows 11 versions 24H2, 25H2, and 26H2 (builds 26100.10248, 26200.10248, and 26300.10248; as of 2026-12-31). Followed by OOB security update KB5143579 (2026-12-10) and non-security OOB update KB5143899 (2026-12-11). Windows 11 26H1 receives a separate 2026-12-08 update, KB5135564 (build 28000.3779).",
    "changes": [
      {
        "type": "security",
        "text": "تحديث الأمان التراكمي الشهري (Patch Tuesday) الصادر في 2026-12-08 لبناءات Windows 11: 26100.10248 (24H2) و26200.10248 (25H2) و26300.10248 (26H2).",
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
        "text": "December 2026 security update might fail with error 0x800f081f — مُدرج بحالة تم التخفيف منه (mitigated) حيث يتيح الإصلاح التلقائي تثبيت التحديث.",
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
        "usedFor": "رقم KB وتاريخ الإصدار والبناءات المتأثرة والمشكلة المعروفة 0x800f081f وحالة التخفيف.",
        "verifiedAt": "2026-12-31"
      },
      {
        "title": "Windows 11 Release Information",
        "publisher": "Microsoft Learn",
        "url": "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
        "usedFor": "تأكيد سلسلة البناءات والتحديثات اللاحقة KB5143579 وKB5143899 واستقلال تحديث 26H1 (KB5135564).",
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
    "summary": "تحديث أمان رسمي من Apple لإصدار macOS 27 Golden Gate برقم 27.3.1 صادر بتاريخ 2026-12-21 (as of 2026-12-31). يتضمن إصلاحات أمنية تشمل إصلاح التحقق من الشهادات في boringssl وإصلاحاً أمنياً في WebKit.",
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
        "usedFor": "توثيق محتوى الأمان وإصلاحات boringssl وWebKit في macOS Golden Gate 27.3.1.",
        "verifiedAt": "2026-12-31"
      },
      {
        "title": "Apple security releases",
        "publisher": "Apple Support",
        "url": "https://support.apple.com/en-us/100100",
        "usedFor": "تاريخ الإصدار الرسمي 2026-12-21 ورابط النشرة الأمنية لنظام macOS Golden Gate 27.3.1.",
        "verifiedAt": "2026-12-31"
      }
    ],
    "lastVerified": "2026-12-31",
    "detailTemplate": "os-update-detail",
    "historyType": "update"
  }
];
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
