# تقرير تسليم — المرحلة الثالثة: الروابط الكيميائية والهندسة الجزيئية والقوى بين الجزيئات

**تاريخ التنفيذ والتحقق:** 17 ديسمبر 2026  
**اسم الدفعة:** `phase-03-chemistry-bonding-geometry-intermolecular`  
**خط الأساس:** 200 سجلًا خاصًا  
**الإضافة:** 32 تعريفًا ثنائي اللغة  
**الإجمالي بعد الدفعة:** 232 سجلًا، منها 219 تعريفًا

## 1. الملخص التنفيذي

أُضيفت 32 صفحة تعريفية مستقلة إلى مصدر البيانات التحريري الخاص في `server/private/records-data.json`. تشمل المفاهيم الأساسية للترابط الفلزي والتناسقي والتساهمي القطبي وغير القطبي، وتمثيلات لويس والشحنات الشكلية والرنين ورتبة الرابطة وطولها وطاقة تفككها، ونظرية VSEPR وهندسة المجالات والشكل الجزيئي وأشكاله الشائعة، ثم عزوم الروابط والجزيئات وقطبيتها والقوى بين الجزيئات.

لم يُنشأ مشروع جديد أو نظام بيانات موازٍ. أُلحقت السجلات بالنموذج الموجود، وربطت بمعرفات السجلات السابقة، وأُسندت المصادر إلى كل قسم تفصيلي. لم تُكرر السجلات الموجودة؛ أوقف فحص الأسماء والمرادفات عملية الإضافة مؤقتًا عند اكتشاف مرادفين مكررين مع العنوان الإنجليزي نفسه، ثم عُدلت المرادفات قبل الحفظ.

## 2. محتوى الدفعة

| المجموعة | عدد السجلات |
|---|---:|
| مفاهيم الترابط وتمثيل لويس والشحنة والرنين وخواص الرابطة | 12 |
| VSEPR وهندسة أزواج الإلكترونات والشكل الجزيئي والأشكال الهندسية | 11 |
| عزوم الروابط وقطبية الجزيئات والقوى بين الجزيئات | 9 |
| **الإجمالي** | **32** |

كل سجل يحتوي على اسم عربي وإنجليزي، وملخص ووصف، وحقول نوعية ثنائية اللغة، وأربعة أقسام تفصيلية بالعربية والإنجليزية، ومعرفات علاقات ثابتة، ومصدرين على الأقل. لكل قسم معرفات مصادره؛ لا توجد إحالات نصية غير مرتبطة بمصدر مسجل.

## 3. نقاط الدقة العلمية التي جرى تثبيتها

- **VSEPR:** تُعد الرابطة الأحادية أو الثنائية أو الثلاثية عادةً منطقة إلكترونية واحدة في العد التمهيدي؛ كما فُصلت هندسة المجالات الإلكترونية عن الشكل الناتج من مواقع الذرات.
- **الشحنة الشكلية:** الصيغة الحسابية تستخدم إلكترونات التكافؤ مطروحًا منها الإلكترونات غير الرابطة ونصف إلكترونات الروابط؛ وهي ليست قياسًا مباشرًا للشحنة الفعلية أو بديلًا عن حالة الأكسدة.
- **الرنين:** صيغ الرنين لا تصف جزيئات تتبادل مواقعها زمنيًا، ولا ينبغي الخلط بين سهم الرنين `↔` وسهم الاتزان `⇌`.
- **الرابطة الهيدروجينية:** ذرات N وO وF حالات شائعة وليست قائمة حصرية لكل الحالات الممكنة. وقد يكون التآثر بين الجزيئات أو داخل الجزيء.
- **عزم ثنائي القطب الكهربائي:** اتُّبع اصطلاح IUPAC لاتجاه متجه العزم من الشحنة السالبة إلى الموجبة، مع التنبيه إلى أن سهم قطبية الرابطة في بعض الرسوم قد يستعمل اصطلاحًا بصريًا آخر.
- **قوى لندن:** أوضح السجل أنها توجد بين الذرات والجزيئات القطبية وغير القطبية، وليست حكرًا على المواد غير القطبية.
- **قوى فان دير فالس:** سُجل نطاق تعريف IUPAC كما ورد في مدخله، مع بيان اختلاف استعمال الكتب وعدم إدراج الرابطة الهيدروجينية ضمن القائمة المحددة في ذلك المدخل.
- **الرابطة الفلزية:** قُدم نموذج بحر الإلكترونات بوصفه تصورًا تعليميًا مبسطًا، لا وصفًا كموميًا كاملًا للفلزات.
- **الزوايا الجزيئية:** سُجلت الزوايا بوصفها قيمًا مثالية أو أمثلة مرتبطة بمركبات بعينها؛ زاوية الماء وأمونيا ليستا ثابتًا عامًا لكل الجزيئات ذات الأشكال المماثلة.

## 4. المصدر والنسخ الاحتياطي وسلامة البيانات

- أُنشئت نسخة رجوع دقيقة قبل التعديل: `server/private/backups/records-data-pre-chemistry-bonding-20261217.json`، وبصمة SHA-256: `c8d33fb8e989b24fde4b67fde5a50c652e4acae570e17b0c19177994ce5d64dd`.
- حُفظت لقطة مطابقة بعد الدفعة: `server/private/backups/records-data-after-chemistry-bonding-20261217.json`، وبصمتها تطابق `datasetSha256` في البيان.
- البيان `PHASE-03-CHEMISTRY-BONDING-MANIFEST.json` يسجل خط الأساس 200، والإضافة 32، والإجمالي التاريخي 232، ومعرفات السجلات والمصادر والبصمات.
- اجتازت المعرفات والعناوين والمرادفات فحص التفرد بعد تطبيع Unicode وعلامات الترقيم. جميع العلاقات في الدفعة تشير إلى معرفات موجودة.
- لم تُضف ملفات صور أو صورًا فوتوغرافية غير موثقة؛ تستخدم المفاهيم المجردة نوع العرض المفاهيمي الموجود في المشروع.

## 5. حالة النشر

- جميع السجلات الـ32 الجديدة في `In Review`، و`lastReviewedAt` فارغ إلى حين المراجعة التحريرية المتخصصة.
- بعد الدفعة: 232 سجلًا إجمالًا، منها 219 تعريفًا، و216 سجلًا في `In Review`، و16 سجلًا قديمًا بلا حالة تحريرية صريحة، وصفر سجل منشور.
- أُعيد توليد الإسقاط العام بواسطة `node scripts/build-public-records.mjs` وكانت النتيجة `0/232` سجلًا منشورًا.
- اختبارات الاسترجاع ثنائية اللغة تستخدم نسخة اختبار معزولة تجعل السجلات منشورة داخل مجلد مؤقت فقط لمحاكاة مرحلة ما بعد الاعتماد. بيانات المشروع الأصلية ظلت خاصة وغير منشورة، ولذلك لا تظهر هذه الدفعة في مساعد الإنتاج أو الفهرس العام قبل اعتمادها.

## 6. المصادر

استخدمت المراجع أدناه للتحقق الاصطلاحي أو التعليمي، مع صياغة شروح Functivo بصورة مستقلة. لم تُنسخ نصوص أو صور أو رسوم أو جداول أو تمارين من المصادر. الروابط محفوظة داخل كل سجل مع بيان الاستخدام وتاريخ التحقق والترخيص/حدود إعادة الاستخدام.

### IUPAC Gold Book

- Coordination — https://goldbook.iupac.org/terms/view/C01329
- Lewis formula — https://goldbook.iupac.org/terms/view/L03513
- Formal charge — https://goldbook.iupac.org/terms/view/08169
- Resonance form — https://goldbook.iupac.org/terms/view/08205
- Bond order — https://goldbook.iupac.org/terms/view/B00707
- Bond length — https://goldbook.iupac.org/terms/view/BT07003
- Bond-dissociation energy — https://goldbook.iupac.org/terms/view/B00699
- Electric dipole moment — https://goldbook.iupac.org/terms/view/E01929
- Hydrogen bond — https://goldbook.iupac.org/terms/view/H02899
- Dipole–dipole interaction — https://goldbook.iupac.org/terms/view/D01758
- London forces — https://goldbook.iupac.org/terms/view/L03617
- van der Waals forces — https://goldbook.iupac.org/terms/view/V06597
- Polarizability — https://goldbook.iupac.org/terms/view/P04711

### OpenStax Chemistry 2e

- 7.2 Covalent Bonding — https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding
- 7.3 Lewis Symbols and Structures — https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures
- 7.4 Formal Charges and Resonance — https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance
- 7.5 Strengths of Ionic and Covalent Bonds — https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds
- 7.6 Molecular Structure and Polarity — https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity
- 7 Key Terms — https://openstax.org/books/chemistry-2e/pages/7-key-terms
- 10.1 Intermolecular Forces — https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces

### Chemistry LibreTexts — Metallic Bonding

- Westminster College — https://chem.libretexts.org/Courses/Westminster_College/CHE_180_-_Inorganic_Chemistry/04%3A_Chapter_4_-_Bonding_in_Metals/4.1%3A_Metallic_Bonding
- ChemPRIME (Moore et al.) — https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/22%3A_Metals/22.02%3A_Metallic_Bonding

## 7. ما لم يُعتمد بعد

هذه دفعة بيانات تحريرية محلية، وليست اعتمادًا علميًا نهائيًا أو نشرًا إنتاجيًا. ما زالت المراجعة من مختص كيمياء، والمراجعة اللغوية المتخصصة، وفحص العرض البصري على متصفحات فعلية، واختبارات Staging/Production مطلوبة. لم تُفعّل أي خدمة مدفوعة أو قاعدة إنتاجية أو تكامل خارجي.
