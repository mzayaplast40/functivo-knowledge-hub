/* Phase 04 — software, device drivers, operating-system releases and compatibility.
   Version facts are source snapshots, not live feeds. Re-check vendor pages before deployment. */
window.FUNCTIVO_PHASE4 = {
  schemaVersion: 1,
  generatedAt: "2026-12-14",
  verifiedAt: "2026-12-14",
  software: [
    {
      id: "7zip-26-06", type: "software", category: "software", title: "7-Zip", titleEn: "7-Zip",
      summary: "أداة مفتوحة المصدر لضغط الملفات واستخراجها وإدارة أرشيفات 7z وZIP وصيغ أخرى.",
      summaryEn: "An open-source utility for compressing, extracting and managing 7z, ZIP and other archive formats.",
      publisher: "Igor Pavlov", publisherEn: "Igor Pavlov", version: "26.06", releaseDate: "2026-11-06",
      license: "مفتوح المصدر — LGPL", licenseEn: "Open source — LGPL",
      platforms: ["Windows", "Linux", "macOS (CLI)"], architectures: ["x64", "x86", "ARM64", "Linux ARM64"],
      requirements: "اختر حزمة المعمارية المطابقة لنظامك؛ توصي صفحة المشروع بمثبت EXE لمعظم مستخدمي Windows.",
      requirementsEn: "Choose the package matching your system architecture; the project recommends the EXE installer for most Windows users.",
      officialUrl: "https://www.7-zip.org/download.html", releaseNotesUrl: "https://www.7-zip.org/history.txt",
      tags: ["ضغط الملفات", "استخراج الملفات", "ZIP", "7z", "archiver", "compressor", "Windows", "Linux"],
      notes: "تسرد الصفحة الرسمية إصدارات Windows x64 وx86 وARM64، إضافة إلى حزم Linux ومعمارية macOS. لا تستخدم مرآة تنزيل غير موثقة.",
      notesEn: "The official page lists Windows x64, x86 and ARM64 packages, plus Linux and macOS command-line builds. Avoid unverified download mirrors.",
      sources: [{ title: "7-Zip official download page", publisher: "7-Zip", url: "https://www.7-zip.org/download.html", usedFor: "الإصدار 26.06 وتاريخ النشر وأنظمة ومعماريات الحزم وروابط التنزيل الرسمية.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "libreoffice-26-8-3", type: "software", category: "software", title: "LibreOffice", titleEn: "LibreOffice",
      summary: "حزمة مكتبية مفتوحة المصدر لإنشاء المستندات والجداول والعروض التقديمية وإدارتها.",
      summaryEn: "An open-source office suite for creating and managing documents, spreadsheets and presentations.",
      publisher: "The Document Foundation", publisherEn: "The Document Foundation", version: "26.8.3", releaseDate: "2026-11-12",
      license: "مفتوح المصدر — MPL 2.0", licenseEn: "Open source — MPL 2.0",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x86-64", "ARM64", "Apple Silicon", "Intel Mac", "DEB", "RPM"],
      requirements: "تعرض صفحة التنزيل حزم Windows x86-64 وARM64 وmacOS لمعالجات Apple Silicon وIntel وحزم Linux بصيغتي DEB وRPM.",
      requirementsEn: "The download page lists Windows x86-64 and ARM64, macOS Apple Silicon and Intel, and Linux DEB and RPM packages.",
      officialUrl: "https://www.libreoffice.org/download/", releaseNotesUrl: "https://www.libreoffice.org/download/release-notes/",
      tags: ["مكتب", "مستندات", "جداول", "عروض تقديمية", "Writer", "Calc", "Impress", "Office", "MPL 2.0"],
      notes: "رقم الإصدار مأخوذ من صفحة التنزيل الرسمية وقت التحقق. صفحة التنزيل هي المرجع لاختيار اللغة والمنصة والمعمارية.",
      notesEn: "The version number is taken from the official download page at verification time. Use that page to choose language, platform and architecture.",
      sources: [{ title: "Download LibreOffice", publisher: "The Document Foundation", url: "https://www.libreoffice.org/download/", usedFor: "رقم الإصدار 26.8.3 وحزم المنصات والمعماريات والترخيص الرسمي MPL 2.0.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "google-chrome-159", type: "software", category: "software", title: "Google Chrome", titleEn: "Google Chrome",
      summary: "متصفح ويب من Google مع تحديثات مستقرة متتابعة ودعم لأنظمة سطح المكتب الشائعة.",
      summaryEn: "Google's web browser, with continuously updated stable releases for common desktop platforms.",
      publisher: "Google", publisherEn: "Google", version: "159.0.8154.58 / 159.0.8154.59", releaseDate: "2026-12-08",
      license: "مجاني للاستخدام — شروط Google", licenseEn: "Free to use — Google terms",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "حسب نظام التشغيل"], architecturesEn: ["x64","ARM64","Varies by OS"],
      requirements: "تختلف حزم التثبيت والتحديث حسب نظام التشغيل والمعمارية. إصدار 160 كان في قناة Early Stable لمجموعة صغيرة وقت التحقق؛ نسجل هنا إصدار Stable العام 159.",
      requirementsEn: "Installer and update packages vary by OS and architecture. Version 160 was in Early Stable for a small percentage at verification time; this entry records the general Stable release 159.",
      officialUrl: "https://www.google.com/chrome/", releaseNotesUrl: "https://chromereleases.googleblog.com/2026/12/",
      tags: ["Google", "Chrome", "Browser", "متصفح", "Web browser", "159", "Windows", "macOS", "Linux"],
      notes: "أعلنت Google ترقية Stable إلى Chrome 159 بتاريخ 8 ديسمبر 2026، مع استمرار طرحه تدريجيًا. لا تخلط بين Stable وEarly Stable أو Beta.",
      notesEn: "Google announced Chrome 159 Stable on December 8, 2026, with rollout over the coming days and weeks. Do not confuse Stable with Early Stable or Beta.",
      sources: [{ title: "Chrome Releases — December 2026", publisher: "Google Chrome", url: "https://chromereleases.googleblog.com/2026/12/", usedFor: "رقم الإصدار المستقر 159 وتاريخ الإعلان وقنوات الإصدار والتمييز عن Early Stable 160.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "mozilla-firefox-162", type: "software", category: "software", title: "Mozilla Firefox", titleEn: "Mozilla Firefox",
      summary: "متصفح ويب مفتوح المصدر من Mozilla، مع صفحة ملاحظات رسمية لكل إصدار.",
      summaryEn: "Mozilla's open-source web browser, with official release notes for each version.",
      publisher: "Mozilla", publisherEn: "Mozilla", version: "162.0.2", releaseDate: "2026-12-21",
      license: "مفتوح المصدر — MPL 2.0", licenseEn: "Open source — MPL 2.0",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "حسب المنصة"], architecturesEn: ["x64","ARM64","Varies by platform"],
      requirements: "اختر نظام التشغيل واللغة من موقع Firefox الرسمي، وراجع ملاحظات الإصدار للحصول على التغييرات الخاصة بالمنصة.",
      requirementsEn: "Choose the OS and language from the official Firefox website, and review release notes for platform-specific changes.",
      officialUrl: "https://www.firefox.com/", releaseNotesUrl: "https://www.firefox.com/en-US/firefox/162.0.2/releasenotes/",
      tags: ["Mozilla", "Firefox", "Browser", "متصفح", "162.0", "162.0.1", "162.0.2", "Windows", "macOS", "Linux"],
      notes: "توثق صفحات ملاحظات الإصدار الرسمية من Mozilla سلسلة قناة Stable للإصدارات 162.0 (2026-12-08) و162.0.1 (2026-12-15) و162.0.2 (2026-12-21).",
      notesEn: "Official Mozilla release notes document the Stable channel sequence 162.0 (2026-12-08), 162.0.1 (2026-12-15), and 162.0.2 (2026-12-21).",
      sources: [
        { title: "Firefox 162.0.2 Release Notes", publisher: "Mozilla", url: "https://www.firefox.com/en-US/firefox/162.0.2/releasenotes/", usedFor: "رقم إصدار Firefox 162.0.2 وتاريخ إتاحته في 21 ديسمبر 2026 وإصلاح الاستقرار الموثق.", verifiedAt: "2026-12-31" },
        { title: "Firefox 162.0.1 Release Notes", publisher: "Mozilla", url: "https://www.firefox.com/en-US/firefox/162.0.1/releasenotes/", usedFor: "رقم إصدار Firefox 162.0.1 وتاريخ إتاحته في 15 ديسمبر 2026 وإصلاحات الاستقرار وإتاحة النقر بالماوس الأوسط.", verifiedAt: "2026-12-31" },
        { title: "Firefox 162.0 Release Notes", publisher: "Mozilla", url: "https://www.firefox.com/en-US/firefox/162.0/releasenotes/", usedFor: "رقم إصدار Firefox 162.0 وتاريخ إتاحته لقناة Release في 8 ديسمبر 2026.", verifiedAt: "2026-12-14" }
      ],
      lastVerified: "2026-12-31", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "visual-studio-code-150", type: "software", category: "software", title: "Visual Studio Code", titleEn: "Visual Studio Code",
      summary: "محرر شيفرات من Microsoft يدعم الإضافات وأدوات التطوير واللغات البرمجية المتعددة.",
      summaryEn: "Microsoft's source-code editor with extensions, development tools and support for multiple programming languages.",
      publisher: "Microsoft", publisherEn: "Microsoft", version: "1.150.0", releaseDate: "2026-12-09",
      license: "مجاني — ترخيص Microsoft", licenseEn: "Free — Microsoft license",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "Apple Silicon", "Universal", "DEB", "RPM", "Snap"],
      requirements: "تتوفر تنزيلات منفصلة لأنظمة Windows وmacOS وLinux. اختر المعمارية الصحيحة؛ لا تستخدم حزمة منصة مختلفة.",
      requirementsEn: "Separate downloads are available for Windows, macOS and Linux. Select the matching architecture; do not use a package for another platform.",
      officialUrl: "https://code.visualstudio.com/Download", releaseNotesUrl: "https://code.visualstudio.com/updates/v1_150",
      tags: ["Microsoft", "VS Code", "Visual Studio Code", "Editor", "محرر أكواد", "Programming", "1.150"],
      notes: "تذكر صفحة التحديثات الرسمية الإصدار 1.150 وتاريخ الإصدار 9 ديسمبر 2026، مع حزم Windows وmacOS وLinux.",
      notesEn: "The official release page lists version 1.150 on December 9, 2026, with Windows, macOS and Linux downloads.",
      sources: [{ title: "Visual Studio Code 1.150", publisher: "Microsoft", url: "https://code.visualstudio.com/updates/v1_150", usedFor: "رقم الإصدار وتاريخ الإصدار والحزم المتاحة للمنصات والمعماريات.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "vlc-3-0-24", type: "software", category: "software", title: "VLC media player", titleEn: "VLC media player",
      summary: "مشغل وسائط مجاني ومفتوح المصدر لتشغيل معظم ملفات الفيديو والصوت والبث.",
      summaryEn: "A free and open-source media player for most video, audio and streaming formats.",
      publisher: "VideoLAN", publisherEn: "VideoLAN", version: "3.0.24", releaseDate: "2026-09-22",
      license: "مفتوح المصدر — GPL-2.0+", licenseEn: "Open source — GPL-2.0+",
      platforms: ["Windows", "macOS", "Linux", "Android", "iOS"], architectures: ["32-bit", "64-bit", "ARM64"],
      requirements: "تتضمن صفحة التحميل الرسمية لـ VideoLAN مثبتات Windows (32-bit و64-bit وARM64) وحزم macOS وLinux والأنظمة المحمولة.",
      requirementsEn: "VideoLAN's official download portal provides Windows (32-bit, 64-bit, ARM64), macOS, Linux, and mobile packages.",
      officialUrl: "https://www.videolan.org/vlc/", releaseNotesUrl: "https://www.videolan.org/vlc/releases/3.0.24.html",
      tags: ["فيديو", "صوت", "مشغل وسائط", "Media player", "Streaming", "DVD", "VideoLAN"],
      notes: "تسجل قائمة ملفات VideoLAN الرسمية مجلد VLC 3.0.24 وتواريخ حزم Windows وmacOS في 21–22 سبتمبر 2026. تحقّق من الصفحة قبل النشر أو التنزيل لأن الإصدار قد يتغير.",
      notesEn: "VideoLAN’s official files index lists the VLC 3.0.24 directory and Windows/macOS package timestamps on September 21–22, 2026. Re-check before publishing or downloading because the version may change.",
      sources: [
        { title: "VLC media player — Official download", publisher: "VideoLAN", url: "https://www.videolan.org/vlc/", usedFor: "وصف البرنامج وصفحة التنزيل الرسمية والترخيص GPL-2.0+ والمنصات المدعومة.", verifiedAt: "2026-12-28" },
        { title: "VideoLAN VLC 3.0.24 official files index", publisher: "VideoLAN", url: "https://downloads.videolan.org/videolan/vlc/3.0.24/", usedFor: "التحقق من وجود حزم 3.0.24 لـ Windows 32-bit و64-bit وARM64 وتواريخ ملفات الإصدار في 21–22 سبتمبر 2026.", verifiedAt: "2026-12-14" },
        { title: "VLC 3.0.24 Vetinari release notes", publisher: "VideoLAN", url: "https://www.videolan.org/vlc/releases/3.0.24.html", usedFor: "توثيق التسمية Vetinari والإصدار الخامس والعشرين من فرع 3.0 وترقية FFmpeg المدمجة من 4.4 إلى 8.1.2 ودعم Flatpak واستمرار تطوير VLC 4.0.", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "git-2-98-0", type: "software", category: "software", title: "Git", titleEn: "Git",
      summary: "نظام موزّع ومفتوح المصدر للتحكم في الإصدارات وإدارة الشيفرات البرمجية وتاريخ التعديلات.",
      summaryEn: "A distributed, open-source version control system for tracking source-code changes and collaboration.",
      publisher: "Git Project / Software Freedom Conservancy", publisherEn: "Git Project / Software Freedom Conservancy", version: "2.98.0", releaseDate: "2026-12-21",
      license: "مفتوح المصدر — GPL-2.0", licenseEn: "Open source — GPL-2.0",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64"],
      requirements: "تتوفر حزم رسمية ومصدرية لأنظمة Linux وmacOS وWindows؛ راجع صفحة التنزيل الرسمية لاختيار الحزمة المطابقة لنظامك.",
      requirementsEn: "Official source and platform installers are available for Linux, macOS, and Windows; match the package to your operating system.",
      officialUrl: "https://git-scm.com/downloads", releaseNotesUrl: "https://git-scm.com/docs/git",
      tags: ["Git", "Version Control", "التحكم في الإصدارات", "SCM", "VCS", "2.98.0", "Developer"],
      notes: "توثّق صفحة Git الرسمية الإصدار المستقر 2.98.0 بتاريخ 21 ديسمبر 2026. لا تستخدم مرايا تنزيل غير موثقة.",
      notesEn: "The official Git site lists stable release 2.98.0 dated December 21, 2026. Avoid unverified download mirrors.",
      sources: [{ title: "Git official website & downloads", publisher: "Git Project", url: "https://git-scm.com/", usedFor: "تأكيد الإصدار المستقر 2.98.0 وتاريخ الإصدار 21 ديسمبر 2026 ورابط التنزيل الرسمي.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "nodejs-26-13-0-lts", type: "software", category: "software", title: "Node.js (LTS — Lithium)", titleEn: "Node.js (LTS — Lithium)",
      summary: "بيئة تشغيل مفتوحة المصدر لـ JavaScript مبنية على محرك V8 لتطوير الخوادم والأدوات البرمجية.",
      summaryEn: "An open-source, cross-platform JavaScript runtime built on V8 for server-side applications and developer tooling.",
      publisher: "OpenJS Foundation", publisherEn: "OpenJS Foundation", version: "26.13.0 LTS", releaseDate: "2026-10-28",
      license: "مفتوح المصدر — MIT", licenseEn: "Open source — MIT",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64"],
      requirements: "اختر إصدار Active LTS لبيئات الإنتاج؛ يوفر الموقع الرسمي حزم Windows وmacOS وLinux لمعماريات x64 وARM64.",
      requirementsEn: "Prefer Active LTS builds for production workloads. Official installers cover Windows, macOS, and Linux on x64 and ARM64.",
      officialUrl: "https://nodejs.org/en/download", releaseNotesUrl: "https://nodejs.org/en/about/previous-releases",
      tags: ["Node.js", "JavaScript", "Runtime", "LTS", "Lithium", "26.13.0", "Server", "Developer"],
      notes: "يمثل الإصدار 26.13.0 نقطة انتقال خط Node.js 26 (الاسم الرمزي Lithium) إلى قناة الدعم طويل الأمد Active LTS بتاريخ 28 أكتوبر 2026.",
      notesEn: "Version 26.13.0 marks the transition of the Node.js 26 (Lithium) release line into Active LTS on October 28, 2026.",
      sources: [{ title: "Node.js Releases & LTS Schedule", publisher: "OpenJS Foundation", url: "https://nodejs.org/en/about/previous-releases", usedFor: "توثيق انتقال خط Node.js 26 (Lithium) إلى Active LTS عبر الإصدار 26.13.0 بتاريخ 28 أكتوبر 2026.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "python-3-15-3", type: "software", category: "software", title: "Python", titleEn: "Python",
      summary: "لغة برمجة عالية المستوى ومفتوحة المصدر تُستخدم في تطوير الويب وتحليل البيانات والأتمتة والعلوم.",
      summaryEn: "A high-level, open-source programming language widely used for web development, data analysis, automation, and science.",
      publisher: "Python Software Foundation", publisherEn: "Python Software Foundation", version: "3.15.3", releaseDate: "2026-12-08",
      license: "مفتوح المصدر — PSF License", licenseEn: "Open source — PSF License",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64"],
      requirements: "اختر مثبت نظام التشغيل والمعمارية المطابق من python.org، وتجنب خلط إصدارات 3.15 مع بيئات افتراضية قديمة.",
      requirementsEn: "Download the matching OS and architecture installer from python.org and keep virtual environments isolated per minor release.",
      officialUrl: "https://www.python.org/downloads/", releaseNotesUrl: "https://www.python.org/downloads/release/python-3153/",
      tags: ["Python", "Programming Language", "لغة برمجة", "3.15.3", "Data Science", "Automation", "Developer"],
      notes: "تحديث صيانة مستقر ضمن سلسلة Python 3.15 (أُطلق 3.15.0 في 9 أكتوبر 2026، والإصدار 3.15.3 في 8 ديسمبر 2026).",
      notesEn: "Stable maintenance release in the Python 3.15 series (3.15.0 launched October 9, 2026; 3.15.3 released December 8, 2026).",
      sources: [{ title: "Python Downloads & Release Archive", publisher: "Python Software Foundation", url: "https://www.python.org/downloads/", usedFor: "تأكيد الإصدار المستقر Python 3.15.3 بتاريخ 8 ديسمبر 2026 وتاريخ إطلاق السلسلة 3.15.0.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "blender-5-3", type: "software", category: "software", title: "Blender", titleEn: "Blender",
      summary: "منصة مجانية ومفتوحة المصدر للنمذجة ثلاثية الأبعاد والتحريك والتصيير والمؤثرات البصرية.",
      summaryEn: "A free and open-source suite for 3D modeling, rigging, animation, simulation, rendering, and compositing.",
      publisher: "Blender Foundation", publisherEn: "Blender Foundation", version: "5.3 (as of 2026-12-30)", versionAr: "\u20665.3\u2069 (اعتبارًا من \u20662026-12-30\u2069)", versionEs: "5.3 (a fecha de 2026-12-30)", releaseDate: "2026-11-10",
      license: "مفتوح المصدر — GPL", licenseEn: "Open source — GPL",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "Apple Silicon"],
      requirements: "تعتمد إمكانات التصيير بالبطاقة الرسومية (Cycles) على توافق تعريف GPU وتحديثه لنظامك.",
      requirementsEn: "GPU-accelerated rendering (Cycles) depends on supported graphics hardware and up-to-date OS drivers.",
      officialUrl: "https://www.blender.org/download/", releaseNotesUrl: "https://www.blender.org",
      tags: ["Blender", "3D", "Modeling", "Rendering", "Animation", "تصميم ثلاثي الأبعاد", "5.3", "5.2.3 LTS", "GPL"],
      notes: "حتى 2026-12-30: الإصدار المستقر الحالي هو Blender 5.3 (10 نوفمبر 2026). أحدث إصدار دعم طويل الأمد هو Blender 5.2.3 LTS (22 أكتوبر 2026)، وتُدعم سلسلة 5.2 LTS حتى يوليو 2028.",
      notesEn: "As of 2026-12-30: Current stable release is Blender 5.3 (November 10, 2026). The latest long-term-support release is Blender 5.2.3 LTS (October 22, 2026), and the 5.2 LTS series is supported until July 2028.",
      sources: [
        { title: "Blender Official Website", publisher: "Blender Foundation", url: "https://www.blender.org", usedFor: "الموقع الرسمي وسلسلة الدعم طويل الأمد Blender 5.2 LTS.", verifiedAt: "2026-12-30" },
        { title: "Blender Official Downloads", publisher: "Blender Foundation", url: "https://www.blender.org/download/", usedFor: "تأكيد الإصدار المستقر Blender 5.3 (10 نوفمبر 2026) وBlender 5.2.3 LTS (22 أكتوبر 2026).", verifiedAt: "2026-12-30" }
      ],
      lastVerified: "2026-12-30", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "gimp-3-2-8", type: "software", category: "software", title: "GIMP", titleEn: "GIMP",
      summary: "محرر صور نقطية مجاني ومفتوح المصدر لمعالجة الصور وتصميم الرسوميات وتنقيحها.",
      summaryEn: "A free and open-source raster graphics editor for image manipulation, retouching, and graphic design.",
      publisher: "GIMP Team", publisherEn: "GIMP Team", version: "3.2.8", releaseDate: "2026-11-02",
      license: "مفتوح المصدر — GPL-3.0", licenseEn: "Open source — GPL-3.0",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "Apple Silicon"],
      requirements: "اختر الحزمة المناسبة لمنصتك من موقع GIMP الرسمي أو مستودع التوزيعة المعتمد على Linux.",
      requirementsEn: "Use the official platform installer from gimp.org or your Linux distribution's verified package channel.",
      officialUrl: "https://www.gimp.org/downloads/", releaseNotesUrl: "https://www.gimp.org/news/",
      tags: ["GIMP", "Image Editor", "تحرير الصور", "Graphics", "Raster", "3.2.8", "Open Source"],
      notes: "توثق صفحة GIMP الرسمية الإصدار المستقر 3.2.8 بتاريخ 2 نوفمبر 2026.",
      notesEn: "The official GIMP website lists stable release 3.2.8 dated November 2, 2026.",
      sources: [{ title: "GIMP Official Downloads", publisher: "GIMP Team", url: "https://www.gimp.org/downloads/", usedFor: "تأكيد رقم الإصدار المستقر 3.2.8 وتاريخ إطلاقه 2 نوفمبر 2026.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "obs-studio-33-0", type: "software", category: "software", title: "OBS Studio", titleEn: "OBS Studio",
      summary: "برنامج مجاني ومفتوح المصدر لتسجيل الشاشة والفيديو والبث المباشر متعدد المصادر.",
      summaryEn: "Free and open-source software for screen recording, video capture, and multi-source live streaming.",
      publisher: "OBS Project", publisherEn: "OBS Project", version: "33.0.3 (as of 2026-12-30)", versionAr: "\u206633.0.3\u2069 (اعتبارًا من \u20662026-12-30\u2069)", versionEs: "33.0.3 (a fecha de 2026-12-30)", releaseDate: "2026-10-29",
      license: "مفتوح المصدر — GPL (GPLv2 أو أحدث)", licenseEn: "Open source — GPL (GPLv2 or later)",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "Apple Silicon"],
      requirements: "يدعم Windows 10 و11، وmacOS 13.0 أو أحدث. يتوفر على Linux عبر Flatpak من Flathub إضافة إلى PPA لنظام Ubuntu 26.04 أو أحدث.",
      requirementsEn: "Supports Windows 10 and 11; macOS 13.0 or newer. Linux is distributed as a Flatpak on Flathub, plus a PPA for Ubuntu 26.04 and newer.",
      officialUrl: "https://obsproject.com/download", releaseNotesUrl: "https://obsproject.com",
      tags: ["OBS Studio", "Streaming", "Recording", "تسجيل الشاشة", "بث مباشر", "33.0.3", "33.1.0", "GPL", "Video"],
      notes: "حتى 2026-12-30: يعرض obsproject.com الإصدار 33.0.3 (29 أكتوبر 2026) على صفحة التنزيل الرسمية. ويُظهر GitHub صدور الإصدار 33.1.0 بتاريخ 29 ديسمبر 2026.",
      notesEn: "As of 2026-12-30: obsproject.com lists 33.0.3 (October 29, 2026) on its official download page. GitHub shows 33.1.0 released December 29, 2026.",
      sources: [
        { title: "OBS Studio Official Website", publisher: "OBS Project", url: "https://obsproject.com", usedFor: "الوصف الرسمي ومتطلبات الأنظمة والترخيص GPLv2 أو أحدث.", verifiedAt: "2026-12-30" },
        { title: "OBS Studio Official Download", publisher: "OBS Project", url: "https://obsproject.com/download", usedFor: "تأكيد الإصدار 33.0.3 (29 أكتوبر 2026) على صفحة التنزيل الرسمية ومتطلبات Linux.", verifiedAt: "2026-12-30" }
      ],
      lastVerified: "2026-12-30", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "keepassxc-2-8-0", type: "software", category: "software", title: "KeePassXC", titleEn: "KeePassXC",
      summary: "مدير كلمات مرور محلي ومفتوح المصدر يخزن البيانات في قاعدة مشفّرة دون الاعتماد على سحابة إجبارية.",
      summaryEn: "An offline-first, open-source password manager that stores credentials in an encrypted local database.",
      publisher: "KeePassXC Team", publisherEn: "KeePassXC Team", version: "2.8.0 (as of 2026-12-30)", versionAr: "\u20662.8.0\u2069 (اعتبارًا من \u20662026-12-30\u2069)", versionEs: "2.8.0 (a fecha de 2026-12-30)", releaseDate: "2026-10-21",
      license: "مفتوح المصدر — GPLv3", licenseEn: "Open source — GPLv3",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "Apple Silicon"],
      requirements: "تحقق دائماً من التوقيع الرقمي وبصمة الحزمة SHA-256 من صفحة KeePassXC الرسمية قبل التثبيت.",
      requirementsEn: "Always verify the official digital signature and SHA-256 checksum on keepassxc.org before installing.",
      officialUrl: "https://keepassxc.org", releaseNotesUrl: "https://keepassxc.org/blog/",
      tags: ["KeePassXC", "Password Manager", "Security", "كلمات المرور", "تشفير", "2.8.0", "GPLv3", "Privacy"],
      notes: "حتى 2026-12-30: صدر KeePassXC 2.8.0، وهو أول إصدار مستقر في سلسلة 2.8، بتاريخ 21 أكتوبر 2026.",
      notesEn: "As of 2026-12-30: KeePassXC 2.8.0, the first stable release of the 2.8 series, was published on October 21, 2026.",
      sources: [{ title: "KeePassXC Official Website", publisher: "KeePassXC Team", url: "https://keepassxc.org", usedFor: "تأكيد الإصدار المستقر KeePassXC 2.8.0 (أول إصدار مستقر من سلسلة 2.8) بتاريخ 21 أكتوبر 2026 وترخيص GPLv3.", verifiedAt: "2026-12-30" }],
      lastVerified: "2026-12-30", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "audacity-4-0-2", type: "software", category: "software", title: "Audacity", titleEn: "Audacity",
      summary: "برنامج مجاني ومفتوح المصدر لتسجيل الصوت وتحريره ومعالجته متعددة المسارات.",
      summaryEn: "A free and open-source multi-track audio recorder and editor.",
      publisher: "Muse Group / Audacity Team", publisherEn: "Muse Group / Audacity Team", version: "4.0.2", releaseDate: "2026-11-02",
      license: "مفتوح المصدر — GPL-3.0", licenseEn: "Open source — GPL-3.0",
      platforms: ["Windows", "macOS", "Linux"], architectures: ["x64", "ARM64", "Apple Silicon"],
      requirements: "استخدم صفحة audacityteam.org الرسمية حصراً لتنزيل المثبت المطابق لنظامك؛ تحقق من توافق إضافات الصوت قبل الترقية الكبرى.",
      requirementsEn: "Download exclusively from audacityteam.org and check third-party audio plugin compatibility before major upgrades.",
      officialUrl: "https://www.audacityteam.org/download/", releaseNotesUrl: "https://support.audacityteam.org/additional-resources/changelog",
      tags: ["Audacity", "Audio Editor", "تحرير الصوت", "Recording", "Podcast", "4.0.2", "Open Source"],
      notes: "توثّق قائمة تغييرات Audacity الرسمية الإصدار المستقر 4.0.2 بتاريخ 2 نوفمبر 2026.",
      notesEn: "The official Audacity changelog lists stable release 4.0.2 dated November 2, 2026.",
      sources: [{ title: "Audacity Official Changelog & Download", publisher: "Audacity Team", url: "https://www.audacityteam.org/download/", usedFor: "تأكيد الإصدار المستقر Audacity 4.0.2 وتاريخ الإصدار 2 نوفمبر 2026.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "software-postgresql", type: "software", category: "software", title: "PostgreSQL", titleEn: "PostgreSQL",
      summary: "نظام قواعد بيانات علائقي-كائني مجاني ومفتوح المصدر (PostgreSQL License). صدر PostgreSQL 19 (19.0) في 19 نوفمبر 2026 بدعم حتى 19 نوفمبر 2031، ووصل الإصدار الرئيسي السابق PostgreSQL 18 إلى 18.7 في 12 نوفمبر 2026 بدعم حتى 14 نوفمبر 2030 (حتى 2026-12-31).",
      summaryEn: "A free and open-source object-relational database system (PostgreSQL License). PostgreSQL 19 (19.0) released November 19, 2026 (supported until November 19, 2031); previous major release PostgreSQL 18 is at 18.7 (November 12, 2026, supported until November 14, 2030), as of 2026-12-31.",
      publisher: "PostgreSQL Global Development Group", publisherEn: "PostgreSQL Global Development Group", version: "19.0 (as of 2026-12-31)", versionAr: "\u206619.0\u2069 (اعتبارًا من \u20662026-12-31\u2069)", versionEs: "19.0 (a fecha de 2026-12-31)", releaseDate: "2026-11-19",
      license: "مفتوح المصدر — PostgreSQL License", licenseEn: "Open source — PostgreSQL License",
      platforms: ["Linux", "Windows", "macOS", "BSD"], architectures: ["حسب المنصة والتوزيعة الرسمية"], architecturesEn: ["Varies by platform and official distribution"],
      requirements: "تحقق من توافق نظام التشغيل وخطة الترقية وتواريخ دعم الإصدارات الرسمية على postgresql.org قبل النشر.",
      requirementsEn: "Review OS compatibility, upgrade path, and official version support dates on postgresql.org before deployment.",
      officialUrl: "https://www.postgresql.org", releaseNotesUrl: "https://www.postgresql.org/support/versioning/",
      tags: ["PostgreSQL", "Database", "SQL", "RDBMS", "قواعد البيانات", "19.0", "18.7", "PostgreSQL License", "Open Source"],
      notes: "حتى 2026-12-31: صدر PostgreSQL 19 (19.0) بتاريخ 19 نوفمبر 2026 ويستمر دعمه حتى 19 نوفمبر 2031. الإصدار الرئيسي السابق PostgreSQL 18 عند 18.7 (صدر بتاريخ 12 نوفمبر 2026) ويستمر دعمه حتى 14 نوفمبر 2030.",
      notesEn: "As of 2026-12-31: PostgreSQL 19 (19.0) was released on November 19, 2026 and is supported until November 19, 2031. The previous major release PostgreSQL 18 is at 18.7 (released November 12, 2026) and is supported until November 14, 2030.",
      sources: [
        { title: "PostgreSQL Official Website", publisher: "PostgreSQL Global Development Group", url: "https://www.postgresql.org", usedFor: "التعريف الرسمي بنظام قواعد البيانات العلائقي-كائني PostgreSQL.", verifiedAt: "2026-12-31" },
        { title: "PostgreSQL Versioning Policy", publisher: "PostgreSQL Global Development Group", url: "https://www.postgresql.org/support/versioning/", usedFor: "تأكيد PostgreSQL 19.0 (2026-11-19، الدعم حتى 2031-11-19) وPostgreSQL 18.7 (2026-11-12، الدعم حتى 2030-11-14) والترخيص PostgreSQL License.", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    },
    {
      id: "software-docker", type: "software", category: "software", title: "Docker Desktop", titleEn: "Docker Desktop",
      summary: "تطبيق حاويات من Docker لبناء الحاويات وتشغيلها ومشاركتها على أنظمة Mac وWindows وLinux. صدر Docker Desktop 4.103.0 في 15 ديسمبر 2026 (حتى 2026-12-31)؛ ولا تتوفر الإصدارات الأقدم من ستة أشهر للتنزيل.",
      summaryEn: "Containerization application from Docker for building, running, and sharing containers on Mac, Windows, and Linux. Docker Desktop 4.103.0 was released December 15, 2026 (as of 2026-12-31); older versions beyond six months are unavailable for download.",
      publisher: "Docker", publisherEn: "Docker", version: "4.103.0 (as of 2026-12-31)", versionAr: "\u20664.103.0\u2069 (اعتبارًا من \u20662026-12-31\u2069)", versionEs: "4.103.0 (a fecha de 2026-12-31)", releaseDate: "2026-12-15",
      license: "راجع شروط الترخيص الرسمية لدى Docker", licenseEn: "See official Docker license terms",
      platforms: ["Mac", "Windows", "Linux"], architectures: ["حسب المنصة — راجع صفحة Docker الرسمية"], architecturesEn: ["Varies by platform — see official Docker page"],
      requirements: "متاح لأنظمة Mac وWindows وLinux. لا تتوفر الإصدارات الأقدم من ستة أشهر للتنزيل عبر القنوات الرسمية.",
      requirementsEn: "Available for Mac, Windows, and Linux. Older versions beyond six months are unavailable for download through official channels.",
      officialUrl: "https://www.docker.com", releaseNotesUrl: "https://docs.docker.com/desktop/release-notes/",
      tags: ["Docker", "Docker Desktop", "Containers", "الحاويات", "4.103.0", "Mac", "Windows", "Linux"],
      notes: "حتى 2026-12-31: صدر Docker Desktop 4.103.0 في 15 ديسمبر 2026. لا تتوفر الإصدارات الأقدم من ستة أشهر للتنزيل. يُفتح التنزيل عبر موقع Docker الرسمي فقط.",
      notesEn: "As of 2026-12-31: Docker Desktop 4.103.0 was released December 15, 2026. Older versions beyond six months are unavailable for download. Obtain builds strictly from official Docker channels.",
      sources: [
        { title: "Docker Official Website", publisher: "Docker", url: "https://www.docker.com", usedFor: "التعريف الرسمي لتطبيق Docker Desktop ومنصات Mac وWindows وLinux.", verifiedAt: "2026-12-31" },
        { title: "Docker Desktop Release Notes", publisher: "Docker Docs", url: "https://docs.docker.com/desktop/release-notes/", usedFor: "تأكيد إصدار Docker Desktop 4.103.0 بتاريخ 15 ديسمبر 2026 وعدم توفر الإصدارات الأقدم من ستة أشهر للتنزيل.", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "verified",
      detailTemplate: "software-release-notes", historyType: "release"
    }
  ],
  drivers: [
    {
      id: "epson-l3250-printer-driver-38005", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-epson-ecotank-l3250", title: "Epson L3250 — Printer Driver", titleEn: "Epson L3250 — Printer Driver",
      summary: "تعريف الطباعة لطابعة Epson L3250، مع بيانات إصدار وتوافق منشورة في مركز تنزيل Epson.",
      summaryEn: "Print driver for the Epson L3250, with version and compatibility details listed in Epson Download Center.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "EcoTank L3250 Series", deviceEn: "EcoTank L3250 Series",
      driverName: "Printer Driver", driverNameEn: "Printer Driver", version: "3.80.05", releaseDate: "2026-08-26", fileSize: "68.94 MB", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "تُظهر صفحة Epson حزمة برنامج التشغيل 3.80.05 لنظام Windows 11 x64. افحص صفحة الطراز مجددًا لاختيار إصدار النظام الصحيح.",
      compatibilityEn: "Epson's listing shows Printer Driver 3.80.05 for Windows 11 x64. Re-check the model page to choose the exact OS build.",
      officialUrl: "https://download-center.epson.com/softwares/?device_id=L3250+Series&os=WIN1164&region=GB",
      tags: ["Epson", "L3250", "EcoTank L3250", "طابعة", "Printer", "Scanner", "Windows 11", "x64"],
      notes: "قد تتغير الحزمة حسب البلد ونظام التشغيل. لا نعيد استضافة ملف التعريف؛ افتح مركز Epson الرسمي وتحقق من الطراز قبل التنزيل.",
      notesEn: "Package availability can vary by region and OS. Functivo does not host the driver file; confirm the model in Epson's official center before downloading.",
      sources: [{ title: "Epson L3250 Download Center", publisher: "Epson", url: "https://download-center.epson.com/softwares/?device_id=L3250+Series&os=WIN1164&region=GB", usedFor: "اسم الطراز، رقم إصدار برنامج تشغيل الطابعة 3.80.05، التاريخ والحجم وتوافق Windows 11 x64.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "epson-l3250-combo-installer-5", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-epson-ecotank-l3250", title: "Epson L3250 — Drivers & Utilities Combo", titleEn: "Epson L3250 — Drivers & Utilities Combo",
      summary: "حزمة تثبيت مجمعة لتعريفات وأدوات Epson L3250، مدرجة في صفحة التنزيل المهيأة لنظام Windows 11 x64.",
      summaryEn: "A combined installer for Epson L3250 drivers and utilities, listed on the download page configured for Windows 11 x64.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "EcoTank L3250 Series", deviceEn: "EcoTank L3250 Series",
      driverName: "Drivers and Utilities Combo Package Installer", driverNameEn: "Drivers and Utilities Combo Package Installer", version: "5.0", releaseDate: "2026-08-06", fileSize: "2.42 MB", fileName: "Epson_L3250_Series_EM_50_Web.exe",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "لقطة صفحة Epson المستخدمة هنا مضبوطة على Windows 11 x64؛ لا نستنتج منها دعم ARM64 أو إصدارات Windows الأقدم. غيّر البلد والنظام من صفحة الشركة للتحقق من حزمة أخرى.",
      compatibilityEn: "The Epson page snapshot used here is configured for Windows 11 x64; it does not establish ARM64 or older Windows support. Change the region and OS on the vendor page to verify another package.",
      officialUrl: "https://download-center.epson.com/download/?device_id=L3250+Series&module_id=8e47ef50-0a70-4ab2-bee3-53c143513f85%3A5.0&os=WIN1164&region=GB",
      tags: ["Epson", "L3250", "Combo", "Utilities", "Windows 11", "x64"],
      notes: "صفحة Epson تعرض الإصدار 5.0 واسم الملف والحجم. راجع شروط الاستخدام واختَر البلد والنظام الصحيحين.",
      notesEn: "Epson's listing shows version 5.0, the file name and size. Review the terms and choose the correct region and OS.",
      sources: [{ title: "Epson L3250 Combo Package", publisher: "Epson", url: "https://download-center.epson.com/download/?device_id=L3250+Series&module_id=8e47ef50-0a70-4ab2-bee3-53c143513f85%3A5.0&os=WIN1164&region=GB", usedFor: "اسم الحزمة والإصدار والتاريخ واسم الملف والحجم في صفحة Epson المهيأة لنظام Windows 11 x64.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "epson-l3250-universal-print-driver-212300", type: "driver", category: "drivers", title: "Epson — Universal Print Driver", titleEn: "Epson — Universal Print Driver",
      summary: "تعريف طباعة عام مدرج ضمن مركز تنزيل Epson لطراز L3250 Series؛ افحص قائمة الأجهزة المدعومة قبل استخدامه.",
      summaryEn: "A universal print driver listed in Epson's L3250 Series download center; review the supported-device list before using it.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "L3250 Series (راجع قائمة الطرازات المدعومة)", deviceEn: "L3250 Series (check supported model list)",
      driverName: "Universal Print Driver", driverNameEn: "Universal Print Driver", version: "2.123.00", releaseDate: "2026-10-23", fileSize: "87.53 MB", fileName: "",
      operatingSystems: ["Windows 11 x64"], architectures: ["x64"],
      compatibility: "يظهر السجل في صفحة Epson المهيأة لنظام Windows 11 x64. لا تفترض أنه يستبدل تعريف الطراز المحدد؛ راجع قائمة الطرازات المدعومة قبل التثبيت.",
      compatibilityEn: "The entry appears on Epson's Windows 11 x64 page. Do not assume it replaces the model-specific driver; review its supported-model list before installing.",
      officialUrl: "https://download-center.epson.com/softwares/?device_id=L3250+Series&os=WIN1164&region=GB",
      tags: ["Epson", "Universal Print Driver", "2.123.00", "L3250", "Windows 11", "x64"],
      notes: "الرقم والتاريخ والحجم مأخوذة من قائمة Epson الرسمية بتاريخ التحقق. يجب التأكد من دعم الطراز قبل التثبيت.",
      notesEn: "Version, date and size are taken from Epson's official listing at verification. Confirm the model is supported before installation.",
      sources: [{ title: "Epson L3250 Download Center", publisher: "Epson", url: "https://download-center.epson.com/softwares/?device_id=L3250+Series&os=WIN1164&region=GB", usedFor: "إصدار Universal Print Driver 2.123.00 وتاريخه وحجمه ضمن قائمة Windows 11 x64.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "hp-laserjet-4103fdw-driver-selector", type: "driver", category: "drivers", title: "HP LaserJet Pro MFP 4103fdw — Official driver selector", titleEn: "HP LaserJet Pro MFP 4103fdw — Official driver selector",
      summary: "صفحة الدعم الرسمية للطابعة؛ تطلب اختيار نظام التشغيل وإصداره قبل عرض الحزم المتاحة.",
      summaryEn: "The official printer support page asks you to select the operating system and version before listing available packages.",
      manufacturer: "HP", manufacturerEn: "HP", device: "LaserJet Pro MFP 4103fdw", deviceEn: "LaserJet Pro MFP 4103fdw",
      driverName: "Software and Driver Downloads", driverNameEn: "Software and Driver Downloads", version: "يُحدد بعد اختيار النظام", versionEn: "Selected after choosing OS", releaseDate: "", fileSize: "غير ثابت", fileSizeEn: "Variable", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "Windows 8", "Windows 7", "Linux"], architectures: ["حسب الحزمة التي تعرضها HP"], architecturesEn: ["Varies by HP package"],
      compatibility: "تعرض صفحة HP خيارات Windows 7 و8 و10 و11 وLinux؛ لا يعني ظهور الخيار أن كل حزمة متاحة لكل إصدار. راجع النتيجة بعد تحديد النظام.",
      compatibilityEn: "HP's page offers Windows 7, 8, 10, 11 and Linux selectors; this does not mean every package is available for every release. Check results after selecting the OS.",
      officialUrl: "https://support.hp.com/emea_middle_east-ar/drivers/hp-laserjet-pro-mfp-4101-4104dw-fdn-fdw-printer-series/model/38348000",
      tags: ["HP", "Hewlett-Packard", "LaserJet", "4103fdw", "MFP", "Printer", "Windows 11", "Linux"],
      notes: "لم يُثبت رقم إصدار ثابت من صفحة التحديد؛ لذلك لا نعرض رقمًا مخمّنًا. اختيار النظام داخل HP هو المرجع النهائي للتوافق والحزمة.",
      notesEn: "The selector page does not establish one fixed driver version, so no version is guessed. HP's OS selection is the final source for compatibility and packages.",
      sources: [{ title: "HP LaserJet Pro MFP 4103fdw Software and Driver Downloads", publisher: "HP Support", url: "https://support.hp.com/emea_middle_east-ar/drivers/hp-laserjet-pro-mfp-4101-4104dw-fdn-fdw-printer-series/model/38348000", usedFor: "تحديد الطراز وخيارات أنظمة التشغيل التي يتيحها محدد التعريفات الرسمي.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "nvidia-geforce-driver-selector", type: "driver", category: "drivers", title: "NVIDIA — GeForce & Studio drivers", titleEn: "NVIDIA — GeForce & Studio drivers",
      summary: "محدد التعريفات الرسمي لبطاقات NVIDIA، مع اختيار نوع المنتج والسلسلة والطراز ونظام التشغيل.",
      summaryEn: "NVIDIA's official driver selector, with product type, series, model and operating-system selection.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "GeForce / RTX GPU", deviceEn: "GeForce / RTX GPU",
      driverName: "Game Ready / Studio / Production Branch", driverNameEn: "Game Ready / Studio / Production Branch", version: "يتحدد حسب الطراز", versionEn: "Determined by model", releaseDate: "", fileSize: "يتحدد حسب الحزمة", fileSizeEn: "Determined by package", fileName: "",
      operatingSystems: ["Windows", "Linux"], architectures: ["حسب النظام والطراز"], architecturesEn: ["Varies by OS and model"],
      compatibility: "اختر المنتج والطراز ونظام التشغيل داخل موقع NVIDIA؛ توجد فروع مختلفة للألعاب وصناعة المحتوى ومحطات العمل.",
      compatibilityEn: "Select the product, model and OS on NVIDIA's site. Different branches are offered for gaming, creative work and workstations.",
      officialUrl: "https://www.nvidia.com/Download/index.aspx", alternateUrl: "https://www.nvidia.com/en-us/drivers/",
      tags: ["NVIDIA", "GeForce", "RTX", "Studio Driver", "Game Ready", "GPU", "كرت شاشة"],
      notes: "لا يمكن تحديد رقم إصدار صالح دون طراز البطاقة ونظام التشغيل ونوع برنامج التشغيل. استخدم اختيار المنتج الرسمي.",
      notesEn: "A valid version cannot be selected without the GPU model, OS and driver branch. Use NVIDIA's official product selector.",
      sources: [{ title: "NVIDIA Driver Downloads", publisher: "NVIDIA", url: "https://www.nvidia.com/Download/index.aspx", usedFor: "حقول اختيار المنتج والطراز ونظام التشغيل وفروع التعريفات الرسمية.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "nvidia-geforce-game-ready-62147", type: "driver", category: "drivers", packageType: "Driver", distributionType: "Generic", compatibilityStatus: "verified",
      hardwareIds: ["PCI\\VEN_10DE&DEV_2B85"],
      title: "NVIDIA GeForce Game Ready Driver 621.47", titleEn: "NVIDIA GeForce Game Ready Driver 621.47",
      summary: "إصدار WHQL من تعريف GeForce Game Ready، منشور في 1 ديسمبر 2026 لأنظمة Windows 10 64-bit وWindows 11؛ يجب مراجعة قائمة البطاقات المدعومة على صفحة NVIDIA.",
      summaryEn: "A WHQL GeForce Game Ready release published on December 1, 2026 for Windows 10 64-bit and Windows 11; review NVIDIA's supported-products list on the release page.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "بطاقات GeForce المدعومة في صفحة الإصدار", deviceEn: "GeForce products listed on the release page",
      driverName: "GeForce Game Ready Driver", driverNameEn: "GeForce Game Ready Driver", version: "621.47 WHQL", releaseDate: "2026-12-01", fileSize: "987.63 MB", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "تسجل صفحة NVIDIA إصدار 621.47 WHQL بتاريخ 1 ديسمبر 2026 لنظامي Windows 10 64-bit وWindows 11. لا يعني ذلك توافقه مع كل بطاقات GeForce؛ راجع قائمة المنتجات المدعومة. توصي NVIDIA لمحمولات الألعاب بمراجعة تعريف الشركة المصنّعة للجهاز عند توفر تعريف معتمد خاص بالطراز.",
      compatibilityEn: "NVIDIA lists version 621.47 WHQL dated December 1, 2026 for Windows 10 64-bit and Windows 11. This does not imply support for every GeForce GPU; review the supported-products list. For gaming notebooks, NVIDIA recommends checking the OEM for model-certified drivers.",
      officialUrl: "https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/", alternateUrl: "https://www.nvidia.com/Download/index.aspx",
      tags: ["NVIDIA", "GeForce", "Game Ready", "621.47", "WHQL", "Windows 11", "Windows 10", "GPU"],
      notes: "الإصدار والحجم والتاريخ من صفحة NVIDIA الخاصة بهذا الإصدار. افتح قسم Supported products قبل التثبيت، ولا تستخدمه لمنتج غير مدرج. المعرّف العام الموثق لبطاقة RTX 5090 هو PCI\\VEN_10DE&DEV_2B85 (تعريف مرجعي عام؛ لا تُدرج قيم SUBSYS الخاصة بالشركاء كمعرّفات عامة).",
      notesEn: "Version, size and date are taken from NVIDIA's release page. Review Supported Products before installation and do not use it for an unlisted device. Verified generic PCI ID for RTX 5090 is PCI\\VEN_10DE&DEV_2B85 (reference generic driver; board-partner SUBSYS values are not listed as generic IDs).",
      sources: [
        { title: "GeForce Game Ready Driver 621.47 WHQL", publisher: "NVIDIA", url: "https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/", usedFor: "رقم الإصدار 621.47 WHQL وتاريخ 1 ديسمبر 2026 وحجم 987.63 MB وأنظمة Windows 10 64-bit وWindows 11 وتحذير تعريفات أجهزة المحمول OEM.", verifiedAt: "2026-12-14" },
        { title: "NVIDIA Driver Details 288950", publisher: "NVIDIA", url: "https://www.nvidia.com/en-us/drivers/details/288950/", usedFor: "صفحة تفاصيل تعريف NVIDIA الرسمية لمرجع البطاقات المدعومة.", verifiedAt: "2026-12-31" },
        { title: "NVIDIA Supported Chips Reference (PCI IDs)", publisher: "NVIDIA", url: "https://http.download.nvidia.com/XFree86/Linux-aarch64/620.85.02/README/supportedchips.html", usedFor: "التحقق من المعرّف العام PCI\\VEN_10DE&DEV_2B85 لبطاقة GeForce RTX 5090.", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "intel-driver-support-assistant", type: "driver", category: "drivers", title: "Intel Driver & Support Assistant", titleEn: "Intel Driver & Support Assistant",
      summary: "أداة Intel لاكتشاف مكونات Intel المدعومة وعرض تحديثات التعريفات والبرامج المناسبة لها.",
      summaryEn: "Intel's utility detects supported Intel components and lists matching driver and software updates.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "Intel Graphics / Wireless / Ethernet and supported devices", deviceEn: "Intel Graphics / Wireless / Ethernet and supported devices",
      driverName: "Driver detection utility", driverNameEn: "Driver detection utility", version: "التحديثات تُعرض بعد الفحص", versionEn: "Updates shown after scan", releaseDate: "", fileSize: "حسب التحديث", fileSizeEn: "Varies by update", fileName: "",
      operatingSystems: ["Windows 10", "Windows 8.1", "Windows 8", "Windows 7"], architectures: ["32-bit", "64-bit"],
      compatibility: "تذكر صفحة الدعم الرسمية Windows 7 و8 و8.1 و10 ضمن الأنظمة المدعومة للأداة؛ لا نضيف Windows 11 إلى قائمة التوافق دون تأكيد من Intel. بعض المكونات المخصصة قد تحتاج تعريف الشركة المصنّعة للجهاز.",
      compatibilityEn: "Intel's official support page lists Windows 7, 8, 8.1 and 10 for the utility; Windows 11 is not included here without explicit confirmation. OEM-customized components may require drivers from the computer manufacturer.",
      officialUrl: "https://www.intel.com/content/www/us/en/support/detect.html", alternateUrl: "https://www.intel.com/content/www/us/en/support/articles/000056649/software/software-applications.html",
      tags: ["Intel", "DSA", "Driver Assistant", "Graphics", "Wi-Fi", "Ethernet", "تحديث التعريفات"],
      notes: "الأداة لا تكشف أو تحدّث كل جهاز Intel؛ راجع قائمة المكونات المدعومة وملاحظات الخصوصية قبل التثبيت. قد تتغير قائمة أنظمة التشغيل المدعومة؛ تحقق من صفحة Intel وقت الاستخدام.",
      notesEn: "The utility does not detect or update every Intel device. Review supported-component and privacy information before installing.",
      sources: [{ title: "Intel Driver & Support Assistant", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/support/detect.html", usedFor: "وصف الأداة وآلية اكتشاف العتاد المدعوم وروابط الحصول عليها.", verifiedAt: "2026-12-14" }, { title: "How to Use Intel DSA", publisher: "Intel Support", url: "https://www.intel.com/content/www/us/en/support/articles/000056649/software/software-applications.html", usedFor: "أنظمة التشغيل المدعومة وخطوات الاستخدام وحدود الدعم.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "amd-driver-selector", type: "driver", category: "drivers", title: "AMD — Drivers & Support", titleEn: "AMD — Drivers & Support",
      summary: "بوابة AMD الرسمية لاختيار تعريفات الرسوميات والمعالجات والشرائح والمنتجات المدعومة.",
      summaryEn: "AMD's official portal for graphics, processor, chipset and supported-product drivers.",
      manufacturer: "AMD", manufacturerEn: "AMD", device: "Radeon / Ryzen / Chipsets", deviceEn: "Radeon / Ryzen / Chipsets",
      driverName: "AMD Software / Chipset drivers", driverNameEn: "AMD Software / Chipset drivers", version: "يتحدد حسب المنتج", versionEn: "Determined by product", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows", "Linux"], architectures: ["حسب المنتج"], architecturesEn: ["Varies by product"],
      compatibility: "استخدم اختيار المنتج والطراز في صفحة AMD، ثم راجع ملاحظات الإصدار والمتطلبات قبل التثبيت.",
      compatibilityEn: "Use AMD's product and model selector, then review release notes and requirements before installing.",
      officialUrl: "https://www.amd.com/en/support/download/drivers.html",
      tags: ["AMD", "Radeon", "Ryzen", "Chipset", "GPU", "CPU", "كرت شاشة", "معالج"],
      notes: "لم نثبت رقمًا واحدًا لأن التعريف يختلف حسب طراز المنتج ونظام التشغيل؛ الصفحة الرسمية تختار الحزمة المناسبة.",
      notesEn: "No single version is pinned because the correct package depends on product model and operating system; use the official selector.",
      sources: [{ title: "AMD Drivers and Support", publisher: "AMD", url: "https://www.amd.com/en/support/download/drivers.html", usedFor: "أنواع المنتجات ومسارات تنزيل التعريفات والموارد الرسمية.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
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
      lastVerified: "2026-12-14", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "samsung-990-pro-nvme-firmware-selector", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "Vendor Tool", deviceId: "device-samsung-990-pro-2tb",
      title: "Samsung 990 PRO NVMe SSD — Magician & Firmware", titleEn: "Samsung 990 PRO NVMe SSD — Magician & Firmware",
      summary: "بوابة Samsung الرسمية لأداة Magician وتحديثات Firmware لوحدات التخزين Samsung 990 PRO NVMe SSD.",
      summaryEn: "Samsung's official portal for Magician software and firmware updates for Samsung 990 PRO NVMe SSDs.",
      manufacturer: "Samsung", manufacturerEn: "Samsung", device: "990 PRO NVMe SSD (2TB / MZ-V9P2T0B)", deviceEn: "990 PRO NVMe SSD (2TB / MZ-V9P2T0B)",
      driverName: "Samsung Magician & NVMe Firmware", driverNameEn: "Samsung Magician & NVMe Firmware", version: "يُحدد عبر أداة Samsung Magician", versionEn: "Determined via Samsung Magician", releaseDate: "", fileSize: "حسب الإصدار", fileSizeEn: "Varies by release", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "macOS", "Linux (ISO Firmware)"], architectures: ["x64", "حسب الأداة"], architecturesEn: ["x64","Varies by utility"],
      compatibility: "تُدير أداة Samsung Magician التحقق من رقم الطراز وتحديث Firmware لوحدة 990 PRO. لا نثبت رقم إصدار ثابت دون فحص الطراز الفعلي؛ راجع صفحة أدوات Samsung الرسمية قبل التحديث وخذ نسخة احتياطية.",
      compatibilityEn: "Samsung Magician verifies the exact model and delivers firmware updates for the 990 PRO. No fixed firmware version is pinned here; check Samsung's official tools page and back up data before updating.",
      officialUrl: "https://semiconductor.samsung.com/consumer-storage/support/tools/",
      tags: ["Samsung", "990 PRO", "NVMe", "SSD", "Firmware", "Magician", "MZ-V9P2T0B"],
      notes: "لا نعيد استضافة ملفات Firmware أو ISO؛ يُستخدم موقع Samsung الرسمي فقط وتجب مطابقة رقم القطعة (MZ-V9P2T0B) قبل أي تحديث.",
      notesEn: "Functivo does not host firmware binaries or ISOs. Use Samsung's official portal and match the exact part number (MZ-V9P2T0B) before updating.",
      sources: [{ title: "Samsung Consumer Storage Support & Tools", publisher: "Samsung Semiconductor", url: "https://semiconductor.samsung.com/consumer-storage/support/tools/", usedFor: "توثيق أداة Samsung Magician الرسمية وتحديثات Firmware لوحدات NVMe SSD.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "dell-xps-13-9345-bios-drivers-selector", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-dell-xps-13-9345",
      title: "Dell XPS 13 9345 — BIOS & OEM Drivers", titleEn: "Dell XPS 13 9345 — BIOS & OEM Drivers",
      summary: "محدد Dell الرسمي لتحديثات BIOS/UEFI وتعريفات OEM الخاصة بجهاز XPS 13 9345 بمعمارية ARM64.",
      summaryEn: "Dell's official selector for BIOS/UEFI firmware and OEM drivers for the ARM64-based XPS 13 9345 laptop.",
      manufacturer: "Dell", manufacturerEn: "Dell", device: "XPS 13 9345", deviceEn: "XPS 13 9345",
      driverName: "BIOS / UEFI & OEM Driver Packages", driverNameEn: "BIOS / UEFI & OEM Driver Packages", version: "يُحدد حسب Service Tag والنظام", versionEn: "Determined by Service Tag and OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11 ARM64"], architectures: ["ARM64"],
      compatibility: "مخصص حصراً لطراز XPS 13 9345 بمعالج Snapdragon (ARM64)؛ لا تستخدم تعريفات x64 أو حزم طراز XPS آخر. استخدم Service Tag على موقع Dell للتأكد من التوافق الدقيق.",
      compatibilityEn: "Scoped exclusively to the Snapdragon-based XPS 13 9345 (ARM64). Do not install x64 packages or drivers from other XPS models; confirm using the Service Tag on Dell's support site.",
      officialUrl: "https://www.dell.com/support/home/en-us/product-support/product/xps-13-9345-laptop/drivers",
      tags: ["Dell", "XPS 13", "9345", "BIOS", "UEFI", "Firmware", "OEM", "ARM64"],
      notes: "توصي Dell بتثبيت تحديثات BIOS أثناء توصيل الشاحن وعدم مقاطعة العملية. تحقق دائماً من الحزمة عبر صفحة Dell الرسمية.",
      notesEn: "Keep AC power connected during BIOS updates and verify the exact package on Dell's official support page.",
      sources: [{ title: "Support for XPS 13 9345 — Drivers & Downloads", publisher: "Dell", url: "https://www.dell.com/support/home/en-us/product-support/product/xps-13-9345-laptop/drivers", usedFor: "تحديد بوابة BIOS وتعريفات OEM الرسمية لطراز Dell XPS 13 9345.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "lenovo-thinkpad-x1-carbon-gen12-bios-drivers-selector", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-lenovo-thinkpad-x1-carbon-gen12",
      title: "Lenovo ThinkPad X1 Carbon Gen 12 — BIOS & OEM Drivers", titleEn: "Lenovo ThinkPad X1 Carbon Gen 12 — BIOS & OEM Drivers",
      summary: "محدد Lenovo الرسمي لتحديثات BIOS/UEFI وتعريفات الشرائح والرسوميات المخصصة لـ ThinkPad X1 Carbon Gen 12.",
      summaryEn: "Lenovo's official selector for BIOS/UEFI firmware and OEM chipset, graphics, and platform drivers for ThinkPad X1 Carbon Gen 12.",
      manufacturer: "Lenovo", manufacturerEn: "Lenovo", device: "ThinkPad X1 Carbon Gen 12 (21KC / 21KD)", deviceEn: "ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      driverName: "BIOS / UEFI & OEM Drivers", driverNameEn: "BIOS / UEFI & OEM Drivers", version: "يُحدد حسب نوع الجهاز والنظام", versionEn: "Determined by device type and OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit", "Linux"], architectures: ["x64"],
      compatibility: "مخصص لطرازات 21KC و21KD؛ يجب التحقق من Machine Type Model (MTM) في صفحة Lenovo قبل تنزيل BIOS أو تعريفات OEM.",
      compatibilityEn: "Scoped to machine types 21KC and 21KD. Verify your exact Machine Type Model (MTM) on Lenovo's portal before installing BIOS or OEM driver packages.",
      officialUrl: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads",
      tags: ["Lenovo", "ThinkPad", "X1 Carbon", "Gen 12", "BIOS", "Firmware", "OEM", "21KC", "21KD"],
      notes: "لا تخلط بين تعريفات ThinkPad OEM والتعريفات العامة Generic دون مراجعة ملاحظات Lenovo، خصوصاً لإدارة الطاقة والصوت.",
      notesEn: "Do not mix ThinkPad OEM packages with generic drivers without checking Lenovo's release notes, especially for power and audio.",
      sources: [{ title: "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) Downloads", publisher: "Lenovo Support", url: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads", usedFor: "بوابة تنزيل BIOS وتعريفات OEM الرسمية لجهاز ThinkPad X1 Carbon Gen 12.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "asus-rt-ax88u-pro-firmware-selector", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-asus-rt-ax88u-pro",
      title: "ASUS RT-AX88U Pro — Router Firmware", titleEn: "ASUS RT-AX88U Pro — Router Firmware",
      summary: "بوابة ASUS الرسمية لتحديثات Firmware الأمنية والوظيفية الخاصة براوتر RT-AX88U Pro (Wi-Fi 6).",
      summaryEn: "ASUS's official support page for security and feature firmware updates for the RT-AX88U Pro Wi-Fi 6 router.",
      manufacturer: "ASUS", manufacturerEn: "ASUS", device: "RT-AX88U Pro", deviceEn: "RT-AX88U Pro",
      driverName: "ASUSWRT Router Firmware", driverNameEn: "ASUSWRT Router Firmware", version: "يُحدد حسب آخر إصدار في صفحة الدعم", versionEn: "Latest release on support page", versionEs: "Última versión en la página de soporte", releaseDate: "", fileSize: "حسب الإصدار", fileSizeEn: "Varies by release", fileName: "",
      operatingSystems: ["ASUSWRT (Embedded Firmware)"], architectures: ["Embedded Router Firmware"],
      compatibility: "مخصص لطراز RT-AX88U Pro فقط؛ لا تستخدم Firmware الخاص بطراز RT-AX88U (غير Pro) لأن العتاد مختلف.",
      compatibilityEn: "Strictly for the RT-AX88U Pro model. Do not flash firmware intended for the non-Pro RT-AX88U because hardware differs.",
      officialUrl: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u-pro/helpdesk_bios/",
      tags: ["ASUS", "RT-AX88U Pro", "Router", "Wi-Fi 6", "Firmware", "ASUSWRT", "OEM"],
      notes: "احفظ نسخة احتياطية من إعدادات الراوتر قبل التحديث، وتحقق من مطابقة اسم الطراز الدقيق وبصمة الملف الرسمية عند توفرها.",
      notesEn: "Back up router configuration before updating and confirm the exact model name and official checksum when provided.",
      sources: [{ title: "ASUS RT-AX88U Pro — BIOS & Firmware Support", publisher: "ASUS", url: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u-pro/helpdesk_bios/", usedFor: "توثيق بوابة Firmware الرسمية لطراز ASUS RT-AX88U Pro.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "intel-core-ultra-7-265k-drivers-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "Generic", deviceId: "device-intel-core-ultra-7-265k",
      title: "Intel Core Ultra 7 265K — Graphics & Platform Drivers", titleEn: "Intel Core Ultra 7 265K — Graphics & Platform Drivers",
      summary: "بوابة Intel الرسمية لتنزيل تعريفات الرسوميات والمنصة المخصصة لمعالج Intel Core Ultra 7 265K.",
      summaryEn: "Intel's official downloads portal for graphics and platform drivers matching the Intel Core Ultra 7 265K processor.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "Core Ultra 7 265K", deviceEn: "Core Ultra 7 265K",
      driverName: "Intel Graphics & Platform Drivers", driverNameEn: "Intel Graphics & Platform Drivers", version: "يُحدد حسب نظام التشغيل في بوابة Intel", versionEn: "Determined by OS on Intel portal", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit"], architectures: ["x64"],
      compatibility: "تُستخدم هذه الصفحة للتعريفات العامة Generic لمعالج Core Ultra 7 265K. بالنسبة للوحات الأم والأجهزة الجاهزة راجع أيضاً تحديثات BIOS وتعريفات Chipset من الشركة المصنعة (OEM).",
      compatibilityEn: "Use this portal for generic Intel drivers for the Core Ultra 7 265K. For motherboards and prebuilt systems, also check BIOS and chipset packages from the OEM.",
      officialUrl: "https://www.intel.com/content/www/us/en/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/downloads.html",
      tags: ["Intel", "Core Ultra 7", "265K", "CPU", "Graphics", "Chipset", "Generic", "x64"],
      notes: "تجنب خلط حزم LGA 1851 مع تعريفات منصات Intel الأقدم؛ اختر نظام التشغيل والمعمارية من صفحة المنتج الرسمية.",
      notesEn: "Avoid mixing LGA 1851 packages with older Intel platforms; select OS and architecture from the official product downloads page.",
      sources: [{ title: "Intel Core Ultra 7 Processor 265K — Downloads", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/downloads.html", usedFor: "تحديد صفحة التنزيلات والتعريفات الرسمية لمعالج Intel Core Ultra 7 265K.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "amd-ryzen-7-9800x3d-drivers-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "Generic", deviceId: "device-amd-ryzen-7-9800x3d",
      title: "AMD Ryzen 7 9800X3D — Chipset & Graphics Drivers", titleEn: "AMD Ryzen 7 9800X3D — Chipset & Graphics Drivers",
      summary: "محدد AMD الرسمي لتعريفات الرسوميات المدمجة وبرامج الشرائح المرتبطة بمعالج Ryzen 7 9800X3D.",
      summaryEn: "AMD's official selector for integrated graphics and platform driver packages for the Ryzen 7 9800X3D processor.",
      manufacturer: "AMD", manufacturerEn: "AMD", device: "Ryzen 7 9800X3D", deviceEn: "Ryzen 7 9800X3D",
      driverName: "AMD Software & Chipset Support", driverNameEn: "AMD Software & Chipset Support", version: "يُحدد حسب نظام التشغيل", versionEn: "Determined by OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit", "Linux"], architectures: ["x64"],
      compatibility: "اختر نظام التشغيل داخل صفحة دعم Ryzen 7 9800X3D. لأجهزة AM5 تحقق من تحديث BIOS الخاص باللوحة الأم لدعم معالجات Ryzen 9000X3D قبل الترقية.",
      compatibilityEn: "Select the OS on the official Ryzen 7 9800X3D support page. On AM5 motherboards, verify BIOS support for Ryzen 9000X3D processors before upgrading.",
      officialUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-7-9800x3d.html",
      tags: ["AMD", "Ryzen 7", "9800X3D", "CPU", "AM5", "Chipset", "Adrenalin", "Generic"],
      notes: "لا نُثبت رقم إصدار منفرد في هذا السجل لتفادي عرض إصدار قديم؛ صفحة AMD هي المرجع المعتمد لأحدث حزمة WHQL.",
      notesEn: "No single version is pinned here to prevent serving stale releases; AMD's official page is the source of truth for the current WHQL package.",
      sources: [{ title: "AMD Ryzen 7 9800X3D Drivers & Downloads", publisher: "AMD", url: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-7-9800x3d.html", usedFor: "بوابة التعريفات الرسمية لمعالج AMD Ryzen 7 9800X3D.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "amd-radeon-rx-7900-xtx-drivers-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "Generic", deviceId: "device-amd-radeon-rx-7900-xtx",
      title: "AMD Radeon RX 7900 XTX — Adrenalin Drivers", titleEn: "AMD Radeon RX 7900 XTX — Adrenalin Drivers",
      summary: "محدد AMD الرسمي لتنزيل تعريفات Adrenalin Edition لبطاقة الرسوميات Radeon RX 7900 XTX.",
      summaryEn: "AMD's official selector for Adrenalin Edition graphics drivers for the Radeon RX 7900 XTX GPU.",
      manufacturer: "AMD", manufacturerEn: "AMD", device: "Radeon RX 7900 XTX", deviceEn: "Radeon RX 7900 XTX",
      driverName: "AMD Software: Adrenalin Edition", driverNameEn: "AMD Software: Adrenalin Edition", version: "يُحدد حسب النظام والقناة (WHQL)", versionEn: "Determined by OS and channel (WHQL)", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit", "Linux"], architectures: ["x64"],
      compatibility: "اختر حزمة Windows 64-bit أو Linux المطابقة؛ راجع ملاحظات الإصدار عند التبديل بين فرع WHQL الموصى به وفرع الاختيار الاختياري.",
      compatibilityEn: "Select the matching 64-bit Windows or Linux package and review release notes when choosing between Recommended WHQL and Optional branches.",
      officialUrl: "https://www.amd.com/en/support/downloads/drivers.html/graphics/radeon-rx/radeon-rx-7000-series/amd-radeon-rx-7900-xtx.html",
      tags: ["AMD", "Radeon", "RX 7900 XTX", "GPU", "Adrenalin", "WHQL", "Generic"],
      notes: "تجنب استخدام حزم NVIDIA أو حزم بطاقات مدمجة غير مطابقة؛ اعتمد صفحة الطراز الرسمي فقط.",
      notesEn: "Always pull releases from the dedicated RX 7900 XTX product page and never mix incompatible driver branches.",
      sources: [{ title: "AMD Radeon RX 7900 XTX Drivers & Downloads", publisher: "AMD", url: "https://www.amd.com/en/support/downloads/drivers.html/graphics/radeon-rx/radeon-rx-7000-series/amd-radeon-rx-7900-xtx.html", usedFor: "توثيق بوابة Adrenalin الرسمية لبطاقة Radeon RX 7900 XTX.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "dell-ultrasharp-u2724de-driver-firmware-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-dell-ultrasharp-u2724de",
      title: "Dell UltraSharp U2724DE — Driver, Firmware & DDM", titleEn: "Dell UltraSharp U2724DE — Driver, Firmware & DDM",
      summary: "محدد Dell الرسمي لتعريف الشاشة وملفات تعريف الألوان وتحديثات Firmware وأداة Dell Display Manager لشاشة U2724DE.",
      summaryEn: "Dell's official selector for monitor INF drivers, Firmware updates, and Dell Display Manager for the UltraSharp U2724DE.",
      manufacturer: "Dell", manufacturerEn: "Dell", device: "UltraSharp U2724DE", deviceEn: "UltraSharp U2724DE",
      driverName: "Monitor Driver, Firmware & Dell Display Manager", driverNameEn: "Monitor Driver, Firmware & Dell Display Manager", version: "يُحدد حسب نظام التشغيل", versionEn: "Determined by OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "macOS"], architectures: ["x64", "Apple Silicon"],
      compatibility: "مخصص لشاشة UltraSharp U2724DE (مزودة بـ Thunderbolt Hub)؛ لا تستخدم تحديث Firmware الخاص بطراز U2724D بدون Hub.",
      compatibilityEn: "Scoped to the UltraSharp U2724DE (with Thunderbolt hub). Do not apply firmware intended for the non-hub U2724D variant.",
      officialUrl: "https://www.dell.com/support/home/en-us/product-support/product/u2724de-monitor/drivers",
      tags: ["Dell", "UltraSharp", "U2724DE", "Monitor", "Firmware", "DDM", "Thunderbolt", "OEM"],
      notes: "تحديث Firmware الشاشة يتطلب غالباً توصيل كابل USB/Thunderbolt مباشر وعدم فصل الطاقة أثناء التحديث.",
      notesEn: "Monitor firmware updates typically require a direct USB/Thunderbolt upstream cable and uninterrupted power.",
      sources: [{ title: "Support for Dell UltraSharp U2724DE — Drivers & Downloads", publisher: "Dell", url: "https://www.dell.com/support/home/en-us/product-support/product/u2724de-monitor/drivers", usedFor: "بوابة تعريفات وتحديثات Firmware الرسمية لشاشة Dell UltraSharp U2724DE.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "epson-ecotank-et-2850-driver-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-epson-ecotank-et-2850",
      title: "Epson EcoTank ET-2850 — Printer & Scanner Drivers", titleEn: "Epson EcoTank ET-2850 — Printer & Scanner Drivers",
      summary: "بوابة Epson الرسمية لتنزيل تعريفات الطباعة والمسح الضوئي وتحديثات Firmware لطابعة EcoTank ET-2850.",
      summaryEn: "Epson's official support page for print, scan, and firmware packages for the EcoTank ET-2850 all-in-one printer.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "EcoTank ET-2850", deviceEn: "EcoTank ET-2850",
      driverName: "Printer, Scanner & Firmware Packages", driverNameEn: "Printer, Scanner & Firmware Packages", version: "يُحدد حسب نظام التشغيل والمنطقة", versionEn: "Determined by OS and region", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "macOS"], architectures: ["x64", "ARM64", "Apple Silicon"],
      compatibility: "اختر نظام التشغيل وإصداره داخل صفحة دعم ET-2850 الرسمية؛ توفر الحزم يختلف حسب المنطقة والنظام.",
      compatibilityEn: "Select your exact OS release on the ET-2850 support page; package availability varies by region and platform.",
      officialUrl: "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850/s/SPT_C11CJ63202",
      tags: ["Epson", "EcoTank", "ET-2850", "Printer", "Scanner", "Wi-Fi", "Firmware", "OEM"],
      notes: "تحقق من رقم الطراز (ET-2850 / C11CJ63202) قبل التثبيت وعدم الخلط مع سلسلة ET-2800 أو L3250.",
      notesEn: "Verify the exact model (ET-2850 / C11CJ63202) and do not confuse it with ET-2800 or L3250 packages.",
      sources: [{ title: "Epson EcoTank ET-2850 Support & Downloads", publisher: "Epson", url: "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850/s/SPT_C11CJ63202", usedFor: "توثيق بوابة التعريفات والـ Firmware الرسمية لطابعة Epson EcoTank ET-2850.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "brother-hl-l2460dw-driver-selector", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-brother-hl-l2460dw",
      title: "Brother HL-L2460DW — Printer Driver & Firmware", titleEn: "Brother HL-L2460DW — Printer Driver & Firmware",
      summary: "محدد Brother الرسمي لتعريفات الطباعة وأداة تحديث Firmware لطابعة الليزر HL-L2460DW.",
      summaryEn: "Brother's official selector for printer drivers and firmware update tools for the HL-L2460DW monochrome laser printer.",
      manufacturer: "Brother", manufacturerEn: "Brother", device: "HL-L2460DW", deviceEn: "HL-L2460DW",
      driverName: "Full Driver & Software Package / Firmware Tool", driverNameEn: "Full Driver & Software Package / Firmware Tool", version: "يُحدد حسب نظام التشغيل", versionEn: "Determined by OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "macOS", "Linux"], architectures: ["x64", "Apple Silicon"],
      compatibility: "اختر عائلة النظام وإصداره على بوابة Brother الرسمية لعرض الحزم المتوافقة مع طراز HL-L2460DW فقط.",
      compatibilityEn: "Select your OS family and version on Brother's portal to display packages certified for the HL-L2460DW model.",
      officialUrl: "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2460dw_us_as",
      tags: ["Brother", "HL-L2460DW", "Laser", "Printer", "Firmware", "OEM", "Drivers"],
      notes: "تجنب استخدام حزم طرازات L23xx الأقدم؛ طابق رقم الطراز HL-L2460DW بدقة قبل تثبيت أي حزمة.",
      notesEn: "Avoid legacy L23xx packages; match the exact HL-L2460DW model before installing.",
      sources: [{ title: "Brother HL-L2460DW Downloads", publisher: "Brother Support", url: "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2460dw_us_as", usedFor: "بوابة التعريفات وتحديثات Firmware الرسمية لطابعة Brother HL-L2460DW.", verifiedAt: "2026-12-23" }],
      lastVerified: "2026-12-23", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "dell-xps-15-9530-bios-1-33-0", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-dell-xps-15",
      title: "Dell XPS 15 9530 — System BIOS 1.33.0", titleEn: "Dell XPS 15 9530 — System BIOS 1.33.0",
      summary: "تحديث Dell System BIOS الرسمي (الإصدار 1.33.0) وحزمة تعريفات نظام Windows 11 لجهاز Dell XPS 15 9530.",
      summaryEn: "Official Dell System BIOS update (version 1.33.0) and Windows 11 OEM driver portal for the Dell XPS 15 9530.",
      manufacturer: "Dell", manufacturerEn: "Dell", device: "Dell XPS 15 (9530)", deviceEn: "Dell XPS 15 (9530)",
      driverName: "Dell XPS 15 9530 System BIOS & Windows 11 Drivers", driverNameEn: "Dell XPS 15 9530 System BIOS & Windows 11 Drivers",
      version: "1.33.0", releaseDate: "2026-09-13", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "تُدرج بوابة Dell الرسمية تحديث System BIOS 1.33.0 الصادر في 13 سبتمبر 2026 مع تعريفات OEM المعتمدة لنظام Windows 11 64-bit لطراز XPS 15 9530.",
      compatibilityEn: "Dell's official support portal lists System BIOS 1.33.0 dated September 13, 2026 alongside certified Windows 11 64-bit OEM drivers for the XPS 15 9530.",
      officialUrl: "https://www.dell.com/support/home/en-us/product-support/product/xps-15-9530-laptop/drivers",
      tags: ["Dell", "XPS 15", "XPS 15 9530", "BIOS", "1.33.0", "Windows 11", "x64", "OEM"],
      notes: "توصي Dell بتوصيل مصدر الطاقة طوال فترة تحديث BIOS والتحقق عبر Service Tag على صفحة الدعم الرسمية.",
      notesEn: "Keep AC power connected throughout BIOS flashing and confirm exact Service Tag compatibility on Dell's official support page.",
      sources: [{ title: "Support for Dell XPS 15 9530 — Drivers & Downloads", publisher: "Dell Technologies", url: "https://www.dell.com/support/home/en-us/product-support/product/xps-15-9530-laptop/drivers", usedFor: "رقم إصدار System BIOS 1.33.0 وتاريخ الإصدار 13 سبتمبر 2026 وتوافق Windows 11 لطراز Dell XPS 15 9530.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "lenovo-thinkpad-x1-carbon-gen12-bios-1-53", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-lenovo-thinkpad-x1-carbon-gen12",
      title: "Lenovo ThinkPad X1 Carbon — UEFI BIOS 1.53", titleEn: "Lenovo ThinkPad X1 Carbon — UEFI BIOS 1.53",
      summary: "أداة تحديث UEFI BIOS الرسمية من Lenovo (الإصدار 1.53 / حزمة N3YUJ26W) وتعريفات Windows 11 لجهاز ThinkPad X1 Carbon Gen 12.",
      summaryEn: "Official Lenovo UEFI BIOS update utility (version 1.53 / package N3YUJ26W) and Windows 11 drivers for the ThinkPad X1 Carbon Gen 12.",
      manufacturer: "Lenovo", manufacturerEn: "Lenovo", device: "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)", deviceEn: "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      driverName: "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)", driverNameEn: "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)",
      version: "1.53 (N3YET88W)", releaseDate: "2026-12-07", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "n3yuj26w.exe",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "توثّق صفحة Lenovo الرسمية حزمة N3YUJ26W التي تتضمن UEFI BIOS 1.53 (N3YET88W) بتاريخ 7 ديسمبر 2026 لدعم Windows 11 64-bit على طرازات 21KC و21KD.",
      compatibilityEn: "Lenovo Support documents package N3YUJ26W delivering UEFI BIOS 1.53 (N3YET88W) dated December 7, 2026 for Windows 11 64-bit on machine types 21KC and 21KD.",
      officialUrl: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads",
      tags: ["Lenovo", "ThinkPad", "X1 Carbon", "BIOS", "1.53", "N3YET88W", "N3YUJ26W", "Windows 11", "x64"],
      notes: "تأكد من مطابقة نوع الجهاز (21KC أو 21KD) قبل التشغيل وأبقِ الشاحن متصلاً أثناء التحديث عبر صفحة Lenovo الرسمية.",
      notesEn: "Confirm machine type 21KC or 21KD before executing and keep AC power attached when downloading from Lenovo PC Support.",
      sources: [{ title: "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) — Downloads", publisher: "Lenovo Support", url: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads", usedFor: "إصدار UEFI BIOS 1.53 (N3YET88W) والحزمة N3YUJ26W وتاريخ 7 ديسمبر 2026 وتوافق Windows 11.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "asus-rt-ax88u-firmware-388-24385", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "device-asus-rt-ax88u",
      title: "ASUS RT-AX88U — Firmware 3.0.0.4.388_24385", titleEn: "ASUS RT-AX88U — Firmware 3.0.0.4.388_24385",
      summary: "إصدار Firmware الرسمي لراوتر ASUS RT-AX88U (3.0.0.4.388_24385) مع أداة الاستعادة المتوافقة مع Windows 11 من بوابة ASUS.",
      summaryEn: "Official ASUSWRT firmware release 3.0.0.4.388_24385 for the ASUS RT-AX88U router alongside the Windows 11 Firmware Restoration utility.",
      manufacturer: "ASUS", manufacturerEn: "ASUS", device: "ASUS RT-AX88U", deviceEn: "ASUS RT-AX88U",
      driverName: "ASUSWRT Firmware & Windows 11 Utility", driverNameEn: "ASUSWRT Firmware & Windows 11 Utility",
      version: "3.0.0.4.388_24385", releaseDate: "2026-04-17", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "ASUSWRT"], architectures: ["x64", "Embedded Router Firmware"],
      compatibility: "مخصص حصراً لراوتر ASUS RT-AX88U الأساسي (وليس RT-AX88U Pro)، وتوفر بوابة ASUS الرسمية أداة Firmware Restoration وإدارة التحديث لنظام Windows 11.",
      compatibilityEn: "Scoped strictly to the base ASUS RT-AX88U router (not RT-AX88U Pro), paired with ASUS's official Windows 11 Firmware Restoration utility.",
      officialUrl: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u/helpdesk_bios/",
      tags: ["ASUS", "RT-AX88U", "Firmware", "3.0.0.4.388_24385", "Router", "Wi-Fi 6", "Windows 11"],
      notes: "تضمّن إصدار 3.0.0.4.388_24385 الصادر في 17 أبريل 2026 إصلاحات أمنية لـ DNSSEC وتحققاً محكماً من الأوامر. لا تستخدمه على طراز Pro.",
      notesEn: "Release 3.0.0.4.388_24385 dated April 17, 2026 ships security and DNSSEC fixes. Never flash onto the RT-AX88U Pro hardware revision.",
      sources: [{ title: "ASUS RT-AX88U — BIOS & Firmware Support", publisher: "ASUSTeK Computer Inc.", url: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u/helpdesk_bios/", usedFor: "توثيق إصدار ASUSWRT Firmware 3.0.0.4.388_24385 بتاريخ 17 أبريل 2026 وأداة Windows 11 من صفحة الدعم الرسمية.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "nvidia-rtx-4080-game-ready-62147", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "Generic", deviceId: "device-nvidia-geforce-rtx-4080",
      title: "NVIDIA GeForce RTX 4080 — Game Ready 621.47 WHQL", titleEn: "NVIDIA GeForce RTX 4080 — Game Ready 621.47 WHQL",
      summary: "تعريف GeForce Game Ready الرسمي (621.47 WHQL) لبطاقة الرسوميات NVIDIA GeForce RTX 4080 على نظام Windows 11 (x64).",
      summaryEn: "Official NVIDIA GeForce Game Ready Driver (621.47 WHQL) supporting the NVIDIA GeForce RTX 4080 on Windows 11 64-bit.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "NVIDIA GeForce RTX 4080", deviceEn: "NVIDIA GeForce RTX 4080",
      driverName: "GeForce Game Ready Driver (RTX 4080)", driverNameEn: "GeForce Game Ready Driver (RTX 4080)",
      version: "621.47 WHQL", releaseDate: "2026-12-01", fileSize: "987.63 MB", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10 64-bit"], architectures: ["x64"],
      compatibility: "يدعم تعريف GeForce Game Ready 621.47 WHQL الصادر في 1 ديسمبر 2026 بطاقة NVIDIA GeForce RTX 4080 على نظام Windows 11 64-bit عبر بوابة التنزيل الرسمية من NVIDIA.",
      compatibilityEn: "GeForce Game Ready Driver 621.47 WHQL (December 1, 2026) supports the desktop NVIDIA GeForce RTX 4080 on 64-bit Windows 11 via NVIDIA's official download portal.",
      officialUrl: "https://www.nvidia.com/Download/index.aspx", alternateUrl: "https://www.nvidia.com/download/driverResults.aspx/288951/en-us/1000/",
      tags: ["NVIDIA", "RTX 4080", "GeForce RTX 4080", "Game Ready", "621.47", "WHQL", "Windows 11", "x64"],
      notes: "تُستخدم صفحة NVIDIA الرسمية لتحديد فرع Game Ready أو Studio Driver والتأكد من إدراج RTX 4080 قبل التثبيت.",
      notesEn: "Use NVIDIA's official driver portal to confirm Game Ready or Studio branch compatibility for the RTX 4080 prior to installation.",
      sources: [{ title: "NVIDIA Official Drivers & GeForce 621.47 WHQL", publisher: "NVIDIA Corporation", url: "https://www.nvidia.com/Download/index.aspx", usedFor: "التحقق من توافق بطاقة RTX 4080 مع تعريف GeForce Game Ready 621.47 WHQL على Windows 11 من صفحة الدعم الرسمية.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "brother-hl-l2350dw-full-driver-l1", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "OEM", deviceId: "device-brother-hl-l2350dw",
      title: "Brother HL-L2350DW — Full Driver & Software L1", titleEn: "Brother HL-L2350DW — Full Driver & Software L1",
      summary: "حزمة التعريف والبرمجيات الكاملة الرسمية (الإصدار L1) لطابعة Brother HL-L2350DW لنظام Windows 11 من مركز دعم Brother.",
      summaryEn: "Official Full Driver & Software Package (version L1) for the Brother HL-L2350DW printer on Windows 11 from Brother Solutions Center.",
      manufacturer: "Brother", manufacturerEn: "Brother", device: "Brother HL-L2350DW", deviceEn: "Brother HL-L2350DW",
      driverName: "Full Driver & Software Package", driverNameEn: "Full Driver & Software Package",
      version: "L1", releaseDate: "2026-08-06", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "تدرج صفحة دعم Brother الرسمية حزمة Full Driver & Software Package بإصدار L1 وتاريخ 6 أغسطس 2026 لنظام Windows 11 لطابعة HL-L2350DW.",
      compatibilityEn: "Brother's official download portal lists Full Driver & Software Package version L1 dated August 6, 2026 for Windows 11 on the HL-L2350DW.",
      officialUrl: "https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as&os=10013",
      tags: ["Brother", "HL-L2350DW", "Printer", "Laser", "Full Driver", "L1", "Windows 11", "x64"],
      notes: "في حال تعذّر التثبيت التلقائي على Windows 11 توصي Brother بالتحقق من خيار Windows Ready Print في إعدادات الطابعات وتطبيق تحديثات النظام.",
      notesEn: "If setup encounters a Windows 11 installation error, Brother advises reviewing the Windows Ready Print setting and ensuring OS updates are current.",
      sources: [{ title: "Brother HL-L2350DW Windows 11 Downloads", publisher: "Brother Support", url: "https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as&os=10013", usedFor: "توثيق حزمة Full Driver & Software Package إصدار L1 وتاريخ 6 أغسطس 2026 لنظام Windows 11.", verifiedAt: "2026-12-28" }],
      lastVerified: "2026-12-28", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-hp-color-laserjet-pro-mfp-4303fdw-win11", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionChannel: "OEM", distributionType: "OEM", deviceId: "hp-color-laserjet-pro-mfp-4303fdw",
      title: "HP Color LaserJet Pro MFP 4303fdw — Windows 11 Driver Selector", titleEn: "HP Color LaserJet Pro MFP 4303fdw — Windows 11 Driver Selector",
      summary: "صفحة محدد التعريفات الرسمية لسلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw؛ اختر Windows 11 على صفحة HP لعرض الحزم الرسمية المتاحة.",
      summaryEn: "Official driver selector page for the HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw printer series; choose Windows 11 on HP's page to view available official packages.",
      manufacturer: "HP", manufacturerEn: "HP", device: "HP Color LaserJet Pro MFP 4303fdw", deviceEn: "HP Color LaserJet Pro MFP 4303fdw",
      driverName: "Software and Driver Downloads", driverNameEn: "Software and Driver Downloads",
      version: "يُحدد بعد اختيار النظام", versionEn: "Selected after choosing OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "تغطي صفحة HP الرسمية سلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw. اختر Windows 11 داخل بوابة HP للتحقق من الحزمة المتوافقة.",
      compatibilityEn: "HP's official support page covers the HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw series. Select Windows 11 on HP's page to view compatible official packages.",
      officialUrl: "https://support.hp.com/us-en/drivers/hp-color-laserjet-pro-mfp-4301-4303dw-fdn-fdw-printer-series/38348016",
      tags: ["HP", "Color LaserJet", "4303fdw", "5HH67A", "Printer", "Windows 11", "x64", "Selector"],
      notes: "تُستخدم صفحة محدد الأنظمة الرسمية دون إدراج رقم إصدار ثابت أو مخمّن. اختر نظام Windows 11 مباشرة على صفحة HP الرسمية. لا تُستضاف أي ملفات تنفيذية هنا.",
      notesEn: "Covers the HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw series. Select Windows 11 on HP's official page; no fixed driver version is recorded or guessed here.",
      sources: [{ title: "HP Color LaserJet Pro MFP 4301–4303dw/fdn/fdw Software and Driver Downloads", publisher: "HP Support", url: "https://support.hp.com/us-en/drivers/hp-color-laserjet-pro-mfp-4301-4303dw-fdn-fdw-printer-series/38348016", usedFor: "صفحة محدد التعريفات الرسمية لسلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.", verifiedAt: "2026-12-30" }],
      lastVerified: "2026-12-30", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "driver-canon-imageclass-mf455dw-win11", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionChannel: "OEM", distributionType: "OEM", deviceId: "canon-imageclass-mf455dw",
      title: "Canon imageCLASS MF455dw — Windows 11 Driver Selector", titleEn: "Canon imageCLASS MF455dw — Windows 11 Driver Selector",
      summary: "صفحة الدعم ومحدد التعريفات الرسمية لطابعة Canon imageCLASS MF455dw؛ اختر Windows 11 على صفحة Canon لعرض الحزم الرسمية.",
      summaryEn: "Official support and driver selector page for the Canon imageCLASS MF455dw; choose Windows 11 on Canon's page to access official downloads.",
      manufacturer: "Canon", manufacturerEn: "Canon", device: "Canon imageCLASS MF455dw", deviceEn: "Canon imageCLASS MF455dw",
      driverName: "Drivers & Downloads", driverNameEn: "Drivers & Downloads",
      version: "يُحدد بعد اختيار النظام", versionEn: "Selected after choosing OS", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["x64"],
      compatibility: "اختر Windows 11 داخل صفحة دعم Canon الرسمية لطابعة imageCLASS MF455dw لعرض التعريفات والبرمجيات المتوافقة.",
      compatibilityEn: "Choose Windows 11 on Canon's official support page for the imageCLASS MF455dw to display compatible drivers and utilities.",
      officialUrl: "https://www.usa.canon.com/support/p/imageclass-mf455dw",
      tags: ["Canon", "imageCLASS", "MF455dw", "Printer", "Windows 11", "x64", "Selector"],
      notes: "تُستخدم صفحة الدعم الرسمية دون إدراج رقم إصدار ثابت أو مخمّن. اختر Windows 11 مباشرة على صفحة Canon الرسمية. لا تُستضاف أي ملفات تنفيذية هنا.",
      notesEn: "Official OS-selector portal with no fixed driver version recorded or guessed. Choose Windows 11 directly on Canon's support page.",
      sources: [{ title: "Canon USA Support — imageCLASS MF455dw", publisher: "Canon U.S.A., Inc.", url: "https://www.usa.canon.com/support/p/imageclass-mf455dw", usedFor: "صفحة الدعم ومحدد أنظمة التشغيل الرسمية لطابعة Canon imageCLASS MF455dw.", verifiedAt: "2026-12-30" }],
      lastVerified: "2026-12-30", status: "selector",
      detailTemplate: "driver-selector-detail", historyType: "none"
    },
    {
      id: "driver-intel-wifi-6e-ax211-win11", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionChannel: "Generic", distributionType: "Generic", compatibilityStatus: "verified",
      hardwareIds: ["PCI\\VEN_8086&DEV_51F0", "PCI\\VEN_8086&DEV_51F1", "PCI\\VEN_8086&DEV_7AF0"],
      title: "Intel Wi-Fi 6E AX211 (Gig+) — Wi-Fi Driver 24.90.0", titleEn: "Intel Wi-Fi 6E AX211 (Gig+) — Wi-Fi Driver 24.90.0",
      summary: "حزمة تعريف Wi-Fi الرسمية من Intel (الإصدار \u206624.90.0\u2069 اعتبارًا من \u20662026-12-30\u2069) لنظامي Windows 10 وWindows 11 بمعمارية 64-bit. تشمل Wi-Fi فقط؛ Bluetooth تنزيل منفصل من Intel.",
      summaryEn: "Official Intel Wi-Fi driver package (version 24.90.0 as of 2026-12-30) for Windows 10 and Windows 11 (64-bit). Wi-Fi package only; Bluetooth is a separate Intel download.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "Intel Wi-Fi 6E AX211 (Gig+)", deviceEn: "Intel Wi-Fi 6E AX211 (Gig+)",
      driverName: "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11", driverNameEn: "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11",
      version: "24.90.0 (as of 2026-12-30)", versionAr: "\u206624.90.0\u2069 (اعتبارًا من \u20662026-12-30\u2069)", versionEs: "24.90.0 (a fecha de 2026-12-30)", releaseDate: "2026-12-08", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10"], architectures: ["x64"],
      compatibility: "مخصص لنظامي Windows 10 وWindows 11 (64-bit). هذه الحزمة مخصصة لتعريف Wi-Fi فقط؛ يتوفر تعريف Bluetooth في تنزيل منفصل من Intel.",
      compatibilityEn: "Supports Windows 10 and Windows 11 (64-bit). This package contains the Wi-Fi driver only; Bluetooth is a separate Intel download.",
      officialUrl: "https://www.intel.com/content/www/us/en/download/19351/windows-10-and-windows-11-.html",
      alternateUrl: "https://www.intel.com/content/www/us/en/support/products/204837/wireless/intel-wi-fi-6e-products/intel-wi-fi-6e-gig-series/intel-wi-fi-6e-ax211-gig.html",
      tags: ["Intel", "Wi-Fi 6E", "AX211", "Gig+", "Wireless", "24.90.0", "Windows 11", "Windows 10", "x64"],
      notes: "الإصدار المسجل \u206624.90.0\u2069 (اعتبارًا من \u20662026-12-30\u2069) وتاريخ الإصدار 2026-12-08. حزمة Wi-Fi فقط ولا تتضمن تعريف Bluetooth الذي يُنزّل بشكل منفصل من Intel. كما توزع HP حزمة OEM خاصة بأجهزتها عبر SoftPaq sp148254.",
      notesEn: "Version 24.90.0 (as of 2026-12-30), release date 2026-12-08. Wi-Fi package ONLY — Bluetooth is a separate Intel download and is not included. Note: HP also distributes an OEM SoftPaq (sp148254) for HP systems.",
      sources: [
        { title: "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/download/19351/windows-10-and-windows-11-.html", usedFor: "توثيق حزمة تعريف Wi-Fi إصدار 24.90.0 وتاريخ 2026-12-08 لنظامي Windows 10 وWindows 11 (64-bit).", verifiedAt: "2026-12-30" },
        { title: "Intel Wi-Fi 6E AX211 (Gig+) Support", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/support/products/204837/wireless/intel-wi-fi-6e-products/intel-wi-fi-6e-gig-series/intel-wi-fi-6e-ax211-gig.html", usedFor: "صفحة الدعم الرسمية لمحول Intel Wi-Fi 6E AX211 (Gig+).", verifiedAt: "2026-12-30" },
        { title: "HP SoftPaq sp148254 (OEM AX211 Reference)", publisher: "HP", url: "https://ftp.hp.com/pub/softpaq/sp148001-148500/sp148254.html", usedFor: "توثيق معرّفات العتاد PCI\\VEN_8086&DEV_51F0 و51F1 و7AF0 وحزمة OEM لأجهزة HP.", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-intel-chipset-device-software", type: "driver", category: "drivers", packageKind: "driver", distributionChannel: "Generic", deviceId: "asus-rog-maximus-z890-hero", relatedDeviceIds: ["asus-rog-maximus-z890-hero", "intel-core-ultra-9-285k"],
      title: "Intel Chipset Device Software (Chipset INF Utility) 10.1.20658.8883", titleEn: "Intel Chipset Device Software (Chipset INF Utility) 10.1.20658.8883",
      summary: "تثبّت هذه الأداة (المعروفة سابقاً باسم Intel Chipset Software Installation Utility) ملفات Windows INF ليتمكن نظام التشغيل من التعرف الصحيح على مكونات شرائح Intel، بما فيها منصات Z890. الإصدار \u206610.1.20658.8883\u2069 (الأحدث، اعتبارًا من \u20662026-12-31\u2069) ويحل محل 10.1.20398.8776.",
      summaryEn: "Installs Windows INF files so the OS correctly identifies Intel chipset components, including Intel Z890 platforms (formerly named Intel Chipset Software Installation Utility). Version 10.1.20658.8883 (Latest, as of 2026-12-31); supersedes 10.1.20398.8776.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "Intel Chipset Platforms (incl. Intel Z890)", deviceEn: "Intel Chipset Platforms (incl. Intel Z890)",
      driverName: "Intel Chipset Device Software (Chipset INF Utility)", driverNameEn: "Intel Chipset Device Software (Chipset INF Utility)",
      version: "10.1.20658.8883 (Latest, as of 2026-12-31)", versionAr: "\u206610.1.20658.8883\u2069 (الأحدث، اعتبارًا من \u20662026-12-31\u2069)", versionEs: "10.1.20658.8883 (Última, a fecha de 2026-12-31)", releaseDate: "", fileSize: "حسب الحزمة", fileSizeEn: "Varies by package", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10"], architectures: ["x64"],
      compatibility: "مخصص لنظام Windows 11 x64 (ومدرج أيضاً لنظام Windows 10) على منصات شرائح Intel ومن ضمنها لوحات Z890. تثبّت الأداة ملفات Windows INF لتعريف مكونات الشريحة.",
      compatibilityEn: "Listed for Windows 11 x64 (also listed for Windows 10) on Intel chipset platforms, including Z890 boards. Installs Windows INF files for chipset component identification.",
      officialUrl: "https://www.intel.com/content/www/us/en/download/19347/chipset-inf-utility.html",
      tags: ["Intel", "Chipset", "INF", "Chipset INF Utility", "10.1.20658.8883", "Z890", "Windows 11", "Windows 10", "x64"],
      notes: "الإصدار الحالي \u206610.1.20658.8883\u2069 (الأحدث، اعتبارًا من \u20662026-12-31\u2069)؛ لم يتأكد تاريخ الإصدار لذا أُهمل. الإصدار الأقدم 10.1.20398.8776 (8 يناير 2026) مستبدل ولا يُستخدم كإصدار حالي.",
      notesEn: "Current version 10.1.20658.8883 (Latest, as of 2026-12-31); release date unconfirmed and omitted. Earlier version 10.1.20398.8776 (January 8, 2026) is superseded and must not be used as the current version.",
      sources: [{ title: "Intel Chipset Device Software (Chipset INF Utility)", publisher: "Intel Corporation", url: "https://www.intel.com/content/www/us/en/download/19347/chipset-inf-utility.html", usedFor: "توثيق إصدار 10.1.20658.8883 (Latest) وتوافق Windows 11 x64 وWindows 10 واستبدال 10.1.20398.8776.", verifiedAt: "2026-12-31" }],
      lastVerified: "2026-12-31", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "firmware-asus-rog-maximus-z890-hero-bios", type: "driver", category: "drivers", packageKind: "firmware-bios", distributionChannel: "OEM", deviceId: "asus-rog-maximus-z890-hero", relatedDeviceIds: ["asus-rog-maximus-z890-hero", "intel-core-ultra-9-285k"],
      title: "ASUS ROG Maximus Z890 Hero — UEFI BIOS 3503", titleEn: "ASUS ROG Maximus Z890 Hero — UEFI BIOS 3503",
      summary: "تحديث UEFI BIOS الرسمي للوحة ASUS ROG Maximus Z890 Hero (LGA 1851، شريحة Intel Z890) بإصدار \u20663503\u2069 (\u206615.87 MB\u2069، اعتبارًا من \u20662026-12-31\u2069) بتاريخ 4 ديسمبر 2026؛ الإصداران السابقان 3202 و3103. اقرأ ملاحظات الإصدار وحافظ على الطاقة أثناء التحديث.",
      summaryEn: "Official UEFI BIOS update for the ASUS ROG Maximus Z890 Hero (LGA 1851, Intel Z890), version 3503 (15.87 MB, as of 2026-12-31) dated December 4, 2026; previous versions 3202 and 3103. Read ASUS release notes and keep power connected.",
      manufacturer: "ASUS", manufacturerEn: "ASUS", device: "ASUS ROG Maximus Z890 Hero", deviceEn: "ASUS ROG Maximus Z890 Hero",
      driverName: "ASUS ROG Maximus Z890 Hero UEFI BIOS", driverNameEn: "ASUS ROG Maximus Z890 Hero UEFI BIOS",
      version: "3503 (as of 2026-12-31)", versionAr: "\u20663503\u2069 (اعتبارًا من \u20662026-12-31\u2069)", versionEs: "3503 (a fecha de 2026-12-31)", releaseDate: "2026-12-04", fileSize: "15.87 MB", fileName: "",
      operatingSystems: ["UEFI BIOS"], architectures: ["x64"],
      compatibility: "مخصص للوحة ASUS ROG Maximus Z890 Hero (LGA 1851، Intel Z890). الإصدار الحالي 3503 (15.87 MB) بتاريخ 4 ديسمبر 2026، والإصداران السابقان 3202 (8 مايو 2026) و3103.",
      compatibilityEn: "Official UEFI BIOS update for the ASUS ROG Maximus Z890 Hero (LGA 1851, Intel Z890). Version 3503 (15.87 MB) dated December 4, 2026; previous versions 3202 (May 8, 2026) and 3103.",
      officialUrl: "https://www.asus.com/us/supportonly/rog%20maximus%20z890%20hero/helpdesk_bios/",
      tags: ["ASUS", "ROG Maximus", "Z890 Hero", "UEFI", "BIOS", "Firmware", "3503", "3202", "3103", "LGA 1851"],
      notes: "تنبيه: اقرأ ملاحظات الإصدار على صفحة ASUS الرسمية، وأبقِ الجهاز متصلاً بالطاقة أثناء تحديث Firmware وتجنب مقاطعته. لا يدّعي هذا السجل ميزات أو إصلاحات محددة لعدم التحقق من نص ملاحظات الإصدار.",
      notesEn: "Caution: read the release notes on ASUS's official page, keep the system powered during the firmware update, and avoid interrupting it. Specific features or fixes are not claimed because release notes were not verified.",
      sources: [{ title: "ASUS ROG Maximus Z890 Hero — BIOS & Firmware", publisher: "ASUS (ASUSTeK Computer)", url: "https://www.asus.com/us/supportonly/rog%20maximus%20z890%20hero/helpdesk_bios/", usedFor: "توثيق UEFI BIOS إصدار 3503 (15.87 MB) بتاريخ 2026-12-04 والإصدارين السابقين 3202 (2026-05-08) و3103 للوحة ROG Maximus Z890 Hero.", verifiedAt: "2026-12-31" }],
      lastVerified: "2026-12-31", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-nvidia-studio-latest", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "NVIDIA Studio Driver 621.47 WHQL", titleEn: "NVIDIA Studio Driver 621.47 WHQL",
      summary: "إصدار WHQL رسمي من تعريف NVIDIA Studio منشور في 1 ديسمبر 2026 لأنظمة Windows 10 64-bit وWindows 11؛ موجه لصناع المحتوى وتطبيقات التصميم والإنتاج الرقمي.",
      summaryEn: "Official WHQL NVIDIA Studio Driver release published on December 1, 2026 for Windows 10 64-bit and Windows 11; optimized for creative workflows and digital production applications.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "بطاقات NVIDIA المدعومة لبرامج التصميم والإنتاج", deviceEn: "Supported NVIDIA GPUs for creative and production apps",
      driverName: "NVIDIA Studio Driver", driverNameEn: "NVIDIA Studio Driver", version: "621.47 WHQL", releaseDate: "2026-12-01", fileSize: "", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "إصدار WHQL رسمي موجه لتطبيقات الإنتاج والتصميم الرقمي على أنظمة Windows 10 64-bit وWindows 11. راجع صفحة NVIDIA الرسمية لمعرفة المنتجات المتوافقة.",
      compatibilityEn: "Official WHQL driver release for digital content creation workflows on Windows 10 64-bit and Windows 11. Review NVIDIA's official release page for supported products.",
      officialUrl: "https://www.nvidia.com/download/driverResults.aspx/288950/en-us/1000/",
      tags: ["NVIDIA", "Studio", "Driver", "621.47", "WHQL", "Windows 11", "Windows 10", "GPU"],
      notes: "إصدار Studio موجه للمصممين ومحرري الفيديو وصناع المحتوى لضمان أعلى استقرار مع التطبيقات الإبداعية. يرجى مراجعة قائمة الأجهزة المدعومة قبل التثبيت.",
      notesEn: "Studio driver release optimized for creative applications, video editing, and stability in production workflows. Review supported device lists before installation.",
      sources: [{ title: "NVIDIA Studio Driver 621.47 WHQL", publisher: "NVIDIA", url: "https://www.nvidia.com/download/driverResults.aspx/288950/en-us/1000/", usedFor: "توثيق إصدار NVIDIA Studio Driver 621.47 WHQL وتاريخ 2026-12-01 وتوافقه مع Windows 10/11 x64.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-nvidia-linux-x64", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "NVIDIA Linux x64 Display Driver 595.91.07", titleEn: "NVIDIA Linux x64 Display Driver 595.91.07",
      summary: "تعريف العرض الرسمي لبطاقات NVIDIA لأنظمة Linux 64-bit من فرع الإنتاج (Production Branch) برقم إصدار 595.91.07؛ يوفر أعلى درجات الاستقرار لمحطات العمل.",
      summaryEn: "Official NVIDIA display driver for Linux 64-bit systems from the Production Branch, version 595.91.07; delivering validated stability for workstations and servers.",
      manufacturer: "NVIDIA", manufacturerEn: "NVIDIA", device: "بطاقات NVIDIA المدعومة على أنظمة Linux x64", deviceEn: "Supported NVIDIA GPUs on Linux x64 systems",
      driverName: "NVIDIA Linux x64 Display Driver (Production Branch)", driverNameEn: "NVIDIA Linux x64 Display Driver (Production Branch)", version: "595.91.07", releaseDate: "", fileSize: "", fileName: "",
      operatingSystems: ["Linux 64-bit"], architectures: ["x64"],
      compatibility: "إصدار فرع الإنتاج (Production Branch) الرسمي لأنظمة Linux 64-bit (x86_64). يوفر استقرارًا مثبتًا لمحطات العمل والخوادم.",
      compatibilityEn: "Official Production Branch display driver release for Linux 64-bit (x86_64) architectures, delivering tested stability for workstations and servers.",
      officialUrl: "https://www.nvidia.com/en-us/drivers/unix/",
      tags: ["NVIDIA", "Linux", "Driver", "595.91.07", "Production Branch", "x64", "GPU"],
      notes: "فرع الإنتاج (Production Branch) من NVIDIA يوفر موثوقية عالية وبيئة عمل مستقرة لأنظمة Linux x64. لم يُنشر تاريخ إصدار محدد لذا تم إغفاله.",
      notesEn: "NVIDIA Production Branch driver offers validated reliability and stability for Linux x64 environments. Release date omitted as it was not confirmed.",
      sources: [{ title: "NVIDIA Unix Driver Archive — Linux x86_64", publisher: "NVIDIA", url: "https://www.nvidia.com/en-us/drivers/unix/", usedFor: "توثيق إصدار Production Branch 595.91.07 لأنظمة Linux x64.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-amd-radeon-adrenalin-latest", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "AMD Software: Adrenalin Edition 26.12.1 WHQL", titleEn: "AMD Software: Adrenalin Edition 26.12.1 WHQL",
      summary: "حزمة برامج وتعريفات AMD الرسمية Adrenalin Edition 26.12.1 WHQL مع ملاحظات إصدار محدثة في 16 ديسمبر 2026 لأنظمة Windows 10 64-bit وWindows 11.",
      summaryEn: "Official AMD Software: Adrenalin Edition 26.12.1 WHQL graphics driver and utility suite with release notes updated December 16, 2026 for Windows 10 64-bit and Windows 11.",
      manufacturer: "AMD", manufacturerEn: "AMD", device: "بطاقات AMD Radeon المدعومة", deviceEn: "Supported AMD Radeon Graphics",
      driverName: "AMD Software: Adrenalin Edition", driverNameEn: "AMD Software: Adrenalin Edition", version: "26.12.1 WHQL", releaseDate: "2026-12-16", fileSize: "", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "حزمة برامج وتشغيل WHQL الرسمية لبطاقات AMD Radeon المتوافقة على أنظمة Windows 10 64-bit وWindows 11.",
      compatibilityEn: "Official WHQL driver and software suite for supported AMD Radeon GPUs on Windows 10 64-bit and Windows 11.",
      officialUrl: "https://www.amd.com/en/support/download/drivers.html",
      tags: ["AMD", "Radeon", "Adrenalin", "26.12.1", "WHQL", "Windows 11", "Windows 10", "GPU"],
      notes: "إصدار Adrenalin Edition 26.12.1 WHQL مع ملاحظات إصدار محدثة في 16 ديسمبر 2026. لا تخلط مع حزم البطاقات المدمجة القديمة.",
      notesEn: "AMD Software: Adrenalin Edition 26.12.1 WHQL release with release notes updated December 16, 2026. Do not mix with legacy integrated GPU drivers.",
      sources: [{ title: "AMD Software: Adrenalin Edition 26.12.1 Release Notes", publisher: "AMD", url: "https://www.amd.com/en/support/download/drivers.html", usedFor: "توثيق حزمة Adrenalin Edition 26.12.1 WHQL وتاريخ تحديث الملاحظات في 16 ديسمبر 2026.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-intel-arc-graphics-latest", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "Intel Arc Graphics Driver 32.0.101.9261 WHQL", titleEn: "Intel Arc Graphics Driver 32.0.101.9261 WHQL",
      summary: "تعريف Intel Arc وIris Xe الرسمي برقم 32.0.101.9261 WHQL منشور في 11 ديسمبر 2026 لأنظمة Windows 10 64-bit وWindows 11 لبطاقات Arc ومعالجات Core.",
      summaryEn: "Official Intel Arc & Iris Xe Graphics WHQL driver 32.0.101.9261 published December 11, 2026 for Windows 10 64-bit and Windows 11 supporting Arc GPUs and Core processors.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "بطاقات رسوميات Intel Arc ومعالجات Core ذات الرسوميات المدمجة", deviceEn: "Intel Arc Graphics and Core processors with integrated graphics",
      driverName: "Intel Arc & Iris Xe Graphics Driver", driverNameEn: "Intel Arc & Iris Xe Graphics Driver", version: "32.0.101.9261 WHQL", releaseDate: "2026-12-11", fileSize: "", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "تعريف WHQL رسمي معتمد لبطاقات Intel Arc المنفصلة ورسوميات معالجات Intel Core المدعومة على Windows 10/11 x64.",
      compatibilityEn: "Official WHQL driver certified for discrete Intel Arc GPUs and supported Intel Core processor graphics on Windows 10/11 x64.",
      officialUrl: "https://www.intel.com/content/www/us/en/download/785597/intel-arc-iris-xe-graphics-windows.html",
      tags: ["Intel", "Arc", "Iris Xe", "Graphics", "32.0.101.9261", "WHQL", "Windows 11", "Windows 10", "GPU"],
      notes: "إصدار موثق برقم 32.0.101.9261 WHQL بتاريخ 11 ديسمبر 2026. يرجى التأكد من توافق المعالج أو البطاقة مع هذا الفرع.",
      notesEn: "Verified WHQL release 32.0.101.9261 dated December 11, 2026. Ensure processor or discrete GPU compatibility with this driver branch.",
      sources: [{ title: "Intel Arc & Iris Xe Graphics — Windows", publisher: "Intel Corporation", url: "https://www.intel.com/content/www/us/en/download/785597/intel-arc-iris-xe-graphics-windows.html", usedFor: "توثيق تعريف Intel Arc Graphics 32.0.101.9261 WHQL وتاريخ 11 ديسمبر 2026.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-vulkan-runtime-windows", type: "driver", category: "drivers", packageKind: "reference", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "Vulkan SDK 1.4.370.0 for Windows", titleEn: "Vulkan SDK 1.4.370.0 for Windows",
      summary: "سجل مرجعي تعليمي لحزمة Vulkan SDK 1.4.370.0 الرسمية لنظام Windows المنشورة في 15 ديسمبر 2026 من LunarG وKhronos Group لتطوير واختبار تطبيقات واجهة Vulkan.",
      summaryEn: "Official educational reference record for Vulkan SDK 1.4.370.0 for Windows published December 15, 2026 by LunarG and Khronos Group for Vulkan development and runtime integration.",
      manufacturer: "LunarG / Khronos Group", manufacturerEn: "LunarG / Khronos Group", device: "أجهزة وأنظمة Windows الداعمة لواجهة Vulkan", deviceEn: "Windows systems and GPUs supporting the Vulkan API",
      driverName: "Vulkan SDK for Windows", driverNameEn: "Vulkan SDK for Windows", version: "1.4.370.0", releaseDate: "2026-12-15", fileSize: "", fileName: "",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "حزمة أدوات وتطوير Vulkan SDK المرجعية الرسمية لأنظمة Windows 10/11 x64 لتطوير التطبيقات وتكامل واجهات Vulkan 1.4.",
      compatibilityEn: "Official reference Vulkan SDK package for Windows 10/11 x64 providing runtime components and development layers for Vulkan 1.4.",
      officialUrl: "https://vulkan.lunarg.com/sdk/home",
      tags: ["Vulkan", "SDK", "LunarG", "Khronos", "1.4.370.0", "Windows 11", "Windows 10", "Graphics API", "Reference"],
      notes: "سجل مرجعي تعليمي لحزمة Vulkan SDK 1.4.370.0 بتاريخ 15 ديسمبر 2026. حزمة أدوات مرجعية للمطورين وليست تعريفًا لبطاقة محددة.",
      notesEn: "Reference educational record for Vulkan SDK 1.4.370.0 dated December 15, 2026. Developer reference SDK, not a vendor-specific GPU driver.",
      sources: [{ title: "Vulkan SDK Downloads — LunarG", publisher: "LunarG", url: "https://vulkan.lunarg.com/sdk/home", usedFor: "توثيق إصدار Vulkan SDK 1.4.370.0 لنظام Windows وتاريخ 15 ديسمبر 2026.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-epson-universal-print-driver", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "Epson Universal Print Driver v2.122.00", titleEn: "Epson Universal Print Driver v2.122.00",
      summary: "تعريف الطباعة العام من Epson بالإصدار v2.122.00، منشور في 15 مايو 2026، يدعم لغات طابعات متعددة (PCL وESC/P-R) ومجموعة واسعة من طابعات Epson لنظم Windows وARM.",
      summaryEn: "Epson Universal Print Driver version v2.122.00, published May 15, 2026, supporting multiple printer languages (PCL and ESC/P-R) and a wide range of Epson printers on Windows and ARM.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "طابعات Epson المتوافقة مع التعريف العام", deviceEn: "Epson printers compatible with Universal Print Driver",
      driverName: "Epson Universal Print Driver", driverNameEn: "Epson Universal Print Driver", version: "2.122.00", releaseDate: "2026-05-15", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11 64-bit", "Windows 10 64-bit", "Windows 11 ARM (24H2 or later)"], architectures: ["x64", "ARM64"],
      compatibility: "يدعم أنظمة Windows 11 x64 وWindows 10 x64 وأجهزة ARM العاملة بنظام Windows 11 24H2 أو أحدث.",
      compatibilityEn: "Compatible with Windows 11 x64, Windows 10 x64, and ARM devices running Windows 11 version 24H2 or later.",
      officialUrl: "https://epson.com/Support/Printers/Single-Function-Inkjet-Printers/WorkForce-Series/Epson-WorkForce-Pro-WF-C5290/s/SPT_C11CG05201",
      tags: ["Epson", "Universal Print Driver", "v2.122.00", "PCL", "ESC/P-R", "Windows 11", "Windows 10", "ARM"],
      notes: "تعريف عام متعدد اللغات لطابعات Epson طرازات WorkForce وغيرها وفق صفحة الدعم الرسمية بتاريخ 15 مايو 2026.",
      notesEn: "Universal multi-language printer driver for Epson WorkForce and compatible models per official support page dated May 15, 2026.",
      sources: [
        { title: "Epson WorkForce Pro WF-C5290 Support", publisher: "Epson", url: "https://epson.com/Support/Printers/Single-Function-Inkjet-Printers/WorkForce-Series/Epson-WorkForce-Pro-WF-C5290/s/SPT_C11CG05201", usedFor: "توثيق إصدار Epson Universal Print Driver v2.122.00 وتاريخ 15 مايو 2026 ودعم ARM.", verifiedAt: "2027-01-01" },
        { title: "Epson Download Center", publisher: "Epson", url: "https://download-center.epson.com/download/", usedFor: "بوابة التنزيل الرسمية لتعريفات Epson.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-brother-hl-l2350dw-suite", type: "driver", category: "drivers", packageKind: "driver", packageType: "Combo Package", distributionType: "OEM", distributionChannel: "OEM",
      title: "Brother HL-L2350DW Full Driver & Software Package, version L1", titleEn: "Brother HL-L2350DW Full Driver & Software Package, version L1",
      summary: "حزمة التعريفات والبرمجيات الشاملة لطابعة Brother HL-L2350DW بالإصدار L1، منشورة في 6 أغسطس 2026 لأنظمة Windows 11 و10 وServer.",
      summaryEn: "Comprehensive Full Driver & Software Package for Brother HL-L2350DW, version L1, published August 6, 2026 for Windows 11, 10, and Server editions.",
      manufacturer: "Brother", manufacturerEn: "Brother", device: "Brother HL-L2350DW", deviceEn: "Brother HL-L2350DW",
      driverName: "Full Driver & Software Package", driverNameEn: "Full Driver & Software Package", version: "L1", releaseDate: "2026-08-06", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "Windows Server 2025", "Windows Server 2022", "Windows Server 2019", "Windows Server 2016"], architectures: ["x64", "x86"],
      compatibility: "مخصص لطابعة Brother HL-L2350DW (32-bit و64-bit) لأنظمة Windows وأنظمة Server 2025/2022/2019/2016.",
      compatibilityEn: "Scoped to the Brother HL-L2350DW printer across 32-bit/64-bit Windows and Windows Server 2025/2022/2019/2016 editions.",
      officialUrl: "https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as&os=10086",
      tags: ["Brother", "HL-L2350DW", "Full Driver", "Combo Package", "vL1", "Windows 11", "Windows 10", "Server 2025"],
      notes: "توصي Brother مستخدمي Windows 11 بمراجعة الأسئلة الشائعة وتغيير إعدادات Windows قبل التثبيت. تم إغفال حجم الحزمة (221.76 MB).",
      notesEn: "Brother advises Windows 11 users to review its FAQ and change Windows settings before installation. Package size (221.76 MB) omitted.",
      sources: [{ title: "Brother HL-L2350DW Downloads & Updates", publisher: "Brother Industries", url: "https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as&os=10086", usedFor: "توثيق حزمة Full Driver & Software Package للإصدار L1 بتاريخ 6 أغسطس 2026 وأنظمة التشغيل المدعومة.", verifiedAt: "2027-01-01" }],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-canon-canoscan-lide400", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "OEM", distributionChannel: "OEM",
      title: "Canon CanoScan LiDE 400 Scanner Driver Ver.1.01 (ScanGear)", titleEn: "Canon CanoScan LiDE 400 Scanner Driver Ver.1.01 (ScanGear)",
      summary: "تعريف ماسحة Canon CanoScan LiDE 400 برقم إصدار Ver.1.01 (متوافق مع TWAIN وScanGear) لأنظمة Windows 11 و10 و8.1 و7.",
      summaryEn: "Scanner driver version Ver.1.01 for Canon CanoScan LiDE 400 (ScanGear, TWAIN-compliant) supporting Windows 11, 10, 8.1, and 7.",
      manufacturer: "Canon", manufacturerEn: "Canon", device: "Canon CanoScan LiDE 400", deviceEn: "Canon CanoScan LiDE 400",
      driverName: "ScanGear Scanner Driver", driverNameEn: "ScanGear Scanner Driver", version: "Ver.1.01", releaseDate: "", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10", "Windows 8.1", "Windows 7"], architectures: ["x64", "x86"],
      compatibility: "مخصص لماسحة CanoScan LiDE 400 المسطحة (متوافق مع TWAIN عبر ScanGear).",
      compatibilityEn: "Scoped to the CanoScan LiDE 400 flatbed scanner with TWAIN compliance via ScanGear.",
      officialUrl: "https://my.canon/en/support/0100963702",
      tags: ["Canon", "CanoScan", "LiDE 400", "ScanGear", "TWAIN", "Scanner Driver", "Ver.1.01", "OEM"],
      notes: "يتوفر أيضًا رابط رسمي لحزمة البرامج والتعريفات الكاملة (Full Driver & Software Package) برابط منفصل دون إصدار أو تاريخ محدد.",
      notesEn: "A full software and driver package is also officially hosted by Canon without an explicit version or release date.",
      sources: [
        { title: "CanoScan LiDE 400 Driver Ver.1.01 (Windows)", publisher: "Canon", url: "https://my.canon/en/support/0100963702", usedFor: "توثيق إصدار ScanGear Ver.1.01 لماسحة CanoScan LiDE 400.", verifiedAt: "2027-01-01" },
        { title: "CanoScan LiDE 400 Full Driver & Software Package", publisher: "Canon", url: "https://my.canon/en/support/0100962901", usedFor: "توثيق حزمة البرامج والتعريفات الكاملة الرسمية.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-epson-ecotank-l3250-suite", type: "driver", category: "drivers", packageKind: "driver", packageType: "Combo Package", distributionType: "OEM", distributionChannel: "OEM",
      title: "Epson EcoTank L3250 (L3251) Driver v3.80.05 & Epson Scan 2 v6.7.81.0", titleEn: "Epson EcoTank L3250 (L3251) Driver v3.80.05 & Epson Scan 2 v6.7.81.0",
      summary: "تعريف طابعة Epson EcoTank L3250/L3251 الإصدار v3.80.05 (بتاريخ 9 أكتوبر 2026) وأداة Epson Scan 2 الإصدار v6.7.81.0 (بتاريخ 14 مايو 2025) وحزمة التثبيت المجمعة (Combo Package).",
      summaryEn: "Printer driver version v3.80.05 (dated October 9, 2026) and Epson Scan 2 version v6.7.81.0 (dated May 14, 2025) with a combo package installer for Epson EcoTank L3250.",
      manufacturer: "Epson", manufacturerEn: "Epson", device: "Epson EcoTank L3250 (L3251)", deviceEn: "Epson EcoTank L3250 (L3251)",
      driverName: "Printer Driver, Epson Scan 2 & Combo Package", driverNameEn: "Printer Driver, Epson Scan 2 & Combo Package", version: "v3.80.05 / v6.7.81.0", releaseDate: "2026-10-09", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11", "Windows 10 64-bit"], architectures: ["x64"],
      compatibility: "مخصص لسلسلة طابعات Epson EcoTank L3250 / L3251 على أنظمة Windows 11 و10 x64.",
      compatibilityEn: "Scoped to the Epson EcoTank L3250 / L3251 printer series on Windows 11 and Windows 10 x64.",
      officialUrl: "https://www.epson.eu/en_EU/support/sc/epson-l3250/s/s2058",
      tags: ["Epson", "EcoTank", "L3250", "L3251", "Epson Scan 2", "v3.80.05", "Combo Package", "OEM"],
      notes: "يتوفر إصدار منفصل لأداة Epson Scan 2 v6.7.81.0 (بتاريخ 14 مايو 2025)، بالإضافة إلى حزمة تثبيت مجمعة (Drivers and Utilities Combo Package Installer) دون رقم إصدار.",
      notesEn: "Epson Scan 2 v6.7.81.0 is separately dated May 14, 2025; a combo installer package is also offered without a version string.",
      sources: [
        { title: "Epson EcoTank L3250 Support & Downloads", publisher: "Epson", url: "https://www.epson.eu/en_EU/support/sc/epson-l3250/s/s2058", usedFor: "توثيق تواريخ وأصناف طابعة L3250 وأداة Epson Scan 2 والحزمة المجمعة.", verifiedAt: "2027-01-01" },
        { title: "Epson Download Center", publisher: "Epson", url: "https://download-center.epson.com/download/", usedFor: "بوابة التنزيل الرسمية لتعريفات Epson الحية.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-canon-imageclass-mf455dw", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "OEM", distributionChannel: "OEM",
      title: "Canon imageCLASS MF455dw / MF450 series MF Drivers V7.20", titleEn: "Canon imageCLASS MF455dw / MF450 series MF Drivers V7.20",
      summary: "حزمة تعريفات MF V7.20 لسلسلة Canon imageCLASS MF455dw / MF450 لأنظمة Windows 64-bit؛ تتضمن Generic Plus UFR II وPCL6 وPS3 وFAX وScanGear V11.3 (تحتاج إلى إعادة فحص الإصدار).",
      summaryEn: "MF Drivers V7.20 for Canon imageCLASS MF455dw / MF450 series on Windows 64-bit including Generic Plus UFR II, PCL6, PS3, FAX, and ScanGear V11.3 (needs version re-check).",
      manufacturer: "Canon", manufacturerEn: "Canon", device: "Canon imageCLASS MF455dw / MF450 Series", deviceEn: "Canon imageCLASS MF455dw / MF450 Series",
      driverName: "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)", driverNameEn: "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)", version: "V7.20 (needs version re-check)", versionAr: "\u2066V7.20\u2069 (يحتاج إلى إعادة تحقق من الإصدار)", versionEs: "V7.20 (requiere nueva verificación de versión)", releaseDate: "2022-04-26", fileSize: "", fileName: "",
      operatingSystems: ["Windows 64-bit"], architectures: ["x64"],
      compatibility: "مخصص لسلسلة طابعات imageCLASS MF455dw وMF450 مع دعم لغات الطباعة UFR II، PCL6، PCL5، وAdobe PostScript 3.",
      compatibilityEn: "Scoped to the imageCLASS MF455dw and MF450 printer series supporting UFR II, PCL6, PCL5, and Adobe PostScript 3 printer languages.",
      officialUrl: "https://support.canon.ca/article/0101121901",
      tags: ["Canon", "imageCLASS", "MF455dw", "MF450", "UFR II", "PCL6", "ScanGear", "V7.20", "OEM"],
      notes: "تاريخ الإصدار المنشور في Canon Canada هو 26 أبريل 2022 (ملف MF450MFDriverV720W64.exe). لا يُعد هذا الإصدار الأحدث بالضرورة؛ ويُصنّف الحقل على أنه يحتاج إلى إعادة تحقق من الإصدار.",
      notesEn: "Listed by Canon Canada as April 26, 2022. Do not call this the latest version; described as the version listed on the linked support page with a re-check flag.",
      sources: [
        { title: "Canon Canada Article 0101121901 — MF450 MF Drivers V7.20", publisher: "Canon Canada", url: "https://support.canon.ca/article/0101121901", usedFor: "توثيق حزمة MF Drivers V7.20 وتاريخ 26 أبريل 2022 ومكوناتها.", verifiedAt: "2027-01-01" },
        { title: "Canon USA — imageCLASS MF455dw Product Support", publisher: "Canon USA", url: "https://www.usa.canon.com/support/p/imageclass-mf455dw", usedFor: "توثيق لغات الطباعة المدعومة UFR II, PCL6, PCL5 وAdobe PostScript 3.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-intel-wireless-bluetooth-latest", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11 (24.90.0)", titleEn: "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11 (24.90.0)",
      summary: "حزمة تعريف Intel Wireless Bluetooth بالإصدار 24.90.0 المنشورة في 8 ديسمبر 2026 لنظامي Windows 10 (64-bit) وWindows 11 (معتمدة لإصداري Windows 11 26H1 و26H2 على المنصات المعنية).",
      summaryEn: "Intel Wireless Bluetooth driver package version 24.90.0, released December 8, 2026 for Windows 10 64-bit and Windows 11 (validated for Windows 11 26H1 and 26H2 on relevant platforms).",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "محولات Intel Wireless Bluetooth المتوافقة", deviceEn: "Compatible Intel Wireless Bluetooth adapters",
      driverName: "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11", driverNameEn: "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11", version: "24.90.0", releaseDate: "2026-12-08", fileSize: "", fileName: "BT-24.90.0-64UWD-Win10-Win11.exe",
      operatingSystems: ["Windows 10 64-bit", "Windows 11"], architectures: ["x64"],
      compatibility: "يدعم نظامي Windows 10 64-bit وWindows 11، مع التحقق من التوافق مع Windows 11 26H1 و26H2 على المنصات المعنية. يختلف إصدار التعريف المثبت حسب المحول اللاسلكي.",
      compatibilityEn: "Supports Windows 10 64-bit and Windows 11, validated for Windows 11 26H1 and 26H2 on relevant platforms. The installed driver version varies by the wireless adapter installed.",
      officialUrl: "https://www.intel.com/content/www/us/en/download/18649/intel-wireless-bluetooth-for-windows.html",
      tags: ["Intel", "Bluetooth", "Wireless", "24.90.0", "18649", "Windows 10", "Windows 11", "26H1", "26H2"],
      notes: "معرّف التنزيل لدى Intel هو 18649، وملف التثبيت هو BT-24.90.0-64UWD-Win10-Win11.exe. يختلف إصدار التعريف الفعلي باختلاف المحول اللاسلكي المثبّت.",
      notesEn: "Intel download ID 18649, installer file BT-24.90.0-64UWD-Win10-Win11.exe. The resulting driver version varies depending on the installed wireless adapter.",
      sources: [
        { title: "Intel Wireless Bluetooth for Windows 10 and Windows 11 (Download 18649)", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/download/18649/intel-wireless-bluetooth-for-windows.html", usedFor: "توثيق إصدار 24.90.0 وتاريخ 2026-12-08 واسم الملف BT-24.90.0-64UWD-Win10-Win11.exe وتوافق Windows 11 26H1 و26H2.", verifiedAt: "2027-01-01" },
        { title: "Intel Support Article 000005489 — Wireless Bluetooth Drivers", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/support/articles/000005489/wireless.html", usedFor: "مقالة الدعم المرجعية لتعريفات Intel Wireless Bluetooth وتوضيح اختلاف إصدار التعريف حسب المحول.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-intel-ethernet-complete-pack", type: "driver", category: "drivers", packageKind: "driver", packageType: "Combo Package", distributionType: "Generic", distributionChannel: "Generic",
      title: "Intel Ethernet Adapter Complete Driver Pack (31.4)", titleEn: "Intel Ethernet Adapter Complete Driver Pack (31.4)",
      summary: "حزمة Intel Ethernet Adapter Complete Driver Pack بالإصدار 31.4 المنشورة في 18 ديسمبر 2026؛ ملف .zip واحد يضم تعريفات وبرامج شبكات Intel Ethernet للإصدارات المدعومة من Windows وLinux وFreeBSD.",
      summaryEn: "Intel Ethernet Adapter Complete Driver Pack version 31.4, released December 18, 2026; a single .zip containing Intel Ethernet network drivers and software for supported versions of Windows, Linux, and FreeBSD.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "معظم محولات Intel Ethernet", deviceEn: "Most Intel Ethernet adapters",
      driverName: "Intel Ethernet Adapter Complete Driver Pack", driverNameEn: "Intel Ethernet Adapter Complete Driver Pack", version: "31.4", releaseDate: "2026-12-18", fileSize: "", fileName: "",
      operatingSystems: ["Windows", "Linux", "FreeBSD"], architectures: ["حسب المنتج"], architecturesEn: ["Varies by product"],
      compatibility: "تتضمن ملف .zip واحدًا يضم تعريفات وبرامج Intel Ethernet للإصدارات المدعومة من Windows وLinux وFreeBSD لمعظم محولات Intel Ethernet.",
      compatibilityEn: "Provided as a single .zip package containing Intel Ethernet network drivers and software for supported versions of Windows, Linux, and FreeBSD for most Intel Ethernet adapters.",
      officialUrl: "https://www.intel.com/content/www/us/en/download/15084/intel-ethernet-adapter-complete-driver-pack.html",
      tags: ["Intel", "Ethernet", "Complete Driver Pack", "31.4", "15084", "Combo Package", "Windows", "Linux", "FreeBSD"],
      notes: "معرّف التنزيل لدى Intel هو 15084. تم إغفال حجم الملف وقائمة الإصدارات الفرعية لأنظمة التشغيل التزامًا بالحقائق الموثقة فقط.",
      notesEn: "Intel download ID 15084. File size and specific OS sub-version lists are omitted to keep strictly to verified facts.",
      sources: [
        { title: "Intel Ethernet Adapter Complete Driver Pack (Download 15084)", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/download/15084/intel-ethernet-adapter-complete-driver-pack.html", usedFor: "توثيق إصدار 31.4 وتاريخ 2026-12-18 ومحتوى الحزمة المجمعة (.zip) لـ Windows وLinux وFreeBSD.", verifiedAt: "2027-01-01" },
        { title: "Intel Support Article 000057110 — Ethernet Products", publisher: "Intel", url: "https://www.intel.com/content/www/us/en/support/articles/000057110/ethernet-products.html", usedFor: "مقالة الدعم المرجعية لحزمة تعريفات Intel Ethernet الكاملة.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-intel-killer-performance-suite", type: "driver", category: "drivers", packageKind: "driver", packageType: "Combo Package", distributionType: "Generic", distributionChannel: "Generic",
      title: "Intel Killer Performance Suite (50.26.1103.2762)", titleEn: "Intel Killer Performance Suite (50.26.1103.2762)",
      summary: "حزمة Intel Killer Performance Suite بالإصدار 50.26.1103.2762 المنشورة في 8 ديسمبر 2026 لنظام Windows 11 فقط؛ تثبّت تعريفات Wi-Fi وKiller Ethernet وبرامج Killer لمنتجات Intel Killer.",
      summaryEn: "Intel Killer Performance Suite version 50.26.1103.2762, released December 8, 2026 for Windows 11 only; installs Wi-Fi drivers, Killer Ethernet drivers, and Killer software for Intel Killer products.",
      manufacturer: "Intel", manufacturerEn: "Intel", device: "منتجات Intel Killer (مثل Killer Wi-Fi 7 BE1730x وKiller Wi-Fi 6E AX1675 PCIe Card)", deviceEn: "Intel Killer products (e.g., Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card)",
      driverName: "Intel Killer Performance Suite", driverNameEn: "Intel Killer Performance Suite", version: "50.26.1103.2762", releaseDate: "2026-12-08", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["حسب المنتج"], architecturesEn: ["Varies by product"],
      compatibility: "مخصصة لنظام Windows 11 فقط، مع دعم Windows 11 26H1 و26H2 اعتبارًا من هذه الحزمة. تشمل أمثلة المنتجات المدعومة Killer Wi-Fi 7 BE1730x وKiller Wi-Fi 6E AX1675 PCIe Card.",
      compatibilityEn: "Windows 11 only, with Windows 11 26H1 and 26H2 supported from this package onward. Example Intel Killer products include Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card.",
      officialUrl: "https://intel.com/content/www/us/en/download/19779/intel-killer-performance-suite.html",
      tags: ["Intel", "Killer", "Performance Suite", "Wi-Fi 7", "Wi-Fi 6E", "Ethernet", "50.26.1103.2762", "19779", "Windows 11", "26H1", "26H2", "Combo Package"],
      notes: "معرّف التنزيل لدى Intel هو 19779. هذه الحزمة لنظام Windows 11 فقط؛ تم إغفال حجم الملف ومعرفات العتاد.",
      notesEn: "Intel download ID 19779. This package targets Windows 11 only; file size and hardware IDs are omitted.",
      sources: [
        { title: "Intel Killer Performance Suite (Download 19779)", publisher: "Intel", url: "https://intel.com/content/www/us/en/download/19779/intel-killer-performance-suite.html", usedFor: "توثيق إصدار 50.26.1103.2762 وتاريخ 2026-12-08 ودعم Windows 11 (بما في ذلك 26H1 و26H2) ومكونات Wi-Fi وKiller Ethernet.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    },
    {
      id: "driver-realtek-pcie-gbe-ethernet", type: "driver", category: "drivers", packageKind: "driver", packageType: "Driver", distributionType: "Generic", distributionChannel: "Generic",
      title: "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controller Software (11.034.50)", titleEn: "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controller Software (11.034.50)",
      summary: "برنامج التثبيت التلقائي لنظام Windows 11 (NetAdapterCx) لتعريفات Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G بالإصدار 11.034.50 والمحدّث في 23 ديسمبر 2026.",
      summaryEn: "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controller Software for Windows; Win11 Auto Installation Program (NetAdapterCx) version 11.034.50, updated December 23, 2026.",
      manufacturer: "Realtek", manufacturerEn: "Realtek", device: "متحكمات عائلة Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G", deviceEn: "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controllers",
      driverName: "Win11 Auto Installation Program (NetAdapterCx)", driverNameEn: "Win11 Auto Installation Program (NetAdapterCx)", version: "11.034.50", releaseDate: "2026-12-23", fileSize: "", fileName: "",
      operatingSystems: ["Windows 11"], architectures: ["حسب المنتج"], architecturesEn: ["Varies by product"],
      compatibility: "مخصص لنظام Windows 11 عبر برنامج التثبيت التلقائي NetAdapterCx لعائلة متحكمات Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G.",
      compatibilityEn: "Targets Windows 11 via the NetAdapterCx Auto Installation Program for the Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G controller family.",
      officialUrl: "https://www.realtek.com/Download/List?cate_id=584",
      tags: ["Realtek", "PCIe", "FE", "GbE", "2.5GbE", "5G", "10G", "Ethernet", "NetAdapterCx", "11.034.50", "Windows 11"],
      notes: "تُدرج Realtek أيضًا الإصدار 11.034.20 بوصف «Not Support Power Saving» في التاريخ نفسه (23 ديسمبر 2026). تم إغفال طرازات الشرائح الفردية وحجم الملف التزامًا بالحقائق الموثقة فقط.",
      notesEn: "Realtek also lists version 11.034.20 (\"Not Support Power Saving\") on the same date (2026-12-23). Individual chip models and file size are omitted to keep strictly to verified facts.",
      sources: [
        { title: "Realtek PCIe Network Interface Controllers Download List", publisher: "Realtek", url: "https://www.realtek.com/Download/List?cate_id=584", usedFor: "توثيق إصدار 11.034.50 (NetAdapterCx) لنظام Windows 11 وتاريخ التحديث 2026-12-23 وإصدار 11.034.20.", verifiedAt: "2027-01-01" }
      ],
      lastVerified: "2027-01-01", status: "versioned",
      detailTemplate: "driver-package-detail", historyType: "update"
    }
  ],
  operatingSystems: [
    {
      id: "windows-11-26h2", type: "os", category: "operating-systems", family: "Windows", familyEn: "Windows", title: "Windows 11", titleEn: "Windows 11",
      version: "26H2", build: "26300.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26300.10253 (KB5143899 — out-of-band update 2026-12-11)", latestUpdate: "KB5143899 — تحديث تراكمي خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", channel: "إصدار عام", channelEn: "General Availability",
      releaseDate: "2026-09-29", architecture: ["x64", "ARM64"], supportUntil: "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09", supportUntilEn: "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09",
      summary: "إصدار Windows 11 26H2 وفق جدول إصدارات Microsoft؛ تختلف تواريخ انتهاء الدعم حسب نسخة Windows.",
      summaryEn: "Windows 11 version 26H2 as listed by Microsoft; end-of-support dates vary by Windows edition.",
      requirements: "راجع متطلبات Windows 11 وفحص توافق الجهاز قبل الترقية. تحديثات الميزات قد لا تُعرض لكل جهاز في الوقت نفسه.",
      requirementsEn: "Check Windows 11 system requirements and device eligibility before upgrading. Feature updates may not be offered to every device at the same time.",
      officialUrl: "https://www.microsoft.com/software-download/windows11", infoUrl: "https://learn.microsoft.com/ar-sa/windows/release-health/windows11-release-information",
      tags: ["Windows", "Windows 11", "26H2", "Microsoft", "Build 26300", "ويندوز 11"],
      notes: "تذكر Microsoft أن 26H2 يتلقى التحديث KB5143899 بالبناء 26300.10253 في 11 ديسمبر 2026. توثق صفحة الدعم الحالية مشكلة Autodesk Desktop Connector ضمن شروط ونطاق محددين؛ راجع ملاحظة الشركة قبل التحديث.",
      notesEn: "Microsoft lists KB5143899 build 26300.10253 for 26H2 on December 11, 2026. The current support article lists a narrowly scoped Autodesk Desktop Connector issue; review the vendor note before updating.",
      sources: [{ title: "Windows 11 release information", publisher: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information", usedFor: "نسخ Windows 11 وتواريخ الإتاحة والبناء ودورات الدعم وملاحظة 26H1.", verifiedAt: "2026-12-16" }, { title: "Download Windows 11", publisher: "Microsoft", url: "https://www.microsoft.com/software-download/windows11", usedFor: "صفحة التنزيل والترقية الرسمية.", verifiedAt: "2026-12-16" }, { title: "KB5143899 — Windows 11 26H2/25H2 out-of-band update", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", usedFor: "تأكيد بناء 26H2 26300.10253 وبناء 25H2 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني؛ وحالة المشكلات المعروفة كما تظهر في صفحة الدعم الحالية وقت التحقق.", verifiedAt: "2026-12-16" }],
      lastVerified: "2026-12-16", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "windows-11-25h2", type: "os", category: "operating-systems", family: "Windows", familyEn: "Windows", title: "Windows 11", titleEn: "Windows 11",
      version: "25H2", build: "26200.10253 (KB5143899 — تحديث خارج النطاق 2026-12-11)", buildEn: "26200.10253 (KB5143899 — out-of-band update 2026-12-11)", latestUpdate: "KB5143899 — تحديث تراكمي خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", channel: "إصدار عام", channelEn: "General Availability",
      releaseDate: "2025-09-30", architecture: ["x64", "ARM64"], supportUntil: "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10", supportUntilEn: "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10",
      summary: "إصدار Windows 11 واسع الاستخدام ضمن قناة التوفر العام؛ تعرض Microsoft بناءه وتواريخ انتهاء دعمه بحسب النسخة.",
      summaryEn: "A broadly available Windows 11 release; Microsoft lists its current build and edition-specific end-of-support dates.",
      requirements: "تحقق من أهلية جهازك وتحديثاته من Windows Update، ولا تستخدم وسيط تثبيت إلا بعد مطابقة الإصدار والمعمارية.",
      requirementsEn: "Check device eligibility and updates through Windows Update. Match the edition and architecture before using installation media.",
      officialUrl: "https://www.microsoft.com/software-download/windows11", infoUrl: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
      tags: ["Windows", "Windows 11", "25H2", "Microsoft", "Build 26200", "ويندوز 11"],
      notes: "تسرد Microsoft إصدار 25H2 بتاريخ إتاحة 30 سبتمبر 2025، وتحديث KB5143899 الذي يرفع البناء إلى 26200.10253 في 11 ديسمبر 2026. وتعرض صفحة الدعم الحالية مشكلة Autodesk Desktop Connector ضمن نطاق محدد. تختلف نهاية الدعم بين Home/Pro وEnterprise/Education.",
      notesEn: "Microsoft lists 25H2 availability on September 30, 2025, and KB5143899 updates the build to 26200.10253 on December 11, 2026. The current support article lists a scoped Autodesk Desktop Connector issue. End of support differs between Home/Pro and Enterprise/Education.",
      sources: [{ title: "Windows 11 release information", publisher: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information", usedFor: "تاريخ الإتاحة والبناء الحالي وتواريخ انتهاء الدعم لنسخة 25H2.", verifiedAt: "2026-12-16" }, { title: "Download Windows 11", publisher: "Microsoft", url: "https://www.microsoft.com/software-download/windows11", usedFor: "صفحة التنزيل والترقية الرسمية.", verifiedAt: "2026-12-16" }, { title: "KB5143899 — Windows 11 26H2/25H2 out-of-band update", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update", usedFor: "تأكيد بناء 26H2 26300.10253 وبناء 25H2 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني؛ وحالة المشكلات المعروفة كما تظهر في صفحة الدعم الحالية وقت التحقق.", verifiedAt: "2026-12-16" }],
      lastVerified: "2026-12-16", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "windows-11-26h1", type: "os", category: "operating-systems", family: "Windows", familyEn: "Windows", title: "Windows 11", titleEn: "Windows 11",
      version: "26H1", build: "28000.3784 (KB5143901 — تحديث خارج النطاق 2026-12-11)", buildEn: "28000.3784 (KB5143901 — out-of-band update 2026-12-11)", latestUpdate: "KB5143901 — تحديث خارج النطاق غير أمني (11 ديسمبر 2026)", latestUpdateEn: "KB5143901 — non-security out-of-band update (December 11, 2026)", latestUpdateUrl: "https://support.microsoft.com/ar-sa/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update", channel: "إصدار مخصص لأجهزة جديدة", channelEn: "Scoped release for new devices",
      releaseDate: "2026-02-10", architecture: ["x64", "ARM64"], supportUntil: "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)", supportUntilEn: "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)",
      summary: "إصدار Windows 11 مخصص لفئة من الأجهزة الجديدة؛ لا يُعامل كتحديث موضعي اعتيادي من 24H2 أو 25H2 للأجهزة الحالية.",
      summaryEn: "A Windows 11 release scoped to a class of new devices; it is not treated as a regular in-place update from 24H2 or 25H2 on existing devices.",
      requirements: "تحقق من أن جهازك ضمن الأجهزة المؤهلة لهذا الإصدار. لا تحاول استخدام صورة تثبيت أو حزمة مخصصة لجهاز آخر.",
      requirementsEn: "Confirm that your device is eligible for this release. Do not use installation media or a package intended for another device.",
      officialUrl: "https://www.microsoft.com/software-download/windows11", infoUrl: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
      tags: ["Windows", "Windows 11", "26H1", "Microsoft", "Build 28000", "ARM64", "ويندوز 11"],
      notes: "آخر لقطة موثقة: البناء 28000.3784 مع KB5143901 خارج النطاق بتاريخ 11 ديسمبر 2026. توضح Microsoft أن 26H1 مخصص لأجهزة جديدة ولا يُعرض كتحديث موضعي من 24H2 أو 25H2 على الأجهزة الموجودة؛ تحقق من أهلية الطراز قبل الترقية.",
      notesEn: "Latest verified snapshot: build 28000.3784 with out-of-band KB5143901 dated December 11, 2026. Microsoft scopes 26H1 to new devices and does not offer it as an in-place feature update from 24H2 or 25H2 on existing devices; check model eligibility before upgrading.",
      sources: [{ title: "Windows 11 release information", publisher: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information", usedFor: "تاريخ الإتاحة وآخر بناء منشور وتواريخ انتهاء الدعم وملاحظة أهلية 26H1؛ تمت مراجعة اللقطة في 16 ديسمبر 2026.", verifiedAt: "2026-12-16" }, { title: "Download Windows 11", publisher: "Microsoft", url: "https://www.microsoft.com/software-download/windows11", usedFor: "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.", verifiedAt: "2026-12-16" }, { title: "KB5143901 — Windows 11 26H1 out-of-band update", publisher: "Microsoft Support", url: "https://support.microsoft.com/ar-sa/servicing/os/windows-11/2026/12/kb5143901-windows-11-26h1-update", usedFor: "تأكيد البناء 28000.3784 وتاريخ التحديث 11 ديسمبر 2026 وتصنيفه كتحديث خارج النطاق غير أمني.", verifiedAt: "2026-12-16" }],
      lastVerified: "2026-12-16", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "ubuntu-26-10", type: "os", category: "operating-systems", family: "Linux", familyEn: "Linux", title: "Ubuntu", titleEn: "Ubuntu",
      version: "26.10 — Stonking Stingray", build: "26.10", buildEn: "26.10", channel: "إصدار مرحلي", channelEn: "Interim release",
      releaseDate: "2026-10-15", architecture: ["Intel/AMD 64-bit", "ARM64"], supportUntil: "يوليو 2027", supportUntilEn: "July 2027",
      summary: "إصدار Ubuntu مرحلي يركز على الميزات الحديثة، بدورة دعم أقصر من إصدارات LTS.",
      summaryEn: "An interim Ubuntu release focused on newer capabilities, with a shorter support window than LTS releases.",
      requirements: "تختلف المتطلبات حسب الواجهة والحزم. صفحة التنزيل الرسمية تعرض خيارات الصور والمعماريات المتاحة.",
      requirementsEn: "Requirements vary by desktop environment and packages. The official download page lists available images and architectures.",
      officialUrl: "https://ubuntu.com/download/desktop", infoUrl: "https://wiki.ubuntu.com/Releases",
      tags: ["Ubuntu", "Linux", "26.10", "Stonking Stingray", "لينكس"],
      notes: "الإصدارات المرحلية تحصل على تسعة أشهر من التحديثات وفق دورة Ubuntu؛ وهي ليست LTS.",
      notesEn: "Interim releases receive nine months of updates under Ubuntu's release cycle; this is not an LTS release.",
      sources: [{ title: "Ubuntu releases", publisher: "Ubuntu Wiki", url: "https://wiki.ubuntu.com/Releases", usedFor: "اسم الإصدار وتاريخ إطلاقه ونهاية الدعم القياسي.", verifiedAt: "2026-12-14" }, { title: "Ubuntu release cycle", publisher: "Canonical", url: "https://ubuntu.com/about/release-cycle", usedFor: "مدة دعم الإصدارات المرحلية ودورة النشر.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "ubuntu-26-04-1-lts", type: "os", category: "operating-systems", family: "Linux", familyEn: "Linux", title: "Ubuntu LTS", titleEn: "Ubuntu LTS",
      version: "26.04.1 LTS — Resolute Raccoon", build: "26.04.1", buildEn: "26.04.1", channel: "دعم طويل الأمد", channelEn: "Long-term support (LTS)",
      releaseDate: "2026-08-27", architecture: ["Intel/AMD 64-bit", "ARM64"], supportUntil: "مايو 2031 (الدعم القياسي)", supportUntilEn: "May 2031 (standard support)",
      summary: "تحديث نقطة من إصدار Ubuntu 26.04 LTS، مع فترة دعم قياسية أطول من الإصدارات المرحلية.",
      summaryEn: "A point release of Ubuntu 26.04 LTS, with a longer standard support period than interim releases.",
      requirements: "تذكر صفحة التنزيل متطلبات مقترحة تشمل معالجًا ثنائي النواة بسرعة 2GHz وذاكرة 6GB ومساحة 25GB.",
      requirementsEn: "The download page lists suggested requirements including a 2GHz dual-core CPU, 6GB RAM and 25GB storage.",
      officialUrl: "https://ubuntu.com/download/desktop", infoUrl: "https://wiki.ubuntu.com/Releases",
      tags: ["Ubuntu", "Linux", "LTS", "26.04", "26.04.1", "Resolute Raccoon", "لينكس"],
      notes: "صفحة Ubuntu تعرض 26.04.1 LTS باعتباره أحدث إصدار LTS في تاريخ التحقق. توفر Ubuntu Pro مدد تغطية إضافية وفق الشروط الرسمية.",
      notesEn: "Ubuntu's download page lists 26.04.1 LTS as the latest LTS at verification time. Ubuntu Pro may extend coverage under its official terms.",
      sources: [{ title: "Download Ubuntu Desktop", publisher: "Ubuntu", url: "https://ubuntu.com/download/desktop", usedFor: "الإصدار LTS المتاح والمعماريات ومتطلبات النظام المقترحة.", verifiedAt: "2026-12-14" }, { title: "Ubuntu releases", publisher: "Ubuntu Wiki", url: "https://wiki.ubuntu.com/Releases", usedFor: "تاريخ إصدار Ubuntu 26.04.1 LTS ونهاية الدعم القياسي في مايو 2031.", verifiedAt: "2026-12-14" }, { title: "Ubuntu release cycle", publisher: "Canonical", url: "https://ubuntu.com/about/release-cycle", usedFor: "فترات الدعم القياسي لإصدارات LTS والمرحلية.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "macos-27-golden-gate", type: "os", category: "operating-systems", family: "macOS", familyEn: "macOS", title: "macOS", titleEn: "macOS",
      version: "27.2.1 — Golden Gate", build: "27.2.1", buildEn: "27.2.1", channel: "إصدار macOS", channelEn: "macOS release",
      releaseDate: "2026-11-09", architecture: ["Apple Silicon"], supportUntil: "تحقق حسب طراز Mac", supportUntilEn: "Check by Mac model",
      summary: "لقطة تاريخية لإصدار macOS Golden Gate 27.2.1 بتاريخ 9 نوفمبر 2026؛ حل محله الإصدار 27.3 المنشور في 14 ديسمبر 2026. يتطلب التوافق جهاز Mac بشريحة Apple silicon.",
      summaryEn: "Historical snapshot of macOS Golden Gate 27.2.1 released on November 9, 2026; it was superseded by version 27.3 on December 14, 2026. Compatibility requires an Apple silicon Mac.",
      requirements: "يتطلب macOS 27 جهاز Mac مزودًا بشريحة Apple silicon. افتح تحديث البرامج من إعدادات النظام، وتأكد من طراز جهازك، وخذ نسخة احتياطية قبل الترقية.",
      requirementsEn: "macOS 27 requires a Mac with Apple silicon. Open Software Update in System Settings, confirm your model and back up before upgrading.",
      officialUrl: "https://support.apple.com/ar-qa/127455", infoUrl: "https://support.apple.com/en-ae/149718",
      tags: ["Apple", "macOS", "Golden Gate", "27.2.1", "Apple Silicon", "Mac", "ماك"],
      notes: "إصدار تاريخي سابق من macOS 27. نشرت Apple الإصدار 27.3 بتاريخ 14 ديسمبر 2026؛ راجع سجل الإصدار الأحدث قبل الترقية. تظل أهلية التحديث مرتبطة بطراز Mac وبما تعرضه Software Update.",
      notesEn: "A previous historical macOS 27 snapshot. Apple released version 27.3 on December 14, 2026; consult the newer release record. Update eligibility remains model-specific and is determined by Software Update.",
      sources: [{ title: "About the security content of macOS Golden Gate 27.2.1", publisher: "Apple Support", url: "https://support.apple.com/en-ae/149718", usedFor: "رقم الإصدار 27.2.1 وتاريخ الإصدار 9 نوفمبر 2026.", verifiedAt: "2026-12-14" }, { title: "How to upgrade to macOS 27 Golden Gate", publisher: "Apple Support", url: "https://support.apple.com/ar-qa/127455", usedFor: "متطلب Apple silicon وخطوات تحديث macOS 27 من Software Update.", verifiedAt: "2026-12-14" }, { title: "macOS 27 Golden Gate is compatible with these computers", publisher: "Apple Support", url: "https://support.apple.com/en-us/127255", usedFor: "قائمة أجهزة Mac المتوافقة مع macOS 27.", verifiedAt: "2026-12-14" }],
      lastVerified: "2026-12-14", status: "historical-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    },
    {
      id: "os-macos-latest", type: "os", category: "operating-systems", family: "macOS", familyEn: "macOS", title: "macOS 27 Golden Gate", titleEn: "macOS 27 Golden Gate",
      version: "27.3.1 (as of 2026-12-31)", versionAr: "\u206627.3.1\u2069 (اعتبارًا من \u20662026-12-31\u2069)", versionEs: "27.3.1 (a fecha de 2026-12-31)", build: "غير محدد في بيانات التحقق — 27.3.1", buildEn: "Not specified in verified data — 27.3.1", channel: "إصدار macOS الحالي", channelEn: "Current macOS release",
      releaseDate: "2026-12-21", architecture: ["Apple Silicon"], supportUntil: "تحقق حسب طراز Mac عبر نشرة Apple للأمان", supportUntilEn: "Check by Mac model via Apple security releases",
      summary: "أحدث إصدار من macOS 27 Golden Gate (أُطلق في 14 سبتمبر 2026 ووصل إلى الإصدار 27.3.1 مع إصلاحات أمنية في 21 ديسمبر 2026، حتى 2026-12-31). يدعم أجهزة Mac بشرائح Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini؛ والإصدار الرئيسي السابق macOS Tahoe 26 عند 26.7.5.",
      summaryEn: "Current macOS 27 Golden Gate release (released September 14, 2026; latest version 27.3.1 with security fixes listed December 21, 2026, as of 2026-12-31). Supports Apple silicon Macs including MacBook Neo (2026), MacBook Air, MacBook Pro, iMac, and Mac mini; previous major release macOS Tahoe 26 is at 26.7.5.",
      requirements: "يدعم أجهزة Mac المزوّدة بشرائح Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini المدعومة.",
      requirementsEn: "Supports Apple silicon Macs including MacBook Neo (2026), MacBook Air, MacBook Pro, iMac, and Mac mini.",
      officialUrl: "https://support.apple.com/en-us/109033", infoUrl: "https://support.apple.com/en-us/100100",
      tags: ["Apple", "macOS", "macOS 27", "Golden Gate", "27.3.1", "macOS Tahoe 26", "26.7.5", "MacBook Neo", "Apple Silicon"],
      notes: "حتى 2026-12-31: أُطلق macOS 27 Golden Gate بتاريخ 14 سبتمبر 2026، وأُدرج أحدث إصدار 27.3.1 (إصلاحات أمنية) بتاريخ 21 ديسمبر 2026. الإصدار الرئيسي السابق هو macOS Tahoe 26 عند 26.7.5. راجع صفحات Apple الرسمية لأهلية الطراز.",
      notesEn: "As of 2026-12-31: macOS 27 Golden Gate was released September 14, 2026, with latest version 27.3.1 (security fixes) listed December 21, 2026. Previous major release macOS Tahoe 26 is at 26.7.5. Consult official Apple support pages for model compatibility.",
      sources: [
        { title: "macOS versions and compatibility", publisher: "Apple Support", url: "https://support.apple.com/en-us/109033", usedFor: "قائمة إصدارات macOS وتوافق أجهزة Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini.", verifiedAt: "2026-12-31" },
        { title: "Apple security releases", publisher: "Apple Support", url: "https://support.apple.com/en-us/100100", usedFor: "توثيق macOS 27 Golden Gate (2026-09-14) وآخر إصدار 27.3.1 (2026-12-21) وmacOS Tahoe 26 (26.7.5).", verifiedAt: "2026-12-31" }
      ],
      lastVerified: "2026-12-31", status: "current-snapshot",
      detailTemplate: "os-release-detail", historyType: "release"
    }
  ],
  compatibility: [
    { id: "compat-epson-l3250-win11-x64", driverId: "epson-l3250-printer-driver-38005", osId: null, osScope: "Windows 11 x64 — رقم إصدار الميزات غير محدد في صفحة المورد", osScopeEn: "Windows 11 x64 — feature release not specified by vendor", device: "Epson EcoTank L3250", operatingSystem: "Windows 11 x64 (الإصدار الفرعي غير محدد)", operatingSystemEn: "Windows 11 x64 (minor version not specified)", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://download-center.epson.com/softwares/?device_id=L3250+Series&os=WIN1164&region=GB", verifiedAt: "2026-12-14" },
    { id: "compat-epson-l3250-combo-win11", driverId: "epson-l3250-combo-installer-5", osId: null, osScope: "Windows 11 x64 — رقم إصدار الميزات غير محدد في صفحة المورد", osScopeEn: "Windows 11 x64 — feature release not specified by vendor", device: "Epson EcoTank L3250", operatingSystem: "Windows 11 x64 (الإصدار الفرعي غير محدد)", operatingSystemEn: "Windows 11 x64 (minor version not specified)", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://download-center.epson.com/download/?device_id=L3250+Series&module_id=8e47ef50-0a70-4ab2-bee3-53c143513f85%3A5.0&os=WIN1164&region=GB", verifiedAt: "2026-12-14" },
    { id: "compat-hp-4103fdw-win11", driverId: "hp-laserjet-4103fdw-driver-selector", osId: null, osScope: "Windows 11 — إصدار النظام والمعمارية يحددهما محدد HP وقت الاختيار", osScopeEn: "Windows 11 — OS release and architecture are determined by HP selector", device: "HP LaserJet Pro MFP 4103fdw", operatingSystem: "Windows 11 (يتطلب اختيار الإصدار)", operatingSystemEn: "Windows 11 (version selection required)", architecture: "تُحدد حسب الحزمة", architectureEn: "Determined by package", status: "os-selector", sourceUrl: "https://support.hp.com/emea_middle_east-ar/drivers/hp-laserjet-pro-mfp-4101-4104dw-fdn-fdw-printer-series/model/38348000", verifiedAt: "2026-12-14" },
    { id: "compat-amd-9600x-win11-x64", driverId: "amd-ryzen-5-9600x-adrenalin-26-11-2", osId: null, osScope: "Windows 11 64-bit — دون تحديد إصدار ميزات محدد", osScopeEn: "Windows 11 64-bit — no specific feature release stated", device: "AMD Ryzen 5 9600X — Radeon Graphics", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", verifiedAt: "2026-12-14" },
    { id: "compat-amd-9600x-win10-x64", driverId: "amd-ryzen-5-9600x-adrenalin-26-11-2", osId: null, osScope: "Windows 10 64-bit — دون تحديد إصدار محدد", osScopeEn: "Windows 10 64-bit — no specific release stated", device: "AMD Ryzen 5 9600X — Radeon Graphics", operatingSystem: "Windows 10 64-bit", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-5-9600x.html", verifiedAt: "2026-12-14" },
    { id: "compat-samsung-990-pro-win11-win10", driverId: "samsung-990-pro-nvme-firmware-selector", osId: null, osScope: "Windows 10/11 — يُتحقق من التوافق والإصدار داخل أداة Samsung Magician", osScopeEn: "Windows 10/11 — compatibility and firmware release are verified inside Samsung Magician", device: "Samsung 990 PRO NVMe SSD (2TB)", operatingSystem: "Windows 11 / Windows 10", architecture: "x64", status: "os-selector", sourceUrl: "https://semiconductor.samsung.com/consumer-storage/support/tools/", verifiedAt: "2026-12-23" },
    { id: "compat-dell-xps-13-9345-win11-arm64", driverId: "dell-xps-13-9345-bios-drivers-selector", osId: null, osScope: "Windows 11 ARM64 — يتطلب مطابقة Service Tag على بوابة Dell", osScopeEn: "Windows 11 ARM64 — requires Service Tag match on Dell support portal", device: "Dell XPS 13 9345", operatingSystem: "Windows 11 ARM64", architecture: "ARM64", status: "os-selector", sourceUrl: "https://www.dell.com/support/home/en-us/product-support/product/xps-13-9345-laptop/drivers", verifiedAt: "2026-12-23" },
    { id: "compat-lenovo-x1-carbon-g12-win11-x64", driverId: "lenovo-thinkpad-x1-carbon-gen12-bios-drivers-selector", osId: null, osScope: "Windows 11 64-bit — مخصص لطرازات 21KC/21KD حسب MTM", osScopeEn: "Windows 11 64-bit — scoped to 21KC/21KD machine types by MTM", device: "Lenovo ThinkPad X1 Carbon Gen 12", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "os-selector", sourceUrl: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads", verifiedAt: "2026-12-23" },
    { id: "compat-asus-rt-ax88u-pro-firmware", driverId: "asus-rt-ax88u-pro-firmware-selector", osId: null, osScope: "ASUSWRT — Firmware مدمج خاص بطراز RT-AX88U Pro فقط", osScopeEn: "ASUSWRT — embedded firmware strictly for RT-AX88U Pro", device: "ASUS RT-AX88U Pro", operatingSystem: "ASUSWRT (Embedded Firmware)", architecture: "Embedded", status: "os-selector", sourceUrl: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u-pro/helpdesk_bios/", verifiedAt: "2026-12-23" },
    { id: "compat-intel-265k-win11-x64", driverId: "intel-core-ultra-7-265k-drivers-selector", osId: null, osScope: "Windows 11 64-bit — يُختار الإصدار من بوابة تنزيلات Intel الرسمية", osScopeEn: "Windows 11 64-bit — exact release selected via Intel official downloads", device: "Intel Core Ultra 7 265K", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "os-selector", sourceUrl: "https://www.intel.com/content/www/us/en/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/downloads.html", verifiedAt: "2026-12-23" },
    { id: "compat-amd-9800x3d-win11-x64", driverId: "amd-ryzen-7-9800x3d-drivers-selector", osId: null, osScope: "Windows 11 64-bit — يُحدد الإصدار حسب بوابة دعم AMD الرسمية", osScopeEn: "Windows 11 64-bit — release determined by official AMD support selector", device: "AMD Ryzen 7 9800X3D", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "os-selector", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-9000-series/amd-ryzen-7-9800x3d.html", verifiedAt: "2026-12-23" },
    { id: "compat-amd-rx-7900-xtx-win11-x64", driverId: "amd-radeon-rx-7900-xtx-drivers-selector", osId: null, osScope: "Windows 11 64-bit — تُختار قناة WHQL من صفحة المنتج الرسمية", osScopeEn: "Windows 11 64-bit — WHQL branch selected on the official product page", device: "AMD Radeon RX 7900 XTX", operatingSystem: "Windows 11 64-bit", architecture: "x64", status: "os-selector", sourceUrl: "https://www.amd.com/en/support/downloads/drivers.html/graphics/radeon-rx/radeon-rx-7000-series/amd-radeon-rx-7900-xtx.html", verifiedAt: "2026-12-23" },
    { id: "compat-dell-u2724de-win11-macos", driverId: "dell-ultrasharp-u2724de-driver-firmware-selector", osId: null, osScope: "Windows 11 / macOS — يعتمد Firmware وDDM على النظام ونوع الاتصال", osScopeEn: "Windows 11 / macOS — firmware and DDM depend on OS and upstream link", device: "Dell UltraSharp U2724DE", operatingSystem: "Windows 11 / macOS", architecture: "x64 / Apple Silicon", status: "os-selector", sourceUrl: "https://www.dell.com/support/home/en-us/product-support/product/u2724de-monitor/drivers", verifiedAt: "2026-12-23" },
    { id: "compat-epson-et-2850-win11-macos", driverId: "epson-ecotank-et-2850-driver-selector", osId: null, osScope: "Windows 11 / macOS — يعتمد توفر الحزمة على المنطقة وإصدار النظام", osScopeEn: "Windows 11 / macOS — package availability depends on region and OS release", device: "Epson EcoTank ET-2850", operatingSystem: "Windows 11 / macOS", architecture: "x64 / ARM64 / Apple Silicon", status: "os-selector", sourceUrl: "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850/s/SPT_C11CJ63202", verifiedAt: "2026-12-23" },
    { id: "compat-brother-hl-l2460dw-win11-macos", driverId: "brother-hl-l2460dw-driver-selector", osId: null, osScope: "Windows 11 / macOS — تُعرض الحزمة بعد اختيار النظام في بوابة Brother", osScopeEn: "Windows 11 / macOS — package shown after OS selection on Brother portal", device: "Brother HL-L2460DW", operatingSystem: "Windows 11 / macOS", architecture: "x64 / Apple Silicon", status: "os-selector", sourceUrl: "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2460dw_us_as", verifiedAt: "2026-12-23" },
    { id: "compat-dell-xps-15-9530-win11-x64", driverId: "dell-xps-15-9530-bios-1-33-0", osId: "windows-11-26h2", osScope: "Windows 11 64-bit — تحديث System BIOS 1.33.0 وتعريفات OEM الرسمية لطراز XPS 15 9530", osScopeEn: "Windows 11 64-bit — System BIOS 1.33.0 and certified OEM drivers for XPS 15 9530", device: "Dell XPS 15 (9530)", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.dell.com/support/home/en-us/product-support/product/xps-15-9530-laptop/drivers", verifiedAt: "2026-12-28" },
    { id: "compat-lenovo-x1-carbon-g12-win11-bios", driverId: "lenovo-thinkpad-x1-carbon-gen12-bios-1-53", osId: "windows-11-26h2", osScope: "Windows 11 64-bit — أداة UEFI BIOS 1.53 (N3YET88W) لطرازات ThinkPad X1 Carbon Gen 12", osScopeEn: "Windows 11 64-bit — UEFI BIOS 1.53 (N3YET88W) utility for ThinkPad X1 Carbon Gen 12", device: "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://pcsupport.lenovo.com/us/en/products/laptops-and-netbooks/thinkpad-x-series-laptops/thinkpad-x1-carbon-12th-gen-type-21kc-21kd/downloads", verifiedAt: "2026-12-28" },
    { id: "compat-asus-rt-ax88u-win11-firmware", driverId: "asus-rt-ax88u-firmware-388-24385", osId: "windows-11-26h2", osScope: "Windows 11 / ASUSWRT — تحديث 3.0.0.4.388_24385 وأداة الاستعادة لراوتر RT-AX88U", osScopeEn: "Windows 11 / ASUSWRT — firmware 3.0.0.4.388_24385 and recovery tool for RT-AX88U", device: "ASUS RT-AX88U", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.asus.com/networking-iot-servers/wifi-routers/asus-gaming-routers/rt-ax88u/helpdesk_bios/", verifiedAt: "2026-12-28" },
    { id: "compat-nvidia-rtx-4080-win11-x64", driverId: "nvidia-rtx-4080-game-ready-62147", osId: "windows-11-26h2", osScope: "Windows 11 64-bit — تعريف GeForce Game Ready 621.47 WHQL لبطاقة RTX 4080", osScopeEn: "Windows 11 64-bit — GeForce Game Ready 621.47 WHQL support for RTX 4080", device: "NVIDIA GeForce RTX 4080", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://www.nvidia.com/Download/index.aspx", verifiedAt: "2026-12-28" },
    { id: "compat-brother-hl-l2350dw-win11-x64", driverId: "brother-hl-l2350dw-full-driver-l1", osId: "windows-11-26h2", osScope: "Windows 11 64-bit — حزمة Full Driver & Software L1 لطابعة HL-L2350DW", osScopeEn: "Windows 11 64-bit — Full Driver & Software Package L1 for HL-L2350DW", device: "Brother HL-L2350DW", operatingSystem: "Windows 11", architecture: "x64", status: "listed-by-vendor", sourceUrl: "https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as&os=10013", verifiedAt: "2026-12-28" }
  ]
};
(() => {
  const applyEs = (items, map) => {
    for (const item of items || []) {
      const patch = map[item.id];
      if (!patch) continue;
      for (const [k, v] of Object.entries(patch)) {
        if (k === "sourcesEs" && Array.isArray(v) && Array.isArray(item.sources)) {
          item.sources.forEach((s, i) => {
            if (v[i]) s.usedForEs = v[i];
          });
        } else {
          item[k] = v;
        }
      }
    }
  };
  const P = window.FUNCTIVO_PHASE4;
  if (!P) return;

  applyEs(P.software, {
    "7zip-26-06": {
      publisherEs: "Igor Pavlov",
      licenseEs: "Código abierto — LGPL",
      architecturesEs: ["x64", "x86", "ARM64", "Linux ARM64"],
      requirementsEs: "Elige el paquete que corresponda a la arquitectura de tu sistema; el proyecto recomienda el instalador EXE para la mayoría de usuarios de Windows.",
      notesEs: "La página oficial enumera paquetes para Windows x64, x86 y ARM64, además de compilaciones por línea de comandos para Linux y macOS. Evita sitios espejo de descarga no verificados.",
      sourcesEs: ["Versión 26.06, fecha de publicación, sistemas y arquitecturas compatibles y enlaces oficiales de descarga."]
    },
    "libreoffice-26-8-3": {
      publisherEs: "The Document Foundation",
      licenseEs: "Código abierto — MPL 2.0",
      architecturesEs: ["x86-64", "ARM64", "Apple Silicon", "Intel Mac", "DEB", "RPM"],
      requirementsEs: "La página de descargas ofrece paquetes para Windows x86-64 y ARM64, macOS para Apple Silicon e Intel, y Linux en formatos DEB y RPM.",
      notesEs: "El número de versión se obtiene de la página oficial de descargas en el momento de la verificación. Usa esa página para elegir idioma, plataforma y arquitectura.",
      sourcesEs: ["Número de versión 26.8.3, paquetes por plataforma y arquitectura y licencia oficial MPL 2.0."]
    },
    "google-chrome-159": {
      publisherEs: "Google",
      licenseEs: "Uso gratuito — condiciones de Google",
      architecturesEs: ["x64", "ARM64", "Según el sistema operativo"],
      requirementsEs: "Los paquetes de instalación y actualización varían según el sistema operativo y la arquitectura. La versión 160 estaba en Early Stable para un porcentaje reducido al momento de verificar; aquí se registra la versión estable general 159.",
      notesEs: "Google anunció Chrome 159 Stable el 8 de diciembre de 2026 con despliegue progresivo. No confundas el canal Stable con Early Stable ni con Beta.",
      sourcesEs: ["Versión estable 159, fecha de anuncio, canales de lanzamiento y distinción respecto a Early Stable 160."]
    },
    "mozilla-firefox-162": {
      publisherEs: "Mozilla",
      licenseEs: "Código abierto — MPL 2.0",
      architecturesEs: ["x64", "ARM64", "Según la plataforma"],
      requirementsEs: "Selecciona el sistema operativo y el idioma en el sitio oficial de Firefox y revisa las notas de versión para ver los cambios específicos de cada plataforma.",
      notesEs: "Las notas de versión oficiales de Mozilla documentan la secuencia del canal Stable: 162.0 (2026-12-08), 162.0.1 (2026-12-15) y 162.0.2 (2026-12-21).",
      sourcesEs: [
        "Número de versión Firefox 162.0.2, disponibilidad el 21 de diciembre de 2026 y corrección de estabilidad documentada.",
        "Número de versión Firefox 162.0.1, disponibilidad el 15 de diciembre de 2026, correcciones de estabilidad y ajuste del clic central.",
        "Número de versión Firefox 162.0 y fecha de disponibilidad en el canal Release el 8 de diciembre de 2026."
      ]
    },
    "visual-studio-code-150": {
      publisherEs: "Microsoft",
      licenseEs: "Gratuito — licencia de Microsoft",
      architecturesEs: ["x64", "ARM64", "Apple Silicon", "Universal", "DEB", "RPM", "Snap"],
      requirementsEs: "Existen descargas separadas para Windows, macOS y Linux. Elige la arquitectura exacta; no utilices el paquete de otra plataforma.",
      notesEs: "La página oficial de actualizaciones indica la versión 1.150 con fecha del 9 de diciembre de 2026 y descargas para Windows, macOS y Linux.",
      sourcesEs: ["Número de versión, fecha de lanzamiento y paquetes disponibles por plataforma y arquitectura."]
    },
    "vlc-3-0-24": {
      publisherEs: "VideoLAN",
      licenseEs: "Código abierto — GPL-2.0+",
      architecturesEs: ["32 bits", "64 bits", "ARM64"],
      requirementsEs: "El portal oficial de descargas de VideoLAN ofrece paquetes para Windows (32 bits, 64 bits y ARM64), macOS, Linux y plataformas móviles.",
      notesEs: "El índice oficial de archivos de VideoLAN muestra el directorio VLC 3.0.24 y las fechas de compilación para Windows y macOS del 21 y 22 de septiembre de 2026. Vuelve a comprobar antes de descargar.",
      sourcesEs: [
        "Descripción del programa, página oficial de descarga, licencia GPL-2.0+ y plataformas compatibles.",
        "Verificación de paquetes 3.0.24 para Windows de 32 bits, 64 bits y ARM64 con fechas del 21 al 22 de septiembre de 2026.",
        "Documentación del nombre en clave Vetinari, actualización integrada de FFmpeg de 4.4 a 8.1.2, soporte de Flatpak y desarrollo continuo de VLC 4.0."
      ]
    },
    "git-2-98-0": {
      publisherEs: "Git Project / Software Freedom Conservancy",
      licenseEs: "Código abierto — GPL-2.0",
      architecturesEs: ["x64", "ARM64"],
      requirementsEs: "Hay instaladores oficiales y código fuente para Linux, macOS y Windows; utiliza el paquete correspondiente a tu sistema operativo.",
      notesEs: "El sitio oficial de Git registra la versión estable 2.98.0 con fecha del 21 de diciembre de 2026. Evita espejos de descarga no verificados.",
      sourcesEs: ["Confirmación de la versión estable 2.98.0, fecha del 21 de diciembre de 2026 y enlace oficial de descarga."]
    },
    "nodejs-26-13-0-lts": {
      publisherEs: "OpenJS Foundation",
      licenseEs: "Código abierto — MIT",
      architecturesEs: ["x64", "ARM64"],
      requirementsEs: "Prefiere compilaciones Active LTS para cargas de trabajo en producción. Los instaladores oficiales cubren Windows, macOS y Linux en x64 y ARM64.",
      notesEs: "La versión 26.13.0 marca la transición de la línea Node.js 26 (nombre en clave Lithium) al canal de soporte a largo plazo Active LTS el 28 de octubre de 2026.",
      sourcesEs: ["Documentación del paso de Node.js 26 (Lithium) a Active LTS con la versión 26.13.0 el 28 de octubre de 2026."]
    },
    "python-3-15-3": {
      publisherEs: "Python Software Foundation",
      licenseEs: "Código abierto — Licencia PSF",
      architecturesEs: ["x64", "ARM64"],
      requirementsEs: "Descarga el instalador correspondiente a tu sistema operativo y arquitectura desde python.org y mantén aislados los entornos virtuales entre versiones menores.",
      notesEs: "Versión estable de mantenimiento de la serie Python 3.15 (3.15.0 se lanzó el 9 de octubre de 2026 y 3.15.3 el 8 de diciembre de 2026).",
      sourcesEs: ["Confirmación de la versión estable Python 3.15.3 del 8 de diciembre de 2026 y lanzamiento de la serie 3.15.0."]
    },
    "blender-5-3": {
      publisherEs: "Blender Foundation",
      licenseEs: "Código abierto — GPL",
      architecturesEs: ["x64", "ARM64", "Apple Silicon"],
      requirementsEs: "El renderizado acelerado por GPU (Cycles) depende de hardware gráfico compatible y de controladores actualizados del sistema.",
      notesEs: "Al 2026-12-30: la versión estable actual es Blender 5.3 (10 de noviembre de 2026). La última versión de soporte a largo plazo es Blender 5.2.3 LTS (22 de octubre de 2026), con soporte de la serie 5.2 LTS hasta julio de 2028.",
      sourcesEs: [
        "Sitio web oficial y serie de soporte a largo plazo Blender 5.2 LTS.",
        "Confirmación de la versión estable Blender 5.3 (10 de noviembre de 2026) y Blender 5.2.3 LTS (22 de octubre de 2026)."
      ]
    },
    "gimp-3-2-8": {
      publisherEs: "GIMP Team",
      licenseEs: "Código abierto — GPL-3.0",
      architecturesEs: ["x64", "ARM64", "Apple Silicon"],
      requirementsEs: "Usa el instalador oficial de gimp.org o el repositorio verificado de paquetes de tu distribución Linux.",
      notesEs: "El sitio web oficial de GIMP registra la versión estable 3.2.8 con fecha del 2 de noviembre de 2026.",
      sourcesEs: ["Confirmación del número de versión estable 3.2.8 y fecha de lanzamiento del 2 de noviembre de 2026."]
    },
    "obs-studio-33-0": {
      publisherEs: "OBS Project",
      licenseEs: "Código abierto — GPL (GPLv2 o posterior)",
      architecturesEs: ["x64", "Apple Silicon"],
      requirementsEs: "Compatible con Windows 10 y 11 y con macOS 13.0 o posterior. En Linux se distribuye como Flatpak en Flathub, además de un PPA para Ubuntu 26.04 o posterior.",
      notesEs: "Al 2026-12-30: obsproject.com muestra la versión 33.0.3 (29 de octubre de 2026) en su página oficial de descargas. GitHub registra 33.1.0 publicada el 29 de diciembre de 2026.",
      sourcesEs: [
        "Descripción oficial, requisitos de sistema y licencia GPLv2 o posterior.",
        "Confirmación de la versión 33.0.3 (29 de octubre de 2026) en la página oficial de descargas y requisitos para Linux."
      ]
    },
    "keepassxc-2-8-0": {
      publisherEs: "KeePassXC Team",
      licenseEs: "Código abierto — GPLv3",
      architecturesEs: ["x64", "ARM64", "Apple Silicon"],
      requirementsEs: "Verifica siempre la firma digital oficial y la suma de comprobación SHA-256 en keepassxc.org antes de instalar.",
      notesEs: "Al 2026-12-30: KeePassXC 2.8.0, primera versión estable de la serie 2.8, se publicó el 21 de octubre de 2026.",
      sourcesEs: ["Confirmación de la versión estable KeePassXC 2.8.0 (primera versión estable de la serie 2.8) del 21 de octubre de 2026 y licencia GPLv3."]
    },
    "audacity-4-0-2": {
      publisherEs: "Muse Group / Audacity Team",
      licenseEs: "Código abierto — GPL-3.0",
      architecturesEs: ["x64", "ARM64", "Apple Silicon"],
      requirementsEs: "Descarga exclusivamente desde audacityteam.org y comprueba la compatibilidad de complementos de audio de terceros antes de actualizaciones mayores.",
      notesEs: "El historial oficial de cambios de Audacity registra la versión estable 4.0.2 con fecha del 2 de noviembre de 2026.",
      sourcesEs: ["Confirmación de la versión estable Audacity 4.0.2 y fecha de lanzamiento del 2 de noviembre de 2026."]
    },
    "software-postgresql": {
      publisherEs: "PostgreSQL Global Development Group",
      licenseEs: "Código abierto — Licencia PostgreSQL",
      architecturesEs: ["Según la plataforma y la distribución oficial"],
      requirementsEs: "Revisa la compatibilidad del sistema operativo, la ruta de actualización y las fechas oficiales de soporte en postgresql.org antes del despliegue.",
      notesEs: "Al 2026-12-31: PostgreSQL 19 (19.0) se lanzó el 19 de noviembre de 2026 con soporte hasta el 19 de noviembre de 2031. La versión principal anterior PostgreSQL 18 se encuentra en 18.7 (12 de noviembre de 2026) con soporte hasta el 14 de noviembre de 2030.",
      sourcesEs: [
        "Definición oficial del sistema de bases de datos relacional-orientado a objetos PostgreSQL.",
        "Confirmación de PostgreSQL 19.0 (2026-11-19, soporte hasta 2031-11-19), PostgreSQL 18.7 (2026-11-12, soporte hasta 2030-11-14) y licencia PostgreSQL."
      ]
    },
    "software-docker": {
      publisherEs: "Docker",
      licenseEs: "Consulta los términos oficiales de licencia de Docker",
      architecturesEs: ["Según la plataforma — consulta la página oficial de Docker"],
      requirementsEs: "Disponible para Mac, Windows y Linux. Las versiones con más de seis meses de antigüedad no están disponibles para descarga en los canales oficiales.",
      notesEs: "Al 2026-12-31: Docker Desktop 4.103.0 se publicó el 15 de diciembre de 2026. Las versiones con más de seis meses no están disponibles para descarga; obtén los paquetes solo desde canales oficiales de Docker.",
      sourcesEs: [
        "Definición oficial de Docker Desktop y plataformas Mac, Windows y Linux.",
        "Confirmación de la versión Docker Desktop 4.103.0 del 15 de diciembre de 2026 y restricción de descarga para versiones mayores de seis meses."
      ]
    }
  });

  applyEs(P.drivers, {
    "epson-l3250-printer-driver-38005": {
      manufacturerEs: "Epson",
      deviceEs: "Serie EcoTank L3250",
      driverNameEs: "Controlador de impresora",
      compatibilityEs: "La ficha de Epson muestra el controlador de impresora 3.80.05 para Windows 11 x64. Vuelve a revisar la página del modelo para elegir la compilación exacta del sistema.",
      notesEs: "La disponibilidad del paquete varía según la región y el sistema operativo. Functivo no aloja archivos de controladores; confirma el modelo en el centro oficial de Epson antes de descargar.",
      sourcesEs: ["Nombre del modelo, versión del controlador 3.80.05, fecha, tamaño y compatibilidad con Windows 11 x64."]
    },
    "epson-l3250-combo-installer-5": {
      manufacturerEs: "Epson",
      deviceEs: "Serie EcoTank L3250",
      driverNameEs: "Instalador combinado de controladores y utilidades",
      compatibilityEs: "La captura utilizada de la página de Epson está configurada para Windows 11 x64; no acredita compatibilidad con ARM64 ni versiones anteriores de Windows. Cambia la región y el sistema en la web oficial para verificar otro paquete.",
      notesEs: "La página de Epson muestra la versión 5.0, el nombre de archivo y el tamaño. Revisa las condiciones y elige la región y el sistema correctos.",
      sourcesEs: ["Nombre del paquete, versión, fecha, nombre de archivo y tamaño en la página de Epson configurada para Windows 11 x64."]
    },
    "epson-l3250-universal-print-driver-212300": {
      manufacturerEs: "Epson",
      deviceEs: "Serie L3250 (consulta la lista de modelos compatibles)",
      driverNameEs: "Controlador de impresión universal",
      compatibilityEs: "La entrada aparece en la página de Epson para Windows 11 x64. No des por sentado que sustituye al controlador específico del modelo; revisa la lista de modelos compatibles antes de instalarlo.",
      notesEs: "La versión, la fecha y el tamaño proceden del listado oficial de Epson en el momento de la verificación. Confirma que el modelo sea compatible antes de instalar.",
      sourcesEs: ["Versión Universal Print Driver 2.123.00, fecha y tamaño dentro del listado para Windows 11 x64."]
    },
    "hp-laserjet-4103fdw-driver-selector": {
      manufacturerEs: "HP",
      deviceEs: "LaserJet Pro MFP 4103fdw",
      driverNameEs: "Descargas de software y controladores",
      versionEs: "Se selecciona tras elegir el sistema operativo",
      fileSizeEs: "Variable",
      architecturesEs: ["Según el paquete mostrado por HP"],
      compatibilityEs: "La página de HP ofrece selectores para Windows 7, 8, 10, 11 y Linux; eso no significa que todos los paquetes existan para todas las versiones. Comprueba el resultado tras elegir el sistema.",
      notesEs: "El selector no fija una única versión de controlador, por lo que no se estima ningún número. La selección de sistema operativo en HP es la referencia definitiva.",
      sourcesEs: ["Identificación del modelo y opciones de sistemas operativos en el selector oficial de controladores."]
    },
    "nvidia-geforce-driver-selector": {
      manufacturerEs: "NVIDIA",
      deviceEs: "GPU GeForce / RTX",
      driverNameEs: "Game Ready / Studio / Production Branch",
      versionEs: "Determinado por el modelo",
      fileSizeEs: "Determinado por el paquete",
      architecturesEs: ["Según el sistema y el modelo"],
      compatibilityEs: "Selecciona producto, modelo y sistema operativo en el sitio de NVIDIA. Hay ramas distintas para juegos, creación de contenido y estaciones de trabajo.",
      notesEs: "No se puede determinar una versión válida sin el modelo de GPU, el sistema operativo y la rama de controlador. Usa el selector oficial de NVIDIA.",
      sourcesEs: ["Campos de selección oficial de producto, serie, modelo, sistema operativo y ramas de controladores."]
    },
    "nvidia-geforce-game-ready-62147": {
      manufacturerEs: "NVIDIA",
      deviceEs: "Productos GeForce incluidos en la página de lanzamiento",
      driverNameEs: "Controlador GeForce Game Ready",
      compatibilityEs: "NVIDIA registra la versión 621.47 WHQL del 1 de diciembre de 2026 para Windows 10 de 64 bits y Windows 11. Esto no implica compatibilidad con todas las GPU GeForce; revisa la lista de productos compatibles. En portátiles gaming, NVIDIA recomienda revisar controladores certificados por el fabricante.",
      notesEs: "Versión, tamaño y fecha proceden de la página de lanzamiento de NVIDIA. Revisa Supported Products antes de instalar. El identificador PCI genérico verificado para RTX 5090 es PCI\\VEN_10DE&DEV_2B85.",
      sourcesEs: [
        "Versión 621.47 WHQL, fecha del 1 de diciembre de 2026, tamaño 987,63 MB, sistemas Windows 10/11 de 64 bits y aviso sobre portátiles OEM.",
        "Página oficial de detalles del controlador NVIDIA para la referencia de tarjetas compatibles.",
        "Verificación del identificador PCI genérico PCI\\VEN_10DE&DEV_2B85 para GeForce RTX 5090."
      ]
    },
    "intel-driver-support-assistant": {
      manufacturerEs: "Intel",
      deviceEs: "Gráficos Intel / Redes inalámbricas / Ethernet y dispositivos compatibles",
      driverNameEs: "Utilidad de detección de controladores",
      versionEs: "Las actualizaciones se muestran tras el análisis",
      fileSizeEs: "Según la actualización",
      architecturesEs: ["32 bits", "64 bits"],
      compatibilityEs: "La página oficial de soporte enumera Windows 7, 8, 8.1 y 10 para la utilidad; Windows 11 no se incluye aquí sin confirmación explícita. Los componentes personalizados por OEM pueden requerir controladores del fabricante del equipo.",
      notesEs: "La utilidad no detecta ni actualiza todos los dispositivos Intel. Revisa la lista de componentes compatibles y la información de privacidad antes de instalar.",
      sourcesEs: [
        "Descripción de la herramienta, detección de hardware compatible y enlaces de descarga.",
        "Sistemas operativos compatibles, pasos de uso y límites de soporte."
      ]
    },
    "amd-driver-selector": {
      manufacturerEs: "AMD",
      deviceEs: "Radeon / Ryzen / Chipsets",
      driverNameEs: "Controladores AMD Software / Chipset",
      versionEs: "Determinado por el producto",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["Según el producto"],
      compatibilityEs: "Usa el selector oficial de producto y modelo en la página de AMD y revisa las notas de versión y requisitos antes de instalar.",
      notesEs: "No se fija una única versión porque el paquete adecuado depende del modelo del producto y del sistema operativo; utiliza el selector oficial.",
      sourcesEs: ["Categorías de productos, rutas oficiales de descarga de controladores y recursos de soporte."]
    },
    "amd-ryzen-5-9600x-adrenalin-26-11-2": {
      manufacturerEs: "AMD",
      deviceEs: "Ryzen 5 9600X — Gráficos Radeon",
      driverNameEs: "AMD Software: Adrenalin Edition",
      compatibilityEs: "La página oficial de soporte del Ryzen 5 9600X lista este paquete para Windows 11 y Windows 10 de 64 bits. Es el paquete gráfico Adrenalin, no un controlador genérico de chipset; AMD recomienda controladores OEM para portátiles y equipos todo en uno.",
      notesEs: "La página de AMD para Ryzen 5 9600X muestra Adrenalin 26.11.2 WHQL con 941 MB y fecha del 18 de noviembre de 2026. Confirma la sección de sistema operativo antes de descargar.",
      sourcesEs: ["Versión Adrenalin 26.11.2 WHQL, tamaño 941 MB, fecha 18 de noviembre de 2026, compatibilidad Windows 11/10 64-bit y aviso OEM."]
    },
    "samsung-990-pro-nvme-firmware-selector": {
      manufacturerEs: "Samsung",
      deviceEs: "990 PRO NVMe SSD (2 TB / MZ-V9P2T0B)",
      driverNameEs: "Samsung Magician y firmware NVMe",
      versionEs: "Determinado mediante Samsung Magician",
      fileSizeEs: "Según la versión",
      architecturesEs: ["x64", "Según la herramienta"],
      compatibilityEs: "Samsung Magician verifica el modelo exacto y gestiona actualizaciones de firmware para el 990 PRO. No se fija una versión de firmware sin comprobar la unidad física; haz copia de seguridad antes de actualizar.",
      notesEs: "Functivo no aloja archivos binarios ni imágenes ISO de firmware. Usa el portal oficial de Samsung y comprueba el número de pieza exacto (MZ-V9P2T0B).",
      sourcesEs: ["Documentación oficial de la herramienta Samsung Magician y actualizaciones de firmware para NVMe SSD."]
    },
    "dell-xps-13-9345-bios-drivers-selector": {
      manufacturerEs: "Dell",
      deviceEs: "XPS 13 9345",
      driverNameEs: "Paquetes BIOS / UEFI y controladores OEM",
      versionEs: "Determinado por Service Tag y sistema operativo",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["ARM64"],
      compatibilityEs: "Específico para el portátil XPS 13 9345 con procesador Snapdragon (ARM64). No instales paquetes x64 ni controladores de otros modelos XPS; confirma con el Service Tag en Dell.",
      notesEs: "Mantén la alimentación de CA conectada durante la actualización de BIOS y verifica el paquete exacto en la página oficial de Dell.",
      sourcesEs: ["Portal oficial de BIOS y controladores OEM para el modelo Dell XPS 13 9345."]
    },
    "lenovo-thinkpad-x1-carbon-gen12-bios-drivers-selector": {
      manufacturerEs: "Lenovo",
      deviceEs: "ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      driverNameEs: "BIOS / UEFI y controladores OEM",
      versionEs: "Determinado por tipo de equipo y sistema operativo",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Dirigido a los tipos de máquina 21KC y 21KD. Comprueba tu Machine Type Model (MTM) exacto en el portal de Lenovo antes de instalar BIOS o paquetes OEM.",
      notesEs: "No mezcles paquetes OEM de ThinkPad con controladores genéricos sin consultar las notas de Lenovo, especialmente en energía y audio.",
      sourcesEs: ["Portal oficial de descargas de BIOS y controladores OEM para ThinkPad X1 Carbon Gen 12."]
    },
    "asus-rt-ax88u-pro-firmware-selector": {
      manufacturerEs: "ASUS",
      deviceEs: "RT-AX88U Pro",
      driverNameEs: "Firmware de router ASUSWRT",
      fileSizeEs: "Según la versión",
      compatibilityEs: "Estrictamente para el modelo RT-AX88U Pro. No instales firmware del RT-AX88U sin Pro porque el hardware es diferente.",
      notesEs: "Haz copia de seguridad de la configuración del router antes de actualizar y confirma el nombre exacto del modelo y su suma de verificación oficial.",
      sourcesEs: ["Portal oficial de firmware para el router ASUS RT-AX88U Pro."]
    },
    "intel-core-ultra-7-265k-drivers-selector": {
      manufacturerEs: "Intel",
      deviceEs: "Core Ultra 7 265K",
      driverNameEs: "Controladores gráficos y de plataforma Intel",
      versionEs: "Determinado por el sistema operativo en el portal de Intel",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Usa este portal para controladores genéricos Intel del Core Ultra 7 265K. Para placas base y equipos preensamblados, consulta también BIOS y chipset del fabricante (OEM).",
      notesEs: "Evita mezclar paquetes LGA 1851 con plataformas Intel anteriores; elige sistema operativo y arquitectura desde la página oficial de descargas.",
      sourcesEs: ["Página oficial de descargas y controladores para el procesador Intel Core Ultra 7 265K."]
    },
    "amd-ryzen-7-9800x3d-drivers-selector": {
      manufacturerEs: "AMD",
      deviceEs: "Ryzen 7 9800X3D",
      driverNameEs: "Soporte de software y chipset AMD",
      versionEs: "Determinado por el sistema operativo",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Elige el sistema operativo en la página oficial del Ryzen 7 9800X3D. En placas AM5, comprueba el soporte de BIOS para procesadores Ryzen 9000X3D antes de actualizar.",
      notesEs: "No se fija una versión única para evitar mostrar paquetes obsoletos; la página oficial de AMD es la fuente de referencia para WHQL vigente.",
      sourcesEs: ["Portal oficial de controladores para el procesador AMD Ryzen 7 9800X3D."]
    },
    "amd-radeon-rx-7900-xtx-drivers-selector": {
      manufacturerEs: "AMD",
      deviceEs: "Radeon RX 7900 XTX",
      driverNameEs: "AMD Software: Adrenalin Edition",
      versionEs: "Determinado por el sistema y el canal (WHQL)",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Selecciona el paquete correspondiente de Windows de 64 bits o Linux y revisa las notas de versión al elegir entre la rama WHQL recomendada y la opcional.",
      notesEs: "Obtén siempre las versiones desde la página oficial dedicada a la RX 7900 XTX y evita mezclar ramas incompatibles.",
      sourcesEs: ["Portal oficial de Adrenalin para la tarjeta gráfica Radeon RX 7900 XTX."]
    },
    "dell-ultrasharp-u2724de-driver-firmware-selector": {
      manufacturerEs: "Dell",
      deviceEs: "UltraSharp U2724DE",
      driverNameEs: "Controlador de monitor, firmware y Dell Display Manager",
      versionEs: "Determinado por el sistema operativo",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["x64", "Apple Silicon"],
      compatibilityEs: "Específico para el UltraSharp U2724DE (con concentrador Thunderbolt). No apliques firmware destinado a la variante U2724D sin concentrador.",
      notesEs: "Las actualizaciones de firmware del monitor suelen requerir conexión directa USB/Thunderbolt y suministro eléctrico ininterrumpido.",
      sourcesEs: ["Portal oficial de controladores y firmware para el monitor Dell UltraSharp U2724DE."]
    },
    "epson-ecotank-et-2850-driver-selector": {
      manufacturerEs: "Epson",
      deviceEs: "EcoTank ET-2850",
      driverNameEs: "Paquetes de impresora, escáner y firmware",
      versionEs: "Determinado por sistema operativo y región",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["x64", "ARM64", "Apple Silicon"],
      compatibilityEs: "Elige tu versión exacta de sistema operativo en la página de soporte del ET-2850; la disponibilidad de paquetes varía según la región y plataforma.",
      notesEs: "Verifica el modelo exacto (ET-2850 / C11CJ63202) y no lo confundas con paquetes de ET-2800 ni L3250.",
      sourcesEs: ["Portal oficial de controladores y firmware para Epson EcoTank ET-2850."]
    },
    "brother-hl-l2460dw-driver-selector": {
      manufacturerEs: "Brother",
      deviceEs: "HL-L2460DW",
      driverNameEs: "Paquete completo de controladores y software / Herramienta de firmware",
      versionEs: "Determinado por el sistema operativo",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["x64", "Apple Silicon"],
      compatibilityEs: "Elige la familia y versión del sistema operativo en el portal oficial de Brother para ver paquetes certificados para la HL-L2460DW.",
      notesEs: "Evita paquetes de modelos anteriores L23xx; haz coincidir exactamente el modelo HL-L2460DW antes de instalar.",
      sourcesEs: ["Portal oficial de descargas y firmware para la impresora Brother HL-L2460DW."]
    },
    "dell-xps-15-9530-bios-1-33-0": {
      manufacturerEs: "Dell",
      deviceEs: "Dell XPS 15 (9530)",
      driverNameEs: "Dell XPS 15 9530 System BIOS y controladores Windows 11",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "El portal oficial de Dell incluye System BIOS 1.33.0 con fecha del 13 de septiembre de 2026 junto con controladores OEM certificados para Windows 11 de 64 bits en el XPS 15 9530.",
      notesEs: "Mantén conectado el adaptador de corriente durante la actualización de BIOS y confirma la compatibilidad con el Service Tag en Dell.",
      sourcesEs: ["Versión System BIOS 1.33.0, fecha 13 de septiembre de 2026 y compatibilidad Windows 11 para Dell XPS 15 9530."]
    },
    "lenovo-thinkpad-x1-carbon-gen12-bios-1-53": {
      manufacturerEs: "Lenovo",
      deviceEs: "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      driverNameEs: "Utilidad de actualización UEFI BIOS (N3YET88W / N3YUJ26W)",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "El soporte de Lenovo documenta el paquete N3YUJ26W con UEFI BIOS 1.53 (N3YET88W) de fecha 7 de diciembre de 2026 para Windows 11 de 64 bits en equipos 21KC y 21KD.",
      notesEs: "Confirma el tipo de máquina 21KC o 21KD antes de ejecutarlo y mantén la alimentación de CA conectada durante la instalación.",
      sourcesEs: ["Versión UEFI BIOS 1.53 (N3YET88W), paquete N3YUJ26W, fecha 7 de diciembre de 2026 y compatibilidad Windows 11."]
    },
    "asus-rt-ax88u-firmware-388-24385": {
      manufacturerEs: "ASUS",
      deviceEs: "ASUS RT-AX88U",
      driverNameEs: "Firmware ASUSWRT y utilidad Windows 11",
      fileSizeEs: "Según el paquete",
      architecturesEs: ["x64", "Firmware integrado de router"],
      compatibilityEs: "Estrictamente para el router ASUS RT-AX88U base (no RT-AX88U Pro), acompañado de la utilidad oficial Firmware Restoration de ASUS para Windows 11.",
      notesEs: "La versión 3.0.0.4.388_24385 del 17 de abril de 2026 incorpora correcciones de seguridad y DNSSEC. No la instales en el modelo RT-AX88U Pro.",
      sourcesEs: ["Firmware ASUSWRT 3.0.0.4.388_24385 del 17 de abril de 2026 y utilidad para Windows 11."]
    },
    "nvidia-rtx-4080-game-ready-62147": {
      manufacturerEs: "NVIDIA",
      deviceEs: "NVIDIA GeForce RTX 4080",
      driverNameEs: "Controlador GeForce Game Ready (RTX 4080)",
      compatibilityEs: "GeForce Game Ready Driver 621.47 WHQL (1 de diciembre de 2026) es compatible con la tarjeta NVIDIA GeForce RTX 4080 de escritorio en Windows 11 de 64 bits desde el portal oficial de NVIDIA.",
      notesEs: "Utiliza el portal oficial de NVIDIA para confirmar la compatibilidad de la rama Game Ready o Studio para la RTX 4080 antes de instalar.",
      sourcesEs: ["Verificación de compatibilidad de RTX 4080 con GeForce Game Ready 621.47 WHQL en Windows 11 desde el portal oficial."]
    },
    "brother-hl-l2350dw-full-driver-l1": {
      manufacturerEs: "Brother",
      deviceEs: "Brother HL-L2350DW",
      driverNameEs: "Paquete completo de controladores y software",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "El portal oficial de descargas de Brother lista el paquete Full Driver & Software versión L1 de fecha 6 de agosto de 2026 para Windows 11 en la HL-L2350DW.",
      notesEs: "Si la instalación presenta un error en Windows 11, Brother recomienda revisar la opción Windows Ready Print y mantener las actualizaciones del sistema al día.",
      sourcesEs: ["Paquete Full Driver & Software versión L1 del 6 de agosto de 2026 para Windows 11."]
    },
    "driver-hp-color-laserjet-pro-mfp-4303fdw-win11": {
      manufacturerEs: "HP",
      deviceEs: "HP Color LaserJet Pro MFP 4303fdw",
      driverNameEs: "Descargas de software y controladores",
      versionEs: "Se selecciona tras elegir el sistema operativo",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "La página oficial de soporte de HP cubre la serie HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw. Selecciona Windows 11 en el portal de HP para ver los paquetes compatibles.",
      notesEs: "Cubre la serie HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw. Elige Windows 11 directamente en la página oficial de HP; no se fija ni estima ninguna versión de controlador.",
      sourcesEs: ["Selector oficial de controladores para la serie HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw."]
    },
    "driver-canon-imageclass-mf455dw-win11": {
      manufacturerEs: "Canon",
      deviceEs: "Canon imageCLASS MF455dw",
      driverNameEs: "Controladores y descargas",
      versionEs: "Se selecciona tras elegir el sistema operativo",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Selecciona Windows 11 en la página oficial de soporte de Canon para imageCLASS MF455dw y consultar los controladores y utilidades compatibles.",
      notesEs: "Portal selector oficial por sistema operativo sin versión fija estimada. Elige Windows 11 directamente en la página de soporte de Canon.",
      sourcesEs: ["Página oficial de soporte y selector de sistemas operativos para Canon imageCLASS MF455dw."]
    },
    "driver-intel-wifi-6e-ax211-win11": {
      manufacturerEs: "Intel",
      deviceEs: "Intel Wi-Fi 6E AX211 (Gig+)",
      driverNameEs: "Controladores Intel Wireless Wi-Fi para Windows 10 y Windows 11",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Compatible con Windows 10 y Windows 11 (64 bits). Este paquete contiene solo el controlador Wi-Fi; Bluetooth es una descarga independiente de Intel.",
      notesEs: "Versión 24.90.0 (a fecha de 2026-12-30), fecha de lanzamiento 2026-12-08. Paquete solo de Wi-Fi; Bluetooth se descarga por separado desde Intel. HP también distribuye un SoftPaq OEM (sp148254) para equipos HP.",
      sourcesEs: [
        "Controlador Wi-Fi versión 24.90.0 del 2026-12-08 para Windows 10 y Windows 11 (64 bits).",
        "Página oficial de soporte para el adaptador Intel Wi-Fi 6E AX211 (Gig+).",
        "Identificadores PCI\\VEN_8086&DEV_51F0, 51F1 y 7AF0 y referencia al SoftPaq OEM de HP."
      ]
    },
    "driver-intel-chipset-device-software": {
      manufacturerEs: "Intel",
      deviceEs: "Plataformas con chipset Intel (incluido Intel Z890)",
      driverNameEs: "Intel Chipset Device Software (Utilidad INF de chipset)",
      fileSizeEs: "Según el paquete",
      compatibilityEs: "Listado para Windows 11 x64 (y Windows 10) en plataformas Intel, incluidas placas Z890. Instala los archivos INF de Windows para identificar componentes del chipset.",
      notesEs: "Versión actual 10.1.20658.8883 (Última, a fecha de 2026-12-31); fecha de lanzamiento no confirmada y omitida. La versión anterior 10.1.20398.8776 (8 de enero de 2026) queda reemplazada.",
      sourcesEs: ["Versión 10.1.20658.8883 (Última), compatibilidad Windows 11 x64 y Windows 10 y reemplazo de 10.1.20398.8776."]
    },
    "firmware-asus-rog-maximus-z890-hero-bios": {
      manufacturerEs: "ASUS",
      deviceEs: "ASUS ROG Maximus Z890 Hero",
      driverNameEs: "UEFI BIOS para ASUS ROG Maximus Z890 Hero",
      compatibilityEs: "Actualización oficial de UEFI BIOS para ASUS ROG Maximus Z890 Hero (LGA 1851, Intel Z890). Versión 3503 (15.87 MB) del 4 de diciembre de 2026; versiones previas 3202 (8 de mayo de 2026) y 3103.",
      notesEs: "Precaución: lee las notas de versión en la página oficial de ASUS, mantén el equipo alimentado durante la actualización del firmware y evita interrumpirla.",
      sourcesEs: ["UEFI BIOS versión 3503 (15.87 MB) del 2026-12-04 y versiones previas 3202 y 3103 para ROG Maximus Z890 Hero."]
    },
    "driver-nvidia-studio-latest": {
      manufacturerEs: "NVIDIA",
      deviceEs: "GPU NVIDIA compatibles para aplicaciones creativas y de producción",
      driverNameEs: "NVIDIA Studio Driver",
      compatibilityEs: "Versión oficial WHQL orientada a flujos de trabajo de creación digital en Windows 10 de 64 bits y Windows 11. Revisa la página oficial de NVIDIA para modelos compatibles.",
      notesEs: "El controlador Studio está optimizado para aplicaciones creativas, edición de vídeo y estabilidad en entornos de producción. Verifica los dispositivos compatibles antes de instalar.",
      sourcesEs: ["Versión NVIDIA Studio Driver 621.47 WHQL del 2026-12-01 y compatibilidad con Windows 10/11 x64."]
    },
    "driver-nvidia-linux-x64": {
      manufacturerEs: "NVIDIA",
      deviceEs: "GPU NVIDIA compatibles en sistemas Linux x64",
      driverNameEs: "Controlador de pantalla NVIDIA Linux x64 (rama de producción)",
      compatibilityEs: "Versión oficial de la rama de producción para arquitecturas Linux de 64 bits (x86_64), diseñada para ofrecer estabilidad validada en estaciones de trabajo y servidores.",
      notesEs: "La rama de producción de NVIDIA ofrece confiabilidad validada para entornos Linux x64. La fecha de lanzamiento se omite por no estar confirmada.",
      sourcesEs: ["Versión de la rama de producción 595.91.07 para sistemas Linux x64."]
    },
    "driver-amd-radeon-adrenalin-latest": {
      manufacturerEs: "AMD",
      deviceEs: "Tarjetas gráficas AMD Radeon compatibles",
      driverNameEs: "AMD Software: Adrenalin Edition",
      compatibilityEs: "Paquete oficial WHQL de controladores y utilidades para GPU AMD Radeon compatibles en Windows 10 de 64 bits y Windows 11.",
      notesEs: "Versión AMD Software: Adrenalin Edition 26.12.1 WHQL con notas de lanzamiento actualizadas el 16 de diciembre de 2026. No la mezcles con controladores heredados de GPU integradas.",
      sourcesEs: ["Paquete Adrenalin Edition 26.12.1 WHQL y fecha de actualización de notas del 16 de diciembre de 2026."]
    },
    "driver-intel-arc-graphics-latest": {
      manufacturerEs: "Intel",
      deviceEs: "Gráficos Intel Arc y procesadores Core con gráficos integrados",
      driverNameEs: "Controlador gráfico Intel Arc e Iris Xe",
      compatibilityEs: "Controlador WHQL oficial certificado para GPU dedicadas Intel Arc y gráficos integrados de procesadores Intel Core compatibles en Windows 10/11 x64.",
      notesEs: "Versión WHQL verificada 32.0.101.9261 con fecha del 11 de diciembre de 2026. Asegúrate de que tu procesador o GPU dedicada sea compatible con esta rama.",
      sourcesEs: ["Controlador Intel Arc Graphics 32.0.101.9261 WHQL y fecha del 11 de diciembre de 2026."]
    },
    "driver-vulkan-runtime-windows": {
      manufacturerEs: "LunarG / Khronos Group",
      deviceEs: "Sistemas y GPU Windows compatibles con la API Vulkan",
      driverNameEs: "Vulkan SDK para Windows",
      compatibilityEs: "Paquete de referencia oficial Vulkan SDK para Windows 10/11 x64 con componentes de ejecución y capas de desarrollo para Vulkan 1.4.",
      notesEs: "Registro educativo de referencia para Vulkan SDK 1.4.370.0 con fecha del 15 de diciembre de 2026. Es un SDK de referencia para desarrolladores, no un controlador específico de GPU.",
      sourcesEs: ["Versión Vulkan SDK 1.4.370.0 para Windows y fecha del 15 de diciembre de 2026."]
    },
    "driver-epson-universal-print-driver": {
      manufacturerEs: "Epson",
      deviceEs: "Impresoras Epson compatibles con el controlador universal",
      driverNameEs: "Controlador de impresión universal de Epson",
      operatingSystemsEs: ["Windows 11 64 bits", "Windows 10 64 bits", "Windows 11 ARM (24H2 o posterior)"],
      compatibilityEs: "Compatible con Windows 11 x64, Windows 10 x64 y dispositivos ARM con Windows 11 versión 24H2 o posterior.",
      notesEs: "Controlador universal multiprotocolo para impresoras Epson WorkForce y modelos compatibles según la página oficial del 15 de mayo de 2026.",
      sourcesEs: [
        "Versión Epson Universal Print Driver v2.122.00 del 15 de mayo de 2026 y soporte ARM.",
        "Portal oficial de descargas de controladores de Epson."
      ]
    },
    "driver-brother-hl-l2350dw-suite": {
      manufacturerEs: "Brother",
      deviceEs: "Brother HL-L2350DW",
      driverNameEs: "Paquete completo de controladores y software",
      compatibilityEs: "Específico para la impresora Brother HL-L2350DW en Windows de 32/64 bits y ediciones Windows Server 2025/2022/2019/2016.",
      notesEs: "Brother recomienda a los usuarios de Windows 11 revisar sus preguntas frecuentes y ajustes de Windows antes de instalar.",
      sourcesEs: ["Paquete Full Driver & Software versión L1 del 6 de agosto de 2026 y sistemas operativos compatibles."]
    },
    "driver-canon-canoscan-lide400": {
      manufacturerEs: "Canon",
      deviceEs: "Canon CanoScan LiDE 400",
      driverNameEs: "Controlador de escáner ScanGear",
      compatibilityEs: "Específico para el escáner plano CanoScan LiDE 400 con compatibilidad TWAIN mediante ScanGear.",
      notesEs: "Canon también ofrece un paquete completo de software y controladores sin versión ni fecha de lanzamiento explícitas.",
      sourcesEs: [
        "Versión de ScanGear Ver.1.01 para el escáner CanoScan LiDE 400.",
        "Paquete oficial completo de software y controladores."
      ]
    },
    "driver-epson-ecotank-l3250-suite": {
      manufacturerEs: "Epson",
      deviceEs: "Epson EcoTank L3250 (L3251)",
      driverNameEs: "Controlador de impresora, Epson Scan 2 y paquete combinado",
      compatibilityEs: "Específico para la serie Epson EcoTank L3250 / L3251 en Windows 11 y Windows 10 x64.",
      notesEs: "Epson Scan 2 v6.7.81.0 figura con fecha separada del 14 de mayo de 2025; también se ofrece un instalador combinado sin cadena de versión.",
      sourcesEs: [
        "Fechas y variantes oficiales del controlador L3250, Epson Scan 2 y paquete combinado.",
        "Portal oficial de descargas de Epson."
      ]
    },
    "driver-canon-imageclass-mf455dw": {
      manufacturerEs: "Canon",
      deviceEs: "Serie Canon imageCLASS MF455dw / MF450",
      driverNameEs: "Controladores MF V7.20 (UFR II, PCL6, PS3, ScanGear)",
      compatibilityEs: "Dirigido a las impresoras imageCLASS MF455dw y serie MF450 con compatibilidad para UFR II, PCL6, PCL5 y Adobe PostScript 3.",
      notesEs: "Listado por Canon Canadá con fecha del 26 de abril de 2022. No debe considerarse necesariamente la última versión; incluye indicador de nueva verificación.",
      sourcesEs: [
        "Paquete MF Drivers V7.20, fecha del 26 de abril de 2022 y componentes.",
        "Lenguajes de impresión compatibles UFR II, PCL6, PCL5 y Adobe PostScript 3."
      ]
    },
    "driver-intel-wireless-bluetooth-latest": {
      manufacturerEs: "Intel",
      deviceEs: "Adaptadores Intel Wireless Bluetooth compatibles",
      driverNameEs: "Controladores Intel Wireless Bluetooth para Windows 10 y Windows 11",
      compatibilityEs: "Compatible con Windows 10 de 64 bits y Windows 11, validado para Windows 11 26H1 y 26H2 en plataformas compatibles. La versión instalada varía según el adaptador inalámbrico.",
      notesEs: "ID de descarga de Intel 18649, archivo instalador BT-24.90.0-64UWD-Win10-Win11.exe. La versión resultante depende del adaptador instalado.",
      sourcesEs: [
        "Versión 24.90.0 del 2026-12-08, archivo BT-24.90.0-64UWD-Win10-Win11.exe y compatibilidad con Windows 11 26H1 y 26H2.",
        "Artículo oficial de referencia para controladores Intel Wireless Bluetooth."
      ]
    },
    "driver-intel-ethernet-complete-pack": {
      manufacturerEs: "Intel",
      deviceEs: "La mayoría de adaptadores Intel Ethernet",
      driverNameEs: "Paquete completo de controladores Intel Ethernet Adapter",
      architecturesEs: ["Según el producto"],
      compatibilityEs: "Se distribuye como un único paquete .zip con controladores y software de red Intel Ethernet para versiones compatibles de Windows, Linux y FreeBSD.",
      notesEs: "ID de descarga de Intel 15084. El tamaño de archivo y las listas detalladas de subgrupos de sistemas se omiten para ceñirse a hechos verificados.",
      sourcesEs: [
        "Versión 31.4 del 2026-12-18 y contenido del paquete .zip para Windows, Linux y FreeBSD.",
        "Artículo oficial de soporte para el paquete completo Intel Ethernet."
      ]
    },
    "driver-intel-killer-performance-suite": {
      manufacturerEs: "Intel",
      deviceEs: "Productos Intel Killer (p. ej., Killer Wi-Fi 7 BE1730x y tarjeta PCIe Killer Wi-Fi 6E AX1675)",
      driverNameEs: "Intel Killer Performance Suite",
      architecturesEs: ["Según el producto"],
      compatibilityEs: "Exclusivo para Windows 11, con compatibilidad para Windows 11 26H1 y 26H2 desde este paquete. Incluye productos como Killer Wi-Fi 7 BE1730x y Killer Wi-Fi 6E AX1675 PCIe Card.",
      notesEs: "ID de descarga de Intel 19779. Este paquete está destinado solo a Windows 11.",
      sourcesEs: ["Versión 50.26.1103.2762 del 2026-12-08, soporte para Windows 11 (incluidos 26H1 y 26H2) y componentes Wi-Fi y Killer Ethernet."]
    },
    "driver-realtek-pcie-gbe-ethernet": {
      manufacturerEs: "Realtek",
      deviceEs: "Controladores de la familia Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G",
      driverNameEs: "Programa de instalación automática Win11 (NetAdapterCx)",
      architecturesEs: ["Según el producto"],
      compatibilityEs: "Destinado a Windows 11 mediante el programa de instalación automática NetAdapterCx para la familia de controladores Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G.",
      notesEs: "Realtek también lista la versión 11.034.20 (\"Not Support Power Saving\") con fecha del 23 de diciembre de 2026.",
      sourcesEs: ["Versión 11.034.50 (NetAdapterCx) para Windows 11, fecha 2026-12-23 y versión 11.034.20."]
    }
  });

  applyEs(P.operatingSystems, {
    "windows-11-26h2": {
      channelEs: "Disponibilidad general",
      buildEs: "26300.10253 (KB5143899 — actualización fuera de banda 2026-12-11)",
      latestUpdateEs: "KB5143899 — actualización acumulativa fuera de banda no de seguridad (11 de diciembre de 2026)",
      architectureEs: ["x64", "ARM64"],
      supportUntilEs: "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09",
      requirementsEs: "Comprueba los requisitos del sistema de Windows 11 y la elegibilidad del dispositivo antes de actualizar. Es posible que las actualizaciones de características no se ofrezcan a todos los equipos al mismo tiempo.",
      notesEs: "Microsoft indica la compilación 26300.10253 de KB5143899 para 26H2 el 11 de diciembre de 2026. El artículo actual documenta un problema acotado en Autodesk Desktop Connector; revisa la nota oficial antes de actualizar.",
      sourcesEs: [
        "Ediciones de Windows 11, fechas de disponibilidad, compilaciones, ciclos de soporte y nota sobre 26H1.",
        "Página oficial de descarga y actualización.",
        "Confirmación de las compilaciones 26300.10253 (26H2) y 26200.10253 (25H2), fecha del 11 de diciembre de 2026 y estado de problemas conocidos."
      ]
    },
    "windows-11-25h2": {
      channelEs: "Disponibilidad general",
      buildEs: "26200.10253 (KB5143899 — actualización fuera de banda 2026-12-11)",
      latestUpdateEs: "KB5143899 — actualización acumulativa fuera de banda no de seguridad (11 de diciembre de 2026)",
      architectureEs: ["x64", "ARM64"],
      supportUntilEs: "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10",
      requirementsEs: "Comprueba la elegibilidad y las actualizaciones desde Windows Update. Haz coincidir la edición y arquitectura antes de usar medios de instalación.",
      notesEs: "Microsoft registra la disponibilidad de 25H2 el 30 de septiembre de 2025, y KB5143899 actualiza la compilación a 26200.10253 el 11 de diciembre de 2026. El fin de soporte varía entre Home/Pro y Enterprise/Education.",
      sourcesEs: [
        "Fecha de disponibilidad, compilación actual y fechas de fin de soporte para la versión 25H2.",
        "Página oficial de descarga y actualización.",
        "Confirmación de las compilaciones 26300.10253 (26H2) y 26200.10253 (25H2), fecha del 11 de diciembre de 2026 y problemas conocidos."
      ]
    },
    "windows-11-26h1": {
      channelEs: "Versión específica para nuevos dispositivos",
      buildEs: "28000.3784 (KB5143901 — actualización fuera de banda 2026-12-11)",
      latestUpdateEs: "KB5143901 — actualización fuera de banda no de seguridad (11 de diciembre de 2026)",
      architectureEs: ["x64", "ARM64"],
      supportUntilEs: "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)",
      requirementsEs: "Confirma que tu dispositivo sea elegible para esta versión. No utilices medios de instalación ni paquetes destinados a otro dispositivo.",
      notesEs: "Última instantánea verificada: compilación 28000.3784 con KB5143901 fuera de banda del 11 de diciembre de 2026. Microsoft limita 26H1 a nuevos equipos y no la ofrece como actualización directa desde 24H2 o 25H2 en equipos existentes.",
      sourcesEs: [
        "Fecha de disponibilidad, última compilación publicada, fin de soporte y elegibilidad de 26H1; revisado el 16 de diciembre de 2026.",
        "Página oficial de descarga; la disponibilidad de paquetes depende de la elegibilidad del equipo.",
        "Confirmación de la compilación 28000.3784, fecha del 11 de diciembre de 2026 y clasificación fuera de banda no de seguridad."
      ]
    },
    "ubuntu-26-10": {
      channelEs: "Versión intermedia",
      buildEs: "26.10",
      architectureEs: ["Intel/AMD 64 bits", "ARM64"],
      supportUntilEs: "Julio de 2027",
      requirementsEs: "Los requisitos varían según el entorno de escritorio y los paquetes. La página oficial de descarga detalla imágenes y arquitecturas disponibles.",
      notesEs: "Las versiones intermedias reciben nueve meses de actualizaciones según el ciclo de Ubuntu; no es una versión LTS.",
      sourcesEs: [
        "Nombre de la versión, fecha de lanzamiento y fin del soporte estándar.",
        "Duración del soporte para versiones intermedias y ciclo de lanzamientos."
      ]
    },
    "ubuntu-26-04-1-lts": {
      channelEs: "Soporte a largo plazo (LTS)",
      buildEs: "26.04.1",
      architectureEs: ["Intel/AMD 64 bits", "ARM64"],
      supportUntilEs: "Mayo de 2031 (soporte estándar)",
      requirementsEs: "La página de descargas indica como requisitos recomendados un procesador de doble núcleo a 2 GHz, 6 GB de RAM y 25 GB de almacenamiento.",
      notesEs: "La página de descargas de Ubuntu mostraba 26.04.1 LTS como la última LTS en el momento de la verificación. Ubuntu Pro amplía la cobertura según condiciones oficiales.",
      sourcesEs: [
        "Versión LTS disponible, arquitecturas y requisitos de sistema recomendados.",
        "Fecha de lanzamiento de Ubuntu 26.04.1 LTS y fin del soporte estándar en mayo de 2031.",
        "Periodos de soporte estándar para versiones LTS e intermedias."
      ]
    },
    "macos-27-golden-gate": {
      channelEs: "Versión de macOS",
      buildEs: "27.2.1",
      architectureEs: ["Apple Silicon"],
      supportUntilEs: "Consultar según modelo de Mac",
      requirementsEs: "macOS 27 requiere un Mac con chip Apple silicon. Abre Actualización de software en Ajustes del Sistema, confirma tu modelo y haz copia de seguridad antes de actualizar.",
      notesEs: "Instantánea histórica anterior de macOS 27. Apple publicó la versión 27.3 el 14 de diciembre de 2026; consulta el registro más reciente antes de actualizar.",
      sourcesEs: [
        "Número de versión 27.2.1 y fecha de lanzamiento del 9 de noviembre de 2026.",
        "Requisito de Apple silicon y pasos de actualización de macOS 27 desde Actualización de software.",
        "Lista de ordenadores Mac compatibles con macOS 27."
      ]
    },
    "os-macos-latest": {
      channelEs: "Versión actual de macOS",
      buildEs: "No especificada en los datos verificados — 27.3.1",
      architectureEs: ["Apple Silicon"],
      supportUntilEs: "Consultar por modelo de Mac en los lanzamientos de seguridad de Apple",
      requirementsEs: "Compatible con equipos Mac con Apple silicon incluidos MacBook Neo (2026), MacBook Air, MacBook Pro, iMac y Mac mini compatibles.",
      notesEs: "Al 2026-12-31: macOS 27 Golden Gate se lanzó el 14 de septiembre de 2026, con última versión 27.3.1 (correcciones de seguridad) listada el 21 de diciembre de 2026. La versión mayor anterior es macOS Tahoe 26 en 26.7.5.",
      sourcesEs: [
        "Lista de versiones de macOS y compatibilidad con equipos Apple silicon incluidos MacBook Neo (2026), MacBook Air, MacBook Pro, iMac y Mac mini.",
        "Documentación de macOS 27 Golden Gate (2026-09-14), última versión 27.3.1 (2026-12-21) y macOS Tahoe 26 (26.7.5)."
      ]
    }
  });

  applyEs(P.compatibility, {
    "compat-epson-l3250-win11-x64": {
      osScopeEs: "Windows 11 x64 — versión de características no especificada por el fabricante",
      operatingSystemEs: "Windows 11 x64 (versión menor no especificada)"
    },
    "compat-epson-l3250-combo-win11": {
      osScopeEs: "Windows 11 x64 — versión de características no especificada por el fabricante",
      operatingSystemEs: "Windows 11 x64 (versión menor no especificada)"
    },
    "compat-hp-4103fdw-win11": {
      osScopeEs: "Windows 11 — la versión del sistema y la arquitectura se determinan en el selector de HP",
      operatingSystemEs: "Windows 11 (requiere selección de versión)",
      architectureEs: "Determinada por el paquete"
    },
    "compat-amd-9600x-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — sin versión de características específica indicada"
    },
    "compat-amd-9600x-win10-x64": {
      osScopeEs: "Windows 10 de 64 bits — sin versión específica indicada"
    },
    "compat-samsung-990-pro-win11-win10": {
      osScopeEs: "Windows 10/11 — la compatibilidad y el firmware se verifican dentro de Samsung Magician"
    },
    "compat-dell-xps-13-9345-win11-arm64": {
      osScopeEs: "Windows 11 ARM64 — requiere coincidencia de Service Tag en el portal de soporte de Dell",
      architectureEs: "ARM64"
    },
    "compat-lenovo-x1-carbon-g12-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — limitado a los tipos de máquina 21KC/21KD por MTM"
    },
    "compat-asus-rt-ax88u-pro-firmware": {
      osScopeEs: "ASUSWRT — firmware integrado exclusivo para el RT-AX88U Pro",
      operatingSystemEs: "ASUSWRT (firmware integrado)",
      architectureEs: "Integrado"
    },
    "compat-intel-265k-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — versión exacta seleccionada mediante descargas oficiales de Intel"
    },
    "compat-amd-9800x3d-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — versión determinada por el selector oficial de soporte de AMD"
    },
    "compat-amd-rx-7900-xtx-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — rama WHQL seleccionada en la página oficial del producto"
    },
    "compat-dell-u2724de-win11-macos": {
      osScopeEs: "Windows 11 / macOS — el firmware y DDM dependen del sistema operativo y la conexión",
      architectureEs: "x64 / Apple Silicon"
    },
    "compat-epson-et-2850-win11-macos": {
      osScopeEs: "Windows 11 / macOS — la disponibilidad de paquetes depende de la región y versión del sistema",
      architectureEs: "x64 / ARM64 / Apple Silicon"
    },
    "compat-brother-hl-l2460dw-win11-macos": {
      osScopeEs: "Windows 11 / macOS — paquete mostrado tras seleccionar el sistema en el portal de Brother",
      architectureEs: "x64 / Apple Silicon"
    },
    "compat-dell-xps-15-9530-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — System BIOS 1.33.0 y controladores OEM certificados para XPS 15 9530"
    },
    "compat-lenovo-x1-carbon-g12-win11-bios": {
      osScopeEs: "Windows 11 de 64 bits — utilidad UEFI BIOS 1.53 (N3YET88W) para ThinkPad X1 Carbon Gen 12"
    },
    "compat-asus-rt-ax88u-win11-firmware": {
      osScopeEs: "Windows 11 / ASUSWRT — firmware 3.0.0.4.388_24385 y herramienta de recuperación para RT-AX88U"
    },
    "compat-nvidia-rtx-4080-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — compatibilidad de GeForce Game Ready 621.47 WHQL para RTX 4080"
    },
    "compat-brother-hl-l2350dw-win11-x64": {
      osScopeEs: "Windows 11 de 64 bits — paquete Full Driver & Software L1 para HL-L2350DW"
    }
  });
  /* Phase 4 French (fr) Localization Overlay — Zero Arabic & Native Technical Phrasing */
  (function applyPhase4FrOverlay() {
    const P4 = window.FUNCTIVO_PHASE4;
    if (!P4) return;
    const LIC_FR = {
      "Open source — LGPL": "Open source — LGPL",
      "Open source — MPL 2.0": "Open source — MPL 2.0",
      "Free to use — Google terms": "Gratuit — conditions Google",
      "Free — Microsoft license": "Gratuit — licence Microsoft",
      "Open source — GPL-2.0+": "Open source — GPL-2.0+",
      "Open source — GPL-2.0": "Open source — GPL-2.0",
      "Open source — MIT": "Open source — MIT",
      "Open source — PSF License": "Open source — licence PSF",
      "Open source — GPL": "Open source — GPL",
      "Open source — GPL-3.0": "Open source — GPL-3.0",
      "Open source — GPL (GPLv2 or later)": "Open source — GPL (GPLv2 ou ultérieure)",
      "Open source — GPLv3": "Open source — GPLv3",
      "Open source — PostgreSQL License": "Open source — licence PostgreSQL",
      "See official Docker license terms": "Voir les conditions officielles de licence Docker"
    };
    const ARCH_FR = {
      "حسب نظام التشغيل": "Selon le système d’exploitation",
      "حسب المنصة": "Selon la plateforme",
      "حسب المنصة والتوزيعة الرسمية": "Selon la plateforme et la distribution officielle",
      "حسب المنصة — راجع صفحة Docker الرسمية": "Selon la plateforme — consultez la page officielle Docker",
      "حسب الحزمة التي تعرضها HP": "Selon le paquet proposé par HP",
      "حسب النظام والطراز": "Selon le système et le modèle",
      "حسب المنتج": "Selon le produit",
      "حسب الأداة": "Selon l’outil",
      "32-bit": "32 bits",
      "64-bit": "64 bits",
      "Intel/AMD 64-bit": "Intel/AMD 64 bits",
      "Embedded Router Firmware": "Micrologiciel embarqué du routeur"
    };
    const OS_NAME_FR = {
      "Windows 10 64-bit": "Windows 10 (64 bits)",
      "Windows 11 64-bit": "Windows 11 (64 bits)",
      "Windows 11 x64": "Windows 11 x64",
      "Windows 64-bit": "Windows (64 bits)",
      "Linux 64-bit": "Linux (64 bits)",
      "Linux (ISO Firmware)": "Linux (micrologiciel ISO)",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (micrologiciel embarqué)",
      "Windows 11 ARM (24H2 or later)": "Windows 11 ARM (24H2 ou ultérieur)"
    };
    const SIZE_FR = {
      "غير ثابت": "Variable",
      "يتحدد حسب الحزمة": "Selon le paquet",
      "حسب التحديث": "Selon la mise à jour",
      "حسب الحزمة": "Selon le paquet",
      "حسب الإصدار": "Selon la version"
    };
    const DRV_VER_FR = {
      "يُحدد بعد اختيار النظام": "Déterminée après sélection du système",
      "يتحدد حسب الطراز": "Déterminée selon le modèle",
      "التحديثات تُعرض بعد الفحص": "Mises à jour affichées après analyse",
      "يتحدد حسب المنتج": "Déterminée selon le produit",
      "يُحدد عبر أداة Samsung Magician": "Déterminée via Samsung Magician",
      "يُحدد حسب Service Tag والنظام": "Déterminée selon le Service Tag et le système",
      "يُحدد حسب نوع الجهاز والنظام": "Déterminée selon le type d’appareil et le système",
      "يُحدد حسب آخر إصدار في صفحة الدعم": "Déterminée selon la dernière version sur la page d’assistance",
      "يُحدد حسب نظام التشغيل في بوابة Intel": "Déterminée selon le système sur le portail Intel",
      "يُحدد حسب نظام التشغيل": "Déterminée selon le système d’exploitation",
      "يُحدد حسب النظام والقناة (WHQL)": "Déterminée selon le système et le canal (WHQL)",
      "يُحدد حسب نظام التشغيل والمنطقة": "Déterminée selon le système et la région",
      "26.11.2 WHQL (Recommended)": "26.11.2 WHQL (recommandé)",
      "Ver.1.01": "Ver. 1.01",
      "V7.20 (needs version re-check)": "V7.20 (version à revérifier)"
    };
    const CHANNEL_FR = {
      "General Availability": "Disponibilité générale",
      "Scoped release for new devices": "Version ciblée pour les nouveaux appareils",
      "Interim release": "Version intermédiaire",
      "Long-term support (LTS)": "Support à long terme (LTS)",
      "macOS release": "Version de macOS",
      "Current macOS release": "Version actuelle de macOS"
    };
    const SUPPORT_FR = {
      "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09": "Famille / Pro : 2028-10-10 · Entreprise / Éducation : 2029-10-09",
      "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10": "Famille / Pro : 2027-10-12 · Entreprise / Éducation : 2028-10-10",
      "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)": "2028-03-14 (Famille / Pro) · 2029-03-13 (Entreprise / Éducation)",
      "July 2027": "Juillet 2027",
      "May 2031 (standard support)": "Mai 2031 (support standard)",
      "Check by Mac model": "À vérifier selon le modèle de Mac",
      "Check by Mac model via Apple security releases": "À vérifier selon le modèle de Mac via les notes de sécurité Apple"
    };
    const BUILD_FR = {
      "26300.10253 (KB5143899 — out-of-band update 2026-12-11)": "26300.10253 (KB5143899 — mise à jour hors cycle du 2026-12-11)",
      "26200.10253 (KB5143899 — out-of-band update 2026-12-11)": "26200.10253 (KB5143899 — mise à jour hors cycle du 2026-12-11)",
      "28000.3784 (KB5143901 — out-of-band update 2026-12-11)": "28000.3784 (KB5143901 — mise à jour hors cycle du 2026-12-11)",
      "Not specified in verified data — 27.3.1": "Non précisé dans les données vérifiées — 27.3.1"
    };
    const LATEST_UPDATE_FR = {
      "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)": "KB5143899 — mise à jour cumulative hors cycle non liée à la sécurité (11 décembre 2026)",
      "KB5143901 — non-security out-of-band update (December 11, 2026)": "KB5143901 — mise à jour hors cycle non liée à la sécurité (11 décembre 2026)"
    };
    const SW_REQ_FR = {
      "7zip-26-06": "Choisissez le paquet correspondant à l’architecture du système ; l’éditeur recommande l’installateur EXE pour la plupart des utilisateurs Windows.",
      "libreoffice-26-8-3": "La page de téléchargement propose Windows x86-64 et ARM64, macOS Apple Silicon et Intel, ainsi que les paquets Linux DEB et RPM.",
      "google-chrome-159": "Les installateurs et mises à jour varient selon le système et l’architecture. La version 160 était en Early Stable pour un faible pourcentage lors de la vérification ; cette fiche enregistre la version Stable générale 159.",
      "mozilla-firefox-162": "Choisissez le système et la langue sur le site officiel Firefox et consultez les notes de version pour les changements propres à chaque plateforme.",
      "visual-studio-code-150": "Des téléchargements distincts sont disponibles pour Windows, macOS et Linux. Sélectionnez l’architecture correspondante.",
      "vlc-3-0-24": "Le portail officiel VideoLAN propose des paquets Windows (32 bits, 64 bits, ARM64), macOS, Linux et mobiles.",
      "git-2-98-0": "Des installateurs officiels et sources sont disponibles pour Linux, macOS et Windows ; choisissez le paquet adapté à votre système.",
      "nodejs-26-13-0-lts": "Privilégiez les versions Active LTS en production. Les installateurs officiels couvrent Windows, macOS et Linux (x64 et ARM64).",
      "python-3-15-3": "Téléchargez l’installateur adapté à votre système et architecture depuis python.org et isolez vos environnements virtuels par version mineure.",
      "blender-5-3": "Le rendu accéléré par GPU (Cycles) dépend d’une carte graphique prise en charge et de pilotes à jour.",
      "gimp-3-2-8": "Utilisez l’installateur officiel depuis gimp.org ou le canal de paquets vérifié de votre distribution Linux.",
      "obs-studio-33-0": "Prend en charge Windows 10 et 11, et macOS 13.0 ou ultérieur. Sous Linux, distribué via Flatpak (Flathub) et PPA pour Ubuntu 26.04 ou ultérieur.",
      "keepassxc-2-8-0": "Vérifiez toujours la signature numérique officielle et l’empreinte SHA-256 sur keepassxc.org avant l’installation.",
      "audacity-4-0-2": "Téléchargez exclusivement depuis audacityteam.org et vérifiez la compatibilité des extensions audio tierces avant toute mise à niveau majeure.",
      "software-postgresql": "Consultez la compatibilité système, la procédure de mise à niveau et les dates officielles de support sur postgresql.org avant déploiement.",
      "software-docker": "Disponible pour Mac, Windows et Linux. Les versions de plus de six mois ne sont plus téléchargeables via les canaux officiels."
    };
    const SW_NOTES_FR = {
      "7zip-26-06": "La page officielle liste les paquets Windows x64, x86 et ARM64 ainsi que les binaires Linux et macOS en ligne de commande. Évitez les miroirs non vérifiés.",
      "libreoffice-26-8-3": "Le numéro de version provient de la page officielle au moment de la vérification. Utilisez cette page pour choisir la langue, la plateforme et la branche.",
      "google-chrome-159": "Google a annoncé Chrome 159 Stable le 8 décembre 2026, avec un déploiement progressif sur plusieurs jours et semaines.",
      "mozilla-firefox-162": "Les notes de version officielles Mozilla documentent la séquence du canal Stable : 162.0 (2026-12-08), 162.0.1 (2026-12-15) et 162.0.2 (2026-12-21).",
      "visual-studio-code-150": "La page officielle des versions indique la version 1.150 publiée le 9 décembre 2026 pour Windows, macOS et Linux.",
      "vlc-3-0-24": "L’index officiel de VideoLAN répertorie le répertoire VLC 3.0.24 ainsi que les paquets Windows et macOS datés des 21–22 septembre 2026.",
      "git-2-98-0": "Le site officiel Git indique la version stable 2.98.0 datée du 21 décembre 2026. Évitez les miroirs non vérifiés.",
      "nodejs-26-13-0-lts": "La version 26.13.0 marque le passage de la branche Node.js 26 (Lithium) en Active LTS le 28 octobre 2026.",
      "python-3-15-3": "Version stable de maintenance de la série Python 3.15 (3.15.0 lancée le 9 octobre 2026 ; 3.15.3 publiée le 8 décembre 2026).",
      "blender-5-3": "Au 2026-12-30 : la version stable actuelle est Blender 5.3 (10 novembre 2026). La dernière version LTS est Blender 5.2.3 LTS (22 octobre 2026, support jusqu’en juillet 2028).",
      "gimp-3-2-8": "Le site officiel GIMP indique la version stable 3.2.8 datée du 2 novembre 2026.",
      "obs-studio-33-0": "Au 2026-12-30 : obsproject.com propose 33.0.3 (29 octobre 2026) sur sa page de téléchargement officielle.",
      "keepassxc-2-8-0": "Au 2026-12-30 : KeePassXC 2.8.0, première version stable de la série 2.8, a été publiée le 21 octobre 2026.",
      "audacity-4-0-2": "Le journal officiel d’Audacity indique la version stable 4.0.2 datée du 2 novembre 2026.",
      "software-postgresql": "Au 2026-12-31 : PostgreSQL 19 (19.0) a été publié le 19 novembre 2026 et est pris en charge jusqu’au 19 novembre 2031.",
      "software-docker": "Au 2026-12-31 : Docker Desktop 4.103.0 a été publié le 15 décembre 2026. Les versions antérieures de plus de six mois ne sont plus disponibles au téléchargement."
    };
    const OS_REQ_FR = {
      "windows-11-26h2": "Vérifiez la configuration requise de Windows 11 et l’éligibilité de l’appareil avant la mise à niveau. Les mises à jour de fonctionnalités peuvent être déployées progressivement.",
      "windows-11-25h2": "Vérifiez l’éligibilité de l’appareil et les mises à jour via Windows Update. Respectez l’édition et l’architecture.",
      "windows-11-26h1": "Confirmez l’éligibilité de votre appareil pour cette version ciblée. N’utilisez pas de support d’installation prévu pour un autre matériel.",
      "ubuntu-26-10": "La configuration requise varie selon l’environnement de bureau et les paquets. La page officielle liste les images disponibles.",
      "ubuntu-26-04-1-lts": "La page officielle recommande notamment un processeur double cœur 2 GHz, 6 Go de RAM et 25 Go de stockage.",
      "macos-27-golden-gate": "macOS 27 nécessite un Mac avec puce Apple Silicon. Ouvrez Mise à jour de logiciels dans Réglages Système pour vérifier la compatibilité.",
      "os-macos-latest": "Prend en charge les Mac Apple Silicon (dont MacBook Neo 2026, MacBook Air, MacBook Pro, iMac et Mac mini)."
    };
    const OS_NOTES_FR = {
      "windows-11-26h2": "Microsoft référence la mise à jour KB5143899 (build 26300.10253) pour 26H2 au 11 décembre 2026.",
      "windows-11-25h2": "Microsoft indique la disponibilité de 25H2 au 30 septembre 2025, et KB5143899 porte le build à 26200.10253.",
      "windows-11-26h1": "Dernier instantané vérifié : build 28000.3784 avec le correctif hors cycle KB5143901 du 11 décembre 2026.",
      "ubuntu-26-10": "Les versions intermédiaires d’Ubuntu bénéficient de neuf mois de mises à jour ; il ne s’agit pas d’une version LTS.",
      "ubuntu-26-04-1-lts": "La page officielle Ubuntu liste 26.04.1 LTS comme dernière version LTS lors de la vérification. Ubuntu Pro peut prolonger la maintenance.",
      "macos-27-golden-gate": "Instantané historique antérieur de macOS 27. Apple a publié la version 27.3 le 14 décembre 2026.",
      "os-macos-latest": "Au 2026-12-31 : macOS 27 Golden Gate a été lancé le 14 septembre 2026, avec la dernière version 27.3.1 (correctifs de sécurité du 21 décembre 2026)."
    };
    const localizeVersionFr = (v) => {
      if (!v) return "";
      const s = String(v).trim();
      if (DRV_VER_FR[s]) return DRV_VER_FR[s];
      return s
        .replace(/\(Latest,\s*as of\s+(\d{4}-\d{2}-\d{2})\)/gi, "(dernière version, au $1)")
        .replace(/\(as of\s+(\d{4}-\d{2}-\d{2})\)/gi, "(au $1)")
        .replace(/\(Recommended\)/gi, "(recommandé)")
        .replace(/\(needs version re-check\)/gi, "(version à revérifier)");
    };
    const localizeSizeFr = (s) => {
      if (!s) return "";
      const v = String(s).trim();
      if (SIZE_FR[v]) return SIZE_FR[v];
      return v.replace(/^(\d+)\.(\d+)\s*MB$/i, "$1,$2 Mo").replace(/^(\d+)\s*MB$/i, "$1 Mo");
    };
    const localizeSourceFr = (sources) => {
      if (!Array.isArray(sources)) return;
      for (const s of sources) {
        if (!s.usedForFr) {
          s.usedForFr = "Source officielle utilisée pour vérifier la version, la date et la compatibilité.";
        }
        if (s.titleEn && !s.titleFr && !/[\u0600-\u06FF]/.test(s.titleEn)) s.titleFr = s.titleEn;
        if (s.publisherEn && !s.publisherFr && !/[\u0600-\u06FF]/.test(s.publisherEn)) s.publisherFr = s.publisherEn;
      }
    };
    const frI18n = window.FUNCTIVO_PHASE4_I18N;
    for (const item of (P4.software || [])) {
      const ov = frI18n?.software?.[item.id]?.fr;
      if (ov) { item.titleFr = ov[0]; item.summaryFr = ov[1]; }
      item.versionFr = localizeVersionFr(item.version);
      item.publisherFr = item.publisherEn || item.publisher || "";
      item.licenseFr = LIC_FR[item.licenseEn] || item.licenseEn || "";
      item.architecturesFr = (item.architectures || []).map(a => ARCH_FR[a] || a);
      item.requirementsFr = SW_REQ_FR[item.id] || item.requirementsFr || "";
      item.notesFr = SW_NOTES_FR[item.id] || item.notesFr || "";
      localizeSourceFr(item.sources);
    }
    for (const item of (P4.operatingSystems || [])) {
      const ov = frI18n?.operatingSystems?.[item.id]?.fr;
      if (ov) { item.titleFr = ov[0]; item.summaryFr = ov[1]; }
      item.familyFr = item.familyEn || item.family || "";
      item.versionFr = localizeVersionFr(item.version);
      item.channelFr = CHANNEL_FR[item.channelEn] || item.channelEn || "";
      item.buildFr = BUILD_FR[item.buildEn] || item.buildEn || item.build || "";
      item.latestUpdateFr = LATEST_UPDATE_FR[item.latestUpdateEn] || item.latestUpdateEn || "";
      item.architectureFr = (item.architecture || []).map(a => ARCH_FR[a] || a);
      item.supportUntilFr = SUPPORT_FR[item.supportUntilEn] || item.supportUntilEn || "";
      item.requirementsFr = OS_REQ_FR[item.id] || item.requirementsFr || "";
      item.notesFr = OS_NOTES_FR[item.id] || item.notesFr || "";
      localizeSourceFr(item.sources);
    }
    const DRIVER_NAME_FR = {
      "Printer Driver": "Pilote d’imprimante",
      "Drivers and Utilities Combo Package Installer": "Installateur combiné de pilotes et utilitaires",
      "Universal Print Driver": "Pilote d’impression universel",
      "Software and Driver Downloads": "Téléchargements de logiciels et pilotes",
      "Game Ready / Studio / Production Branch": "Game Ready / Studio / Branche Production",
      "GeForce Game Ready Driver": "Pilote GeForce Game Ready",
      "Driver detection utility": "Utilitaire de détection de pilotes",
      "AMD Software / Chipset drivers": "Logiciels AMD / pilotes chipset",
      "AMD Software: Adrenalin Edition": "AMD Software : Adrenalin Edition",
      "Samsung Magician & NVMe Firmware": "Samsung Magician et micrologiciel NVMe",
      "BIOS / UEFI & OEM Driver Packages": "BIOS / UEFI et paquets de pilotes OEM",
      "BIOS / UEFI & OEM Drivers": "BIOS / UEFI et pilotes OEM",
      "ASUSWRT Router Firmware": "Micrologiciel routeur ASUSWRT",
      "Intel Graphics & Platform Drivers": "Pilotes graphiques et plateforme Intel",
      "AMD Software & Chipset Support": "Support logiciels AMD et chipset",
      "Monitor Driver, Firmware & Dell Display Manager": "Pilote moniteur, micrologiciel et Dell Display Manager",
      "Printer, Scanner & Firmware Packages": "Paquets imprimante, scanner et micrologiciel",
      "Full Driver & Software Package / Firmware Tool": "Pack complet pilotes et logiciels / outil micrologiciel",
      "Dell XPS 15 9530 System BIOS & Windows 11 Drivers": "BIOS système Dell XPS 15 9530 et pilotes Windows 11",
      "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)": "Utilitaire de mise à jour BIOS UEFI (N3YET88W / N3YUJ26W)",
      "ASUSWRT Firmware & Windows 11 Utility": "Micrologiciel ASUSWRT et utilitaire Windows 11",
      "GeForce Game Ready Driver (RTX 4080)": "Pilote GeForce Game Ready (RTX 4080)",
      "Full Driver & Software Package": "Pack complet de pilotes et logiciels",
      "Drivers & Downloads": "Pilotes et téléchargements",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Pilotes Intel Wireless Wi-Fi pour Windows 10 et Windows 11",
      "Intel Chipset Device Software (Chipset INF Utility)": "Logiciel pour périphériques de chipset Intel (utilitaire INF)",
      "ASUS ROG Maximus Z890 Hero UEFI BIOS": "BIOS UEFI ASUS ROG Maximus Z890 Hero",
      "NVIDIA Studio Driver": "Pilote NVIDIA Studio",
      "NVIDIA Linux x64 Display Driver (Production Branch)": "Pilote graphique NVIDIA Linux x64 (branche Production)",
      "Intel Arc & Iris Xe Graphics Driver": "Pilote graphique Intel Arc et Iris Xe",
      "Vulkan SDK for Windows": "SDK Vulkan pour Windows",
      "Epson Universal Print Driver": "Pilote d’impression universel Epson",
      "ScanGear Scanner Driver": "Pilote de numérisation ScanGear",
      "Printer Driver, Epson Scan 2 & Combo Package": "Pilote d’imprimante, Epson Scan 2 et pack combiné",
      "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)": "Pilotes MF V7.20 (UFR II, PCL6, PS3, ScanGear)",
      "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11": "Pilotes Intel Wireless Bluetooth pour Windows 10 et Windows 11",
      "Intel Ethernet Adapter Complete Driver Pack": "Pack complet de pilotes Intel Ethernet",
      "Intel Killer Performance Suite": "Suite Intel Killer Performance",
      "Win11 Auto Installation Program (NetAdapterCx)": "Programme d’installation automatique Win11 (NetAdapterCx)"
    };
    const DEVICE_FR = {
      "EcoTank L3250 Series": "Série EcoTank L3250",
      "L3250 Series (check supported model list)": "Série L3250 (vérifiez la liste des modèles pris en charge)",
      "GeForce products listed on the release page": "Produits GeForce listés sur la page de version",
      "Intel Graphics / Wireless / Ethernet and supported devices": "Graphiques / Wi-Fi / Ethernet Intel et périphériques compatibles",
      "Intel Chipset Platforms (incl. Intel Z890)": "Plateformes à chipset Intel (dont Intel Z890)",
      "Supported NVIDIA GPUs for creative and production apps": "GPU NVIDIA compatibles pour la création et la production",
      "Supported NVIDIA GPUs on Linux x64 systems": "GPU NVIDIA compatibles sous Linux x64",
      "Supported AMD Radeon Graphics": "Cartes graphiques AMD Radeon compatibles",
      "Windows systems and GPUs supporting the Vulkan API": "Systèmes Windows et GPU prenant en charge l’API Vulkan",
      "Epson printers compatible with Universal Print Driver": "Imprimantes Epson compatibles avec le pilote universel",
      "Canon imageCLASS MF455dw / MF450 Series": "Canon imageCLASS MF455dw / série MF450",
      "Compatible Intel Wireless Bluetooth adapters": "Adaptateurs Intel Wireless Bluetooth compatibles",
      "Most Intel Ethernet adapters": "La plupart des adaptateurs Intel Ethernet",
      "Intel Killer products (e.g., Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card)": "Produits Intel Killer (par ex. Killer Wi-Fi 7 BE1730x et carte PCIe Killer Wi-Fi 6E AX1675)",
      "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controllers": "Contrôleurs famille Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G"
    };
    for (const item of (P4.drivers || [])) {
      const ov = frI18n?.drivers?.[item.id]?.fr;
      if (ov) { item.titleFr = ov[0]; item.summaryFr = ov[1]; }
      item.manufacturerFr = item.manufacturerEn || item.manufacturer || "";
      item.deviceFr = DEVICE_FR[item.deviceEn] || item.deviceEn || item.device || "";
      item.driverNameFr = DRIVER_NAME_FR[item.driverNameEn] || item.driverNameEn || item.driverName || "";
      item.versionFr = localizeVersionFr(item.version);
      item.fileSizeFr = localizeSizeFr(item.fileSize);
      item.operatingSystemsFr = (item.operatingSystems || []).map(os => OS_NAME_FR[os] || os);
      item.architecturesFr = (item.architectures || []).map(a => ARCH_FR[a] || a);
      if (!item.compatibilityFr && item.summaryFr) item.compatibilityFr = item.summaryFr;
      if (!item.notesFr && item.summaryFr) item.notesFr = item.summaryFr;
      localizeSourceFr(item.sources);
    }
  })();

  /* Phase 5 German (de) localization overlay — strictly de, preserves base EN/AR fields */
  (function applyPhase4DeOverlay() {
    const DATA = window.FUNCTIVO_PHASE4;
    if (!DATA) return;
    const AR_RE = /[\u0600-\u06FF]/;
    const LIC_DE = {
      "Open source — LGPL": "Open Source — LGPL",
      "Open source — MPL 2.0": "Open Source — MPL 2.0",
      "Free to use — Google terms": "Kostenlos nutzbar — Google-Nutzungsbedingungen",
      "Free — Microsoft license": "Kostenlos — Microsoft-Lizenz",
      "Open source — GPL-2.0+": "Open Source — GPL-2.0+",
      "Open source — GPL-2.0": "Open Source — GPL-2.0",
      "Open source — MIT": "Open Source — MIT",
      "Open source — PSF License": "Open Source — PSF-Lizenz",
      "Open source — GPL": "Open Source — GPL",
      "Open source — GPL-3.0": "Open Source — GPL-3.0",
      "Open source — GPL (GPLv2 or later)": "Open Source — GPL (GPLv2 oder neuer)",
      "Open source — GPLv3": "Open Source — GPLv3",
      "Open source — PostgreSQL License": "Open Source — PostgreSQL-Lizenz",
      "See official Docker license terms": "Siehe offizielle Docker-Lizenzbedingungen"
    };
    const ARCH_DE = {
      "x64": "x64",
      "x86": "x86",
      "x86-64": "x86-64",
      "ARM64": "ARM64",
      "Linux ARM64": "Linux ARM64",
      "Apple Silicon": "Apple Silicon",
      "Intel Mac": "Intel Mac",
      "Intel/AMD 64-bit": "Intel/AMD 64-Bit",
      "DEB": "DEB",
      "RPM": "RPM",
      "Universal": "Universal",
      "Snap": "Snap",
      "32-bit": "32-Bit",
      "64-bit": "64-Bit",
      "Embedded Router Firmware": "Eingebettete Router-Firmware",
      "حسب نظام التشغيل": "Je nach Betriebssystem",
      "حسب المنصة": "Je nach Plattform",
      "حسب المنصة والتوزيعة الرسمية": "Je nach Plattform und offizieller Distribution",
      "حسب المنصة — راجع صفحة Docker الرسمية": "Je nach Plattform — siehe offizielle Docker-Seite",
      "حسب الحزمة التي تعرضها HP": "Je nach von HP bereitgestelltem Paket",
      "حسب النظام والطراز": "Je nach Betriebssystem und Modell",
      "حسب المنتج": "Je nach Produkt",
      "حسب الأداة": "Je nach Dienstprogramm"
    };
    const OS_NAME_DE = {
      "Windows 11": "Windows 11",
      "Windows 11 x64": "Windows 11 x64",
      "Windows 10": "Windows 10",
      "Windows 8": "Windows 8",
      "Windows 7": "Windows 7",
      "Linux": "Linux",
      "Windows": "Windows",
      "Windows 10 64-bit": "Windows 10 64-Bit",
      "Windows 8.1": "Windows 8.1",
      "Windows 11 64-bit": "Windows 11 64-Bit",
      "macOS": "macOS",
      "Linux (ISO Firmware)": "Linux (ISO-Firmware)",
      "Windows 11 ARM64": "Windows 11 ARM64",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (eingebettete Firmware)",
      "ASUSWRT": "ASUSWRT",
      "UEFI BIOS": "UEFI-BIOS",
      "Linux 64-bit": "Linux 64-Bit",
      "Windows 11 ARM (24H2 or later)": "Windows 11 ARM (24H2 oder neuer)",
      "Windows Server 2025": "Windows Server 2025",
      "Windows Server 2022": "Windows Server 2022",
      "Windows Server 2019": "Windows Server 2019",
      "Windows Server 2016": "Windows Server 2016",
      "Windows 64-bit": "Windows 64-Bit",
      "FreeBSD": "FreeBSD"
    };
    const CHANNEL_DE = {
      "General Availability": "Allgemeine Verfügbarkeit",
      "Scoped release for new devices": "Begrenzte Version für neue Geräte",
      "Interim release": "Zwischenversion",
      "Long-term support (LTS)": "Langzeitunterstützung (LTS)",
      "macOS release": "macOS-Version",
      "Current macOS release": "Aktuelle macOS-Version"
    };
    const SUPPORT_DE = {
      "windows-11-26h2": "Home / Pro: 10.10.2028 · Enterprise / Education: 09.10.2029",
      "windows-11-25h2": "Home / Pro: 12.10.2027 · Enterprise / Education: 10.10.2028",
      "windows-11-26h1": "14.03.2028 (Home / Pro) · 13.03.2029 (Enterprise / Education)",
      "ubuntu-26-10": "Juli 2027",
      "ubuntu-26-04-1-lts": "Mai 2031 (Standard-Support)",
      "macos-27-golden-gate": "Je nach Mac-Modell prüfen",
      "os-macos-latest": "Je nach Mac-Modell über Apple-Sicherheitsreleases prüfen"
    };
    const BUILD_DE = {
      "windows-11-26h2": "26300.10253 (KB5143899 — Out-of-Band-Update vom 11.12.2026)",
      "windows-11-25h2": "26200.10253 (KB5143899 — Out-of-Band-Update vom 11.12.2026)",
      "windows-11-26h1": "28000.3784 (KB5143901 — Out-of-Band-Update vom 11.12.2026)",
      "ubuntu-26-10": "26.10",
      "ubuntu-26-04-1-lts": "26.04.1",
      "macos-27-golden-gate": "27.2.1",
      "os-macos-latest": "In den verifizierten Daten nicht angegeben — 27.3.1"
    };
    const LATEST_UPDATE_DE = {
      "windows-11-26h2": "KB5143899 — nicht sicherheitsrelevantes kumulatives Out-of-Band-Update (11. Dezember 2026)",
      "windows-11-25h2": "KB5143899 — nicht sicherheitsrelevantes kumulatives Out-of-Band-Update (11. Dezember 2026)",
      "windows-11-26h1": "KB5143901 — nicht sicherheitsrelevantes Out-of-Band-Update (11. Dezember 2026)"
    };
    const SW_REQ_DE = {
      "7zip-26-06": "Wählen Sie das Paket passend zu Ihrer Systemarchitektur; das Projekt empfiehlt den EXE-Installer für die meisten Windows-Nutzer.",
      "libreoffice-26-8-3": "Die Download-Seite führt Windows x86-64 und ARM64, macOS Apple Silicon und Intel sowie Linux-Pakete als DEB und RPM auf.",
      "google-chrome-159": "Installations- und Update-Pakete variieren je nach Betriebssystem und Architektur. Version 160 befand sich zum Prüfzeitpunkt im Early-Stable-Kanal; dieser Eintrag dokumentiert die reguläre Stable-Version 159.",
      "mozilla-firefox-162": "Wählen Sie Betriebssystem und Sprache auf der offiziellen Firefox-Website und prüfen Sie die Versionshinweise auf plattformspezifische Änderungen.",
      "visual-studio-code-150": "Für Windows, macOS und Linux stehen separate Downloads bereit. Wählen Sie die passende Architektur; verwenden Sie kein Paket für eine andere Plattform.",
      "vlc-3-0-24": "Das offizielle Download-Portal von VideoLAN bietet Pakete für Windows (32-Bit, 64-Bit, ARM64), macOS, Linux und mobile Geräte.",
      "git-2-98-0": "Offizielle Quellcodes und Plattform-Installer stehen für Linux, macOS und Windows bereit; wählen Sie das Paket passend zu Ihrem Betriebssystem.",
      "nodejs-26-13-0-lts": "Für Produktivumgebungen sollten Active-LTS-Builds bevorzugt werden. Offizielle Installer decken Windows, macOS und Linux auf x64 und ARM64 ab.",
      "python-3-15-3": "Laden Sie den passenden Installer für Betriebssystem und Architektur von python.org herunter und halten Sie virtuelle Umgebungen je Nebenversion getrennt.",
      "blender-5-3": "GPU-beschleunigtes Rendering (Cycles) erfordert unterstützte Grafikhardware und aktuelle Betriebssystemtreiber.",
      "gimp-3-2-8": "Nutzen Sie den offiziellen Plattform-Installer von gimp.org oder den verifizierten Paketkanal Ihrer Linux-Distribution.",
      "obs-studio-33-0": "Unterstützt Windows 10 und 11 sowie macOS 13.0 oder neuer. Unter Linux erfolgt die Verteilung als Flatpak über Flathub sowie über ein PPA für Ubuntu 26.04 und neuer.",
      "keepassxc-2-8-0": "Prüfen Sie vor der Installation stets die offizielle digitale Signatur und die SHA-256-Prüfsumme auf keepassxc.org.",
      "audacity-4-0-2": "Laden Sie Audacity ausschließlich von audacityteam.org herunter und prüfen Sie vor größeren Upgrades die Kompatibilität von Audio-Plugins von Drittanbietern.",
      "software-postgresql": "Prüfen Sie vor der Bereitstellung die Betriebssystem-Kompatibilität, den Upgrade-Pfad und die offiziellen Support-Zeiträume auf postgresql.org.",
      "software-docker": "Verfügbar für Mac, Windows und Linux. Versionen, die älter als sechs Monate sind, stehen über offizielle Kanäle nicht mehr zum Download bereit."
    };
    const SW_NOTES_DE = {
      "7zip-26-06": "Die offizielle Seite listet Pakete für Windows x64, x86 und ARM64 sowie Kommandozeilen-Builds für Linux und macOS. Vermeiden Sie nicht verifizierte Download-Spiegel.",
      "libreoffice-26-8-3": "Die Versionsnummer stammt vom Prüfzeitpunkt auf der offiziellen Download-Seite. Wählen Sie dort Sprache, Plattform und Architektur.",
      "google-chrome-159": "Google gab Chrome 159 Stable am 8. Dezember 2026 bekannt; die Ausspielung erfolgt gestaffelt über Tage und Wochen. Verwechseln Sie Stable nicht mit Early Stable oder Beta.",
      "mozilla-firefox-162": "Offizielle Mozilla-Versionshinweise dokumentieren den Stable-Verlauf 162.0 (08.12.2026), 162.0.1 (15.12.2026) und 162.0.2 (21.12.2026).",
      "visual-studio-code-150": "Die offizielle Release-Seite führt Version 1.150 vom 9. Dezember 2026 mit Downloads für Windows, macOS und Linux auf.",
      "vlc-3-0-24": "Der offizielle VideoLAN-Dateiindex führt das Verzeichnis VLC 3.0.24 sowie Windows-/macOS-Pakete vom 21.–22. September 2026 auf. Vor Veröffentlichung oder Download erneut prüfen.",
      "git-2-98-0": "Die offizielle Git-Website führt die stabile Version 2.98.0 vom 21. Dezember 2026 auf. Vermeiden Sie nicht verifizierte Download-Spiegel.",
      "nodejs-26-13-0-lts": "Version 26.13.0 markiert am 28. Oktober 2026 den Übergang der Reihe Node.js 26 (Lithium) in den Active-LTS-Status.",
      "python-3-15-3": "Stabiles Wartungsrelease der Reihe Python 3.15 (3.15.0 erschien am 9. Oktober 2026; 3.15.3 am 8. Dezember 2026).",
      "blender-5-3": "Stand: 30.12.2026: Aktuelle stabile Version ist Blender 5.3 (10. November 2026). Aktuelles Langzeitrelease ist Blender 5.2.3 LTS (22. Oktober 2026); die 5.2-LTS-Reihe wird bis Juli 2028 unterstützt.",
      "gimp-3-2-8": "Die offizielle GIMP-Website führt die stabile Version 3.2.8 vom 2. November 2026 auf.",
      "obs-studio-33-0": "Stand: 30.12.2026: obsproject.com führt Version 33.0.3 (29. Oktober 2026) auf der offiziellen Download-Seite. GitHub zeigt Version 33.1.0 vom 29. Dezember 2026.",
      "keepassxc-2-8-0": "Stand: 30.12.2026: KeePassXC 2.8.0, die erste stabile Version der 2.8-Reihe, erschien am 21. Oktober 2026.",
      "audacity-4-0-2": "Das offizielle Audacity-Changelog führt die stabile Version 4.0.2 vom 2. November 2026 auf.",
      "software-postgresql": "Stand: 31.12.2026: PostgreSQL 19 (19.0) erschien am 19. November 2026 und wird bis zum 19. November 2031 unterstützt. Die vorherige Hauptversion PostgreSQL 18 steht bei 18.7 (12. November 2026) mit Support bis zum 14. November 2030.",
      "software-docker": "Stand: 31.12.2026: Docker Desktop 4.103.0 erschien am 15. Dezember 2026. Ältere Versionen über sechs Monate sind nicht mehr zum Download verfügbar. Builds ausschließlich über offizielle Docker-Kanäle beziehen."
    };
    const OS_REQ_DE = {
      "windows-11-26h2": "Prüfen Sie vor dem Upgrade die Systemanforderungen und die Geräteberechtigung für Windows 11. Funktionsupdates werden möglicherweise nicht gleichzeitig für jedes Gerät angeboten.",
      "windows-11-25h2": "Prüfen Sie Geräteberechtigung und Updates über Windows Update. Stimmen Sie Edition und Architektur vor Verwendung von Installationsmedien ab.",
      "windows-11-26h1": "Bestätigen Sie, dass Ihr Gerät für diese Version zugelassen ist. Verwenden Sie keine Installationsmedien oder Pakete für andere Geräte.",
      "ubuntu-26-10": "Die Anforderungen hängen von Desktop-Umgebung und Paketen ab. Die offizielle Download-Seite listet verfügbare Abbilder und Architekturen auf.",
      "ubuntu-26-04-1-lts": "Die Download-Seite empfiehlt unter anderem einen Dual-Core-Prozessor mit 2 GHz, 6 GB RAM und 25 GB Speicherplatz.",
      "macos-27-golden-gate": "macOS 27 erfordert einen Mac mit Apple Silicon. Öffnen Sie Softwareupdate in den Systemeinstellungen, bestätigen Sie Ihr Modell und erstellen Sie vor dem Upgrade ein Backup.",
      "os-macos-latest": "Unterstützt Macs mit Apple Silicon einschließlich MacBook Neo (2026), MacBook Air, MacBook Pro, iMac und Mac mini."
    };
    const OS_NOTES_DE = {
      "windows-11-26h2": "Microsoft führt Build 26300.10253 (KB5143899) für 26H2 am 11. Dezember 2026 auf. Der aktuelle Support-Artikel nennt ein eng begrenztes Problem mit dem Autodesk Desktop Connector; Hinweise vor dem Update prüfen.",
      "windows-11-25h2": "Microsoft nennt den 30. September 2025 als Verfügbarkeitsdatum für 25H2; KB5143899 aktualisiert das Build am 11. Dezember 2026 auf 26200.10253. Das Support-Ende unterscheidet sich zwischen Home/Pro und Enterprise/Education.",
      "windows-11-26h1": "Letzter geprüfter Stand: Build 28000.3784 mit Out-of-Band-Update KB5143901 vom 11. Dezember 2026. Microsoft beschränkt 26H1 auf neue Geräte und bietet es nicht als In-Place-Funktionsupdate von 24H2 oder 25H2 an.",
      "ubuntu-26-10": "Zwischenversionen erhalten im Ubuntu-Release-Zyklus neun Monate lang Updates; dies ist keine LTS-Version.",
      "ubuntu-26-04-1-lts": "Die Ubuntu-Download-Seite führte 26.04.1 LTS zum Prüfzeitpunkt als neueste LTS-Version. Ubuntu Pro kann die Unterstützung gemäß den offiziellen Bedingungen verlängern.",
      "macos-27-golden-gate": "Früherer historischer Stand von macOS 27. Apple hat Version 27.3 am 14. Dezember 2026 veröffentlicht; prüfen Sie den neueren Release-Eintrag. Die Update-Berechtigung ist modellabhängig.",
      "os-macos-latest": "Stand: 31.12.2026: macOS 27 Golden Gate erschien am 14. September 2026; neueste Version ist 27.3.1 (Sicherheitskorrekturen) vom 21. Dezember 2026. Vorherige Hauptversion macOS Tahoe 26 steht bei 26.7.5. Modellkompatibilität auf den offiziellen Apple-Supportseiten prüfen."
    };
    const DRIVER_NAME_DE = {
      "Printer Driver": "Druckertreiber",
      "Drivers and Utilities Combo Package Installer": "Kombi-Installationspaket aus Treibern und Dienstprogrammen",
      "Universal Print Driver": "Universeller Druckertreiber",
      "Software and Driver Downloads": "Software- und Treiber-Downloads",
      "Game Ready / Studio / Production Branch": "Game Ready / Studio / Production Branch",
      "GeForce Game Ready Driver": "GeForce Game Ready-Treiber",
      "Driver detection utility": "Dienstprogramm zur Treibererkennung",
      "AMD Software / Chipset drivers": "AMD Software / Chipsatztreiber",
      "AMD Software: Adrenalin Edition": "AMD Software: Adrenalin Edition",
      "Samsung Magician & NVMe Firmware": "Samsung Magician & NVMe-Firmware",
      "BIOS / UEFI & OEM Driver Packages": "BIOS-/UEFI- und OEM-Treiberpakete",
      "BIOS / UEFI & OEM Drivers": "BIOS-/UEFI- und OEM-Treiber",
      "ASUSWRT Router Firmware": "ASUSWRT-Router-Firmware",
      "Intel Graphics & Platform Drivers": "Intel Grafik- und Plattformtreiber",
      "AMD Software & Chipset Support": "AMD Software- und Chipsatz-Support",
      "Monitor Driver, Firmware & Dell Display Manager": "Monitortreiber, Firmware & Dell Display Manager",
      "Printer, Scanner & Firmware Packages": "Drucker-, Scanner- und Firmware-Pakete",
      "Full Driver & Software Package / Firmware Tool": "Vollständiges Treiber- & Softwarepaket / Firmware-Tool",
      "Dell XPS 15 9530 System BIOS & Windows 11 Drivers": "Dell XPS 15 9530 System-BIOS & Windows-11-Treiber",
      "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)": "UEFI-BIOS-Update-Dienstprogramm (N3YET88W / N3YUJ26W)",
      "ASUSWRT Firmware & Windows 11 Utility": "ASUSWRT-Firmware & Windows-11-Dienstprogramm",
      "GeForce Game Ready Driver (RTX 4080)": "GeForce Game Ready-Treiber (RTX 4080)",
      "Full Driver & Software Package": "Vollständiges Treiber- und Softwarepaket",
      "Drivers & Downloads": "Treiber & Downloads",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Intel Wireless Wi-Fi-Treiber für Windows 10 und Windows 11",
      "Intel Chipset Device Software (Chipset INF Utility)": "Intel Chipsatz-Gerätesoftware (Chipset INF Utility)",
      "ASUS ROG Maximus Z890 Hero UEFI BIOS": "ASUS ROG Maximus Z890 Hero UEFI-BIOS",
      "NVIDIA Studio Driver": "NVIDIA Studio-Treiber",
      "NVIDIA Linux x64 Display Driver (Production Branch)": "NVIDIA Linux-x64-Grafiktreiber (Production Branch)",
      "Intel Arc & Iris Xe Graphics Driver": "Intel Arc & Iris Xe-Grafiktreiber",
      "Vulkan SDK for Windows": "Vulkan SDK für Windows",
      "Epson Universal Print Driver": "Universeller Epson-Druckertreiber",
      "ScanGear Scanner Driver": "ScanGear-Scannertreiber",
      "Printer Driver, Epson Scan 2 & Combo Package": "Druckertreiber, Epson Scan 2 & Kombi-Paket",
      "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)": "MF-Treiber V7.20 (UFR II, PCL6, PS3, ScanGear)",
      "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11": "Intel Wireless Bluetooth-Treiber für Windows 10 und Windows 11",
      "Intel Ethernet Adapter Complete Driver Pack": "Vollständiges Intel-Ethernet-Adapter-Treiberpaket",
      "Intel Killer Performance Suite": "Intel Killer Performance Suite",
      "Win11 Auto Installation Program (NetAdapterCx)": "Auto-Installationsprogramm für Windows 11 (NetAdapterCx)"
    };
    const DEVICE_DE = {
      "EcoTank L3250 Series": "EcoTank-L3250-Serie",
      "L3250 Series (check supported model list)": "L3250-Serie (unterstützte Modellliste prüfen)",
      "LaserJet Pro MFP 4103fdw": "LaserJet Pro MFP 4103fdw",
      "GeForce / RTX GPU": "GeForce-/RTX-Grafikkarte",
      "GeForce products listed on the release page": "Auf der Release-Seite aufgeführte GeForce-Produkte",
      "Intel Graphics / Wireless / Ethernet and supported devices": "Intel Grafik / WLAN / Ethernet und unterstützte Geräte",
      "Radeon / Ryzen / Chipsets": "Radeon / Ryzen / Chipsätze",
      "Ryzen 5 9600X — Radeon Graphics": "Ryzen 5 9600X — Radeon-Grafik",
      "990 PRO NVMe SSD (2TB / MZ-V9P2T0B)": "990 PRO NVMe SSD (2 TB / MZ-V9P2T0B)",
      "XPS 13 9345": "XPS 13 9345",
      "ThinkPad X1 Carbon Gen 12 (21KC / 21KD)": "ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      "RT-AX88U Pro": "RT-AX88U Pro",
      "Core Ultra 7 265K": "Core Ultra 7 265K",
      "Ryzen 7 9800X3D": "Ryzen 7 9800X3D",
      "Radeon RX 7900 XTX": "Radeon RX 7900 XTX",
      "UltraSharp U2724DE": "UltraSharp U2724DE",
      "EcoTank ET-2850": "EcoTank ET-2850",
      "HL-L2460DW": "HL-L2460DW",
      "Dell XPS 15 (9530)": "Dell XPS 15 (9530)",
      "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)": "Lenovo ThinkPad X1 Carbon Gen 12 (21KC / 21KD)",
      "ASUS RT-AX88U": "ASUS RT-AX88U",
      "NVIDIA GeForce RTX 4080": "NVIDIA GeForce RTX 4080",
      "Brother HL-L2350DW": "Brother HL-L2350DW",
      "HP Color LaserJet Pro MFP 4303fdw": "HP Color LaserJet Pro MFP 4303fdw",
      "Canon imageCLASS MF455dw": "Canon imageCLASS MF455dw",
      "Intel Wi-Fi 6E AX211 (Gig+)": "Intel Wi-Fi 6E AX211 (Gig+)",
      "Intel Chipset Platforms (incl. Intel Z890)": "Intel-Chipsatzplattformen (inkl. Intel Z890)",
      "ASUS ROG Maximus Z890 Hero": "ASUS ROG Maximus Z890 Hero",
      "Supported NVIDIA GPUs for creative and production apps": "Unterstützte NVIDIA-GPUs für Kreativ- und Produktionsanwendungen",
      "Supported NVIDIA GPUs on Linux x64 systems": "Unterstützte NVIDIA-GPUs auf Linux-x64-Systemen",
      "Supported AMD Radeon Graphics": "Unterstützte AMD-Radeon-Grafik",
      "Intel Arc Graphics and Core processors with integrated graphics": "Intel-Arc-Grafik und Core-Prozessoren mit integrierter Grafik",
      "Windows systems and GPUs supporting the Vulkan API": "Windows-Systeme und GPUs mit Vulkan-API-Unterstützung",
      "Epson printers compatible with Universal Print Driver": "Epson-Drucker mit Unterstützung für den universellen Druckertreiber",
      "Canon CanoScan LiDE 400": "Canon CanoScan LiDE 400",
      "Epson EcoTank L3250 (L3251)": "Epson EcoTank L3250 (L3251)",
      "Canon imageCLASS MF455dw / MF450 Series": "Canon imageCLASS MF455dw / MF450-Serie",
      "Compatible Intel Wireless Bluetooth adapters": "Kompatible Intel Wireless Bluetooth-Adapter",
      "Most Intel Ethernet adapters": "Die meisten Intel-Ethernet-Adapter",
      "Intel Killer products (e.g., Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card)": "Intel-Killer-Produkte (z. B. Killer Wi-Fi 7 BE1730x und Killer Wi-Fi 6E AX1675 PCIe-Karte)",
      "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controllers": "Realtek PCIe FE / GbE / 2,5GbE / 5G / 10G Controller-Familie"
    };
    const SIZE_DE = {
      "غير ثابت": "Nicht festgelegt",
      "يتحدد حسب الحزمة": "Je nach Paket",
      "حسب التحديث": "Je nach Update",
      "حسب الحزمة": "Je nach Paket",
      "حسب الإصدار": "Je nach Version"
    };
    const DRV_VER_DE = {
      "يُحدد بعد اختيار النظام": "Nach Systemauswahl festgelegt",
      "يتحدد حسب الطراز": "Je nach Modell",
      "التحديثات تُعرض بعد الفحص": "Updates werden nach Prüfung angezeigt",
      "يتحدد حسب المنتج": "Je nach Produkt",
      "يُحدد عبر أداة Samsung Magician": "Über Samsung Magician ermittelt",
      "يُحدد حسب Service Tag والنظام": "Je nach Service-Tag und System",
      "يُحدد حسب نوع الجهاز والنظام": "Je nach Gerätetyp und System",
      "يُحدد حسب آخر إصدار في صفحة الدعم": "Je nach aktueller Version auf der Support-Seite",
      "يُحدد حسب نظام التشغيل في بوابة Intel": "Je nach Betriebssystem im Intel-Portal",
      "يُحدد حسب نظام التشغيل": "Je nach Betriebssystem",
      "يُحدد حسب النظام والقناة (WHQL)": "Je nach System und Kanal (WHQL)",
      "يُحدد حسب نظام التشغيل والمنطقة": "Je nach Betriebssystem und Region"
    };
    const SRC_USED_DE = {
      "الإصدار 26.06 وتاريخ النشر وأنظمة ومعماريات الحزم وروابط التنزيل الرسمية.": "Version 26.06, Veröffentlichungsdatum, unterstützte Systeme/Architekturen und offizielle Download-Links.",
      "رقم الإصدار 26.8.3 وحزم المنصات والمعماريات والترخيص الرسمي MPL 2.0.": "Versionsnummer 26.8.3, Plattform-/Architekturpakete und offizielle Lizenz MPL 2.0.",
      "رقم الإصدار المستقر 159 وتاريخ الإعلان وقنوات الإصدار والتمييز عن Early Stable 160.": "Stabile Version 159, Ankündigungsdatum, Release-Kanäle und Abgrenzung zu Early Stable 160.",
      "رقم إصدار Firefox 162.0.2 وتاريخ إتاحته في 21 ديسمبر 2026 وإصلاح الاستقرار الموثق.": "Firefox-Version 162.0.2, Verfügbarkeit am 21. Dezember 2026 und dokumentierte Stabilitätskorrektur.",
      "رقم إصدار Firefox 162.0.1 وتاريخ إتاحته في 15 ديسمبر 2026 وإصلاحات الاستقرار وإتاحة النقر بالماوس الأوسط.": "Firefox-Version 162.0.1, Verfügbarkeit am 15. Dezember 2026, Stabilitätskorrekturen und Mittelklick-Unterstützung.",
      "رقم إصدار Firefox 162.0 وتاريخ إتاحته لقناة Release في 8 ديسمبر 2026.": "Firefox-Version 162.0 und Freigabe im Release-Kanal am 8. Dezember 2026.",
      "رقم الإصدار وتاريخ الإصدار والحزم المتاحة للمنصات والمعماريات.": "Versionsnummer, Veröffentlichungsdatum sowie verfügbare Pakete nach Plattform und Architektur.",
      "وصف البرنامج وصفحة التنزيل الرسمية والترخيص GPL-2.0+ والمنصات المدعومة.": "Programmbeschreibung, offizielle Download-Seite, Lizenz GPL-2.0+ und unterstützte Plattformen.",
      "التحقق من وجود حزم 3.0.24 لـ Windows 32-bit و64-bit وARM64 وتواريخ ملفات الإصدار في 21–22 سبتمبر 2026.": "Prüfung der 3.0.24-Pakete für Windows 32-Bit, 64-Bit und ARM64 sowie der Dateidaten vom 21.–22. September 2026.",
      "توثيق التسمية Vetinari والإصدار الخامس والعشرين من فرع 3.0 وترقية FFmpeg المدمجة من 4.4 إلى 8.1.2 ودعم Flatpak واستمرار تطوير VLC 4.0.": "Dokumentation des Namens Vetinari (25. Version von 3.0), FFmpeg-Upgrade von 4.4 auf 8.1.2, Flatpak-Unterstützung und Weiterentwicklung von VLC 4.0.",
      "تأكيد الإصدار المستقر 2.98.0 وتاريخ الإصدار 21 ديسمبر 2026 ورابط التنزيل الرسمي.": "Bestätigung der stabilen Version 2.98.0 vom 21. Dezember 2026 und des offiziellen Download-Links.",
      "توثيق انتقال خط Node.js 26 (Lithium) إلى Active LTS عبر الإصدار 26.13.0 بتاريخ 28 أكتوبر 2026.": "Dokumentation des Übergangs von Node.js 26 (Lithium) in Active LTS mit Version 26.13.0 am 28. Oktober 2026.",
      "تأكيد الإصدار المستقر Python 3.15.3 بتاريخ 8 ديسمبر 2026 وتاريخ إطلاق السلسلة 3.15.0.": "Bestätigung der stabilen Version Python 3.15.3 (8. Dezember 2026) und des Starts der Reihe 3.15.0.",
      "الموقع الرسمي وسلسلة الدعم طويل الأمد Blender 5.2 LTS.": "Offizielle Website und Langzeitversion Blender 5.2 LTS.",
      "تأكيد الإصدار المستقر Blender 5.3 (10 نوفمبر 2026) وBlender 5.2.3 LTS (22 أكتوبر 2026).": "Bestätigung von Blender 5.3 (10. November 2026) und Blender 5.2.3 LTS (22. Oktober 2026).",
      "تأكيد رقم الإصدار المستقر 3.2.8 وتاريخ إطلاقه 2 نوفمبر 2026.": "Bestätigung der stabilen Version 3.2.8 vom 2. November 2026.",
      "الوصف الرسمي ومتطلبات الأنظمة والترخيص GPLv2 أو أحدث.": "Offizielle Beschreibung, Systemanforderungen und Lizenz GPLv2 oder neuer.",
      "تأكيد الإصدار 33.0.3 (29 أكتوبر 2026) على صفحة التنزيل الرسمية ومتطلبات Linux.": "Bestätigung von Version 33.0.3 (29. Oktober 2026) auf der offiziellen Download-Seite sowie Linux-Anforderungen.",
      "تأكيد الإصدار المستقر KeePassXC 2.8.0 (أول إصدار مستقر من سلسلة 2.8) بتاريخ 21 أكتوبر 2026 وترخيص GPLv3.": "Bestätigung von KeePassXC 2.8.0 (erste stabile 2.8-Version) vom 21. Oktober 2026 und Lizenz GPLv3.",
      "تأكيد الإصدار المستقر Audacity 4.0.2 وتاريخ الإصدار 2 نوفمبر 2026.": "Bestätigung der stabilen Version Audacity 4.0.2 vom 2. November 2026.",
      "التعريف الرسمي بنظام قواعد البيانات العلائقي-كائني PostgreSQL.": "Offizielle Definition des objektrelationalen Datenbanksystems PostgreSQL.",
      "تأكيد PostgreSQL 19.0 (2026-11-19، الدعم حتى 2031-11-19) وPostgreSQL 18.7 (2026-11-12، الدعم حتى 2030-11-14) والترخيص PostgreSQL License.": "Bestätigung von PostgreSQL 19.0 (19.11.2026, Support bis 19.11.2031), PostgreSQL 18.7 (12.11.2026, Support bis 14.11.2030) und der PostgreSQL-Lizenz.",
      "التعريف الرسمي لتطبيق Docker Desktop ومنصات Mac وWindows وLinux.": "Offizielle Beschreibung von Docker Desktop für Mac, Windows und Linux.",
      "تأكيد إصدار Docker Desktop 4.103.0 بتاريخ 15 ديسمبر 2026 وعدم توفر الإصدارات الأقدم من ستة أشهر للتنزيل.": "Bestätigung von Docker Desktop 4.103.0 (15. Dezember 2026) und Hinweis, dass Versionen älter als sechs Monate nicht mehr zum Download stehen.",
      "نسخ Windows 11 وتواريخ الإتاحة والبناء ودورات الدعم وملاحظة 26H1.": "Windows-11-Versionen, Verfügbarkeitsdaten, Builds, Supportzyklen und Hinweis zu 26H1.",
      "صفحة التنزيل والترقية الرسمية.": "Offizielle Download- und Upgrade-Seite.",
      "تأكيد بناء 26H2 26300.10253 وبناء 25H2 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني؛ وحالة المشكلات المعروفة كما تظهر في صفحة الدعم الحالية وقت التحقق.": "Bestätigung von Build 26300.10253 (26H2) und 26200.10253 (25H2) vom 11. Dezember 2026 als nicht sicherheitsrelevantes Out-of-Band-Update sowie Status bekannter Probleme.",
      "تاريخ الإتاحة والبناء الحالي وتواريخ انتهاء الدعم لنسخة 25H2.": "Verfügbarkeitsdatum, aktuelles Build und Support-Enddaten für Version 25H2.",
      "تاريخ الإتاحة وآخر بناء منشور وتواريخ انتهاء الدعم وملاحظة أهلية 26H1؛ تمت مراجعة اللقطة في 16 ديسمبر 2026.": "Verfügbarkeitsdatum, letztes Build, Support-Ende und Berechtigungshinweis für 26H1 (geprüft am 16. Dezember 2026).",
      "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.": "Offizielle Download-Seite; Paketverfügbarkeit hängt von der Geräteberechtigung ab.",
      "تأكيد البناء 28000.3784 وتاريخ التحديث 11 ديسمبر 2026 وتصنيفه كتحديث خارج النطاق غير أمني.": "Bestätigung von Build 28000.3784 vom 11. Dezember 2026 als nicht sicherheitsrelevantes Out-of-Band-Update.",
      "اسم الإصدار وتاريخ إطلاقه ونهاية الدعم القياسي.": "Versionsname, Veröffentlichungsdatum und Ende des Standard-Supports.",
      "مدة دعم الإصدارات المرحلية ودورة النشر.": "Supportdauer für Zwischenversionen und Veröffentlichungszyklus.",
      "الإصدار LTS المتاح والمعماريات ومتطلبات النظام المقترحة.": "Verfügbare LTS-Version, Architekturen und empfohlene Systemanforderungen.",
      "تاريخ إصدار Ubuntu 26.04.1 LTS ونهاية الدعم القياسي في مايو 2031.": "Veröffentlichungsdatum von Ubuntu 26.04.1 LTS und Ende des Standard-Supports im Mai 2031.",
      "فترات الدعم القياسي لإصدارات LTS والمرحلية.": "Standard-Supportzeiträume für LTS- und Zwischenversionen.",
      "رقم الإصدار 27.2.1 وتاريخ الإصدار 9 نوفمبر 2026.": "Versionsnummer 27.2.1 und Veröffentlichungsdatum 9. November 2026.",
      "متطلب Apple silicon وخطوات تحديث macOS 27 من Software Update.": "Anforderung an Apple Silicon und Update-Schritte für macOS 27 über Softwareupdate.",
      "قائمة أجهزة Mac المتوافقة مع macOS 27.": "Liste der mit macOS 27 kompatiblen Mac-Modelle.",
      "قائمة إصدارات macOS وتوافق أجهزة Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini.": "Liste der macOS-Versionen und Kompatibilität von Apple-Silicon-Macs inkl. MacBook Neo (2026), MacBook Air, MacBook Pro, iMac und Mac mini.",
      "توثيق macOS 27 Golden Gate (2026-09-14) وآخر إصدار 27.3.1 (2026-12-21) وmacOS Tahoe 26 (26.7.5).": "Dokumentation von macOS 27 Golden Gate (14.09.2026), aktueller Version 27.3.1 (21.12.2026) und macOS Tahoe 26 (26.7.5).",
      "اسم الطراز، رقم إصدار برنامج تشغيل الطابعة 3.80.05، التاريخ والحجم وتوافق Windows 11 x64.": "Modellname, Druckertreiberversion 3.80.05, Datum, Größe und Windows-11-x64-Kompatibilität.",
      "اسم الحزمة والإصدار والتاريخ واسم الملف والحجم في صفحة Epson المهيأة لنظام Windows 11 x64.": "Paketname, Version, Datum, Dateiname und Größe auf der Epson-Seite für Windows 11 x64.",
      "إصدار Universal Print Driver 2.123.00 وتاريخه وحجمه ضمن قائمة Windows 11 x64.": "Universal Print Driver 2.123.00, Datum und Größe in der Liste für Windows 11 x64.",
      "تحديد الطراز وخيارات أنظمة التشغيل التي يتيحها محدد التعريفات الرسمي.": "Modellauswahl und Betriebssystemoptionen in der offiziellen Treiberauswahl.",
      "حقول اختيار المنتج والطراز ونظام التشغيل وفروع التعريفات الرسمية.": "Auswahlfelder für Produkt, Modell, Betriebssystem und offizielle Treiberzweige.",
      "رقم الإصدار 621.47 WHQL وتاريخ 1 ديسمبر 2026 وحجم 987.63 MB وأنظمة Windows 10 64-bit وWindows 11 وتحذير تعريفات أجهزة المحمول OEM.": "Version 621.47 WHQL vom 1. Dezember 2026 (987,63 MB) für Windows 10 64-Bit/Windows 11 sowie Hinweis zu OEM-Laptop-Treibern.",
      "صفحة تفاصيل تعريف NVIDIA الرسمية لمرجع البطاقات المدعومة.": "Offizielle NVIDIA-Treiberdetailseite als Referenz für unterstützte Grafikkarten.",
      "التحقق من المعرّف العام PCI\\VEN_10DE&DEV_2B85 لبطاقة GeForce RTX 5090.": "Prüfung der allgemeinen Kennung PCI\\VEN_10DE&DEV_2B85 für die GeForce RTX 5090.",
      "وصف الأداة وآلية اكتشاف العتاد المدعوم وروابط الحصول عليها.": "Beschreibung des Dienstprogramms, Erkennung unterstützter Hardware und Download-Links.",
      "أنظمة التشغيل المدعومة وخطوات الاستخدام وحدود الدعم.": "Unterstützte Betriebssysteme, Anwendungsschritte und Support-Grenzen.",
      "أنواع المنتجات ومسارات تنزيل التعريفات والموارد الرسمية.": "Produktkategorien, Treiber-Downloadpfade und offizielle Ressourcen.",
      "إصدار Adrenalin 26.11.2 WHQL وحجم 941 MB وتاريخ 18 نوفمبر 2026 ودعم Windows 11/10 64-bit وتحذير تعريفات OEM.": "Adrenalin 26.11.2 WHQL (941 MB, 18. November 2026), Windows 11/10 64-Bit und OEM-Treiberhinweis.",
      "توثيق أداة Samsung Magician الرسمية وتحديثات Firmware لوحدات NVMe SSD.": "Dokumentation des offiziellen Samsung-Magician-Tools und von Firmware-Updates für NVMe-SSDs.",
      "تحديد بوابة BIOS وتعريفات OEM الرسمية لطراز Dell XPS 13 9345.": "Offizielles BIOS- und OEM-Treiberportal für Dell XPS 13 9345.",
      "بوابة تنزيل BIOS وتعريفات OEM الرسمية لجهاز ThinkPad X1 Carbon Gen 12.": "Offizielles BIOS- und OEM-Treiber-Downloadportal für ThinkPad X1 Carbon Gen 12.",
      "توثيق بوابة Firmware الرسمية لطراز ASUS RT-AX88U Pro.": "Offizielles Firmware-Portal für ASUS RT-AX88U Pro.",
      "تحديد صفحة التنزيلات والتعريفات الرسمية لمعالج Intel Core Ultra 7 265K.": "Offizielle Download- und Treiberseite für Intel Core Ultra 7 265K.",
      "بوابة التعريفات الرسمية لمعالج AMD Ryzen 7 9800X3D.": "Offizielles Treiberportal für AMD Ryzen 7 9800X3D.",
      "توثيق بوابة Adrenalin الرسمية لبطاقة Radeon RX 7900 XTX.": "Offizielles Adrenalin-Portal für Radeon RX 7900 XTX.",
      "بوابة تعريفات وتحديثات Firmware الرسمية لشاشة Dell UltraSharp U2724DE.": "Offizielles Treiber- und Firmware-Portal für Dell UltraSharp U2724DE.",
      "توثيق بوابة التعريفات والـ Firmware الرسمية لطابعة Epson EcoTank ET-2850.": "Offizielles Treiber- und Firmware-Portal für Epson EcoTank ET-2850.",
      "بوابة التعريفات وتحديثات Firmware الرسمية لطابعة Brother HL-L2460DW.": "Offizielles Treiber- und Firmware-Portal für Brother HL-L2460DW.",
      "رقم إصدار System BIOS 1.33.0 وتاريخ الإصدار 13 سبتمبر 2026 وتوافق Windows 11 لطراز Dell XPS 15 9530.": "System-BIOS 1.33.0 vom 13. September 2026 und Windows-11-Kompatibilität für Dell XPS 15 9530.",
      "إصدار UEFI BIOS 1.53 (N3YET88W) والحزمة N3YUJ26W وتاريخ 7 ديسمبر 2026 وتوافق Windows 11.": "UEFI-BIOS 1.53 (N3YET88W), Paket N3YUJ26W vom 7. Dezember 2026 und Windows-11-Kompatibilität.",
      "توثيق إصدار ASUSWRT Firmware 3.0.0.4.388_24385 بتاريخ 17 أبريل 2026 وأداة Windows 11 من صفحة الدعم الرسمية.": "ASUSWRT-Firmware 3.0.0.4.388_24385 vom 17. April 2026 und Windows-11-Dienstprogramm von der offiziellen Support-Seite.",
      "التحقق من توافق بطاقة RTX 4080 مع تعريف GeForce Game Ready 621.47 WHQL على Windows 11 من صفحة الدعم الرسمية.": "Prüfung der Kompatibilität von RTX 4080 mit GeForce Game Ready 621.47 WHQL unter Windows 11.",
      "توثيق حزمة Full Driver & Software Package إصدار L1 وتاريخ 6 أغسطس 2026 لنظام Windows 11.": "Dokumentation des vollständigen Treiber- & Softwarepakets L1 vom 6. August 2026 für Windows 11.",
      "صفحة محدد التعريفات الرسمية لسلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.": "Offizielle Treiberauswahlseite für die Serie HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.",
      "صفحة الدعم ومحدد أنظمة التشغيل الرسمية لطابعة Canon imageCLASS MF455dw.": "Offizielle Support- und Betriebssystem-Auswahlseite für Canon imageCLASS MF455dw.",
      "توثيق حزمة تعريف Wi-Fi إصدار 24.90.0 وتاريخ 2026-12-08 لنظامي Windows 10 وWindows 11 (64-bit).": "Dokumentation des Wi-Fi-Treiberpakets 24.90.0 vom 08.12.2026 für Windows 10 und Windows 11 (64-Bit).",
      "صفحة الدعم الرسمية لمحول Intel Wi-Fi 6E AX211 (Gig+).": "Offizielle Support-Seite für den Adapter Intel Wi-Fi 6E AX211 (Gig+).",
      "توثيق معرّفات العتاد PCI\\VEN_8086&DEV_51F0 و51F1 و7AF0 وحزمة OEM لأجهزة HP.": "Dokumentation der Hardware-IDs PCI\\VEN_8086&DEV_51F0, 51F1 und 7AF0 sowie des HP-OEM-Pakets.",
      "توثيق إصدار 10.1.20658.8883 (Latest) وتوافق Windows 11 x64 وWindows 10 واستبدال 10.1.20398.8776.": "Dokumentation von Version 10.1.20658.8883 (neueste Version), Kompatibilität mit Windows 11 x64/Windows 10 und Ablösung von 10.1.20398.8776.",
      "توثيق UEFI BIOS إصدار 3503 (15.87 MB) بتاريخ 2026-12-04 والإصدارين السابقين 3202 (2026-05-08) و3103 للوحة ROG Maximus Z890 Hero.": "Dokumentation von UEFI-BIOS 3503 (15,87 MB) vom 04.12.2026 sowie der Vorgängerversionen 3202 (08.05.2026) und 3103 für ROG Maximus Z890 Hero.",
      "توثيق إصدار NVIDIA Studio Driver 621.47 WHQL وتاريخ 2026-12-01 وتوافقه مع Windows 10/11 x64.": "Dokumentation von NVIDIA Studio Driver 621.47 WHQL vom 01.12.2026 und Windows-10/11-x64-Kompatibilität.",
      "توثيق إصدار Production Branch 595.91.07 لأنظمة Linux x64.": "Dokumentation des Production Branch 595.91.07 für Linux-x64-Systeme.",
      "توثيق حزمة Adrenalin Edition 26.12.1 WHQL وتاريخ تحديث الملاحظات في 16 ديسمبر 2026.": "Dokumentation von Adrenalin Edition 26.12.1 WHQL und der am 16. Dezember 2026 aktualisierten Hinweise.",
      "توثيق تعريف Intel Arc Graphics 32.0.101.9261 WHQL وتاريخ 11 ديسمبر 2026.": "Dokumentation des Intel-Arc-Grafiktreibers 32.0.101.9261 WHQL vom 11. Dezember 2026.",
      "توثيق إصدار Vulkan SDK 1.4.370.0 لنظام Windows وتاريخ 15 ديسمبر 2026.": "Dokumentation von Vulkan SDK 1.4.370.0 für Windows vom 15. Dezember 2026.",
      "توثيق إصدار Epson Universal Print Driver v2.122.00 وتاريخ 15 مايو 2026 ودعم ARM.": "Dokumentation von Epson Universal Print Driver v2.122.00 (15. Mai 2026) und ARM-Unterstützung.",
      "بوابة التنزيل الرسمية لتعريفات Epson.": "Offizielles Download-Portal für Epson-Treiber.",
      "توثيق حزمة Full Driver & Software Package للإصدار L1 بتاريخ 6 أغسطس 2026 وأنظمة التشغيل المدعومة.": "Dokumentation des vollständigen Treiber- & Softwarepakets L1 (6. August 2026) und der unterstützten Betriebssysteme.",
      "توثيق إصدار ScanGear Ver.1.01 لماسحة CanoScan LiDE 400.": "Dokumentation von ScanGear Ver. 1.01 für CanoScan LiDE 400.",
      "توثيق حزمة البرامج والتعريفات الكاملة الرسمية.": "Dokumentation des offiziellen vollständigen Software- und Treiberpakets.",
      "توثيق تواريخ وأصناف طابعة L3250 وأداة Epson Scan 2 والحزمة المجمعة.": "Dokumentation der Daten und Pakete für L3250, Epson Scan 2 und das Kombi-Paket.",
      "بوابة التنزيل الرسمية لتعريفات Epson الحية.": "Offizielles Live-Download-Portal für Epson-Treiber.",
      "توثيق حزمة MF Drivers V7.20 وتاريخ 26 أبريل 2022 ومكوناتها.": "Dokumentation des Pakets MF Drivers V7.20 (26. April 2022) und seiner Bestandteile.",
      "توثيق لغات الطباعة المدعومة UFR II, PCL6, PCL5 وAdobe PostScript 3.": "Dokumentation der unterstützten Druckersprachen UFR II, PCL6, PCL5 und Adobe PostScript 3.",
      "توثيق إصدار 24.90.0 وتاريخ 2026-12-08 واسم الملف BT-24.90.0-64UWD-Win10-Win11.exe وتوافق Windows 11 26H1 و26H2.": "Dokumentation von Version 24.90.0 (08.12.2026), Dateiname BT-24.90.0-64UWD-Win10-Win11.exe und Kompatibilität mit Windows 11 26H1/26H2.",
      "مقالة الدعم المرجعية لتعريفات Intel Wireless Bluetooth وتوضيح اختلاف إصدار التعريف حسب المحول.": "Support-Referenzartikel für Intel Wireless Bluetooth-Treiber mit Hinweis auf adapterabhängige Versionen.",
      "توثيق إصدار 31.4 وتاريخ 2026-12-18 ومحتوى الحزمة المجمعة (.zip) لـ Windows وLinux وFreeBSD.": "Dokumentation von Version 31.4 (18.12.2026) und Inhalt des Gesamtpakets (.zip) für Windows, Linux und FreeBSD.",
      "مقالة الدعم المرجعية لحزمة تعريفات Intel Ethernet الكاملة.": "Support-Referenzartikel für das vollständige Intel-Ethernet-Treiberpaket.",
      "توثيق إصدار 50.26.1103.2762 وتاريخ 2026-12-08 ودعم Windows 11 (بما في ذلك 26H1 و26H2) ومكونات Wi-Fi وKiller Ethernet.": "Dokumentation von Version 50.26.1103.2762 (08.12.2026), Windows-11-Unterstützung (inkl. 26H1/26H2) sowie Wi-Fi- und Killer-Ethernet-Komponenten.",
      "توثيق إصدار 11.034.50 (NetAdapterCx) لنظام Windows 11 وتاريخ التحديث 2026-12-23 وإصدار 11.034.20.": "Dokumentation von Version 11.034.50 (NetAdapterCx) für Windows 11 (Aktualisierung 23.12.2026) und Version 11.034.20."
    };

    const translateVersionDe = (v) => {
      if (!v) return "";
      const s = String(v).trim();
      if (DRV_VER_DE[s]) return DRV_VER_DE[s];
      return s
        .replace(/\(Latest,\s*as of\s*(\d{4}-\d{2}-\d{2})\)/gi, "(neueste Version, Stand: $1)")
        .replace(/\(as of\s*(\d{4}-\d{2}-\d{2})\)/gi, "(Stand: $1)")
        .replace(/\(Recommended\)/gi, "(empfohlen)")
        .replace(/\(needs version re-check\)/gi, "(Version erneut prüfen)");
    };

    const translateSizeDe = (s) => {
      if (!s) return "";
      const str = String(s).trim();
      if (SIZE_DE[str]) return SIZE_DE[str];
      return str.replace(/(\d+)\.(\d+)\s*(MB|GB|KB|TB)\b/g, "$1,$2 $3");
    };

    const localizeSourceDe = (sources) => {
      if (!Array.isArray(sources)) return;
      for (const src of sources) {
        if (!src) continue;
        if (src.titleEn && !AR_RE.test(src.titleEn)) src.titleDe = src.titleEn;
        else if (src.title && !AR_RE.test(src.title)) src.titleDe = src.title;
        if (src.publisherEn && !AR_RE.test(src.publisherEn)) src.publisherDe = src.publisherEn;
        else if (src.publisher && !AR_RE.test(src.publisher)) src.publisherDe = src.publisher;
        if (src.usedFor && SRC_USED_DE[src.usedFor]) src.usedForDe = SRC_USED_DE[src.usedFor];
        else if (!src.usedForDe) src.usedForDe = "Als offizielle Prüfquelle verwendet.";
      }
    };

    for (const item of (DATA.software || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn) && !item.titleDe) item.titleDe = item.titleEn;
      if (item.publisherEn && !AR_RE.test(item.publisherEn)) item.publisherDe = item.publisherEn;
      item.versionDe = translateVersionDe(item.versionEn || item.version);
      if (item.licenseEn) item.licenseDe = LIC_DE[item.licenseEn] || item.licenseEn;
      item.architecturesDe = (item.architectures || []).map(a => ARCH_DE[a] || a);
      if (SW_REQ_DE[item.id]) item.requirementsDe = SW_REQ_DE[item.id];
      if (SW_NOTES_DE[item.id]) item.notesDe = SW_NOTES_DE[item.id];
      localizeSourceDe(item.sources);
    }

    for (const item of (DATA.operatingSystems || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn) && !item.titleDe) item.titleDe = item.titleEn;
      if (item.familyEn && !AR_RE.test(item.familyEn)) item.familyDe = item.familyEn;
      item.versionDe = translateVersionDe(item.versionEn || item.version);
      if (BUILD_DE[item.id]) item.buildDe = BUILD_DE[item.id];
      if (item.channelEn) item.channelDe = CHANNEL_DE[item.channelEn] || item.channelEn;
      if (SUPPORT_DE[item.id]) item.supportUntilDe = SUPPORT_DE[item.id];
      if (LATEST_UPDATE_DE[item.id]) item.latestUpdateDe = LATEST_UPDATE_DE[item.id];
      item.architectureDe = (item.architecture || []).map(a => ARCH_DE[a] || a);
      if (OS_REQ_DE[item.id]) item.requirementsDe = OS_REQ_DE[item.id];
      if (OS_NOTES_DE[item.id]) item.notesDe = OS_NOTES_DE[item.id];
      localizeSourceDe(item.sources);
    }

    for (const item of (DATA.drivers || [])) {
      if (item.manufacturerEn && !AR_RE.test(item.manufacturerEn)) item.manufacturerDe = item.manufacturerEn;
      if (item.deviceEn) item.deviceDe = DEVICE_DE[item.deviceEn] || item.deviceEn;
      if (item.driverNameEn) item.driverNameDe = DRIVER_NAME_DE[item.driverNameEn] || item.driverNameEn;
      item.versionDe = translateVersionDe(item.versionEn || item.version);
      item.fileSizeDe = translateSizeDe(item.fileSizeEn || item.fileSize);
      item.operatingSystemsDe = (item.operatingSystems || []).map(os => OS_NAME_DE[os] || os);
      item.architecturesDe = (item.architectures || []).map(a => ARCH_DE[a] || a);
      if (!item.compatibilityDe && item.summaryDe) item.compatibilityDe = item.summaryDe;
      if (!item.notesDe && item.summaryDe) item.notesDe = item.summaryDe;
      localizeSourceDe(item.sources);
    }

    const COMPAT_OS_DE = {
      "Windows 11 x64 (minor version not specified)": "Windows 11 x64 (Unterversion nicht angegeben)",
      "Windows 11 (version selection required)": "Windows 11 (Versionsauswahl erforderlich)",
      "Windows 11 64-bit": "Windows 11 (64-Bit)",
      "Windows 10 64-bit": "Windows 10 (64-Bit)",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (Eingebettete Firmware)"
    };
    const COMPAT_ARCH_DE = {
      "Determined by package": "Je nach Paket",
      "Embedded": "Eingebettet"
    };
    for (const row of (DATA.compatibility || [])) {
      const osBase = row.operatingSystemEn || row.operatingSystem || "";
      row.operatingSystemDe = COMPAT_OS_DE[osBase] || osBase;
      const archBase = row.architectureEn || row.architecture || "";
      row.architectureDe = COMPAT_ARCH_DE[archBase] || archBase;
    }
  })();

  (function applyPhase4PtOverlay() {
    const DATA = window.FUNCTIVO_PHASE4;
    if (!DATA) return;
    const AR_RE = /[\u0600-\u06FF]/;

    const CAT_PT = {
      software: "Software"
    };
    const LIC_PT = {
      "Open source — LGPL": "Código aberto — LGPL",
      "Open source — MPL 2.0": "Código aberto — MPL 2.0",
      "Free to use — Google terms": "Uso gratuito — Termos do Google",
      "Free — Microsoft license": "Gratuito — Licença Microsoft",
      "Open source — GPL-2.0+": "Código aberto — GPL-2.0+",
      "Open source — GPL-2.0": "Código aberto — GPL-2.0",
      "Open source — MIT": "Código aberto — MIT",
      "Open source — PSF License": "Código aberto — Licença PSF",
      "Open source — GPL": "Código aberto — GPL",
      "Open source — GPL-3.0": "Código aberto — GPL-3.0",
      "Open source — GPL (GPLv2 or later)": "Código aberto — GPL (GPLv2 ou posterior)",
      "Open source — GPLv3": "Código aberto — GPLv3",
      "Open source — PostgreSQL License": "Código aberto — Licença PostgreSQL",
      "See official Docker license terms": "Consulte os termos oficiais de licença do Docker"
    };
    const PLAT_PT = {
      "macOS (CLI)": "macOS (linha de comando)"
    };
    const ARCH_PT = {
      "x64": "x64",
      "x86": "x86",
      "32-bit": "32 bits",
      "64-bit": "64 bits",
      "ARM64": "ARM64",
      "Intel/AMD 64-bit": "Intel/AMD 64 bits",
      "Apple Silicon": "Apple Silicon",
      "Embedded Router Firmware": "Firmware integrado do roteador",
      "حسب الحزمة التي تعرضها HP": "Conforme o pacote oferecido pela HP",
      "حسب النظام والطراز": "Conforme o sistema e o modelo",
      "حسب المنتج": "Conforme o produto",
      "حسب الأداة": "Conforme a ferramenta"
    };
    const OS_NAME_PT = {
      "Windows 10 64-bit": "Windows 10 (64 bits)",
      "Windows 11 64-bit": "Windows 11 (64 bits)",
      "Windows 64-bit": "Windows (64 bits)",
      "Linux 64-bit": "Linux (64 bits)",
      "Linux (ISO Firmware)": "Linux (firmware ISO)",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (firmware integrado)",
      "Windows 11 ARM (24H2 or later)": "Windows 11 ARM (24H2 ou posterior)"
    };
    const CHANNEL_PT = {
      "General Availability": "Disponibilidade geral",
      "Scoped release for new devices": "Lançamento restrito a novos dispositivos",
      "Interim release": "Lançamento intermediário",
      "Long-term support (LTS)": "Suporte de longo prazo (LTS)",
      "macOS release": "Lançamento do macOS",
      "Current macOS release": "Versão atual do macOS"
    };
    const VER_MAP_PT = {
      "Selected after choosing OS": "Selecionada após escolher o SO",
      "Determined by model": "Definida pelo modelo",
      "Updates shown after scan": "Atualizações exibidas após a verificação",
      "Determined by product": "Definida pelo produto",
      "26.11.2 WHQL (Recommended)": "26.11.2 WHQL (Recomendada)",
      "Determined via Samsung Magician": "Definida pelo Samsung Magician",
      "Determined by Service Tag and OS": "Definida pela Service Tag e pelo SO",
      "Determined by device type and OS": "Definida pelo tipo de dispositivo e pelo SO",
      "Latest release on support page": "Versão mais recente na página de suporte",
      "Determined by OS on Intel portal": "Definida pelo SO no portal da Intel",
      "Determined by OS": "Definida pelo SO",
      "Determined by OS and channel (WHQL)": "Definida pelo SO e pelo canal (WHQL)",
      "Determined by OS and region": "Definida pelo SO e pela região",
      "24.90.0 (as of 2026-12-08)": "24.90.0 (em 2026-12-08)",
      "10.1.20658.8883 (Latest, as of 2026-12-31)": "10.1.20658.8883 (Mais recente, em 2026-12-31)",
      "3503 (as of 2026-12-31)": "3503 (em 2026-12-31)",
      "5.3 (as of 2026-12-30)": "5.3 (em 2026-12-30)",
      "33.0.3 (as of 2026-12-30)": "33.0.3 (em 2026-12-30)",
      "2.8.0 (as of 2026-12-30)": "2.8.0 (em 2026-12-30)",
      "19.0 (as of 2026-12-31)": "19.0 (em 2026-12-31)",
      "4.103.0 (as of 2026-12-31)": "4.103.0 (em 2026-12-31)",
      "27.3.1 (as of 2026-12-31)": "27.3.1 (em 2026-12-31)",
      "V7.20 (needs version re-check)": "V7.20 (requer nova verificação de versão)"
    };
    const SIZE_MAP_PT = {
      "Variable": "Variável",
      "Determined by package": "Conforme o pacote",
      "Varies by update": "Varia conforme a atualização",
      "Varies by package": "Varia conforme o pacote",
      "Varies by release": "Varia conforme a versão"
    };
    const SW_REQ_PT = {
      "7zip-26-06": "Escolha o pacote compatível com a arquitetura do seu sistema; o projeto recomenda o instalador EXE para a maioria dos usuários do Windows.",
      "libreoffice-26-8-3": "A página de download lista pacotes para Windows x86-64 e ARM64, macOS Apple Silicon e Intel, e Linux DEB e RPM.",
      "google-chrome-159": "Os pacotes de instalação e atualização variam conforme o SO e a arquitetura. A versão 160 estava em Early Stable para uma pequena parcela na data de verificação; este registro documenta a versão Stable geral 159.",
      "mozilla-firefox-162": "Escolha o sistema operacional e o idioma no site oficial do Firefox e consulte as notas de lançamento para mudanças específicas de cada plataforma.",
      "visual-studio-code-150": "Downloads separados estão disponíveis para Windows, macOS e Linux. Selecione a arquitetura correspondente; não use um pacote destinado a outra plataforma.",
      "vlc-3-0-24": "O portal oficial de downloads da VideoLAN oferece pacotes para Windows (32 bits, 64 bits e ARM64), macOS, Linux e dispositivos móveis.",
      "git-2-98-0": "O código-fonte e os instaladores oficiais estão disponíveis para Linux, macOS e Windows; escolha o pacote compatível com o seu sistema operacional.",
      "nodejs-26-13-0-lts": "Prefira versões Active LTS para ambientes de produção. Os instaladores oficiais atendem Windows, macOS e Linux em x64 e ARM64.",
      "python-3-15-3": "Baixe o instalador compatível com seu SO e arquitetura em python.org e mantenha ambientes virtuais isolados por versão secundária.",
      "blender-5-3": "A renderização acelerada por GPU (Cycles) depende de hardware gráfico compatível e drivers atualizados no sistema operacional.",
      "gimp-3-2-8": "Use o instalador oficial da plataforma em gimp.org ou o canal de pacotes verificado da sua distribuição Linux.",
      "obs-studio-33-0": "Compatível com Windows 10 e 11 e macOS 13.0 ou posterior. No Linux, é distribuído como Flatpak no Flathub, além de um PPA para Ubuntu 26.04 e posterior.",
      "keepassxc-2-8-0": "Verifique sempre a assinatura digital oficial e o checksum SHA-256 em keepassxc.org antes de instalar.",
      "audacity-4-0-2": "Baixe exclusivamente em audacityteam.org e verifique a compatibilidade de plugins de áudio de terceiros antes de grandes atualizações.",
      "software-postgresql": "Revise a compatibilidade com o sistema operacional, o caminho de atualização e as datas oficiais de suporte em postgresql.org antes da implantação.",
      "software-docker": "Disponível para Mac, Windows e Linux. Versões com mais de seis meses não ficam disponíveis para download nos canais oficiais."
    };
    const SW_NOTES_PT = {
      "7zip-26-06": "A página oficial lista pacotes para Windows x64, x86 e ARM64, além de compilações de linha de comando para Linux e macOS. Evite espelhos de download não verificados.",
      "libreoffice-26-8-3": "O número da versão foi obtido na página oficial de download no momento da verificação. Use essa página para selecionar idioma, plataforma e arquitetura.",
      "google-chrome-159": "O Google anunciou o Chrome 159 Stable em 8 de dezembro de 2026, com distribuição gradual nos dias e semanas seguintes. Não confunda o canal Stable com Early Stable ou Beta.",
      "mozilla-firefox-162": "As notas oficiais de lançamento da Mozilla documentam a sequência do canal Stable: 162.0 (2026-12-08), 162.0.1 (2026-12-15) e 162.0.2 (2026-12-21).",
      "visual-studio-code-150": "A página oficial de lançamento lista a versão 1.150 em 9 de dezembro de 2026, com downloads para Windows, macOS e Linux.",
      "vlc-3-0-24": "O índice oficial de arquivos da VideoLAN lista o diretório do VLC 3.0.24 e as datas dos pacotes para Windows/macOS em 21 e 22 de setembro de 2026. Verifique novamente antes de publicar ou baixar, pois a versão pode mudar.",
      "git-2-98-0": "O site oficial do Git lista a versão estável 2.98.0 datada de 21 de dezembro de 2026. Evite espelhos de download não verificados.",
      "nodejs-26-13-0-lts": "A versão 26.13.0 marca a transição da linha de lançamento Node.js 26 (Lithium) para Active LTS em 28 de outubro de 2026.",
      "python-3-15-3": "Versão estável de manutenção da série Python 3.15 (3.15.0 lançada em 9 de outubro de 2026; 3.15.3 lançada em 8 de dezembro de 2026).",
      "blender-5-3": "Em 2026-12-30: a versão estável atual é o Blender 5.3 (10 de novembro de 2026). A versão de suporte de longo prazo mais recente é o Blender 5.2.3 LTS (22 de outubro de 2026), e a série 5.2 LTS tem suporte até julho de 2028.",
      "gimp-3-2-8": "O site oficial do GIMP lista a versão estável 3.2.8 datada de 2 de novembro de 2026.",
      "obs-studio-33-0": "Em 2026-12-30: obsproject.com lista a versão 33.0.3 (29 de outubro de 2026) na página oficial de download. O GitHub exibe a versão 33.1.0 lançada em 29 de dezembro de 2026.",
      "keepassxc-2-8-0": "Em 2026-12-30: o KeePassXC 2.8.0, primeiro lançamento estável da série 2.8, foi publicado em 21 de outubro de 2026.",
      "audacity-4-0-2": "O registro oficial de alterações do Audacity lista a versão estável 4.0.2 datada de 2 de novembro de 2026.",
      "software-postgresql": "Em 2026-12-31: o PostgreSQL 19 (19.0) foi lançado em 19 de novembro de 2026 e tem suporte até 19 de novembro de 2031. A versão principal anterior, PostgreSQL 18, está na 18.7 (lançada em 12 de novembro de 2026) com suporte até 14 de novembro de 2030.",
      "software-docker": "Em 2026-12-31: o Docker Desktop 4.103.0 foi lançado em 15 de dezembro de 2026. Versões anteriores a seis meses não estão disponíveis para download. Obtenha pacotes exclusivamente nos canais oficiais do Docker."
    };
    const OS_BUILD_PT = {
      "windows-11-26h2": "26300.10253 (KB5143899 — atualização fora de banda de 2026-12-11)",
      "windows-11-25h2": "26200.10253 (KB5143899 — atualização fora de banda de 2026-12-11)",
      "windows-11-26h1": "28000.3784 (KB5143901 — atualização fora de banda de 2026-12-11)",
      "os-macos-latest": "Não especificado nos dados verificados — 27.3.1"
    };
    const OS_SUPPORT_PT = {
      "windows-11-26h2": "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09",
      "windows-11-25h2": "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10",
      "windows-11-26h1": "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)",
      "ubuntu-26-10": "Julho de 2027",
      "ubuntu-26-04-1-lts": "Maio de 2031 (suporte padrão)",
      "macos-27-golden-gate": "Verificar conforme o modelo do Mac",
      "os-macos-latest": "Verificar por modelo de Mac nas atualizações de segurança da Apple"
    };
    const OS_UPDATE_PT = {
      "windows-11-26h2": "KB5143899 — atualização cumulativa fora de banda não de segurança (11 de dezembro de 2026)",
      "windows-11-25h2": "KB5143899 — atualização cumulativa fora de banda não de segurança (11 de dezembro de 2026)",
      "windows-11-26h1": "KB5143901 — atualização fora de banda não de segurança (11 de dezembro de 2026)"
    };
    const OS_REQ_PT = {
      "windows-11-26h2": "Verifique os requisitos do sistema Windows 11 e a elegibilidade do dispositivo antes de atualizar. As atualizações de recursos podem não ser oferecidas a todos os dispositivos ao mesmo tempo.",
      "windows-11-25h2": "Verifique a elegibilidade do dispositivo e as atualizações pelo Windows Update. Confirme a edição e a arquitetura antes de usar a mídia de instalação.",
      "windows-11-26h1": "Confirme se o dispositivo é elegível para esta versão. Não use mídia de instalação nem pacote destinado a outro dispositivo.",
      "ubuntu-26-10": "Os requisitos variam conforme o ambiente de área de trabalho e os pacotes. A página oficial de download lista as imagens e arquiteturas disponíveis.",
      "ubuntu-26-04-1-lts": "A página de download sugere CPU dual-core de 2 GHz, 6 GB de RAM e 25 GB de armazenamento.",
      "macos-27-golden-gate": "O macOS 27 exige um Mac com Apple silicon. Abra Atualização de Software nos Ajustes do Sistema, confirme seu modelo e faça backup antes de atualizar.",
      "os-macos-latest": "Compatível com Macs com Apple silicon, incluindo MacBook Neo (2026), MacBook Air, MacBook Pro, iMac e Mac mini."
    };
    const OS_NOTES_PT = {
      "windows-11-26h2": "A Microsoft lista a KB5143899 (compilação 26300.10253) para a 26H2 em 11 de dezembro de 2026. O artigo de suporte atual menciona um problema restrito no Autodesk Desktop Connector; consulte a nota do fabricante antes de atualizar.",
      "windows-11-25h2": "A Microsoft lista a disponibilidade da 25H2 em 30 de setembro de 2025, e a KB5143899 atualiza a compilação para 26200.10253 em 11 de dezembro de 2026. O artigo de suporte atual menciona um problema pontual no Autodesk Desktop Connector. O fim do suporte difere entre Home/Pro e Enterprise/Education.",
      "windows-11-26h1": "Última verificação confirmada: compilação 28000.3784 com a atualização fora de banda KB5143901 de 11 de dezembro de 2026. A Microsoft restringe a 26H1 a novos dispositivos e não a oferece como atualização local a partir da 24H2 ou 25H2 em equipamentos existentes; verifique a elegibilidade do modelo antes de atualizar.",
      "ubuntu-26-10": "Lançamentos intermediários recebem nove meses de atualizações no ciclo do Ubuntu; esta não é uma versão LTS.",
      "ubuntu-26-04-1-lts": "A página de download do Ubuntu lista a 26.04.1 LTS como a versão LTS mais recente no momento da verificação. O Ubuntu Pro pode estender a cobertura conforme seus termos oficiais.",
      "macos-27-golden-gate": "Registro histórico anterior do macOS 27. A Apple lançou a versão 27.3 em 14 de dezembro de 2026; consulte o registro mais recente. A elegibilidade de atualização depende do modelo e é verificada pela Atualização de Software.",
      "os-macos-latest": "Em 2026-12-31: o macOS 27 Golden Gate foi lançado em 14 de setembro de 2026, com a versão mais recente 27.3.1 (correções de segurança) listada em 21 de dezembro de 2026. A versão principal anterior, macOS Tahoe 26, está na 26.7.5. Consulte as páginas oficiais de suporte da Apple para compatibilidade por modelo."
    };
    const DEVICE_PT = {
      "EcoTank L3250 Series": "Série EcoTank L3250",
      "L3250 Series (check supported model list)": "Série L3250 (verifique a lista de modelos compatíveis)",
      "GeForce / RTX GPU": "GPU GeForce / RTX",
      "GeForce products listed on the release page": "Produtos GeForce listados na página da versão",
      "Intel Graphics / Wireless / Ethernet and supported devices": "Gráficos Intel / Wi-Fi / Ethernet e dispositivos compatíveis",
      "Radeon / Ryzen / Chipsets": "Radeon / Ryzen / Chipsets",
      "Ryzen 5 9600X — Radeon Graphics": "Ryzen 5 9600X — Gráficos Radeon",
      "Intel Chipset Platforms (incl. Intel Z890)": "Plataformas de chipset Intel (incl. Intel Z890)",
      "Supported NVIDIA GPUs for creative and production apps": "GPUs NVIDIA compatíveis com aplicativos criativos e de produção",
      "Supported NVIDIA GPUs on Linux x64 systems": "GPUs NVIDIA compatíveis com sistemas Linux x64",
      "Supported AMD Radeon Graphics": "Placas gráficas AMD Radeon compatíveis",
      "Intel Arc Graphics and Core processors with integrated graphics": "Gráficos Intel Arc e processadores Core com gráficos integrados",
      "Windows systems and GPUs supporting the Vulkan API": "Sistemas Windows e GPUs compatíveis com a API Vulkan",
      "Epson printers compatible with Universal Print Driver": "Impressoras Epson compatíveis com o Universal Print Driver",
      "Canon imageCLASS MF455dw / MF450 Series": "Canon imageCLASS MF455dw / Série MF450",
      "Compatible Intel Wireless Bluetooth adapters": "Adaptadores Intel Wireless Bluetooth compatíveis",
      "Most Intel Ethernet adapters": "A maioria dos adaptadores Intel Ethernet",
      "Intel Killer products (e.g., Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card)": "Produtos Intel Killer (ex.: Killer Wi-Fi 7 BE1730x e placa PCIe Killer Wi-Fi 6E AX1675)",
      "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controllers": "Controladores da família Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G"
    };
    const DRIVER_NAME_PT = {
      "Printer Driver": "Driver de impressora",
      "Drivers and Utilities Combo Package Installer": "Instalador do pacote combinado de drivers e utilitários",
      "Universal Print Driver": "Universal Print Driver (driver universal de impressão)",
      "Software and Driver Downloads": "Downloads de software e drivers",
      "Game Ready / Studio / Production Branch": "Game Ready / Studio / Production Branch",
      "Driver detection utility": "Utilitário de detecção de drivers",
      "AMD Software / Chipset drivers": "AMD Software / Drivers de chipset",
      "BIOS / UEFI & OEM Driver Packages": "Pacotes BIOS / UEFI e drivers OEM",
      "BIOS / UEFI & OEM Drivers": "BIOS / UEFI e drivers OEM",
      "ASUSWRT Router Firmware": "Firmware do roteador ASUSWRT",
      "Intel Graphics & Platform Drivers": "Drivers de gráficos e plataforma Intel",
      "AMD Software & Chipset Support": "Suporte AMD Software e chipset",
      "Monitor Driver, Firmware & Dell Display Manager": "Driver do monitor, firmware e Dell Display Manager",
      "Printer, Scanner & Firmware Packages": "Pacotes de impressora, scanner e firmware",
      "Full Driver & Software Package / Firmware Tool": "Pacote completo de drivers e software / ferramenta de firmware",
      "Dell XPS 15 9530 System BIOS & Windows 11 Drivers": "BIOS do sistema e drivers Windows 11 para Dell XPS 15 9530",
      "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)": "Utilitário de atualização UEFI BIOS (N3YET88W / N3YUJ26W)",
      "ASUSWRT Firmware & Windows 11 Utility": "Firmware ASUSWRT e utilitário para Windows 11",
      "Full Driver & Software Package": "Pacote completo de drivers e software",
      "Drivers & Downloads": "Drivers e downloads",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Drivers Intel Wireless Wi-Fi para Windows 10 e Windows 11",
      "NVIDIA Linux x64 Display Driver (Production Branch)": "Driver de vídeo NVIDIA Linux x64 (Production Branch)",
      "Intel Arc & Iris Xe Graphics Driver": "Driver de gráficos Intel Arc e Iris Xe",
      "Vulkan SDK for Windows": "Vulkan SDK para Windows",
      "ScanGear Scanner Driver": "Driver de scanner ScanGear",
      "Printer Driver, Epson Scan 2 & Combo Package": "Driver de impressora, Epson Scan 2 e pacote combinado",
      "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11": "Drivers Intel Wireless Bluetooth para Windows 10 e Windows 11",
      "Intel Ethernet Adapter Complete Driver Pack": "Pacote completo de drivers para adaptadores Intel Ethernet",
      "Win11 Auto Installation Program (NetAdapterCx)": "Programa de instalação automática para Win11 (NetAdapterCx)"
    };
    const SRC_USEDFOR_PT = {
      "الإصدار 26.06 وتاريخ النشر وأنظمة ومعماريات الحزم وروابط التنزيل الرسمية.": "Versão 26.06, data de lançamento, sistemas e arquiteturas dos pacotes e links oficiais de download.",
      "رقم الإصدار 26.8.3 وحزم المنصات والمعماريات والترخيص الرسمي MPL 2.0.": "Número da versão 26.8.3, pacotes de plataforma e arquitetura e licença oficial MPL 2.0.",
      "رقم الإصدار المستقر 159 وتاريخ الإعلان وقنوات الإصدار والتمييز عن Early Stable 160.": "Versão estável 159, data de anúncio, canais de lançamento e distinção em relação ao Early Stable 160.",
      "رقم إصدار Firefox 162.0.2 وتاريخ إتاحته في 21 ديسمبر 2026 وإصلاح الاستقرار الموثق.": "Versão Firefox 162.0.2, data de lançamento (21 de dezembro de 2026) e correção de estabilidade documentada.",
      "رقم إصدار Firefox 162.0.1 وتاريخ إتاحته في 15 ديسمبر 2026 وإصلاحات الاستقرار وإتاحة النقر بالماوس الأوسط.": "Versão Firefox 162.0.1, data de lançamento (15 de dezembro de 2026), correções de estabilidade e suporte ao clique com o botão do meio.",
      "رقم إصدار Firefox 162.0 وتاريخ إتاحته لقناة Release في 8 ديسمبر 2026.": "Versão Firefox 162.0 e data de disponibilidade no canal Release em 8 de dezembro de 2026.",
      "رقم الإصدار وتاريخ الإصدار والحزم المتاحة للمنصات والمعماريات.": "Número da versão, data de lançamento e pacotes disponíveis por plataforma e arquitetura.",
      "وصف البرنامج وصفحة التنزيل الرسمية والترخيص GPL-2.0+ والمنصات المدعومة.": "Descrição do software, página oficial de download, licença GPL-2.0+ e plataformas compatíveis.",
      "التحقق من وجود حزم 3.0.24 لـ Windows 32-bit و64-bit وARM64 وتواريخ ملفات الإصدار في 21–22 سبتمبر 2026.": "Verificação dos pacotes 3.0.24 para Windows 32 bits, 64 bits e ARM64 e datas dos arquivos em 21 e 22 de setembro de 2026.",
      "توثيق التسمية Vetinari والإصدار الخامس والعشرين من فرع 3.0 وترقية FFmpeg المدمجة من 4.4 إلى 8.1.2 ودعم Flatpak واستمرار تطوير VLC 4.0.": "Documentação do codinome Vetinari, 25º lançamento do ramo 3.0, atualização do FFmpeg integrado de 4.4 para 8.1.2, suporte a Flatpak e desenvolvimento contínuo do VLC 4.0.",
      "تأكيد الإصدار المستقر 2.98.0 وتاريخ الإصدار 21 ديسمبر 2026 ورابط التنزيل الرسمي.": "Confirmação da versão estável 2.98.0, data de lançamento (21 de dezembro de 2026) e link oficial de download.",
      "توثيق انتقال خط Node.js 26 (Lithium) إلى Active LTS عبر الإصدار 26.13.0 بتاريخ 28 أكتوبر 2026.": "Documentação da transição do Node.js 26 (Lithium) para Active LTS com a versão 26.13.0 em 28 de outubro de 2026.",
      "تأكيد الإصدار المستقر Python 3.15.3 بتاريخ 8 ديسمبر 2026 وتاريخ إطلاق السلسلة 3.15.0.": "Confirmação da versão estável Python 3.15.3 (8 de dezembro de 2026) e data de lançamento da série 3.15.0.",
      "الموقع الرسمي وسلسلة الدعم طويل الأمد Blender 5.2 LTS.": "Site oficial e série de suporte de longo prazo Blender 5.2 LTS.",
      "تأكيد الإصدار المستقر Blender 5.3 (10 نوفمبر 2026) وBlender 5.2.3 LTS (22 أكتوبر 2026).": "Confirmação das versões estáveis Blender 5.3 (10 de novembro de 2026) e Blender 5.2.3 LTS (22 de outubro de 2026).",
      "تأكيد رقم الإصدار المستقر 3.2.8 وتاريخ إطلاقه 2 نوفمبر 2026.": "Confirmação da versão estável 3.2.8 e data de lançamento (2 de novembro de 2026).",
      "الوصف الرسمي ومتطلبات الأنظمة والترخيص GPLv2 أو أحدث.": "Descrição oficial, requisitos de sistema e licença GPLv2 ou posterior.",
      "تأكيد الإصدار 33.0.3 (29 أكتوبر 2026) على صفحة التنزيل الرسمية ومتطلبات Linux.": "Confirmação da versão 33.0.3 (29 de outubro de 2026) na página oficial de download e requisitos para Linux.",
      "تأكيد الإصدار المستقر KeePassXC 2.8.0 (أول إصدار مستقر من سلسلة 2.8) بتاريخ 21 أكتوبر 2026 وترخيص GPLv3.": "Confirmação do KeePassXC 2.8.0 (primeiro lançamento estável da série 2.8) em 21 de outubro de 2026 e licença GPLv3.",
      "تأكيد الإصدار المستقر Audacity 4.0.2 وتاريخ الإصدار 2 نوفمبر 2026.": "Confirmação da versão estável Audacity 4.0.2 e data de lançamento (2 de novembro de 2026).",
      "التعريف الرسمي بنظام قواعد البيانات العلائقي-كائني PostgreSQL.": "Definição oficial do sistema de banco de dados objeto-relacional PostgreSQL.",
      "تأكيد PostgreSQL 19.0 (2026-11-19، الدعم حتى 2031-11-19) وPostgreSQL 18.7 (2026-11-12، الدعم حتى 2030-11-14) والترخيص PostgreSQL License.": "Confirmação do PostgreSQL 19.0 (2026-11-19, suporte até 2031-11-19), PostgreSQL 18.7 (2026-11-12, suporte até 2030-11-14) e Licença PostgreSQL.",
      "التعريف الرسمي لتطبيق Docker Desktop ومنصات Mac وWindows وLinux.": "Descrição oficial do Docker Desktop e das plataformas Mac, Windows e Linux.",
      "تأكيد إصدار Docker Desktop 4.103.0 بتاريخ 15 ديسمبر 2026 وعدم توفر الإصدارات الأقدم من ستة أشهر للتنزيل.": "Confirmação do Docker Desktop 4.103.0 (15 de dezembro de 2026) e indisponibilidade de versões com mais de seis meses para download.",
      "نسخ Windows 11 وتواريخ الإتاحة والبناء ودورات الدعم وملاحظة 26H1.": "Versões do Windows 11, datas de disponibilidade, compilações, ciclos de suporte e nota sobre a 26H1.",
      "صفحة التنزيل والترقية الرسمية.": "Página oficial de download e atualização.",
      "تأكيد بناء 26H2 26300.10253 وبناء 25H2 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني؛ وحالة المشكلات المعروفة كما تظهر في صفحة الدعم الحالية وقت التحقق.": "Confirmação das compilações 26H2 26300.10253 e 25H2 26200.10253 (11 de dezembro de 2026), classificação fora de banda não de segurança e status de problemas conhecidos no momento da verificação.",
      "تاريخ الإتاحة والبناء الحالي وتواريخ انتهاء الدعم لنسخة 25H2.": "Data de disponibilidade, compilação atual e datas de fim de suporte da versão 25H2.",
      "تاريخ الإتاحة وآخر بناء منشور وتواريخ انتهاء الدعم وملاحظة أهلية 26H1؛ تمت مراجعة اللقطة في 16 ديسمبر 2026.": "Data de disponibilidade, compilação publicada mais recente, fim de suporte e nota de elegibilidade da 26H1; revisado em 16 de dezembro de 2026.",
      "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.": "Página oficial de download; a disponibilidade dos pacotes depende da elegibilidade do dispositivo.",
      "تأكيد البناء 28000.3784 وتاريخ التحديث 11 ديسمبر 2026 وتصنيفه كتحديث خارج النطاق غير أمني.": "Confirmação da compilação 28000.3784, data da atualização (11 de dezembro de 2026) e classificação como atualização fora de banda não de segurança.",
      "اسم الإصدار وتاريخ إطلاقه ونهاية الدعم القياسي.": "Nome da versão, data de lançamento e fim do suporte padrão.",
      "مدة دعم الإصدارات المرحلية ودورة النشر.": "Duração de suporte das versões intermediárias e ciclo de lançamento.",
      "الإصدار LTS المتاح والمعماريات ومتطلبات النظام المقترحة.": "Versão LTS disponível, arquiteturas e requisitos recomendados do sistema.",
      "تاريخ إصدار Ubuntu 26.04.1 LTS ونهاية الدعم القياسي في مايو 2031.": "Data de lançamento do Ubuntu 26.04.1 LTS e fim do suporte padrão em maio de 2031.",
      "فترات الدعم القياسي لإصدارات LTS والمرحلية.": "Períodos de suporte padrão para versões LTS e intermediárias.",
      "رقم الإصدار 27.2.1 وتاريخ الإصدار 9 نوفمبر 2026.": "Versão 27.2.1 e data de lançamento em 9 de novembro de 2026.",
      "متطلب Apple silicon وخطوات تحديث macOS 27 من Software Update.": "Requisito de Apple silicon e etapas de atualização do macOS 27 via Atualização de Software.",
      "قائمة أجهزة Mac المتوافقة مع macOS 27.": "Lista de modelos de Mac compatíveis com o macOS 27.",
      "قائمة إصدارات macOS وتوافق أجهزة Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini.": "Lista de versões do macOS e compatibilidade com Macs Apple silicon, incluindo MacBook Neo (2026), MacBook Air, MacBook Pro, iMac e Mac mini.",
      "توثيق macOS 27 Golden Gate (2026-09-14) وآخر إصدار 27.3.1 (2026-12-21) وmacOS Tahoe 26 (26.7.5).": "Documentação do macOS 27 Golden Gate (2026-09-14), versão mais recente 27.3.1 (2026-12-21) e macOS Tahoe 26 (26.7.5).",
      "اسم الطراز، رقم إصدار برنامج تشغيل الطابعة 3.80.05، التاريخ والحجم وتوافق Windows 11 x64.": "Nome do modelo, versão do driver de impressora 3.80.05, data, tamanho e compatibilidade com Windows 11 x64.",
      "اسم الحزمة والإصدار والتاريخ واسم الملف والحجم في صفحة Epson المهيأة لنظام Windows 11 x64.": "Nome do pacote, versão, data, arquivo e tamanho na página da Epson para Windows 11 x64.",
      "إصدار Universal Print Driver 2.123.00 وتاريخه وحجمه ضمن قائمة Windows 11 x64.": "Versão 2.123.00 do Universal Print Driver, data e tamanho na lista para Windows 11 x64.",
      "تحديد الطراز وخيارات أنظمة التشغيل التي يتيحها محدد التعريفات الرسمي.": "Identificação do modelo e opções de sistema operacional no seletor oficial de drivers.",
      "حقول اختيار المنتج والطراز ونظام التشغيل وفروع التعريفات الرسمية.": "Campos de seleção de produto, modelo, sistema operacional e ramos oficiais de drivers.",
      "رقم الإصدار 621.47 WHQL وتاريخ 1 ديسمبر 2026 وحجم 987.63 MB وأنظمة Windows 10 64-bit وWindows 11 وتحذير تعريفات أجهزة المحمول OEM.": "Versão 621.47 WHQL, data (1 de dezembro de 2026), tamanho 987,63 MB, Windows 10 (64 bits) e Windows 11, e aviso sobre drivers OEM para notebooks.",
      "صفحة تفاصيل تعريف NVIDIA الرسمية لمرجع البطاقات المدعومة.": "Página oficial de detalhes do driver NVIDIA para referência de placas compatíveis.",
      "التحقق من المعرّف العام PCI\\VEN_10DE&DEV_2B85 لبطاقة GeForce RTX 5090.": "Verificação do identificador PCI\\VEN_10DE&DEV_2B85 da placa GeForce RTX 5090.",
      "وصف الأداة وآلية اكتشاف العتاد المدعوم وروابط الحصول عليها.": "Descrição da ferramenta, detecção de hardware compatível e links oficiais de download.",
      "أنظمة التشغيل المدعومة وخطوات الاستخدام وحدود الدعم.": "Sistemas operacionais compatíveis, etapas de uso e limites de suporte.",
      "أنواع المنتجات ومسارات تنزيل التعريفات والموارد الرسمية.": "Tipos de produto, caminhos de download de drivers e recursos oficiais.",
      "إصدار Adrenalin 26.11.2 WHQL وحجم 941 MB وتاريخ 18 نوفمبر 2026 ودعم Windows 11/10 64-bit وتحذير تعريفات OEM.": "Versão Adrenalin 26.11.2 WHQL, tamanho 941 MB, data (18 de novembro de 2026), suporte a Windows 11/10 (64 bits) e aviso sobre drivers OEM.",
      "توثيق أداة Samsung Magician الرسمية وتحديثات Firmware لوحدات NVMe SSD.": "Documentação da ferramenta oficial Samsung Magician e atualizações de firmware para SSDs NVMe.",
      "تحديد بوابة BIOS وتعريفات OEM الرسمية لطراز Dell XPS 13 9345.": "Identificação do portal oficial de BIOS e drivers OEM para o Dell XPS 13 9345.",
      "بوابة تنزيل BIOS وتعريفات OEM الرسمية لجهاز ThinkPad X1 Carbon Gen 12.": "Portal oficial de download de BIOS e drivers OEM para o ThinkPad X1 Carbon Gen 12.",
      "توثيق بوابة Firmware الرسمية لطراز ASUS RT-AX88U Pro.": "Documentação do portal oficial de firmware para o ASUS RT-AX88U Pro.",
      "تحديد صفحة التنزيلات والتعريفات الرسمية لمعالج Intel Core Ultra 7 265K.": "Página oficial de downloads e drivers para o processador Intel Core Ultra 7 265K.",
      "بوابة التعريفات الرسمية لمعالج AMD Ryzen 7 9800X3D.": "Portal oficial de drivers para o processador AMD Ryzen 7 9800X3D.",
      "توثيق بوابة Adrenalin الرسمية لبطاقة Radeon RX 7900 XTX.": "Documentação do portal oficial Adrenalin para a placa Radeon RX 7900 XTX.",
      "بوابة تعريفات وتحديثات Firmware الرسمية لشاشة Dell UltraSharp U2724DE.": "Portal oficial de drivers e atualizações de firmware para o monitor Dell UltraSharp U2724DE.",
      "توثيق بوابة التعريفات والـ Firmware الرسمية لطابعة Epson EcoTank ET-2850.": "Documentação do portal oficial de drivers e firmware para a impressora Epson EcoTank ET-2850.",
      "بوابة التعريفات وتحديثات Firmware الرسمية لطابعة Brother HL-L2460DW.": "Portal oficial de drivers e atualizações de firmware para a impressora Brother HL-L2460DW.",
      "رقم إصدار System BIOS 1.33.0 وتاريخ الإصدار 13 سبتمبر 2026 وتوافق Windows 11 لطراز Dell XPS 15 9530.": "Versão System BIOS 1.33.0, data de lançamento (13 de setembro de 2026) e compatibilidade com Windows 11 para o Dell XPS 15 9530.",
      "إصدار UEFI BIOS 1.53 (N3YET88W) والحزمة N3YUJ26W وتاريخ 7 ديسمبر 2026 وتوافق Windows 11.": "Versão UEFI BIOS 1.53 (N3YET88W), pacote N3YUJ26W, data (7 de dezembro de 2026) e compatibilidade com Windows 11.",
      "توثيق إصدار ASUSWRT Firmware 3.0.0.4.388_24385 بتاريخ 17 أبريل 2026 وأداة Windows 11 من صفحة الدعم الرسمية.": "Documentação do firmware ASUSWRT 3.0.0.4.388_24385 (17 de abril de 2026) e utilitário para Windows 11 na página oficial de suporte.",
      "التحقق من توافق بطاقة RTX 4080 مع تعريف GeForce Game Ready 621.47 WHQL على Windows 11 من صفحة الدعم الرسمية.": "Verificação de compatibilidade da RTX 4080 com o driver GeForce Game Ready 621.47 WHQL no Windows 11 na página oficial de suporte.",
      "توثيق حزمة Full Driver & Software Package إصدار L1 وتاريخ 6 أغسطس 2026 لنظام Windows 11.": "Documentação do pacote completo de drivers e software (versão L1, 6 de agosto de 2026) para Windows 11.",
      "صفحة محدد التعريفات الرسمية لسلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.": "Seletor oficial de drivers da série HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.",
      "صفحة الدعم ومحدد أنظمة التشغيل الرسمية لطابعة Canon imageCLASS MF455dw.": "Página oficial de suporte e seletor de sistemas operacionais da impressora Canon imageCLASS MF455dw.",
      "توثيق حزمة تعريف Wi-Fi إصدار 24.90.0 وتاريخ 2026-12-08 لنظامي Windows 10 وWindows 11 (64-bit).": "Documentação do pacote de driver Wi-Fi versão 24.90.0 (2026-12-08) para Windows 10 e Windows 11 (64 bits).",
      "صفحة الدعم الرسمية لمحول Intel Wi-Fi 6E AX211 (Gig+).": "Página oficial de suporte do adaptador Intel Wi-Fi 6E AX211 (Gig+).",
      "توثيق معرّفات العتاد PCI\\VEN_8086&DEV_51F0 و51F1 و7AF0 وحزمة OEM لأجهزة HP.": "Documentação dos identificadores de hardware PCI\\VEN_8086&DEV_51F0, 51F1 e 7AF0 e do pacote OEM para dispositivos HP.",
      "توثيق إصدار 10.1.20658.8883 (Latest) وتوافق Windows 11 x64 وWindows 10 واستبدال 10.1.20398.8776.": "Documentação da versão 10.1.20658.8883 (mais recente), compatibilidade com Windows 11 x64 e Windows 10 e substituição da 10.1.20398.8776.",
      "توثيق UEFI BIOS إصدار 3503 (15.87 MB) بتاريخ 2026-12-04 والإصدارين السابقين 3202 (2026-05-08) و3103 للوحة ROG Maximus Z890 Hero.": "Documentação do UEFI BIOS versão 3503 (15,87 MB, 2026-12-04) e das versões anteriores 3202 (2026-05-08) e 3103 da placa ROG Maximus Z890 Hero.",
      "توثيق إصدار NVIDIA Studio Driver 621.47 WHQL وتاريخ 2026-12-01 وتوافقه مع Windows 10/11 x64.": "Documentação do NVIDIA Studio Driver 621.47 WHQL (2026-12-01) e sua compatibilidade com Windows 10/11 x64.",
      "توثيق إصدار Production Branch 595.91.07 لأنظمة Linux x64.": "Documentação do Production Branch 595.91.07 para sistemas Linux x64.",
      "توثيق حزمة Adrenalin Edition 26.12.1 WHQL وتاريخ تحديث الملاحظات في 16 ديسمبر 2026.": "Documentação do pacote Adrenalin Edition 26.12.1 WHQL e atualização das notas em 16 de dezembro de 2026.",
      "توثيق تعريف Intel Arc Graphics 32.0.101.9261 WHQL وتاريخ 11 ديسمبر 2026.": "Documentação do driver Intel Arc Graphics 32.0.101.9261 WHQL (11 de dezembro de 2026).",
      "توثيق إصدار Vulkan SDK 1.4.370.0 لنظام Windows وتاريخ 15 ديسمبر 2026.": "Documentação do Vulkan SDK 1.4.370.0 para Windows (15 de dezembro de 2026).",
      "توثيق إصدار Epson Universal Print Driver v2.122.00 وتاريخ 15 مايو 2026 ودعم ARM.": "Documentação do Epson Universal Print Driver v2.122.00 (15 de maio de 2026) e suporte a ARM.",
      "بوابة التنزيل الرسمية لتعريفات Epson.": "Portal oficial de download de drivers da Epson.",
      "توثيق حزمة Full Driver & Software Package للإصدار L1 بتاريخ 6 أغسطس 2026 وأنظمة التشغيل المدعومة.": "Documentação do pacote completo de drivers e software versão L1 (6 de agosto de 2026) e sistemas operacionais compatíveis.",
      "توثيق إصدار ScanGear Ver.1.01 لماسحة CanoScan LiDE 400.": "Documentação do ScanGear Ver.1.01 para o scanner CanoScan LiDE 400.",
      "توثيق حزمة البرامج والتعريفات الكاملة الرسمية.": "Documentação do pacote oficial completo de software e drivers.",
      "توثيق تواريخ وأصناف طابعة L3250 وأداة Epson Scan 2 والحزمة المجمعة.": "Documentação das datas e categorias da impressora L3250, do Epson Scan 2 e do pacote combinado.",
      "بوابة التنزيل الرسمية لتعريفات Epson الحية.": "Portal oficial ativo de download de drivers da Epson.",
      "توثيق حزمة MF Drivers V7.20 وتاريخ 26 أبريل 2022 ومكوناتها.": "Documentação do pacote MF Drivers V7.20 (26 de abril de 2022) e seus componentes.",
      "توثيق لغات الطباعة المدعومة UFR II, PCL6, PCL5 وAdobe PostScript 3.": "Documentação das linguagens de impressão compatíveis: UFR II, PCL6, PCL5 e Adobe PostScript 3.",
      "توثيق إصدار 24.90.0 وتاريخ 2026-12-08 واسم الملف BT-24.90.0-64UWD-Win10-Win11.exe وتوافق Windows 11 26H1 و26H2.": "Documentação da versão 24.90.0 (2026-12-08), arquivo BT-24.90.0-64UWD-Win10-Win11.exe e compatibilidade com Windows 11 26H1 e 26H2.",
      "مقالة الدعم المرجعية لتعريفات Intel Wireless Bluetooth وتوضيح اختلاف إصدار التعريف حسب المحول.": "Artigo oficial de suporte dos drivers Intel Wireless Bluetooth explicando as diferenças de versão por adaptador.",
      "توثيق إصدار 31.4 وتاريخ 2026-12-18 ومحتوى الحزمة المجمعة (.zip) لـ Windows وLinux وFreeBSD.": "Documentação da versão 31.4 (2026-12-18) e do conteúdo do pacote combinado (.zip) para Windows, Linux e FreeBSD.",
      "مقالة الدعم المرجعية لحزمة تعريفات Intel Ethernet الكاملة.": "Artigo oficial de suporte do pacote completo de drivers Intel Ethernet.",
      "توثيق إصدار 50.26.1103.2762 وتاريخ 2026-12-08 ودعم Windows 11 (بما في ذلك 26H1 و26H2) ومكونات Wi-Fi وKiller Ethernet.": "Documentação da versão 50.26.1103.2762 (2026-12-08), suporte ao Windows 11 (incluindo 26H1 e 26H2) e componentes Wi-Fi e Killer Ethernet.",
      "توثيق إصدار 11.034.50 (NetAdapterCx) لنظام Windows 11 وتاريخ التحديث 2026-12-23 وإصدار 11.034.20.": "Documentação da versão 11.034.50 (NetAdapterCx) para Windows 11 (atualizada em 2026-12-23) e da versão anterior 11.034.20."
    };
    const SRC_TITLE_PT = {
      "7-Zip official download page": "Página oficial de download do 7-Zip",
      "Download LibreOffice": "Baixar o LibreOffice",
      "Chrome Releases — December 2026": "Lançamentos do Chrome — dezembro de 2026",
      "Firefox 162.0.2 Release Notes": "Notas de lançamento do Firefox 162.0.2",
      "Firefox 162.0.1 Release Notes": "Notas de lançamento do Firefox 162.0.1",
      "Firefox 162.0 Release Notes": "Notas de lançamento do Firefox 162.0",
      "VLC media player — Official download": "VLC media player — Download oficial",
      "VideoLAN VLC 3.0.24 official files index": "Índice oficial de arquivos do VideoLAN VLC 3.0.24",
      "VLC 3.0.24 Vetinari release notes": "Notas de lançamento do VLC 3.0.24 Vetinari",
      "Git official website & downloads": "Site oficial e downloads do Git",
      "Node.js Releases & LTS Schedule": "Lançamentos do Node.js e cronograma LTS",
      "Python Downloads & Release Archive": "Downloads do Python e arquivo de versões",
      "Blender Official Website": "Site oficial do Blender",
      "Blender Official Downloads": "Downloads oficiais do Blender",
      "GIMP Official Downloads": "Downloads oficiais do GIMP",
      "OBS Studio Official Website": "Site oficial do OBS Studio",
      "OBS Studio Official Download": "Download oficial do OBS Studio",
      "KeePassXC Official Website": "Site oficial do KeePassXC",
      "Audacity Official Changelog & Download": "Registro oficial de alterações e download do Audacity",
      "PostgreSQL Official Website": "Site oficial do PostgreSQL",
      "Docker Official Website": "Site oficial do Docker",
      "Docker Desktop Release Notes": "Notas de lançamento do Docker Desktop",
      "Windows 11 release information": "Informações de lançamento do Windows 11",
      "Download Windows 11": "Baixar o Windows 11",
      "Ubuntu releases": "Versões do Ubuntu",
      "Ubuntu release cycle": "Ciclo de lançamento do Ubuntu",
      "Download Ubuntu Desktop": "Baixar o Ubuntu Desktop",
      "About the security content of macOS Golden Gate 27.2.1": "Sobre o conteúdo de segurança do macOS Golden Gate 27.2.1",
      "macOS versions and compatibility": "Versões e compatibilidade do macOS",
      "Apple security releases": "Atualizações de segurança da Apple",
      "Epson L3250 Download Center": "Central de downloads da Epson L3250",
      "HP LaserJet Pro MFP 4103fdw Software and Driver Downloads": "Downloads de software e drivers da HP LaserJet Pro MFP 4103fdw",
      "NVIDIA Driver Downloads": "Downloads de drivers NVIDIA",
      "NVIDIA Supported Chips Reference (PCI IDs)": "Referência de chips compatíveis da NVIDIA (IDs PCI)",
      "Intel Driver & Support Assistant": "Intel Driver & Support Assistant",
      "AMD Drivers and Support": "Drivers e suporte AMD",
      "AMD Ryzen 5 9600X Drivers and Downloads": "Drivers e downloads do AMD Ryzen 5 9600X",
      "Samsung Consumer Storage Support & Tools": "Suporte e ferramentas de armazenamento Samsung",
      "Support for XPS 13 9345 — Drivers & Downloads": "Suporte para XPS 13 9345 — Drivers e downloads",
      "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) Downloads": "Downloads do ThinkPad X1 Carbon Gen 12 (Tipo 21KC, 21KD)",
      "ASUS RT-AX88U Pro — BIOS & Firmware Support": "ASUS RT-AX88U Pro — Suporte de BIOS e firmware",
      "Intel Core Ultra 7 Processor 265K — Downloads": "Processador Intel Core Ultra 7 265K — Downloads",
      "AMD Ryzen 7 9800X3D Drivers & Downloads": "Drivers e downloads do AMD Ryzen 7 9800X3D",
      "AMD Radeon RX 7900 XTX Drivers & Downloads": "Drivers e downloads da AMD Radeon RX 7900 XTX",
      "Support for Dell UltraSharp U2724DE — Drivers & Downloads": "Suporte para Dell UltraSharp U2724DE — Drivers e downloads",
      "Epson EcoTank ET-2850 Support & Downloads": "Suporte e downloads da Epson EcoTank ET-2850",
      "Brother HL-L2460DW Downloads": "Downloads da Brother HL-L2460DW",
      "Support for Dell XPS 15 9530 — Drivers & Downloads": "Suporte para Dell XPS 15 9530 — Drivers e downloads",
      "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) — Downloads": "ThinkPad X1 Carbon Gen 12 (Tipo 21KC, 21KD) — Downloads",
      "ASUS RT-AX88U — BIOS & Firmware Support": "ASUS RT-AX88U — Suporte de BIOS e firmware",
      "NVIDIA Official Drivers & GeForce 621.47 WHQL": "Drivers oficiais NVIDIA e GeForce 621.47 WHQL",
      "Brother HL-L2350DW Windows 11 Downloads": "Downloads da Brother HL-L2350DW para Windows 11",
      "HP Color LaserJet Pro MFP 4301–4303dw/fdn/fdw Software and Driver Downloads": "Downloads de software e drivers da HP Color LaserJet Pro MFP 4301–4303dw/fdn/fdw",
      "Canon USA Support — imageCLASS MF455dw": "Suporte Canon USA — imageCLASS MF455dw",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Drivers Intel Wireless Wi-Fi para Windows 10 e Windows 11",
      "Intel Wi-Fi 6E AX211 (Gig+) Support": "Suporte Intel Wi-Fi 6E AX211 (Gig+)",
      "Intel Chipset Device Software (Chipset INF Utility)": "Intel Chipset Device Software (Utilitário Chipset INF)",
      "ASUS ROG Maximus Z890 Hero — BIOS & Firmware": "ASUS ROG Maximus Z890 Hero — BIOS e firmware",
      "NVIDIA Unix Driver Archive — Linux x86_64": "Arquivo de drivers Unix da NVIDIA — Linux x86_64",
      "AMD Software: Adrenalin Edition 26.12.1 Release Notes": "Notas de lançamento do AMD Software: Adrenalin Edition 26.12.1",
      "Vulkan SDK Downloads — LunarG": "Downloads do Vulkan SDK — LunarG",
      "Epson WorkForce Pro WF-C5290 Support": "Suporte da Epson WorkForce Pro WF-C5290",
      "Epson Download Center": "Central de downloads da Epson",
      "Brother HL-L2350DW Downloads & Updates": "Downloads e atualizações da Brother HL-L2350DW",
      "CanoScan LiDE 400 Full Driver & Software Package": "Pacote completo de drivers e software CanoScan LiDE 400",
      "Epson EcoTank L3250 Support & Downloads": "Suporte e downloads da Epson EcoTank L3250",
      "Canon Canada Article 0101121901 — MF450 MF Drivers V7.20": "Artigo Canon Canada 0101121901 — MF450 MF Drivers V7.20",
      "Canon USA — imageCLASS MF455dw Product Support": "Canon USA — Suporte ao produto imageCLASS MF455dw",
      "Intel Wireless Bluetooth for Windows 10 and Windows 11 (Download 18649)": "Intel Wireless Bluetooth para Windows 10 e Windows 11 (Download 18649)",
      "Intel Support Article 000005489 — Wireless Bluetooth Drivers": "Artigo de suporte Intel 000005489 — Drivers Wireless Bluetooth",
      "Intel Ethernet Adapter Complete Driver Pack (Download 15084)": "Pacote completo de drivers Intel Ethernet (Download 15084)",
      "Intel Support Article 000057110 — Ethernet Products": "Artigo de suporte Intel 000057110 — Produtos Ethernet",
      "Intel Killer Performance Suite (Download 19779)": "Intel Killer Performance Suite (Download 19779)",
      "Realtek PCIe Network Interface Controllers Download List": "Lista de downloads de controladores de rede Realtek PCIe"
    };

    const translateVersionPt = (v) => {
      if (!v) return v;
      if (VER_MAP_PT[v]) return VER_MAP_PT[v];
      return String(v).replace(/\(as of (\d{4}-\d{2}-\d{2})\)/g, "(em $1)");
    };
    const translateSizePt = (s) => {
      if (!s) return s;
      if (SIZE_MAP_PT[s]) return SIZE_MAP_PT[s];
      return String(s).replace(/(\d+)\.(\d+)\s*(KB|MB|GB|TB)\b/gi, "$1,$2 $3");
    };
    const localizeSourcePt = (sources) => {
      for (const s of (sources || [])) {
        const t = s.titleEn || s.title || "";
        if (t && !AR_RE.test(t)) s.titlePt = SRC_TITLE_PT[t] || t;
        const p = s.publisherEn || s.publisher || "";
        if (p && !AR_RE.test(p)) s.publisherPt = p;
        const u = s.usedForEn || s.usedFor || "";
        if (SRC_USEDFOR_PT[u]) {
          s.usedForPt = SRC_USEDFOR_PT[u];
        } else if (u && !AR_RE.test(u)) {
          s.usedForPt = u;
        }
      }
    };

    for (const item of (DATA.software || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn) && !item.titlePt) item.titlePt = item.titleEn;
      const cat = item.categoryEn || item.category || "";
      if (cat) item.categoryPt = CAT_PT[cat] || cat;
      const lic = item.licenseEn || item.license || "";
      if (lic) item.licensePt = LIC_PT[lic] || lic;
      item.versionPt = translateVersionPt(item.versionEn || item.version);
      if (item.fileSizeEn || item.fileSize) item.fileSizePt = translateSizePt(item.fileSizeEn || item.fileSize);
      item.platformsPt = (item.platforms || []).map(p => PLAT_PT[p] || p);
      if (SW_REQ_PT[item.id]) item.requirementsPt = SW_REQ_PT[item.id];
      if (SW_NOTES_PT[item.id]) item.notesPt = SW_NOTES_PT[item.id];
      localizeSourcePt(item.sources);
    }

    for (const item of (DATA.operatingSystems || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn) && !item.titlePt) item.titlePt = item.titleEn;
      if (item.familyEn && !AR_RE.test(item.familyEn)) item.familyPt = item.familyEn;
      item.versionPt = translateVersionPt(item.versionEn || item.version);
      if (OS_BUILD_PT[item.id]) item.buildPt = OS_BUILD_PT[item.id];
      if (item.channelEn) item.channelPt = CHANNEL_PT[item.channelEn] || item.channelEn;
      if (OS_SUPPORT_PT[item.id]) item.supportUntilPt = OS_SUPPORT_PT[item.id];
      if (OS_UPDATE_PT[item.id]) item.latestUpdatePt = OS_UPDATE_PT[item.id];
      item.architecturePt = (item.architecture || []).map(a => ARCH_PT[a] || a);
      if (OS_REQ_PT[item.id]) item.requirementsPt = OS_REQ_PT[item.id];
      if (OS_NOTES_PT[item.id]) item.notesPt = OS_NOTES_PT[item.id];
      localizeSourcePt(item.sources);
    }

    for (const item of (DATA.drivers || [])) {
      if (item.manufacturerEn && !AR_RE.test(item.manufacturerEn)) item.manufacturerPt = item.manufacturerEn;
      if (item.deviceEn) item.devicePt = DEVICE_PT[item.deviceEn] || item.deviceEn;
      if (item.driverNameEn) item.driverNamePt = DRIVER_NAME_PT[item.driverNameEn] || item.driverNameEn;
      item.versionPt = translateVersionPt(item.versionEn || item.version);
      item.fileSizePt = translateSizePt(item.fileSizeEn || item.fileSize);
      item.operatingSystemsPt = (item.operatingSystems || []).map(os => OS_NAME_PT[os] || os);
      item.architecturesPt = (item.architectures || []).map(a => ARCH_PT[a] || a);
      if (!item.compatibilityPt && item.summaryPt) item.compatibilityPt = item.summaryPt;
      if (!item.notesPt && item.summaryPt) item.notesPt = item.summaryPt;
      localizeSourcePt(item.sources);
    }

    const COMPAT_OS_PT = {
      "Windows 11 x64 (minor version not specified)": "Windows 11 x64 (versão secundária não especificada)",
      "Windows 11 (version selection required)": "Windows 11 (seleção de versão necessária)",
      "Windows 11 64-bit": "Windows 11 (64 bits)",
      "Windows 10 64-bit": "Windows 10 (64 bits)",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (firmware integrado)"
    };
    const COMPAT_ARCH_PT = {
      "Determined by package": "Conforme o pacote",
      "Embedded": "Integrado"
    };
    for (const row of (DATA.compatibility || [])) {
      const osBase = row.operatingSystemEn || row.operatingSystem || "";
      row.operatingSystemPt = COMPAT_OS_PT[osBase] || osBase;
      const archBase = row.architectureEn || row.architecture || "";
      row.architecturePt = COMPAT_ARCH_PT[archBase] || archBase;
    }
  })();


  (function applyPhase4ItOverlay() {
    const DATA = window.FUNCTIVO_PHASE4;
    if (!DATA) return;
    const AR_RE = /[\u0600-\u06FF]/;
    const LIC_IT = {
      "Open source — LGPL": "Open source — LGPL",
      "Open source — MPL 2.0": "Open source — MPL 2.0",
      "Free to use — Google terms": "Gratuito — Termini Google",
      "Free — Microsoft license": "Gratuito — Licenza Microsoft",
      "Open source — GPL-2.0+": "Open source — GPL-2.0+",
      "Open source — GPL-2.0": "Open source — GPL-2.0",
      "Open source — MIT": "Open source — MIT",
      "Open source — PSF License": "Open source — Licenza PSF",
      "Open source — GPL": "Open source — GPL",
      "Open source — GPL-3.0": "Open source — GPL-3.0",
      "Open source — GPL (GPLv2 or later)": "Open source — GPL (GPLv2 o successiva)",
      "Open source — GPLv3": "Open source — GPLv3",
      "Open source — PostgreSQL License": "Open source — Licenza PostgreSQL",
      "See official Docker license terms": "Consulta i termini ufficiali di licenza Docker"
    };
    const ARCH_IT = {
      "x64": "x64",
      "x86": "x86",
      "x86-64": "x86-64",
      "32-bit": "32 bit",
      "64-bit": "64 bit",
      "ARM64": "ARM64",
      "Linux ARM64": "Linux ARM64",
      "Intel/AMD 64-bit": "Intel/AMD 64 bit",
      "Apple Silicon": "Apple Silicon",
      "Intel Mac": "Mac Intel",
      "DEB": "DEB",
      "RPM": "RPM",
      "Snap": "Snap",
      "Universal": "Universale",
      "Varies by OS": "Varia in base al sistema operativo",
      "Varies by platform": "Varia in base alla piattaforma",
      "Varies by platform and official distribution": "Varia in base alla piattaforma e alla distribuzione ufficiale",
      "Varies by platform — see official Docker page": "Varia in base alla piattaforma — vedi pagina ufficiale Docker",
      "Embedded Router Firmware": "Firmware integrato del router",
      "حسب الحزمة التي تعرضها HP": "In base al pacchetto fornito da HP",
      "حسب النظام والطراز": "In base al sistema e al modello",
      "حسب المنتج": "In base al prodotto",
      "حسب الأداة": "In base all'utilità",
      "Varies by HP package": "In base al pacchetto fornito da HP",
      "Varies by OS and model": "In base al sistema e al modello",
      "Varies by product": "In base al prodotto",
      "Varies by utility": "In base all'utilità"
    };
    const OS_NAME_IT = {
      "Windows 11": "Windows 11",
      "Windows 11 x64": "Windows 11 x64",
      "Windows 11 64-bit": "Windows 11 a 64 bit",
      "Windows 11 ARM64": "Windows 11 ARM64",
      "Windows 11 ARM (24H2 or later)": "Windows 11 ARM (24H2 o successiva)",
      "Windows 10": "Windows 10",
      "Windows 10 64-bit": "Windows 10 a 64 bit",
      "Windows 8.1": "Windows 8.1",
      "Windows 8": "Windows 8",
      "Windows 7": "Windows 7",
      "Windows": "Windows",
      "Windows 64-bit": "Windows a 64 bit",
      "Windows Server 2025": "Windows Server 2025",
      "Windows Server 2022": "Windows Server 2022",
      "Windows Server 2019": "Windows Server 2019",
      "Windows Server 2016": "Windows Server 2016",
      "Linux": "Linux",
      "Linux 64-bit": "Linux a 64 bit",
      "Linux (ISO Firmware)": "Linux (firmware ISO)",
      "macOS": "macOS",
      "FreeBSD": "FreeBSD",
      "UEFI BIOS": "BIOS UEFI",
      "ASUSWRT": "ASUSWRT",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (firmware integrato)"
    };
    const SW_REQ_IT = {
      "Choose the package matching your system architecture; the project recommends the EXE installer for most Windows users.": "Scegli il pacchetto corrispondente all'architettura del sistema; il progetto consiglia il programma di installazione EXE per la maggior parte degli utenti Windows.",
      "The download page lists Windows x86-64 and ARM64, macOS Apple Silicon and Intel, and Linux DEB and RPM packages.": "La pagina di download elenca pacchetti per Windows x86-64 e ARM64, macOS Apple Silicon e Intel, e pacchetti Linux DEB e RPM.",
      "Installer and update packages vary by OS and architecture. Version 160 was in Early Stable for a small percentage at verification time; this entry records the general Stable release 159.": "I programmi di installazione e i pacchetti di aggiornamento variano per sistema operativo e architettura. Al momento della verifica la versione 160 era in Early Stable per una piccola percentuale di utenti; questa scheda registra la versione Stable generale 159.",
      "Choose the OS and language from the official Firefox website, and review release notes for platform-specific changes.": "Scegli sistema operativo e lingua sul sito ufficiale di Firefox e consulta le note di rilascio per le modifiche specifiche della piattaforma.",
      "Separate downloads are available for Windows, macOS and Linux. Select the matching architecture; do not use a package for another platform.": "Sono disponibili download separati per Windows, macOS e Linux. Seleziona l'architettura corrispondente e non usare pacchetti destinati ad altre piattaforme.",
      "VideoLAN's official download portal provides Windows (32-bit, 64-bit, ARM64), macOS, Linux, and mobile packages.": "Il portale ufficiale di VideoLAN offre pacchetti per Windows (32 bit, 64 bit, ARM64), macOS, Linux e dispositivi mobili.",
      "Official source and platform installers are available for Linux, macOS, and Windows; match the package to your operating system.": "Sono disponibili il codice sorgente e i programmi di installazione ufficiali per Linux, macOS e Windows; scegli il pacchetto adatto al tuo sistema operativo.",
      "Prefer Active LTS builds for production workloads. Official installers cover Windows, macOS, and Linux on x64 and ARM64.": "Per i carichi di produzione privilegia le build Active LTS. I programmi di installazione ufficiali coprono Windows, macOS e Linux su x64 e ARM64.",
      "Download the matching OS and architecture installer from python.org and keep virtual environments isolated per minor release.": "Scarica da python.org il programma di installazione corrispondente a sistema operativo e architettura e mantieni gli ambienti virtuali isolati per ciascuna versione minore.",
      "GPU-accelerated rendering (Cycles) depends on supported graphics hardware and up-to-date OS drivers.": "Il rendering accelerato da GPU (Cycles) dipende da hardware grafico supportato e da driver di sistema aggiornati.",
      "Use the official platform installer from gimp.org or your Linux distribution's verified package channel.": "Usa il programma di installazione ufficiale di gimp.org o il canale di pacchetti verificato della tua distribuzione Linux.",
      "Supports Windows 10 and 11; macOS 13.0 or newer. Linux is distributed as a Flatpak on Flathub, plus a PPA for Ubuntu 26.04 and newer.": "Supporta Windows 10 e 11 e macOS 13.0 o successivi. Su Linux è distribuito come Flatpak su Flathub, oltre a un PPA per Ubuntu 26.04 e successivi.",
      "Always verify the official digital signature and SHA-256 checksum on keepassxc.org before installing.": "Verifica sempre la firma digitale ufficiale e il checksum SHA-256 su keepassxc.org prima di installare.",
      "Download exclusively from audacityteam.org and check third-party audio plugin compatibility before major upgrades.": "Scarica esclusivamente da audacityteam.org e verifica la compatibilità dei plug-in audio di terze parti prima di aggiornamenti principali.",
      "Review OS compatibility, upgrade path, and official version support dates on postgresql.org before deployment.": "Verifica su postgresql.org la compatibilità con il sistema operativo, il percorso di aggiornamento e le date ufficiali di supporto prima della distribuzione.",
      "Available for Mac, Windows, and Linux. Older versions beyond six months are unavailable for download through official channels.": "Disponibile per Mac, Windows e Linux. Le versioni precedenti di oltre sei mesi non sono scaricabili tramite i canali ufficiali."
    };
    const SW_NOTES_IT = {
      "The official page lists Windows x64, x86 and ARM64 packages, plus Linux and macOS command-line builds. Avoid unverified download mirrors.": "La pagina ufficiale elenca pacchetti per Windows x64, x86 e ARM64, oltre a build da riga di comando per Linux e macOS. Evita mirror di download non verificati.",
      "The version number is taken from the official download page at verification time. Use that page to choose language, platform and architecture.": "Il numero di versione è rilevato dalla pagina ufficiale di download al momento della verifica. Usa quella pagina per scegliere lingua, piattaforma e architettura.",
      "Google announced Chrome 159 Stable on December 8, 2026, with rollout over the coming days and weeks. Do not confuse Stable with Early Stable or Beta.": "Google ha annunciato Chrome 159 Stable l'8 dicembre 2026, con distribuzione progressiva nei giorni e nelle settimane successive. Non confondere il canale Stable con Early Stable o Beta.",
      "Official Mozilla release notes document the Stable channel sequence 162.0 (2026-12-08), 162.0.1 (2026-12-15), and 162.0.2 (2026-12-21).": "Le note di rilascio ufficiali di Mozilla documentano la sequenza del canale Stable: 162.0 (8 dic 2026), 162.0.1 (15 dic 2026) e 162.0.2 (21 dic 2026).",
      "The official release page lists version 1.150 on December 9, 2026, with Windows, macOS and Linux downloads.": "La pagina ufficiale dei rilasci riporta la versione 1.150 al 9 dicembre 2026, con download per Windows, macOS e Linux.",
      "VideoLAN’s official files index lists the VLC 3.0.24 directory and Windows/macOS package timestamps on September 21–22, 2026. Re-check before publishing or downloading because the version may change.": "L'indice ufficiale dei file di VideoLAN elenca la directory VLC 3.0.24 e le date dei pacchetti Windows/macOS al 21–22 settembre 2026. Ricontrolla prima di pubblicare o scaricare perché la versione può cambiare.",
      "The official Git site lists stable release 2.98.0 dated December 21, 2026. Avoid unverified download mirrors.": "Il sito ufficiale di Git riporta la versione stabile 2.98.0 del 21 dicembre 2026. Evita mirror di download non verificati.",
      "Version 26.13.0 marks the transition of the Node.js 26 (Lithium) release line into Active LTS on October 28, 2026.": "La versione 26.13.0 segna il passaggio della linea di rilascio Node.js 26 (Lithium) allo stato Active LTS il 28 ottobre 2026.",
      "Stable maintenance release in the Python 3.15 series (3.15.0 launched October 9, 2026; 3.15.3 released December 8, 2026).": "Versione stabile di manutenzione della serie Python 3.15 (3.15.0 pubblicata il 9 ottobre 2026; 3.15.3 rilasciata l'8 dicembre 2026).",
      "As of 2026-12-30: Current stable release is Blender 5.3 (November 10, 2026). The latest long-term-support release is Blender 5.2.3 LTS (October 22, 2026), and the 5.2 LTS series is supported until July 2028.": "Al 30 dic 2026: la versione stabile corrente è Blender 5.3 (10 novembre 2026). L'ultima versione con supporto a lungo termine è Blender 5.2.3 LTS (22 ottobre 2026), e la serie 5.2 LTS è supportata fino a luglio 2028.",
      "The official GIMP website lists stable release 3.2.8 dated November 2, 2026.": "Il sito ufficiale di GIMP elenca la versione stabile 3.2.8 del 2 novembre 2026.",
      "As of 2026-12-30: obsproject.com lists 33.0.3 (October 29, 2026) on its official download page. GitHub shows 33.1.0 released December 29, 2026.": "Al 30 dic 2026: obsproject.com elenca la versione 33.0.3 (29 ottobre 2026) nella pagina ufficiale di download. GitHub segnala la versione 33.1.0 rilasciata il 29 dicembre 2026.",
      "As of 2026-12-30: KeePassXC 2.8.0, the first stable release of the 2.8 series, was published on October 21, 2026.": "Al 30 dic 2026: KeePassXC 2.8.0, prima versione stabile della serie 2.8, è stata pubblicata il 21 ottobre 2026.",
      "The official Audacity changelog lists stable release 4.0.2 dated November 2, 2026.": "Il registro modifiche ufficiale di Audacity elenca la versione stabile 4.0.2 del 2 novembre 2026.",
      "As of 2026-12-31: PostgreSQL 19 (19.0) was released on November 19, 2026 and is supported until November 19, 2031. The previous major release PostgreSQL 18 is at 18.7 (released November 12, 2026) and is supported until November 14, 2030.": "Al 31 dic 2026: PostgreSQL 19 (19.0) è stato rilasciato il 19 novembre 2026 ed è supportato fino al 19 novembre 2031. La precedente major release PostgreSQL 18 è alla versione 18.7 (rilasciata il 12 novembre 2026) ed è supportata fino al 14 novembre 2030.",
      "As of 2026-12-31: Docker Desktop 4.103.0 was released December 15, 2026. Older versions beyond six months are unavailable for download. Obtain builds strictly from official Docker channels.": "Al 31 dic 2026: Docker Desktop 4.103.0 è stato rilasciato il 15 dicembre 2026. Le versioni più vecchie di sei mesi non sono disponibili per il download. Ottieni le build esclusivamente dai canali ufficiali Docker."
    };
    const SW_SUMM_IT = {
      "An open-source utility for compressing, extracting and managing 7z, ZIP and other archive formats.": "Un'utilità open source per comprimere, estrarre e gestire archivi 7z, ZIP e altri formati.",
      "An open-source office suite for creating and managing documents, spreadsheets and presentations.": "Una suite da ufficio open source per creare e gestire documenti, fogli di calcolo e presentazioni.",
      "Google's web browser, with continuously updated stable releases for common desktop platforms.": "Il browser web di Google, con versioni stabili aggiornate continuamente per le principali piattaforme desktop.",
      "Mozilla's open-source web browser, with official release notes for each version.": "Il browser web open source di Mozilla, con note di rilascio ufficiali per ogni versione.",
      "Microsoft's source-code editor with extensions, development tools and support for multiple programming languages.": "L'editor di codice sorgente di Microsoft con estensioni, strumenti di sviluppo e supporto per numerosi linguaggi di programmazione.",
      "A free and open-source media player for most video, audio and streaming formats.": "Un lettore multimediale gratuito e open source per la maggior parte dei formati video, audio e streaming.",
      "A distributed, open-source version control system for tracking source-code changes and collaboration.": "Un sistema distribuito e open source di controllo di versione per tracciare le modifiche al codice sorgente e collaborare.",
      "An open-source, cross-platform JavaScript runtime built on V8 for server-side applications and developer tooling.": "Un runtime JavaScript open source e multipiattaforma basato su V8 per applicazioni server-side e strumenti di sviluppo.",
      "A high-level, open-source programming language widely used for web development, data analysis, automation, and science.": "Un linguaggio di programmazione ad alto livello e open source ampiamente usato per sviluppo web, analisi dei dati, automazione e scienza.",
      "A free and open-source suite for 3D modeling, rigging, animation, simulation, rendering, and compositing.": "Una suite gratuita e open source per modellazione 3D, rigging, animazione, simulazione, rendering e compositing.",
      "A free and open-source raster graphics editor for image manipulation, retouching, and graphic design.": "Un editor di grafica raster gratuito e open source per manipolazione di immagini, fotoritocco e progettazione grafica.",
      "Free and open-source software for screen recording, video capture, and multi-source live streaming.": "Software gratuito e open source per registrazione dello schermo, acquisizione video e dirette streaming multi-sorgente.",
      "An offline-first, open-source password manager that stores credentials in an encrypted local database.": "Un gestore di password open source pensato per l'uso offline che memorizza le credenziali in un database locale crittografato.",
      "A free and open-source multi-track audio recorder and editor.": "Un registratore ed editor audio multitraccia gratuito e open source.",
      "A free and open-source object-relational database system (PostgreSQL License). PostgreSQL 19 (19.0) released November 19, 2026 (supported until November 19, 2031); previous major release PostgreSQL 18 is at 18.7 (November 12, 2026, supported until November 14, 2030), as of 2026-12-31.": "Un sistema di database relazionale a oggetti gratuito e open source (licenza PostgreSQL). PostgreSQL 19 (19.0) rilasciato il 19 novembre 2026 (supportato fino al 19 novembre 2031); precedente major release PostgreSQL 18 alla versione 18.7 (12 novembre 2026, supportata fino al 14 novembre 2030), al 31 dic 2026.",
      "Containerization application from Docker for building, running, and sharing containers on Mac, Windows, and Linux. Docker Desktop 4.103.0 was released December 15, 2026 (as of 2026-12-31); older versions beyond six months are unavailable for download.": "Applicazione di containerizzazione di Docker per creare, eseguire e condividere container su Mac, Windows e Linux. Docker Desktop 4.103.0 è stato rilasciato il 15 dicembre 2026 (al 31 dic 2026); le versioni precedenti di oltre sei mesi non sono scaricabili."
    };
    const OS_CHANNEL_IT = {
      "General Availability": "Disponibilità generale",
      "Scoped release for new devices": "Rilascio dedicato a nuovi dispositivi",
      "Interim release": "Versione intermedia",
      "Long-term support (LTS)": "Supporto a lungo termine (LTS)",
      "macOS release": "Rilascio macOS",
      "Current macOS release": "Versione corrente di macOS"
    };
    const OS_BUILD_IT = {
      "26300.10253 (KB5143899 — out-of-band update 2026-12-11)": "26300.10253 (KB5143899 — aggiornamento fuori banda 11 dic 2026)",
      "26200.10253 (KB5143899 — out-of-band update 2026-12-11)": "26200.10253 (KB5143899 — aggiornamento fuori banda 11 dic 2026)",
      "28000.3784 (KB5143901 — out-of-band update 2026-12-11)": "28000.3784 (KB5143901 — aggiornamento fuori banda 11 dic 2026)",
      "Not specified in verified data — 27.3.1": "Non specificato nei dati verificati — 27.3.1"
    };
    const OS_SUPPORT_IT = {
      "Home / Pro: 2028-10-10 · Enterprise / Education: 2029-10-09": "Home / Pro: 10 ott 2028 · Enterprise / Education: 9 ott 2029",
      "Home / Pro: 2027-10-12 · Enterprise / Education: 2028-10-10": "Home / Pro: 12 ott 2027 · Enterprise / Education: 10 ott 2028",
      "2028-03-14 (Home / Pro) · 2029-03-13 (Enterprise / Education)": "14 mar 2028 (Home / Pro) · 13 mar 2029 (Enterprise / Education)",
      "July 2027": "Luglio 2027",
      "May 2031 (standard support)": "Maggio 2031 (supporto standard)",
      "Check by Mac model": "Verifica in base al modello di Mac",
      "Check by Mac model via Apple security releases": "Verifica in base al modello di Mac tramite i rilasci di sicurezza Apple"
    };
    const OS_LATEST_IT = {
      "KB5143899 — non-security out-of-band cumulative update (December 11, 2026)": "KB5143899 — aggiornamento cumulativo non di sicurezza fuori banda (11 dicembre 2026)",
      "KB5143901 — non-security out-of-band update (December 11, 2026)": "KB5143901 — aggiornamento non di sicurezza fuori banda (11 dicembre 2026)"
    };
    const OS_REQ_IT = {
      "Check Windows 11 system requirements and device eligibility before upgrading. Feature updates may not be offered to every device at the same time.": "Verifica i requisiti di sistema di Windows 11 e l'idoneità del dispositivo prima di aggiornare. Gli aggiornamenti delle funzionalità potrebbero non essere offerti contemporaneamente a tutti i dispositivi.",
      "Check device eligibility and updates through Windows Update. Match the edition and architecture before using installation media.": "Verifica l'idoneità del dispositivo e gli aggiornamenti tramite Windows Update. Fai corrispondere edizione e architettura prima di usare un supporto di installazione.",
      "Confirm that your device is eligible for this release. Do not use installation media or a package intended for another device.": "Conferma che il tuo dispositivo sia idoneo a questa versione. Non usare supporti di installazione o pacchetti destinati a un altro dispositivo.",
      "Requirements vary by desktop environment and packages. The official download page lists available images and architectures.": "I requisiti variano in base all'ambiente desktop e ai pacchetti. La pagina ufficiale di download elenca le immagini e le architetture disponibili.",
      "The download page lists suggested requirements including a 2GHz dual-core CPU, 6GB RAM and 25GB storage.": "La pagina di download indica requisiti consigliati tra cui CPU dual-core da 2 GHz, 6 GB di RAM e 25 GB di archiviazione.",
      "macOS 27 requires a Mac with Apple silicon. Open Software Update in System Settings, confirm your model and back up before upgrading.": "macOS 27 richiede un Mac con Apple Silicon. Apri Aggiornamento Software in Impostazioni di Sistema, verifica il modello ed esegui un backup prima di aggiornare.",
      "Supports Apple silicon Macs including MacBook Neo (2026), MacBook Air, MacBook Pro, iMac, and Mac mini.": "Supporta i Mac con Apple Silicon, inclusi MacBook Neo (2026), MacBook Air, MacBook Pro, iMac e Mac mini."
    };
    const OS_NOTES_IT = {
      "Microsoft lists KB5143899 build 26300.10253 for 26H2 on December 11, 2026. The current support article lists a narrowly scoped Autodesk Desktop Connector issue; review the vendor note before updating.": "Microsoft elenca KB5143899 (build 26300.10253) per 26H2 all'11 dicembre 2026. L'articolo di supporto segnala un problema circoscritto con Autodesk Desktop Connector; consulta la nota del produttore prima di aggiornare.",
      "Microsoft lists 25H2 availability on September 30, 2025, and KB5143899 updates the build to 26200.10253 on December 11, 2026. The current support article lists a scoped Autodesk Desktop Connector issue. End of support differs between Home/Pro and Enterprise/Education.": "Microsoft indica la disponibilità di 25H2 al 30 settembre 2025 e KB5143899 aggiorna la build a 26200.10253 l'11 dicembre 2026. L'articolo di supporto segnala un problema circoscritto con Autodesk Desktop Connector. La fine del supporto varia tra Home/Pro ed Enterprise/Education.",
      "Latest verified snapshot: build 28000.3784 with out-of-band KB5143901 dated December 11, 2026. Microsoft scopes 26H1 to new devices and does not offer it as an in-place feature update from 24H2 or 25H2 on existing devices; check model eligibility before upgrading.": "Ultima istantanea verificata: build 28000.3784 con aggiornamento fuori banda KB5143901 dell'11 dicembre 2026. Microsoft destina 26H1 ai nuovi dispositivi e non la offre come aggiornamento sul posto da 24H2 o 25H2 su dispositivi esistenti; verifica l'idoneità del modello.",
      "Interim releases receive nine months of updates under Ubuntu's release cycle; this is not an LTS release.": "Le versioni intermedie ricevono nove mesi di aggiornamenti nel ciclo di rilascio di Ubuntu; non si tratta di una versione LTS.",
      "Ubuntu's download page lists 26.04.1 LTS as the latest LTS at verification time. Ubuntu Pro may extend coverage under its official terms.": "La pagina di download di Ubuntu elenca 26.04.1 LTS come ultima LTS al momento della verifica. Ubuntu Pro può estendere la copertura secondo i termini ufficiali.",
      "A previous historical macOS 27 snapshot. Apple released version 27.3 on December 14, 2026; consult the newer release record. Update eligibility remains model-specific and is determined by Software Update.": "Istantanea storica precedente di macOS 27. Apple ha rilasciato la versione 27.3 il 14 dicembre 2026; consulta la scheda più recente. L'idoneità all'aggiornamento dipende dal modello ed è verificata da Aggiornamento Software.",
      "As of 2026-12-31: macOS 27 Golden Gate was released September 14, 2026, with latest version 27.3.1 (security fixes) listed December 21, 2026. Previous major release macOS Tahoe 26 is at 26.7.5. Consult official Apple support pages for model compatibility.": "Al 31 dic 2026: macOS 27 Golden Gate è stato rilasciato il 14 settembre 2026, con ultima versione 27.3.1 (correzioni di sicurezza) elencata il 21 dicembre 2026. La precedente major release macOS Tahoe 26 è alla 26.7.5. Consulta le pagine ufficiali Apple per la compatibilità."
    };
    const OS_SUMM_IT = {
      "Windows 11 version 26H2 as listed by Microsoft; end-of-support dates vary by Windows edition.": "Windows 11 versione 26H2 come elencata da Microsoft; le date di fine supporto variano in base all'edizione.",
      "A broadly available Windows 11 release; Microsoft lists its current build and edition-specific end-of-support dates.": "Versione di Windows 11 ad ampia disponibilità; Microsoft elenca la build corrente e le date di fine supporto per edizione.",
      "A Windows 11 release scoped to a class of new devices; it is not treated as a regular in-place update from 24H2 or 25H2 on existing devices.": "Versione di Windows 11 destinata a una categoria di nuovi dispositivi; non viene gestita come aggiornamento sul posto da 24H2 o 25H2 su dispositivi esistenti.",
      "An interim Ubuntu release focused on newer capabilities, with a shorter support window than LTS releases.": "Versione intermedia di Ubuntu focalizzata su funzionalità recenti, con un ciclo di supporto più breve rispetto alle versioni LTS.",
      "A point release of Ubuntu 26.04 LTS, with a longer standard support period than interim releases.": "Versione minore di Ubuntu 26.04 LTS, con un periodo di supporto standard più lungo rispetto alle versioni intermedie.",
      "Historical snapshot of macOS Golden Gate 27.2.1 released on November 9, 2026; it was superseded by version 27.3 on December 14, 2026. Compatibility requires an Apple silicon Mac.": "Istantanea storica di macOS Golden Gate 27.2.1 rilasciata il 9 novembre 2026; sostituita dalla versione 27.3 il 14 dicembre 2026. Richiede un Mac con Apple Silicon.",
      "Current macOS 27 Golden Gate release (released September 14, 2026; latest version 27.3.1 with security fixes listed December 21, 2026, as of 2026-12-31). Supports Apple silicon Macs including MacBook Neo (2026), MacBook Air, MacBook Pro, iMac, and Mac mini; previous major release macOS Tahoe 26 is at 26.7.5.": "Versione corrente di macOS 27 Golden Gate (rilasciata il 14 settembre 2026; ultima versione 27.3.1 con correzioni di sicurezza del 21 dicembre 2026, al 31 dic 2026). Supporta i Mac con Apple Silicon, inclusi MacBook Neo (2026), MacBook Air, MacBook Pro, iMac e Mac mini; precedente major release macOS Tahoe 26 alla 26.7.5."
    };
    const DEVICE_IT = {
      "EcoTank L3250 Series": "Serie EcoTank L3250",
      "L3250 Series (check supported model list)": "Serie L3250 (verifica l'elenco dei modelli supportati)",
      "GeForce / RTX GPU": "GPU GeForce / RTX",
      "GeForce products listed on the release page": "Prodotti GeForce elencati nella pagina di rilascio",
      "Intel Graphics / Wireless / Ethernet and supported devices": "Grafica / Wireless / Ethernet Intel e dispositivi supportati",
      "Radeon / Ryzen / Chipsets": "Radeon / Ryzen / Chipset",
      "Ryzen 5 9600X — Radeon Graphics": "Ryzen 5 9600X — Grafica Radeon",
      "990 PRO NVMe SSD (2TB / MZ-V9P2T0B)": "990 PRO NVMe SSD (2 TB / MZ-V9P2T0B)",
      "Intel Chipset Platforms (incl. Intel Z890)": "Piattaforme chipset Intel (incluso Intel Z890)",
      "Supported NVIDIA GPUs for creative and production apps": "GPU NVIDIA supportate per app creative e di produzione",
      "Supported NVIDIA GPUs on Linux x64 systems": "GPU NVIDIA supportate su sistemi Linux x64",
      "Supported AMD Radeon Graphics": "Grafica AMD Radeon supportata",
      "Intel Arc Graphics and Core processors with integrated graphics": "Grafica Intel Arc e processori Core con grafica integrata",
      "Windows systems and GPUs supporting the Vulkan API": "Sistemi Windows e GPU compatibili con l'API Vulkan",
      "Epson printers compatible with Universal Print Driver": "Stampanti Epson compatibili con Universal Print Driver",
      "Compatible Intel Wireless Bluetooth adapters": "Adattatori Intel Wireless Bluetooth compatibili",
      "Most Intel Ethernet adapters": "La maggior parte degli adattatori Ethernet Intel",
      "Intel Killer products (e.g., Killer Wi-Fi 7 BE1730x and Killer Wi-Fi 6E AX1675 PCIe Card)": "Prodotti Intel Killer (es. Killer Wi-Fi 7 BE1730x e scheda PCIe Killer Wi-Fi 6E AX1675)",
      "Realtek PCIe FE / GbE / 2.5GbE / 5G / 10G Family Controllers": "Controller della famiglia Realtek PCIe FE / GbE / 2,5 GbE / 5G / 10G"
    };
    const DRIVER_NAME_IT = {
      "Printer Driver": "Driver della stampante",
      "Drivers and Utilities Combo Package Installer": "Pacchetto combinato driver e utilità",
      "Universal Print Driver": "Driver di stampa universale",
      "Software and Driver Downloads": "Download software e driver",
      "Game Ready / Studio / Production Branch": "Game Ready / Studio / Production Branch",
      "GeForce Game Ready Driver": "Driver GeForce Game Ready",
      "Driver detection utility": "Utilità di rilevamento driver",
      "AMD Software / Chipset drivers": "Driver AMD Software / chipset",
      "AMD Software: Adrenalin Edition": "AMD Software: Adrenalin Edition",
      "Samsung Magician & NVMe Firmware": "Samsung Magician e firmware NVMe",
      "BIOS / UEFI & OEM Driver Packages": "Pacchetti BIOS / UEFI e driver OEM",
      "BIOS / UEFI & OEM Drivers": "BIOS / UEFI e driver OEM",
      "ASUSWRT Router Firmware": "Firmware router ASUSWRT",
      "Intel Graphics & Platform Drivers": "Driver grafica e piattaforma Intel",
      "AMD Software & Chipset Support": "Supporto AMD Software e chipset",
      "Monitor Driver, Firmware & Dell Display Manager": "Driver monitor, firmware e Dell Display Manager",
      "Printer, Scanner & Firmware Packages": "Pacchetti stampante, scanner e firmware",
      "Full Driver & Software Package / Firmware Tool": "Pacchetto completo driver e software / strumento firmware",
      "Dell XPS 15 9530 System BIOS & Windows 11 Drivers": "BIOS di sistema e driver Windows 11 per Dell XPS 15 9530",
      "UEFI BIOS Update Utility (N3YET88W / N3YUJ26W)": "Utilità di aggiornamento BIOS UEFI (N3YET88W / N3YUJ26W)",
      "ASUSWRT Firmware & Windows 11 Utility": "Firmware ASUSWRT e utilità Windows 11",
      "GeForce Game Ready Driver (RTX 4080)": "Driver GeForce Game Ready (RTX 4080)",
      "Full Driver & Software Package": "Pacchetto completo driver e software",
      "Drivers & Downloads": "Driver e download",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Driver Intel Wireless Wi-Fi per Windows 10 e Windows 11",
      "Intel Chipset Device Software (Chipset INF Utility)": "Software dispositivo chipset Intel (utilità INF)",
      "ASUS ROG Maximus Z890 Hero UEFI BIOS": "BIOS UEFI per ASUS ROG Maximus Z890 Hero",
      "NVIDIA Studio Driver": "Driver NVIDIA Studio",
      "NVIDIA Linux x64 Display Driver (Production Branch)": "Driver video NVIDIA per Linux x64 (Production Branch)",
      "Intel Arc & Iris Xe Graphics Driver": "Driver grafico Intel Arc e Iris Xe",
      "Vulkan SDK for Windows": "Vulkan SDK per Windows",
      "Epson Universal Print Driver": "Driver di stampa universale Epson",
      "ScanGear Scanner Driver": "Driver scanner ScanGear",
      "Printer Driver, Epson Scan 2 & Combo Package": "Driver stampante, Epson Scan 2 e pacchetto combinato",
      "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)": "MF Drivers V7.20 (UFR II, PCL6, PS3, ScanGear)",
      "Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11": "Driver Intel Wireless Bluetooth per Windows 10 e Windows 11",
      "Intel Ethernet Adapter Complete Driver Pack": "Pacchetto completo driver adattatori Ethernet Intel",
      "Intel Killer Performance Suite": "Intel Killer Performance Suite",
      "Win11 Auto Installation Program (NetAdapterCx)": "Programma di installazione automatica Win11 (NetAdapterCx)"
    };
    const SRC_TITLE_IT = {
      "7-Zip official download page": "Pagina ufficiale di download di 7-Zip",
      "Download LibreOffice": "Download di LibreOffice",
      "Chrome Releases — December 2026": "Rilasci di Chrome — dicembre 2026",
      "Firefox 162.0.2 Release Notes": "Note di rilascio di Firefox 162.0.2",
      "Firefox 162.0.1 Release Notes": "Note di rilascio di Firefox 162.0.1",
      "Firefox 162.0 Release Notes": "Note di rilascio di Firefox 162.0",
      "Visual Studio Code 1.150": "Visual Studio Code 1.150",
      "VLC media player — Official download": "VLC media player — Download ufficiale",
      "VideoLAN VLC 3.0.24 official files index": "Indice ufficiale dei file VideoLAN VLC 3.0.24",
      "VLC 3.0.24 Vetinari release notes": "Note di rilascio di VLC 3.0.24 Vetinari",
      "Git official website & downloads": "Sito ufficiale e download di Git",
      "Node.js Releases & LTS Schedule": "Rilasci e calendario LTS di Node.js",
      "Python Downloads & Release Archive": "Download e archivio rilasci di Python",
      "Blender Official Website": "Sito ufficiale di Blender",
      "Blender Official Downloads": "Download ufficiali di Blender",
      "GIMP Official Downloads": "Download ufficiali di GIMP",
      "OBS Studio Official Website": "Sito ufficiale di OBS Studio",
      "OBS Studio Official Download": "Download ufficiale di OBS Studio",
      "KeePassXC Official Website": "Sito ufficiale di KeePassXC",
      "Audacity Official Changelog & Download": "Registro modifiche e download ufficiali di Audacity",
      "PostgreSQL Official Website": "Sito ufficiale di PostgreSQL",
      "PostgreSQL Versioning Policy": "Politica di versionamento di PostgreSQL",
      "Docker Official Website": "Sito ufficiale di Docker",
      "Docker Desktop Release Notes": "Note di rilascio di Docker Desktop",
      "Windows 11 release information": "Informazioni sui rilasci di Windows 11",
      "Download Windows 11": "Download di Windows 11",
      "KB5143899 — Windows 11 26H2/25H2 out-of-band update": "KB5143899 — aggiornamento fuori banda Windows 11 26H2/25H2",
      "KB5143901 — Windows 11 26H1 out-of-band update": "KB5143901 — aggiornamento fuori banda Windows 11 26H1",
      "Ubuntu releases": "Rilasci di Ubuntu",
      "Ubuntu release cycle": "Ciclo di rilascio di Ubuntu",
      "Download Ubuntu Desktop": "Download di Ubuntu Desktop",
      "About the security content of macOS Golden Gate 27.2.1": "Contenuti di sicurezza di macOS Golden Gate 27.2.1",
      "How to upgrade to macOS 27 Golden Gate": "Come aggiornare a macOS 27 Golden Gate",
      "macOS 27 Golden Gate is compatible with these computers": "Computer compatibili con macOS 27 Golden Gate",
      "macOS versions and compatibility": "Versioni e compatibilità di macOS",
      "Apple security releases": "Rilasci di sicurezza Apple",
      "Epson L3250 Download Center": "Centro download Epson L3250",
      "Epson L3250 Combo Package": "Pacchetto combinato Epson L3250",
      "HP LaserJet Pro MFP 4103fdw Software and Driver Downloads": "Download software e driver HP LaserJet Pro MFP 4103fdw",
      "NVIDIA Driver Downloads": "Download driver NVIDIA",
      "GeForce Game Ready Driver 621.47 WHQL": "Driver GeForce Game Ready 621.47 WHQL",
      "NVIDIA Driver Details 288950": "Dettagli driver NVIDIA 288950",
      "NVIDIA Supported Chips Reference (PCI IDs)": "Riferimento chip supportati NVIDIA (ID PCI)",
      "Intel Driver & Support Assistant": "Intel Driver & Support Assistant",
      "How to Use Intel DSA": "Come usare Intel DSA",
      "AMD Drivers and Support": "Driver e supporto AMD",
      "AMD Ryzen 5 9600X Drivers and Downloads": "Driver e download AMD Ryzen 5 9600X",
      "Samsung Consumer Storage Support & Tools": "Supporto e strumenti Samsung Consumer Storage",
      "Support for XPS 13 9345 — Drivers & Downloads": "Supporto XPS 13 9345 — Driver e download",
      "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) Downloads": "Download ThinkPad X1 Carbon Gen 12 (21KC, 21KD)",
      "ASUS RT-AX88U Pro — BIOS & Firmware Support": "Supporto BIOS e firmware ASUS RT-AX88U Pro",
      "Intel Core Ultra 7 Processor 265K — Downloads": "Download processore Intel Core Ultra 7 265K",
      "AMD Ryzen 7 9800X3D Drivers & Downloads": "Driver e download AMD Ryzen 7 9800X3D",
      "AMD Radeon RX 7900 XTX Drivers & Downloads": "Driver e download AMD Radeon RX 7900 XTX",
      "Support for Dell UltraSharp U2724DE — Drivers & Downloads": "Supporto Dell UltraSharp U2724DE — Driver e download",
      "Epson EcoTank ET-2850 Support & Downloads": "Supporto e download Epson EcoTank ET-2850",
      "Brother HL-L2460DW Downloads": "Download Brother HL-L2460DW",
      "Support for Dell XPS 15 9530 — Drivers & Downloads": "Supporto Dell XPS 15 9530 — Driver e download",
      "ThinkPad X1 Carbon 12th Gen (Type 21KC, 21KD) — Downloads": "ThinkPad X1 Carbon Gen 12 (21KC, 21KD) — Download",
      "ASUS RT-AX88U — BIOS & Firmware Support": "Supporto BIOS e firmware ASUS RT-AX88U",
      "NVIDIA Official Drivers & GeForce 621.47 WHQL": "Driver ufficiali NVIDIA e GeForce 621.47 WHQL",
      "Brother HL-L2350DW Windows 11 Downloads": "Download Windows 11 per Brother HL-L2350DW",
      "HP Color LaserJet Pro MFP 4301–4303dw/fdn/fdw Software and Driver Downloads": "Download software e driver HP Color LaserJet Pro MFP 4301–4303dw/fdn/fdw",
      "Canon USA Support — imageCLASS MF455dw": "Supporto Canon USA — imageCLASS MF455dw",
      "Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11": "Driver Intel Wireless Wi-Fi per Windows 10 e Windows 11",
      "Intel Wi-Fi 6E AX211 (Gig+) Support": "Supporto Intel Wi-Fi 6E AX211 (Gig+)",
      "HP SoftPaq sp148254 (OEM AX211 Reference)": "HP SoftPaq sp148254 (riferimento OEM AX211)",
      "Intel Chipset Device Software (Chipset INF Utility)": "Software dispositivo chipset Intel (utilità INF)",
      "ASUS ROG Maximus Z890 Hero — BIOS & Firmware": "ASUS ROG Maximus Z890 Hero — BIOS e firmware",
      "NVIDIA Studio Driver 621.47 WHQL": "Driver NVIDIA Studio 621.47 WHQL",
      "NVIDIA Unix Driver Archive — Linux x86_64": "Archivio driver Unix NVIDIA — Linux x86_64",
      "AMD Software: Adrenalin Edition 26.12.1 Release Notes": "Note di rilascio AMD Software: Adrenalin Edition 26.12.1",
      "Intel Arc & Iris Xe Graphics — Windows": "Grafica Intel Arc e Iris Xe — Windows",
      "Vulkan SDK Downloads — LunarG": "Download Vulkan SDK — LunarG",
      "Epson WorkForce Pro WF-C5290 Support": "Supporto Epson WorkForce Pro WF-C5290",
      "Epson Download Center": "Centro download Epson",
      "Brother HL-L2350DW Downloads & Updates": "Download e aggiornamenti Brother HL-L2350DW",
      "CanoScan LiDE 400 Driver Ver.1.01 (Windows)": "Driver CanoScan LiDE 400 ver. 1.01 (Windows)",
      "CanoScan LiDE 400 Full Driver & Software Package": "Pacchetto completo driver e software CanoScan LiDE 400",
      "Epson EcoTank L3250 Support & Downloads": "Supporto e download Epson EcoTank L3250",
      "Canon Canada Article 0101121901 — MF450 MF Drivers V7.20": "Articolo Canon Canada 0101121901 — MF450 MF Drivers V7.20",
      "Canon USA — imageCLASS MF455dw Product Support": "Canon USA — Supporto prodotto imageCLASS MF455dw",
      "Intel Wireless Bluetooth for Windows 10 and Windows 11 (Download 18649)": "Intel Wireless Bluetooth per Windows 10 e Windows 11 (download 18649)",
      "Intel Support Article 000005489 — Wireless Bluetooth Drivers": "Articolo di supporto Intel 000005489 — Driver Wireless Bluetooth",
      "Intel Ethernet Adapter Complete Driver Pack (Download 15084)": "Pacchetto completo driver Ethernet Intel (download 15084)",
      "Intel Support Article 000057110 — Ethernet Products": "Articolo di supporto Intel 000057110 — Prodotti Ethernet",
      "Intel Killer Performance Suite (Download 19779)": "Intel Killer Performance Suite (download 19779)",
      "Realtek PCIe Network Interface Controllers Download List": "Elenco download controller di rete PCIe Realtek"
    };
    const SRC_USEDFOR_IT = {
      "الإصدار 26.06 وتاريخ النشر وأنظمة ومعماريات الحزم وروابط التنزيل الرسمية.": "Versione 26.06, data di pubblicazione, sistemi, architetture dei pacchetti e link ufficiali di download.",
      "رقم الإصدار 26.8.3 وحزم المنصات والمعماريات والترخيص الرسمي MPL 2.0.": "Numero di versione 26.8.3, pacchetti per piattaforme e architetture e licenza ufficiale MPL 2.0.",
      "رقم الإصدار المستقر 159 وتاريخ الإعلان وقنوات الإصدار والتمييز عن Early Stable 160.": "Numero di versione stabile 159, data di annuncio, canali di rilascio e distinzione da Early Stable 160.",
      "رقم إصدار Firefox 162.0.2 وتاريخ إتاحته في 21 ديسمبر 2026 وإصلاح الاستقرار الموثق.": "Versione Firefox 162.0.2, data di disponibilità del 21 dicembre 2026 e correzione di stabilità documentata.",
      "رقم إصدار Firefox 162.0.1 وتاريخ إتاحته في 15 ديسمبر 2026 وإصلاحات الاستقرار وإتاحة النقر بالماوس الأوسط.": "Versione Firefox 162.0.1, data di disponibilità del 15 dicembre 2026, correzioni di stabilità e clic con tasto centrale.",
      "رقم إصدار Firefox 162.0 وتاريخ إتاحته لقناة Release في 8 ديسمبر 2026.": "Versione Firefox 162.0 e data di disponibilità sul canale Release dell'8 dicembre 2026.",
      "رقم الإصدار وتاريخ الإصدار والحزم المتاحة للمنصات والمعماريات.": "Numero di versione, data di rilascio e pacchetti disponibili per piattaforme e architetture.",
      "وصف البرنامج وصفحة التنزيل الرسمية والترخيص GPL-2.0+ والمنصات المدعومة.": "Descrizione del programma, pagina ufficiale di download, licenza GPL-2.0+ e piattaforme supportate.",
      "التحقق من وجود حزم 3.0.24 لـ Windows 32-bit و64-bit وARM64 وتواريخ ملفات الإصدار في 21–22 سبتمبر 2026.": "Verifica della presenza dei pacchetti 3.0.24 per Windows a 32 bit, 64 bit e ARM64 e date dei file al 21–22 settembre 2026.",
      "توثيق التسمية Vetinari والإصدار الخامس والعشرين من فرع 3.0 وترقية FFmpeg المدمجة من 4.4 إلى 8.1.2 ودعم Flatpak واستمرار تطوير VLC 4.0.": "Documentazione del nome Vetinari, della 25ª versione del ramo 3.0, dell'aggiornamento di FFmpeg integrato da 4.4 a 8.1.2, supporto Flatpak e sviluppo continuo di VLC 4.0.",
      "تأكيد الإصدار المستقر 2.98.0 وتاريخ الإصدار 21 ديسمبر 2026 ورابط التنزيل الرسمي.": "Conferma della versione stabile 2.98.0, data di rilascio del 21 dicembre 2026 e link ufficiale di download.",
      "توثيق انتقال خط Node.js 26 (Lithium) إلى Active LTS عبر الإصدار 26.13.0 بتاريخ 28 أكتوبر 2026.": "Documentazione del passaggio della linea Node.js 26 (Lithium) ad Active LTS con la versione 26.13.0 del 28 ottobre 2026.",
      "تأكيد الإصدار المستقر Python 3.15.3 بتاريخ 8 ديسمبر 2026 وتاريخ إطلاق السلسلة 3.15.0.": "Conferma della versione stabile Python 3.15.3 dell'8 dicembre 2026 e data di lancio della serie 3.15.0.",
      "الموقع الرسمي وسلسلة الدعم طويل الأمد Blender 5.2 LTS.": "Sito ufficiale e serie con supporto a lungo termine Blender 5.2 LTS.",
      "تأكيد الإصدار المستقر Blender 5.3 (10 نوفمبر 2026) وBlender 5.2.3 LTS (22 أكتوبر 2026).": "Conferma delle versioni stabili Blender 5.3 (10 novembre 2026) e Blender 5.2.3 LTS (22 ottobre 2026).",
      "تأكيد رقم الإصدار المستقر 3.2.8 وتاريخ إطلاقه 2 نوفمبر 2026.": "Conferma della versione stabile 3.2.8 e data di lancio del 2 novembre 2026.",
      "الوصف الرسمي ومتطلبات الأنظمة والترخيص GPLv2 أو أحدث.": "Descrizione ufficiale, requisiti di sistema e licenza GPLv2 o successiva.",
      "تأكيد الإصدار 33.0.3 (29 أكتوبر 2026) على صفحة التنزيل الرسمية ومتطلبات Linux.": "Conferma della versione 33.0.3 (29 ottobre 2026) sulla pagina ufficiale di download e requisiti Linux.",
      "تأكيد الإصدار المستقر KeePassXC 2.8.0 (أول إصدار مستقر من سلسلة 2.8) بتاريخ 21 أكتوبر 2026 وترخيص GPLv3.": "Conferma della versione stabile KeePassXC 2.8.0 (prima release stabile della serie 2.8) del 21 ottobre 2026 e licenza GPLv3.",
      "تأكيد الإصدار المستقر Audacity 4.0.2 وتاريخ الإصدار 2 نوفمبر 2026.": "Conferma della versione stabile Audacity 4.0.2 e data di rilascio del 2 novembre 2026.",
      "التعريف الرسمي بنظام قواعد البيانات العلائقي-كائني PostgreSQL.": "Definizione ufficiale del sistema di database relazionale a oggetti PostgreSQL.",
      "تأكيد PostgreSQL 19.0 (2026-11-19، الدعم حتى 2031-11-19) وPostgreSQL 18.7 (2026-11-12، الدعم حتى 2030-11-14) والترخيص PostgreSQL License.": "Conferma di PostgreSQL 19.0 (19 nov 2026, supporto fino al 19 nov 2031), PostgreSQL 18.7 (12 nov 2026, supporto fino al 14 nov 2030) e licenza PostgreSQL.",
      "التعريف الرسمي لتطبيق Docker Desktop ومنصات Mac وWindows وLinux.": "Descrizione ufficiale di Docker Desktop e delle piattaforme Mac, Windows e Linux.",
      "تأكيد إصدار Docker Desktop 4.103.0 بتاريخ 15 ديسمبر 2026 وعدم توفر الإصدارات الأقدم من ستة أشهر للتنزيل.": "Conferma della versione Docker Desktop 4.103.0 del 15 dicembre 2026 e indisponibilità al download delle versioni più vecchie di sei mesi.",
      "نسخ Windows 11 وتواريخ الإتاحة والبناء ودورات الدعم وملاحظة 26H1.": "Versioni di Windows 11, date di disponibilità, build, cicli di supporto e nota su 26H1.",
      "صفحة التنزيل والترقية الرسمية.": "Pagina ufficiale di download e aggiornamento.",
      "تأكيد بناء 26H2 26300.10253 وبناء 25H2 26200.10253 وتاريخ 11 ديسمبر 2026 وتصنيف التحديث خارج النطاق غير الأمني؛ وحالة المشكلات المعروفة كما تظهر في صفحة الدعم الحالية وقت التحقق.": "Conferma della build 26H2 26300.10253, della build 25H2 26200.10253, data 11 dicembre 2026, classificazione come aggiornamento non di sicurezza fuori banda e stato dei problemi noti al momento della verifica.",
      "تاريخ الإتاحة والبناء الحالي وتواريخ انتهاء الدعم لنسخة 25H2.": "Data di disponibilità, build corrente e date di fine supporto per 25H2.",
      "تاريخ الإتاحة وآخر بناء منشور وتواريخ انتهاء الدعم وملاحظة أهلية 26H1؛ تمت مراجعة اللقطة في 16 ديسمبر 2026.": "Data di disponibilità, ultima build pubblicata, date di fine supporto e nota sull'idoneità di 26H1; istantanea verificata il 16 dicembre 2026.",
      "صفحة التنزيل الرسمية؛ توفر الحزم يخضع لأهلية الجهاز.": "Pagina ufficiale di download; la disponibilità dei pacchetti dipende dall'idoneità del dispositivo.",
      "تأكيد البناء 28000.3784 وتاريخ التحديث 11 ديسمبر 2026 وتصنيفه كتحديث خارج النطاق غير أمني.": "Conferma della build 28000.3784, data di aggiornamento 11 dicembre 2026 e classificazione come aggiornamento non di sicurezza fuori banda.",
      "اسم الإصدار وتاريخ إطلاقه ونهاية الدعم القياسي.": "Nome della versione, data di rilascio e fine del supporto standard.",
      "مدة دعم الإصدارات المرحلية ودورة النشر.": "Durata del supporto delle versioni intermedie e ciclo di rilascio.",
      "الإصدار LTS المتاح والمعماريات ومتطلبات النظام المقترحة.": "Versione LTS disponibile, architetture e requisiti di sistema consigliati.",
      "تاريخ إصدار Ubuntu 26.04.1 LTS ونهاية الدعم القياسي في مايو 2031.": "Data di rilascio di Ubuntu 26.04.1 LTS e fine del supporto standard a maggio 2031.",
      "فترات الدعم القياسي لإصدارات LTS والمرحلية.": "Periodi di supporto standard per versioni LTS e intermedie.",
      "رقم الإصدار 27.2.1 وتاريخ الإصدار 9 نوفمبر 2026.": "Numero di versione 27.2.1 e data di rilascio del 9 novembre 2026.",
      "متطلب Apple silicon وخطوات تحديث macOS 27 من Software Update.": "Requisito Apple Silicon e passaggi per aggiornare macOS 27 da Aggiornamento Software.",
      "قائمة أجهزة Mac المتوافقة مع macOS 27.": "Elenco dei computer Mac compatibili con macOS 27.",
      "قائمة إصدارات macOS وتوافق أجهزة Apple silicon بما فيها MacBook Neo (2026) وMacBook Air وMacBook Pro وiMac وMac mini.": "Elenco delle versioni di macOS e compatibilità dei Mac con Apple Silicon, inclusi MacBook Neo (2026), MacBook Air, MacBook Pro, iMac e Mac mini.",
      "توثيق macOS 27 Golden Gate (2026-09-14) وآخر إصدار 27.3.1 (2026-12-21) وmacOS Tahoe 26 (26.7.5).": "Documentazione di macOS 27 Golden Gate (14 set 2026), ultima versione 27.3.1 (21 dic 2026) e macOS Tahoe 26 (26.7.5).",
      "اسم الطراز، رقم إصدار برنامج تشغيل الطابعة 3.80.05، التاريخ والحجم وتوافق Windows 11 x64.": "Nome del modello, versione driver stampante 3.80.05, data, dimensione e compatibilità con Windows 11 x64.",
      "اسم الحزمة والإصدار والتاريخ واسم الملف والحجم في صفحة Epson المهيأة لنظام Windows 11 x64.": "Nome del pacchetto, versione, data, nome file e dimensione sulla pagina Epson per Windows 11 x64.",
      "إصدار Universal Print Driver 2.123.00 وتاريخه وحجمه ضمن قائمة Windows 11 x64.": "Versione Universal Print Driver 2.123.00, data e dimensione nell'elenco Windows 11 x64.",
      "تحديد الطراز وخيارات أنظمة التشغيل التي يتيحها محدد التعريفات الرسمي.": "Selezione del modello e opzioni di sistema operativo offerte dal selettore driver ufficiale.",
      "حقول اختيار المنتج والطراز ونظام التشغيل وفروع التعريفات الرسمية.": "Campi di selezione di prodotto, modello, sistema operativo e rami driver ufficiali.",
      "رقم الإصدار 621.47 WHQL وتاريخ 1 ديسمبر 2026 وحجم 987.63 MB وأنظمة Windows 10 64-bit وWindows 11 وتحذير تعريفات أجهزة المحمول OEM.": "Versione 621.47 WHQL, data 1 dicembre 2026, dimensione 987,63 MB, supporto Windows 10 a 64 bit e Windows 11 e avviso sui driver OEM per portatili.",
      "صفحة تفاصيل تعريف NVIDIA الرسمية لمرجع البطاقات المدعومة.": "Pagina ufficiale dei dettagli driver NVIDIA per l'elenco delle schede supportate.",
      "التحقق من المعرّف العام PCI\\VEN_10DE&DEV_2B85 لبطاقة GeForce RTX 5090.": "Verifica dell'identificatore pubblico PCI\\VEN_10DE&DEV_2B85 per GeForce RTX 5090.",
      "وصف الأداة وآلية اكتشاف العتاد المدعوم وروابط الحصول عليها.": "Descrizione dello strumento, rilevamento dell'hardware supportato e link per ottenerlo.",
      "أنظمة التشغيل المدعومة وخطوات الاستخدام وحدود الدعم.": "Sistemi operativi supportati, istruzioni d'uso e limiti di supporto.",
      "أنواع المنتجات ومسارات تنزيل التعريفات والموارد الرسمية.": "Tipi di prodotto, percorsi di download driver e risorse ufficiali.",
      "إصدار Adrenalin 26.11.2 WHQL وحجم 941 MB وتاريخ 18 نوفمبر 2026 ودعم Windows 11/10 64-bit وتحذير تعريفات OEM.": "Versione Adrenalin 26.11.2 WHQL, dimensione 941 MB, data 18 novembre 2026, supporto Windows 11/10 a 64 bit e avviso sui driver OEM.",
      "توثيق أداة Samsung Magician الرسمية وتحديثات Firmware لوحدات NVMe SSD.": "Documentazione dello strumento ufficiale Samsung Magician e aggiornamenti firmware per unità NVMe SSD.",
      "تحديد بوابة BIOS وتعريفات OEM الرسمية لطراز Dell XPS 13 9345.": "Portale ufficiale BIOS e driver OEM per Dell XPS 13 9345.",
      "بوابة تنزيل BIOS وتعريفات OEM الرسمية لجهاز ThinkPad X1 Carbon Gen 12.": "Portale ufficiale di download BIOS e driver OEM per ThinkPad X1 Carbon Gen 12.",
      "توثيق بوابة Firmware الرسمية لطراز ASUS RT-AX88U Pro.": "Documentazione del portale firmware ufficiale per ASUS RT-AX88U Pro.",
      "تحديد صفحة التنزيلات والتعريفات الرسمية لمعالج Intel Core Ultra 7 265K.": "Pagina ufficiale di download e driver per Intel Core Ultra 7 265K.",
      "بوابة التعريفات الرسمية لمعالج AMD Ryzen 7 9800X3D.": "Portale driver ufficiale per AMD Ryzen 7 9800X3D.",
      "توثيق بوابة Adrenalin الرسمية لبطاقة Radeon RX 7900 XTX.": "Documentazione del portale Adrenalin ufficiale per Radeon RX 7900 XTX.",
      "بوابة تعريفات وتحديثات Firmware الرسمية لشاشة Dell UltraSharp U2724DE.": "Portale ufficiale driver e aggiornamenti firmware per il monitor Dell UltraSharp U2724DE.",
      "توثيق بوابة التعريفات والـ Firmware الرسمية لطابعة Epson EcoTank ET-2850.": "Documentazione del portale ufficiale driver e firmware per Epson EcoTank ET-2850.",
      "بوابة التعريفات وتحديثات Firmware الرسمية لطابعة Brother HL-L2460DW.": "Portale ufficiale driver e aggiornamenti firmware per Brother HL-L2460DW.",
      "رقم إصدار System BIOS 1.33.0 وتاريخ الإصدار 13 سبتمبر 2026 وتوافق Windows 11 لطراز Dell XPS 15 9530.": "Versione BIOS di sistema 1.33.0, data di rilascio 13 settembre 2026 e compatibilità Windows 11 per Dell XPS 15 9530.",
      "إصدار UEFI BIOS 1.53 (N3YET88W) والحزمة N3YUJ26W وتاريخ 7 ديسمبر 2026 وتوافق Windows 11.": "Versione BIOS UEFI 1.53 (N3YET88W), pacchetto N3YUJ26W, data 7 dicembre 2026 e compatibilità Windows 11.",
      "توثيق إصدار ASUSWRT Firmware 3.0.0.4.388_24385 بتاريخ 17 أبريل 2026 وأداة Windows 11 من صفحة الدعم الرسمية.": "Documentazione della versione firmware ASUSWRT 3.0.0.4.388_24385 del 17 aprile 2026 e utilità Windows 11 dalla pagina ufficiale di supporto.",
      "التحقق من توافق بطاقة RTX 4080 مع تعريف GeForce Game Ready 621.47 WHQL على Windows 11 من صفحة الدعم الرسمية.": "Verifica della compatibilità di RTX 4080 con il driver GeForce Game Ready 621.47 WHQL su Windows 11 dalla pagina ufficiale di supporto.",
      "توثيق حزمة Full Driver & Software Package إصدار L1 وتاريخ 6 أغسطس 2026 لنظام Windows 11.": "Documentazione del pacchetto completo driver e software versione L1 del 6 agosto 2026 per Windows 11.",
      "صفحة محدد التعريفات الرسمية لسلسلة HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.": "Pagina del selettore driver ufficiale per la serie HP Color LaserJet Pro MFP 4301–4303 dw/fdn/fdw.",
      "صفحة الدعم ومحدد أنظمة التشغيل الرسمية لطابعة Canon imageCLASS MF455dw.": "Pagina di supporto e selettore ufficiale di sistemi operativi per Canon imageCLASS MF455dw.",
      "توثيق حزمة تعريف Wi-Fi إصدار 24.90.0 وتاريخ 2026-12-08 لنظامي Windows 10 وWindows 11 (64-bit).": "Documentazione del pacchetto driver Wi-Fi versione 24.90.0 dell'8 dic 2026 per Windows 10 e Windows 11 (64 bit).",
      "صفحة الدعم الرسمية لمحول Intel Wi-Fi 6E AX211 (Gig+).": "Pagina ufficiale di supporto per l'adattatore Intel Wi-Fi 6E AX211 (Gig+).",
      "توثيق معرّفات العتاد PCI\\VEN_8086&DEV_51F0 و51F1 و7AF0 وحزمة OEM لأجهزة HP.": "Documentazione degli ID hardware PCI\\VEN_8086&DEV_51F0, 51F1 e 7AF0 e del pacchetto OEM per dispositivi HP.",
      "توثيق إصدار 10.1.20658.8883 (Latest) وتوافق Windows 11 x64 وWindows 10 واستبدال 10.1.20398.8776.": "Documentazione della versione 10.1.20658.8883 (più recente), compatibilità Windows 11 x64 e Windows 10 e sostituzione di 10.1.20398.8776.",
      "توثيق UEFI BIOS إصدار 3503 (15.87 MB) بتاريخ 2026-12-04 والإصدارين السابقين 3202 (2026-05-08) و3103 للوحة ROG Maximus Z890 Hero.": "Documentazione del BIOS UEFI versione 3503 (15,87 MB) del 4 dic 2026 e delle versioni precedenti 3202 (8 mag 2026) e 3103 per ROG Maximus Z890 Hero.",
      "توثيق إصدار NVIDIA Studio Driver 621.47 WHQL وتاريخ 2026-12-01 وتوافقه مع Windows 10/11 x64.": "Documentazione del driver NVIDIA Studio 621.47 WHQL dell'1 dic 2026 e compatibilità con Windows 10/11 x64.",
      "توثيق إصدار Production Branch 595.91.07 لأنظمة Linux x64.": "Documentazione del ramo Production Branch 595.91.07 per sistemi Linux x64.",
      "توثيق حزمة Adrenalin Edition 26.12.1 WHQL وتاريخ تحديث الملاحظات في 16 ديسمبر 2026.": "Documentazione del pacchetto Adrenalin Edition 26.12.1 WHQL e data di aggiornamento delle note al 16 dicembre 2026.",
      "توثيق تعريف Intel Arc Graphics 32.0.101.9261 WHQL وتاريخ 11 ديسمبر 2026.": "Documentazione del driver Intel Arc Graphics 32.0.101.9261 WHQL dell'11 dicembre 2026.",
      "توثيق إصدار Vulkan SDK 1.4.370.0 لنظام Windows وتاريخ 15 ديسمبر 2026.": "Documentazione di Vulkan SDK 1.4.370.0 per Windows del 15 dicembre 2026.",
      "توثيق إصدار Epson Universal Print Driver v2.122.00 وتاريخ 15 مايو 2026 ودعم ARM.": "Documentazione di Epson Universal Print Driver v2.122.00 del 15 maggio 2026 e supporto ARM.",
      "بوابة التنزيل الرسمية لتعريفات Epson.": "Portale ufficiale di download dei driver Epson.",
      "توثيق حزمة Full Driver & Software Package للإصدار L1 بتاريخ 6 أغسطس 2026 وأنظمة التشغيل المدعومة.": "Documentazione del pacchetto completo driver e software versione L1 del 6 agosto 2026 e sistemi operativi supportati.",
      "توثيق إصدار ScanGear Ver.1.01 لماسحة CanoScan LiDE 400.": "Documentazione della versione ScanGear 1.01 per lo scanner CanoScan LiDE 400.",
      "توثيق حزمة البرامج والتعريفات الكاملة الرسمية.": "Documentazione del pacchetto completo ufficiale di software e driver.",
      "توثيق تواريخ وأصناف طابعة L3250 وأداة Epson Scan 2 والحزمة المجمعة.": "Documentazione delle date e dei pacchetti della stampante L3250, Epson Scan 2 e pacchetto combinato.",
      "بوابة التنزيل الرسمية لتعريفات Epson الحية.": "Portale ufficiale di download aggiornato dei driver Epson.",
      "توثيق حزمة MF Drivers V7.20 وتاريخ 26 أبريل 2022 ومكوناتها.": "Documentazione del pacchetto MF Drivers V7.20 del 26 aprile 2022 e dei suoi componenti.",
      "توثيق لغات الطباعة المدعومة UFR II, PCL6, PCL5 وAdobe PostScript 3.": "Documentazione dei linguaggi di stampa supportati: UFR II, PCL6, PCL5 e Adobe PostScript 3.",
      "توثيق إصدار 24.90.0 وتاريخ 2026-12-08 واسم الملف BT-24.90.0-64UWD-Win10-Win11.exe وتوافق Windows 11 26H1 و26H2.": "Documentazione della versione 24.90.0 dell'8 dic 2026, file BT-24.90.0-64UWD-Win10-Win11.exe e compatibilità con Windows 11 26H1 e 26H2.",
      "مقالة الدعم المرجعية لتعريفات Intel Wireless Bluetooth وتوضيح اختلاف إصدار التعريف حسب المحول.": "Articolo di supporto di riferimento per i driver Intel Wireless Bluetooth e nota sulle differenze di versione per adattatore.",
      "توثيق إصدار 31.4 وتاريخ 2026-12-18 ومحتوى الحزمة المجمعة (.zip) لـ Windows وLinux وFreeBSD.": "Documentazione della versione 31.4 del 18 dic 2026 e del contenuto del pacchetto (.zip) per Windows, Linux e FreeBSD.",
      "مقالة الدعم المرجعية لحزمة تعريفات Intel Ethernet الكاملة.": "Articolo di supporto di riferimento per il pacchetto completo driver Ethernet Intel.",
      "توثيق إصدار 50.26.1103.2762 وتاريخ 2026-12-08 ودعم Windows 11 (بما في ذلك 26H1 و26H2) ومكونات Wi-Fi وKiller Ethernet.": "Documentazione della versione 50.26.1103.2762 dell'8 dic 2026, supporto Windows 11 (inclusi 26H1 e 26H2) e componenti Wi-Fi e Killer Ethernet.",
      "توثيق إصدار 11.034.50 (NetAdapterCx) لنظام Windows 11 وتاريخ التحديث 2026-12-23 وإصدار 11.034.20.": "Documentazione della versione 11.034.50 (NetAdapterCx) per Windows 11, aggiornamento del 23 dic 2026 e versione 11.034.20."
    };
    const translateVerIt = (v) => {
      if (!v) return "";
      const s = String(v);
      const exact = {
        "يُحدد بعد اختيار النظام": "Determinata dopo la selezione del sistema",
        "يتحدد حسب الطراز": "Varia in base al modello",
        "التحديثات تُعرض بعد الفحص": "Gli aggiornamenti vengono mostrati dopo la scansione",
        "يتحدد حسب المنتج": "Varia in base al prodotto",
        "26.11.2 WHQL (Recommended)": "26.11.2 WHQL (consigliata)",
        "يُحدد عبر أداة Samsung Magician": "Determinata tramite Samsung Magician",
        "يُحدد حسب Service Tag والنظام": "Determinata tramite Service Tag e sistema",
        "يُحدد حسب نوع الجهاز والنظام": "Determinata in base al dispositivo e al sistema",
        "يُحدد حسب آخر إصدار في صفحة الدعم": "Determinata in base all'ultima versione nella pagina di supporto",
        "يُحدد حسب نظام التشغيل في بوابة Intel": "Determinata in base al sistema operativo sul portale Intel",
        "يُحدد حسب نظام التشغيل": "Determinata in base al sistema operativo",
        "يُحدد حسب النظام والقناة (WHQL)": "Determinata in base al sistema e al canale (WHQL)",
        "يُحدد حسب نظام التشغيل والمنطقة": "Determinata in base al sistema operativo e all'area geografica",
        "5.3 (as of 2026-12-30)": "5.3 (al 30 dic 2026)",
        "33.0.3 (as of 2026-12-30)": "33.0.3 (al 30 dic 2026)",
        "2.8.0 (as of 2026-12-30)": "2.8.0 (al 30 dic 2026)",
        "19.0 (as of 2026-12-31)": "19.0 (al 31 dic 2026)",
        "4.103.0 (as of 2026-12-31)": "4.103.0 (al 31 dic 2026)",
        "27.3.1 (as of 2026-12-31)": "27.3.1 (al 31 dic 2026)",
        "24.90.0 (as of 2026-12-30)": "24.90.0 (al 30 dic 2026)",
        "10.1.20658.8883 (Latest, as of 2026-12-31)": "10.1.20658.8883 (più recente, al 31 dic 2026)",
        "3503 (as of 2026-12-31)": "3503 (al 31 dic 2026)",
        "V7.20 (needs version re-check)": "V7.20 (versione da ricontrollare)"
      };
      if (exact[s]) return exact[s];
      return s
        .replace(/\(as of 2026-12-30\)/gi, "(al 30 dic 2026)")
        .replace(/\(as of 2026-12-31\)/gi, "(al 31 dic 2026)")
        .replace(/\(Latest,\s*/gi, "(più recente, ")
        .replace(/\(Recommended\)/gi, "(consigliata)")
        .replace(/\(needs version re-check\)/gi, "(versione da ricontrollare)");
    };
    const translateSizeIt = (v) => {
      if (!v) return "";
      const s = String(v);
      const exact = {
        "Variable": "Variabile",
        "Determined by package": "Determinata dal pacchetto",
        "Varies by update": "Varia in base all'aggiornamento",
        "Varies by package": "Varia in base al pacchetto",
        "Varies by release": "Varia in base al rilascio",
        "غير ثابت": "Variabile",
        "يتحدد حسب الحزمة": "Determinata dal pacchetto",
        "حسب التحديث": "Varia in base all'aggiornamento",
        "حسب الحزمة": "Varia in base al pacchetto",
        "حسب الإصدار": "Varia in base al rilascio"
      };
      if (exact[s]) return exact[s];
      return s.replace(/(\d+)\.(\d+)\s*(MB|GB|KB)/g, "$1,$2 $3");
    };
    const localizeSourcesIt = (sources) => {
      for (const s of (sources || [])) {
        if (s.title && SRC_TITLE_IT[s.title]) s.titleIt = SRC_TITLE_IT[s.title];
        else if (s.titleEn && !AR_RE.test(s.titleEn)) s.titleIt = SRC_TITLE_IT[s.titleEn] || s.titleEn;
        else if (s.title && !AR_RE.test(s.title)) s.titleIt = s.title;
        if (s.publisherEn && !AR_RE.test(s.publisherEn)) s.publisherIt = s.publisherEn;
        else if (s.publisher && !AR_RE.test(s.publisher)) s.publisherIt = s.publisher;
        if (s.usedFor && SRC_USEDFOR_IT[s.usedFor]) s.usedForIt = SRC_USEDFOR_IT[s.usedFor];
      }
    };
    for (const item of (DATA.software || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn)) item.titleIt = item.titleEn;
      if (item.publisherEn && !AR_RE.test(item.publisherEn)) item.publisherIt = item.publisherEn;
      if (item.licenseEn) item.licenseIt = LIC_IT[item.licenseEn] || item.licenseEn;
      if (item.summaryEn && SW_SUMM_IT[item.summaryEn]) item.summaryIt = SW_SUMM_IT[item.summaryEn];
      if (item.requirementsEn && SW_REQ_IT[item.requirementsEn]) item.requirementsIt = SW_REQ_IT[item.requirementsEn];
      if (item.notesEn && SW_NOTES_IT[item.notesEn]) item.notesIt = SW_NOTES_IT[item.notesEn];
      item.versionIt = translateVerIt(item.versionEn || item.version);
      item.architecturesIt = (item.architecturesEn || item.architectures || []).map(a => ARCH_IT[a] || a);
      localizeSourcesIt(item.sources);
    }
    for (const item of (DATA.operatingSystems || [])) {
      if (item.titleEn && !AR_RE.test(item.titleEn)) item.titleIt = item.titleEn;
      if (item.familyEn && !AR_RE.test(item.familyEn)) item.familyIt = item.familyEn;
      if (item.channelEn) item.channelIt = OS_CHANNEL_IT[item.channelEn] || item.channelEn;
      if (item.buildEn) item.buildIt = OS_BUILD_IT[item.buildEn] || item.buildEn;
      if (item.supportUntilEn) item.supportUntilIt = OS_SUPPORT_IT[item.supportUntilEn] || item.supportUntilEn;
      if (item.latestUpdateEn) item.latestUpdateIt = OS_LATEST_IT[item.latestUpdateEn] || item.latestUpdateEn;
      if (item.summaryEn && OS_SUMM_IT[item.summaryEn]) item.summaryIt = OS_SUMM_IT[item.summaryEn];
      if (item.requirementsEn && OS_REQ_IT[item.requirementsEn]) item.requirementsIt = OS_REQ_IT[item.requirementsEn];
      if (item.notesEn && OS_NOTES_IT[item.notesEn]) item.notesIt = OS_NOTES_IT[item.notesEn];
      item.versionIt = translateVerIt(item.versionEn || item.version);
      item.architectureIt = (item.architecture || []).map(a => ARCH_IT[a] || a);
      localizeSourcesIt(item.sources);
    }
    for (const item of (DATA.drivers || [])) {
      if (item.manufacturerEn && !AR_RE.test(item.manufacturerEn)) item.manufacturerIt = item.manufacturerEn;
      if (item.deviceEn) item.deviceIt = DEVICE_IT[item.deviceEn] || item.deviceEn;
      if (item.driverNameEn) item.driverNameIt = DRIVER_NAME_IT[item.driverNameEn] || item.driverNameEn;
      item.versionIt = translateVerIt(item.versionEn || item.version);
      const rawSize = item.fileSize && /\d/.test(item.fileSize) ? item.fileSize : (item.fileSizeEn || item.fileSize);
      item.fileSizeIt = translateSizeIt(rawSize);
      item.operatingSystemsIt = (item.operatingSystems || []).map(os => OS_NAME_IT[os] || os);
      item.architecturesIt = (item.architectures || []).map(a => ARCH_IT[a] || a);
      if (!item.compatibilityIt && item.summaryIt) item.compatibilityIt = item.summaryIt;
      if (!item.notesIt && item.summaryIt) item.notesIt = item.summaryIt;
      localizeSourcesIt(item.sources);
    }
    const COMPAT_OS_IT = {
      "Windows 11 x64 (minor version not specified)": "Windows 11 x64 (versione minore non specificata)",
      "Windows 11 (version selection required)": "Windows 11 (selezione della versione richiesta)",
      "Windows 11 x64 (الإصدار الفرعي غير محدد)": "Windows 11 x64 (versione minore non specificata)",
      "Windows 11 (يتطلب اختيار الإصدار)": "Windows 11 (selezione della versione richiesta)",
      "Windows 11 64-bit": "Windows 11 a 64 bit",
      "Windows 10 64-bit": "Windows 10 a 64 bit",
      "Windows 11 / Windows 10": "Windows 11 / Windows 10",
      "Windows 11 ARM64": "Windows 11 ARM64",
      "ASUSWRT (Embedded Firmware)": "ASUSWRT (firmware integrato)",
      "Windows 11 / macOS": "Windows 11 / macOS",
      "Windows 11": "Windows 11"
    };
    const COMPAT_ARCH_IT = {
      "Determined by package": "In base al pacchetto",
      "تُحدد حسب الحزمة": "In base al pacchetto",
      "Embedded": "Integrato",
      "x64": "x64",
      "ARM64": "ARM64",
      "x64 / Apple Silicon": "x64 / Apple Silicon",
      "x64 / ARM64 / Apple Silicon": "x64 / ARM64 / Apple Silicon"
    };
    for (const row of (DATA.compatibility || [])) {
      const osBase = row.operatingSystemEn || row.operatingSystem || "";
      row.operatingSystemIt = COMPAT_OS_IT[osBase] || osBase;
      const archBase = row.architectureEn || row.architecture || "";
      row.architectureIt = COMPAT_ARCH_IT[archBase] || archBase;
    }
  })();
})();
