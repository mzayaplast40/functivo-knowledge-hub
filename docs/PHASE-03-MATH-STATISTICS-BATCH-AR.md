# المرحلة الثالثة — دفعة الرياضيات والإحصاء الأساسية

**تاريخ الدفعة:** 17 ديسمبر 2026  
**النطاق:** إضافة 20 تعريفًا جديدًا فقط إلى موسوعة التعريفات، دون إعادة إنشاء السجلات السابقة أو نشر الدفعة للعامة.

## 1. نتيجة الدفعة

| القياس | قبل الدفعة | بعد الدفعة |
|---|---:|---:|
| جميع السجلات التحريرية | 97 | 117 |
| التعريفات | 84 | 104 |
| التعريفات الجديدة في هذه الدفعة | 0 | 20 |
| السجلات الجديدة المنشورة | 0 | 0 |
| السجلات الجديدة في In Review | — | 20 |

المصدر التحريري الخاص هو `server/private/records-data.json`. أُنشئت نسخة احتياطية قبل الإضافة في:

`server/private/backups/records-data-pre-math-statistics-20261217.json`

## 2. قائمة التعريفات الجديدة

### الجبر والدوال

| المعرف الثابت | الاسم العربي | الاسم الإنجليزي |
|---|---|---|
| `mathematical-variable` | المتغير الرياضي | Mathematical Variable |
| `algebraic-expression` | العبارة الجبرية | Algebraic Expression |
| `mathematical-equation` | المعادلة الرياضية | Mathematical Equation |
| `mathematical-inequality` | المتباينة الرياضية | Mathematical Inequality |
| `mathematical-function` | الدالة الرياضية | Mathematical Function |
| `function-domain` | مجال الدالة | Domain of a Function |
| `function-range` | مدى الدالة | Range of a Function |
| `exponentiation` | الأسّ والرفع إلى قوة | Exponentiation |
| `logarithm` | اللوغاريتم | Logarithm |

### النسب والتناسب

| المعرف الثابت | الاسم العربي | الاسم الإنجليزي |
|---|---|---|
| `ratio` | النسبة | Ratio |
| `proportion` | التناسب | Proportion |
| `percentage` | النسبة المئوية | Percentage |

### الاحتمالات والإحصاء

| المعرف الثابت | الاسم العربي | الاسم الإنجليزي |
|---|---|---|
| `probability` | الاحتمال | Probability |
| `random-variable` | المتغير العشوائي | Random Variable |
| `arithmetic-mean` | الوسط الحسابي | Arithmetic Mean |
| `median` | الوسيط الإحصائي | Median |
| `mode-statistics` | المنوال | Mode (Statistics) |
| `variance-statistics` | التباين الإحصائي | Variance |
| `standard-deviation` | الانحراف المعياري | Standard Deviation |
| `correlation-coefficient` | معامل الارتباط | Correlation Coefficient |

## 3. بنية كل سجل

كل واحد من السجلات العشرين يحتوي على:

- معرف ثابت، وعنوان وملخص ووصف بالعربية والإنجليزية.
- حقولًا منظمة ثنائية اللغة، وأسماء بديلة ووسومًا.
- أربعة أقسام تفسيرية مستقلة ثنائية اللغة.
- مصدرين أكاديميين على الأقل من OpenStax، مربوطين بأقسام السجل عبر `sourceIds`.
- روابط معرفية صريحة إلى مفاهيم الدفعة وإلى بعض المفاهيم السابقة ذات الصلة.
- حالة `contentStatus: "In Review"` و`lastReviewedAt: null`.
- تنبيه يطلب مراجعة محرر رياضيات/إحصاء ومراجعة لغوية قبل الاعتماد.
- حالة `conceptual-no-photograph`؛ لا توجد صور منتجات أو صور مولدة منسوبة إلى هذه المفاهيم.

## 4. المراجع وحقوق إعادة الاستخدام

استُخدمت صفحات OpenStax التعليمية التالية كمراجع أكاديمية للتحقق من المفاهيم، لا كمحتوى لإعادة النشر:

- [Elementary Algebra 2e — Use the Language of Algebra](https://openstax.org/books/elementary-algebra-2e/pages/1-2-use-the-language-of-algebra)
- [Elementary Algebra 2e — Key Concepts](https://openstax.org/books/elementary-algebra-2e/pages/2-key-concepts)
- [Elementary Algebra 2e — Solve Linear Inequalities](https://openstax.org/books/elementary-algebra-2e/pages/2-7-solve-linear-inequalities)
- [College Algebra 2e — Functions and Function Notation](https://openstax.org/books/college-algebra-2e/pages/3-1-functions-and-function-notation)
- [College Algebra 2e — Domain and Range](https://openstax.org/books/college-algebra-2e/pages/3-2-domain-and-range)
- [Prealgebra 2e — Ratios and Rate](https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate)
- [Prealgebra 2e — Solve Proportions](https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions-and-their-applications)
- [Prealgebra 2e — Understand Percent](https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent)
- [Prealgebra 2e — Percent Applications](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)
- [College Algebra 2e — Real Numbers and Algebra Essentials](https://openstax.org/books/college-algebra-2e/pages/1-1-real-numbers-algebra-essentials)
- [College Algebra 2e — Exponential Functions](https://openstax.org/books/college-algebra-2e/pages/6-1-exponential-functions)
- [College Algebra 2e — Logarithmic Functions](https://openstax.org/books/college-algebra-2e/pages/6-3-logarithmic-functions)
- [Introductory Statistics 2e — Terminology](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)
- [Introductory Statistics 2e — Chapter 2 Key Terms](https://openstax.org/books/introductory-statistics-2e/pages/2-key-terms)
- [Introductory Statistics 2e — Measures of the Center](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)
- [Introductory Statistics 2e — Mean, Expected Value and Standard Deviation](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)
- [Introductory Statistics 2e — Chapter 4 Key Terms](https://openstax.org/books/introductory-statistics-2e/pages/4-key-terms)
- [Introductory Statistics 2e — Correlation Coefficient](https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient)
- [Introductory Statistics 2e — Chapter 2 Introduction](https://openstax.org/books/introductory-statistics-2e/pages/2-introduction)

**سياسة الاستخدام:** OpenStax يحدد موادّه بشروط CC BY-NC-SA. نصوص Functivo في هذه الدفعة مؤلفة بصورة مستقلة؛ لا تُنسخ أو تُعاد صياغة فقرات المصدر حرفيًا، ولا تُستخدم صور أو جداول أو أشكال أو تمارين المصدر. تحفظ سجلات المصدر الحالة `academic-reference-citation-only` وتوضح أن الإحالة للتحقق فقط، ولا تمنح أي حق لإعادة النشر أو التدريب/إدخال المواد إلى أنظمة توليد الذكاء الاصطناعي.

تاريخ التحقق المسجل في بيانات هذه الدفعة: 2026-12-17. تاريخ التحقق لا يعني وجود مزامنة آلية أو تغذية حية للمراجع.

## 5. الربط المعرفي

أضيفت روابط داخل الدفعة بين المفاهيم المتقاربة، وأضيفت روابط عكسية محدودة إلى السجلات السابقة:

- `measurement-uncertainty` ↔ الوسط الحسابي والتباين والانحراف المعياري.
- `inflation-price-level-change` و`gross-domestic-product-gdp` ↔ النسبة المئوية.
- الدوال ومجالها ومداها واللوغاريتم والأس ↔ بعضها حسب العلاقة الرياضية.
- الاحتمال والمتغير العشوائي ومقاييس المركز والتشتت والارتباط ↔ بعضها حسب السياق الإحصائي.

جميع `relatedIds` في الدفعة تحيل إلى معرفات موجودة في قاعدة السجلات، ولا تعتمد على تشابه الاسم وحده.

## 6. سياسة النشر

لم تتغير حالة أي سجل سابق. كل السجلات الجديدة العشرين في `In Review`، ولم يُعتمد أي منها أو يُنشر تلقائيًا.

أُعيد تشغيل `node scripts/build-public-records.mjs` وكانت النتيجة:

`Public records projection generated: 0/117 explicitly Published records.`

وعليه بقي `src/records-data.js` خاليًا من سجلات عامة منشورة، ولم تدخل السجلات الجديدة صفحات الزوار أو قاعدة معرفة المساعد الإنتاجية التي تشترط `Published` صراحة.

## 7. النواقص التي تتطلب محررًا

- مراجعة اصطلاحات الرياضيات والإحصاء بالعربية وفق المنهج/البلد المستهدف.
- مراجعة المحتوى الإنجليزي وتطابق المصطلحات مع الصيغ التعليمية المستخدمة في المنهج.
- اعتماد السجلات من محرر مختص قبل تغيير الحالة إلى `Approved` ثم `Published` وفق صلاحيات CMS.
- لا تغطي هذه الدفعة بعد موضوعات متقدمة مثل التفاضل والتكامل والمصفوفات والمتجهات والتوزيعات الإحصائية المتخصصة واختبارات الفرضيات والانحدار.

هذه الدفعة نواة تأسيسية وليست اكتمالًا لموسوعة الرياضيات والإحصاء.
