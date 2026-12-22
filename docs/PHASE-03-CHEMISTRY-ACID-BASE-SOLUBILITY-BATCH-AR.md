# المرحلة الثالثة — دفعة اتزان الأحماض والقواعد والمحاليل والذوبانية

**تاريخ التحقق:** 17 ديسمبر 2026  
**المعرّف:** `phase-03-chemistry-acid-base-solubility`  
**الحالة التحريرية:** جميع سجلات الدفعة `In Review`؛ لم يُنشر أي سجل منها.

## نطاق الدفعة

تضيف الدفعة 38 تعريفًا جديدًا ثنائي اللغة، موزعة على ثلاث مجموعات مترابطة:

1. **مفاهيم الأحماض والقواعد والاتزان الحمضي القاعدي (18 سجلًا):** الأزواج المترافقة، الأنواع الأمفوتيرية، الأحماض والقواعد أحادية ومتعددة البروتونات، ثابتا التفكك والتأين، `pKa` و`pKb`، حاصل تأين الماء، `pOH`، المحلول المتعادل، وقوة الأحماض والقواعد.
2. **المحاليل المنظمة والمعايرة (11 سجلًا):** المحلول المنظم وسعته ومجاله، معادلة هندرسون–هاسلبالخ، المعايرة ومنحناها، نقطة التكافؤ ونقطة النهاية، الدليل، التعادل المائي والتحلل المائي للأملاح.
3. **الذوبانية والترسيب (9 سجلات):** ثابت حاصل الإذابة، الذوبانية المولارية، المحلول المشبع وفوق المشبع، حاصل التفاعل الأيوني، تأثير الأيون المشترك، الترسيب الانتقائي، اعتماد الذوبانية على pH والتنبؤ بالترسيب.

## قائمة المعرفات

`conjugate-acid-base-pair`, `amphiprotic-species`, `monoprotic-acid`, `diprotic-acid`, `triprotic-acid`, `polyprotic-acid`, `polyprotic-base`, `acid-dissociation-constant`, `base-ionization-constant`, `pKa`, `pKb`, `water-ion-product`, `pOH`, `neutral-aqueous-solution`, `strong-acid`, `weak-acid`, `strong-base`, `weak-base`, `buffer-solution`, `buffer-capacity`, `buffer-range`, `henderson-hasselbalch-equation`, `acid-base-titration`, `titration-curve`, `equivalence-point`, `titration-endpoint`, `acid-base-indicator`, `neutralization-reaction`, `salt-hydrolysis`, `solubility-product-constant`, `molar-solubility`, `saturated-solution`, `supersaturated-solution`, `solubility-reaction-quotient`, `common-ion-effect-on-solubility`, `selective-precipitation`, `pH-dependent-solubility`, `precipitation-prediction`.

## ضوابط علمية مهمة

### ثوابت تفكك الحمض وتأين القاعدة

للتفاعل `HA + H₂O ⇌ H₃O⁺ + A⁻`، يكون التعبير الثرموديناميكي لثابت التفكك بدلالة الأنشطة:

`Ka = a(H₃O⁺) a(A⁻) / a(HA)`

أما عند تقريب الأنشطة بتراكيز مقسومة على التركيز القياسي، فيجب إظهار `c°` صراحةً:

`Ka ≈ ([H₃O⁺][A⁻]) / ([HA] c°)`، حيث `c° = 1 mol L⁻¹`.

وبالمثل، للقاعدة `B + H₂O ⇌ BH⁺ + OH⁻`:

`Kb = a(BH⁺) a(OH⁻) / a(B)`

والتقريب بالتركيز:

`Kb ≈ ([BH⁺][OH⁻]) / ([B] c°)`، حيث `c° = 1 mol L⁻¹`.

ثابتا الاتزان الثرموديناميكيان لا بُعديان. أما قيم التراكيز الشرطية فتتأثر بمعاملات النشاط والقوة الأيونية والوسط ودرجة الحرارة؛ لذلك لا تُقارن أرقام مأخوذة من شروط مختلفة دون بيانها. أُضيف حقل `Standard concentration / التركيز القياسي` إلى سجلي `Ka` و`Kb`، وأُضيف اختبار آلي يثبت بقاء `c°` في الصيغتين والبيانات المنظمة.

### حدود التعميم

- قيمة `pH` مرتبطة بنشاط أيون الهيدروجين، وليست تعريفًا عامًا بتركيز `H⁺` وحده.
- المحلول المتعادل ليس بالضرورة ذا `pH = 7` عند كل درجة حرارة؛ معيار التعادل يعتمد على حاصل تأين الماء في درجة الحرارة والوسط المحددين.
- مجال `pKa ± 1` للمحاليل المنظمة قاعدة تقريبية شائعة، وليس حدًا مطلقًا لكل نظام.
- نقطة التكافؤ ونقطة النهاية مفهومان مختلفان؛ قد يفصل بينهما خطأ معايرة.
- `Ksp` يُكتب بدلالة أنشطة الأيونات والأسس الستوكيومترية، ويُستبعد الصلب النقي من تعبير الاتزان.
- مقارنة قيم `Ksp` وحدها لا تكفي لترتيب الذوبانية بين أملاح ذات ستوكيومتريات مختلفة.
- تجاوز `Qsp` لقيمة `Ksp` يجعل الترسيب مفضّلًا ترموديناميكيًا في النموذج المعني، لكنه لا يحدد وحده سرعة التنوي أو النمو.
- تأثير الأيون المشترك لا يعني تغير ثابت الاتزان الثرموديناميكي عند ثبات درجة الحرارة؛ وقد تؤثر المعقدات وتغير الأنشطة في الذوبانية الكلية المرصودة.

## المصادر وسياسة الاستخدام

تتضمن بيانات السجلات 16 رابط مصدر فريدًا، منها مداخل IUPAC Gold Book للتعريفات والمصطلحات، ومراجع تعليمية مسجلة مع نطاق الاستفادة المسموح به. تُستخدم المراجع لتثبيت التعريف والمصطلح والسياق؛ لم تُنسخ فقرات المصدر أو تُعرض على أنها محتوى Functivo. راجع `sources` و`usedFor` و`reuseNote` في كل سجل لمعرفة الادعاء الذي يسنده المصدر وحدود إعادة الاستخدام.

أهم مداخل IUPAC ذات الصلة:

- Acid dissociation constant: https://goldbook.iupac.org/terms/view/15441
- pH: https://goldbook.iupac.org/terms/view/P04524
- Conjugate acid–base pair: https://goldbook.iupac.org/terms/view/C01266
- Solubility: https://goldbook.iupac.org/terms/view/S05740
- Solubility product: https://goldbook.iupac.org/terms/view/S05742
- Saturated solution: https://goldbook.iupac.org/terms/view/S05471
- Supersaturated solution: https://goldbook.iupac.org/terms/view/12730
- Acid–base indicator: https://goldbook.iupac.org/terms/view/A00075

## حالة المحتوى بعد الإضافة

- خط الأساس قبل الدفعة: 271 سجلًا و258 تعريفًا.
- المضاف: 38 تعريفًا.
- الإجمالي بعد الدفعة: 309 سجلات و296 تعريفًا.
- السجلات الجديدة: 38/38 في `In Review`.
- إجمالي السجلات في `In Review`: 293.
- سجلات قديمة بلا `contentStatus`: 16؛ حُفظت دون تغيير.
- المنشور: 0.
- الإسقاط العام: 0/309 سجل منشور، ولا يظهر أي معرف من معرفات الدفعة الجديدة.

## الملفات والنسخ المرجعية

- المصدر التحريري: `server/private/records-data.json`.
- النسخة الاحتياطية قبل الدفعة: `server/private/backups/records-data-pre-phase-03-chemistry-acid-base-solubility-20261217.json`.
- لقطة ما بعد الدفعة: `server/private/snapshots/records-data-after-phase-03-chemistry-acid-base-solubility-20261217.json`.
- بيان البصمة والحالة: `PHASE-03-CHEMISTRY-ACID-BASE-SOLUBILITY-MANIFEST.json`.
- اختبار الدفعة: `tests/phase-03-chemistry-acid-base-solubility-batch.test.cjs`.
- سكربت إعادة إنتاج/فحص الدفعة: `scripts/add-chemistry-acid-base-solubility-batch.py`.

هذه الدفعة إثراء تحريري محلي قيد المراجعة. وجود المصادر والاختبارات لا يعني مراجعة كيميائي مستقل أو اعتمادًا إنتاجيًا.
