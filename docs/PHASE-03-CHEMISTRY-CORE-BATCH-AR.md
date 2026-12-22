# المرحلة 03 — دفعة أساسيات الكيمياء وبنية المادة

**تاريخ الدفعة:** 17 ديسمبر 2026  
**نطاقها:** 26 تعريفًا جديدًا في الكيمياء العامة وبنية المادة  
**حالة جميع السجلات الجديدة:** `In Review`  
**حالة النشر:** لا يوجد نشر عام لهذه الدفعة.

## 1. ملخص الدفعة

استُكملت فجوة في موسوعة التعريفات بإضافة 26 سجلًا ثنائي اللغة، بعد المطابقة مع نسخة البيانات السابقة البالغة 117 سجلًا. لم يُنشأ أي سجل يحمل معرفًا موجودًا مسبقًا. أُنشئت نسخة احتياطية للبيانات السابقة قبل الدمج في:

`server/private/backups/records-data-pre-chemistry-core-20261217.json`

| المؤشر | قبل الدفعة | بعد الدفعة |
|---|---:|---:|
| جميع السجلات | 117 | 143 |
| التعريفات | 104 | 130 |
| سجلات `In Review` | 101 | 127 |
| سجلات بلا حالة تحريرية صريحة | 16 | 16 |
| سجلات منشورة | 0 | 0 |
| الإسقاط العام للسجلات | 0 | 0 |

الأرقام أعلاه لقطة بيانات لهذه الحزمة. بقيت السجلات القديمة الستة عشر التي لا تحتوي حالة تحريرية كما هي؛ لم تُحوّل تلقائيًا إلى `In Review` أو `Published`.

## 2. التعريفات المضافة

### بنية المادة والجسيمات

| المعرف | العربية | English |
|---|---|---|
| `atom` | الذرة | Atom |
| `molecule` | الجزيء | Molecule |
| `ion` | الأيون | Ion |
| `cation` | الكاتيون (الأيون الموجب) | Cation |
| `anion` | الأنيون (الأيون السالب) | Anion |
| `isotope` | النظير الكيميائي | Isotope |
| `proton` | البروتون | Proton |
| `neutron` | النيوترون | Neutron |
| `electron` | الإلكترون | Electron |

### الأعداد والكتلة الذرية

| المعرف | العربية | English |
|---|---|---|
| `atomic-number` | العدد الذري | Atomic Number |
| `mass-number` | العدد الكتلي | Mass Number |
| `relative-atomic-mass` | الكتلة الذرية النسبية | Relative Atomic Mass |

### المركبات والصيغ الكيميائية

| المعرف | العربية | English |
|---|---|---|
| `chemical-compound` | المركب الكيميائي | Chemical Compound |
| `chemical-formula` | الصيغة الكيميائية | Chemical Formula |
| `molecular-formula` | الصيغة الجزيئية | Molecular Formula |
| `empirical-formula` | الصيغة التجريبية | Empirical Formula |

### الروابط والسلوك الكيميائي

| المعرف | العربية | English |
|---|---|---|
| `chemical-bond` | الرابطة الكيميائية | Chemical Bond |
| `covalent-bond` | الرابطة التساهمية | Covalent Bond |
| `ionic-bond` | الرابطة الأيونية | Ionic Bond |
| `electronegativity` | السالبية الكهربائية | Electronegativity |
| `oxidation-state` | حالة الأكسدة | Oxidation State |
| `oxidation` | الأكسدة | Oxidation |
| `reduction` | الاختزال | Reduction |

### الأحماض والقواعد

| المعرف | العربية | English |
|---|---|---|
| `acid` | الحمض | Acid |
| `base` | القاعدة الكيميائية | Chemical Base |
| `pH` | الرقم الهيدروجيني | pH |

## 3. بنية السجلات

تتضمن السجلات الجديدة، بحسب نوع التعريف:

- عنوانًا وملخصًا ووصفًا بالعربية والإنجليزية.
- أسماء بديلة ووسومًا للبحث باللغتين.
- حقولًا منظمة للرموز أو المكونات أو الشروط أو الأمثلة ذات الصلة.
- أربعة أقسام تفصيلية: المفهوم، البنية والتمثيل، أمثلة وتطبيقات، الفروق والحدود.
- معرفات ثابتة للعلاقات مع السجلات الموجودة أو المضافة في الدفعة.
- مصدرين مرتبطين على الأقل لكل سجل، مع توضيح المجال الذي يدعمه كل مصدر.
- تاريخ تحقق وحالة مراجعة صريحة وملاحظة تفيد بوجوب المراجعة المتخصصة قبل النشر.

لا تحتاج المفاهيم المجردة إلى صور منتجات؛ لذلك وُسمت بحالة `conceptual-no-photograph` بدل إرفاق صورة زخرفية أو غير مطابقة.

## 4. المصادر والمنهجية

استُخدم **IUPAC Gold Book** للمصطلحات الاصطلاحية التي تتوفر لها مداخل مناسبة، واستُخدم كتاب **OpenStax Chemistry 2e** للتحقق الأكاديمي من الشرح والأمثلة والتمييز بين المفاهيم.

روابط الفصول التي استُخدمت داخل سجلات المصدر:

- [OpenStax 1.2 — Phases and Classification of Matter](https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter)
- [OpenStax 2.3 — Atomic Structure and Symbolism](https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism)
- [OpenStax 2.4 — Chemical Formulas](https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas)
- [OpenStax 3.2 — Determining Empirical and Molecular Formulas](https://openstax.org/books/chemistry-2e/pages/3-2-determining-empirical-and-molecular-formulas)
- [OpenStax 4.2 — Classifying Chemical Reactions](https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions)
- [OpenStax 7.1 — Ionic Bonding](https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding)
- [OpenStax 7.2 — Covalent Bonding](https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding)
- [OpenStax 14.1 — Brønsted-Lowry Acids and Bases](https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases)
- [OpenStax 14.2 — pH and pOH](https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh)

مداخل Gold Book المشار إليها تشمل الذرة والجزيء والأيون والكاتيون والأنيون والنظائر والعدد الذري والعدد الكتلي والكتلة الذرية النسبية والبروتون والنيوترون والإلكترون والصيغ الجزيئية والتجريبية والروابط والسالبية الكهربائية وحالة الأكسدة والأكسدة والاختزال والحمض والقاعدة وpH. تُحفظ عناوين المداخل وروابطها داخل `sources` لكل سجل.

### حقوق الاستخدام

- يذكر IUPAC أن مداخل Gold Book الفردية مرخصة وفق CC BY-SA 4.0؛ وتُستخدم هنا كرابط مرجعي اصطلاحي، لا كنسخة من نص المدخل.
- كتاب OpenStax Chemistry 2e مرخص وفق CC BY-NC-SA 4.0. لذلك كُتبت شروحات Functivo بصورة مستقلة ولم تُنسخ نصوص أو صور أو جداول أو تمارين من الكتاب. لا تمنح الإحالة وحدها حق استخدام تجاري لمحتوى OpenStax.
- لم تُحمّل صور من هذه المراجع ولم تُعرض صورة مرجعية باعتبارها أصلًا من Functivo.

## 5. التنقل داخل Functivo

تتبع هذه السجلات سياسة التنقل الموحد المضافة في Master Prompt v1.2:

1. بطاقة التعريف أو نتيجة البحث تفتح صفحة التفاصيل الداخلية في Functivo.
2. تظهر روابط IUPAC وOpenStax داخل صفحة التفاصيل فقط، مع اسم الناشر ونوع المصدر.
3. تفتح الروابط الخارجية في تبويب منفصل وتستخدم `rel="noopener noreferrer"`.
4. لا يُخرج زر البطاقة المستخدم مباشرة إلى المصدر الخارجي.

## 6. العلاقات والتعديلات الإضافية

أُضيفت علاقات عكسية دون حذف العلاقات السابقة:

- سجل العنصر الكيميائي يرتبط بالذرة والنظائر والعدد الذري والكتلة الذرية النسبية.
- سجل الشحنة الكهربائية يرتبط بالأيون والكاتيون والأنيون والإلكترون.
- سجل اللوغاريتم ودرجة الحرارة يرتبطان بمفهوم pH عند ملاءمة السياق.

وأزيلت مرادفات ملتبسة من سجلات قديمة: `Atomic number` من مرادفات سجل العنصر الكيميائي لأنه مصطلح مستقل للعدد الذري، والرمز المفرد `a` من مرادفات التسارع لتجنب التداخل مع الرمز `A` المستخدم في تمثيل العدد الكتلي. وأزيل تكرار عبارة `oxidation state` من مرادفات سجل حالة الأكسدة لأنها مطابقة لاسمه الإنجليزي.

## 7. ما لم يُنفذ

- لم تعتمد الدفعة تحريريًا، وما زالت السجلات الـ26 في `In Review`.
- لم تُنشر سجلات إلى الإسقاط العام أو Sitemap أو قاعدة استرجاع المساعد العامة.
- لم تُطبق أي Migration ولم يتم الاتصال بمشروع Supabase.
- لم يُدمج المشروع مع موقع Functivo الأصلي.
- لا تعني اختبارات البيانات والبحث أن كل معلومة راجعها كيميائي مختص؛ هذه المراجعة مطلوبة قبل الاعتماد النهائي.

## 8. ملفات ذات صلة

- البيانات الخاصة: `server/private/records-data.json`
- الإسقاط العام: `src/records-data.js` (0 سجل منشور)
- النسخة الاحتياطية: `server/private/backups/records-data-pre-chemistry-core-20261217.json`
- الاختبار: `tests/phase-03-chemistry-core-batch.test.cjs`
- اختبارات البحث: `tests/phase-09-search.test.cjs`
- اختبارات المساعد: `tests/phase10-assistant.test.mjs`
- سياسة المصادر: `docs/SOURCE-REFERENCE-NAVIGATION-POLICY-AR.md`
