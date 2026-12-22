#!/usr/bin/env python3
"""Add an independently authored, source-linked chemistry thermodynamics/gas-laws batch."""
from __future__ import annotations
import hashlib, json, os, re, tempfile, unicodedata
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / 'server/private/records-data.json'
BACKUP_DIR = ROOT / 'server/private/backups'
SNAPSHOT_DIR = ROOT / 'server/private/snapshots'
DOCS_DIR = ROOT / 'docs'
DATE = datetime.now(ZoneInfo('Africa/Cairo')).date().isoformat()
STAMP = datetime.now(ZoneInfo('Africa/Cairo')).isoformat(timespec='seconds')
BATCH = 'phase-03-chemistry-thermodynamics-gases'
BACKUP = BACKUP_DIR / f'records-data-pre-{BATCH}-20261217.json'
SNAPSHOT = SNAPSHOT_DIR / f'records-data-after-{BATCH}-20261217.json'
MANIFEST_PATH = ROOT / 'PHASE-03-CHEMISTRY-THERMODYNAMICS-GASES-MANIFEST.json'

IUPAC_REUSE_EN = ('Functivo explanations are independently authored. This IUPAC Gold Book entry is cited for terminology verification only; '
                  'no definition text, image, diagram, or other protected expression is copied or adapted.')
IUPAC_REUSE_AR = ('شروح Functivo مؤلفة بصورة مستقلة. يُستشهد بمدخل IUPAC Gold Book للتحقق الاصطلاحي فقط؛ ولا يُنسخ أو يُشتق نص التعريف أو صورة أو رسم أو تعبير محمي.')
IUPAC_LICENSE = 'CC BY-SA 4.0 for individual Gold Book terms; this record cites the source and does not reproduce its protected expression.'
OFFICIAL_REUSE_EN = ('This official source is cited to substantiate the stated scientific scope or value. Functivo wording is independently authored; no source artwork or protected prose is reproduced.')
OFFICIAL_REUSE_AR = ('يُستشهد بهذا المصدر الرسمي لإسناد النطاق العلمي أو القيمة المذكورة. صياغة Functivo مستقلة ولا يُعاد نشر رسومات المصدر أو نصوصه المحمية.')

SOURCES = {
 'iupac-internal-energy': ('IUPAC Gold Book — internal energy','IUPAC','https://goldbook.iupac.org/terms/view/I03103','iupac'),
 'iupac-heat': ('IUPAC Gold Book — heat','IUPAC','https://goldbook.iupac.org/terms/view/H02752','iupac'),
 'iupac-work': ('IUPAC Gold Book — work','IUPAC','https://goldbook.iupac.org/terms/view/W06684','iupac'),
 'iupac-enthalpy': ('IUPAC Gold Book — enthalpy','IUPAC','https://goldbook.iupac.org/terms/view/E02141','iupac'),
 'iupac-entropy': ('IUPAC Gold Book — entropy','IUPAC','https://goldbook.iupac.org/terms/view/E02149','iupac'),
 'iupac-gibbs-energy': ('IUPAC Gold Book — Gibbs energy','IUPAC','https://goldbook.iupac.org/terms/view/G02629','iupac'),
 'iupac-heat-capacity': ('IUPAC Gold Book — heat capacity','IUPAC','https://goldbook.iupac.org/terms/view/H02753','iupac'),
 'iupac-specific-heat': ('IUPAC Gold Book — specific heat capacity','IUPAC','https://goldbook.iupac.org/terms/view/S05800','iupac'),
 'iupac-calorimetry': ('IUPAC Gold Book — calorimetry','IUPAC','https://goldbook.iupac.org/terms/view/C00786','iupac'),
 'iupac-ideal-gas': ('IUPAC Gold Book — ideal gas','IUPAC','https://goldbook.iupac.org/terms/view/I02935','iupac'),
 'iupac-gas-constant': ('IUPAC Gold Book — gas constant','IUPAC','https://goldbook.iupac.org/terms/view/G02579','iupac'),
 'iupac-standard-state': ('IUPAC Gold Book — standard state','IUPAC','https://goldbook.iupac.org/terms/view/S05925','iupac'),
 'iupac-standard-pressure': ('IUPAC Gold Book — standard pressure','IUPAC','https://goldbook.iupac.org/terms/view/S05921','iupac'),
 'iupac-standard-gas-conditions': ('IUPAC Gold Book — standard conditions for gases','IUPAC','https://goldbook.iupac.org/terms/view/S05910','iupac'),
 'iupac-compressibility': ('IUPAC Gold Book — compressibility factor','IUPAC','https://goldbook.iupac.org/terms/view/C01216','iupac'),
 'iupac-partial-pressure': ('IUPAC Gold Book — partial pressure','IUPAC','https://goldbook.iupac.org/terms/view/P04819','iupac'),
 'nist-codata-gas-constant': ('NIST CODATA 2022 — molar gas constant','NIST','https://physics.nist.gov/cgi-bin/cuu/Value?r=','official'),
 'nist-chemistry-webbook': ('NIST Chemistry WebBook, SRD 69','NIST','https://webbook.nist.gov/chemistry/','official'),
 'nist-webbook-guide': ('NIST Chemistry WebBook — thermochemistry guide','NIST','https://webbook.nist.gov/chemistry/guide/','official'),
 'nasa-thermodynamics': ('NASA Glenn — What is thermodynamics?','NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-thermodynamics-1/','official'),
 'nasa-first-law': ('NASA Glenn — First Law and Internal Energy','NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/first-law-internal-energy/','official'),
 'nasa-enthalpy': ('NASA Glenn — Enthalpy','NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/enthalpy-5/','official'),
 'nasa-ideal-gas-law': ('NASA Glenn — Equation of State (Ideal Gas)','NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/equation-of-state-ideal-gas-2/','official'),
 'nasa-boyle': ("NASA Glenn — Boyle's Law",'NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boyles-law/','official'),
 'nasa-charles-gaylussac': ("NASA Glenn — Charles and Gay-Lussac's Law",'NASA Glenn Research Center','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/charles-and-gay-lussacs-law/','official'),
 'nist-si-brochure': ('BIPM — The International System of Units (SI Brochure)','BIPM','https://www.bipm.org/en/publications/si-brochure','official'),
}

PURPOSES = {
 'iupac-internal-energy': ('تعريف الطاقة الداخلية واتفاقية الإشارة التي تجعل ΔU مجموع الحرارة الداخلة والشغل المبذول على النظام.','Definition of internal energy and the sign convention in which ΔU is heat into the system plus work done on it.'),
 'iupac-heat': ('تعريف انتقال الطاقة حراريًا بسبب فرق درجة الحرارة، وتمييز الحرارة عن درجة الحرارة.','Definition of energy transfer due to a temperature difference, distinguishing heat from temperature.'),
 'iupac-work': ('التحقق الاصطلاحي من الشغل بوصفه انتقالًا للطاقة عبر حدود النظام بفعل مؤثر منظم.','Terminology cross-check for work as energy transfer across a system boundary through an organized force/displacement process.'),
 'iupac-enthalpy': ('تعريف الإنثالبي والعلاقة H = U + pV ضمن الاصطلاح الترموديناميكي.','Definition of enthalpy and the thermodynamic relation H = U + pV.'),
 'iupac-entropy': ('التحقق من معنى الإنتروبيا واستخدامها في وصف الانتشار الإحصائي واتجاه العمليات.','Terminology verification for entropy and its role in describing dispersal and process direction.'),
 'iupac-gibbs-energy': ('تعريف طاقة غيبس وعلاقتها بالإنثالبي والإنتروبيا ودرجة الحرارة.','Definition of Gibbs energy and its relation to enthalpy, entropy, and temperature.'),
 'iupac-heat-capacity': ('تعريف السعة الحرارية والتمييز بين السعة الكلية والسعات عند شروط محددة.','Definition of heat capacity and distinction between total and condition-specific capacities.'),
 'iupac-specific-heat': ('تعريف السعة الحرارية النوعية بوصفها السعة الحرارية مقسومة على الكتلة.','Definition of specific heat capacity as heat capacity divided by mass.'),
 'iupac-calorimetry': ('تعريف القياس الحراري وقياس انتقال الحرارة في العمليات الفيزيائية والكيميائية.','Definition of calorimetry and measurement of heat transfer in physical and chemical processes.'),
 'iupac-ideal-gas': ('التحقق الاصطلاحي من نموذج الغاز المثالي وافتراضاته الأساسية.','Terminology verification for the ideal-gas model and its core assumptions.'),
 'iupac-gas-constant': ('مرجع اصطلاحي لثابت الغاز؛ القيمة العددية الحديثة تؤخذ من CODATA 2022 لدى NIST.','Terminology reference for the gas constant; the current numerical value is taken from NIST CODATA 2022.'),
 'iupac-standard-state': ('تعريف الحالة القياسية بوصفها حالة مرجعية اصطلاحية لا تحدد درجة حرارة واحدة بذاتها.','Definition of standard state as a conventional reference state that does not itself prescribe one temperature.'),
 'iupac-standard-pressure': ('تعريف الضغط القياسي وتمييز 1 bar عن الضغط الجوي القياسي 1 atm.','Definition of standard pressure, distinguishing 1 bar from the standard atmosphere of 1 atm.'),
 'iupac-standard-gas-conditions': ('شروط IUPAC للغازات عند 273.15 K و10⁵ Pa، والتنبيه إلى عدم استخدام 1 atm بدلًا من 1 bar.','IUPAC standard gas conditions of 273.15 K and 10⁵ Pa, noting that 1 atm is not substituted for 1 bar.'),
 'iupac-compressibility': ('تعريف معامل الانضغاطية Z بوصفه مقياس انحراف الغاز الحقيقي عن المثالي.','Definition of compressibility factor Z as a measure of real-gas deviation from ideal behavior.'),
 'iupac-partial-pressure': ('تعريف الضغط الجزئي ومراجعته مع علاقات الكسور المولية في مخاليط الغازات.','Definition of partial pressure and its relation to mole fractions in gas mixtures.'),
 'nist-codata-gas-constant': ('القيمة العددية الدقيقة لثابت الغاز المولي في توصيات CODATA 2022: 8.314462618… J mol⁻¹ K⁻¹.','Exact numerical value of the molar gas constant in CODATA 2022: 8.314462618… J mol⁻¹ K⁻¹.'),
 'nist-chemistry-webbook': ('مصدر بيانات حرارية وكيميائية مرجعية، بما فيها إنثالبي التكوين والاحتراق والسعة الحرارية والإنتروبيا.','Reference thermochemical data including formation and combustion enthalpies, heat capacities, and entropies.'),
 'nist-webbook-guide': ('شرح نطاق بيانات NIST WebBook والتمييز بين شروط الحالة القياسية ودرجة الحرارة المحددة لكل قيمة.','Guide to NIST WebBook data and distinction between standard-state conditions and the temperature specified for each value.'),
 'nasa-thermodynamics': ('مراجعة تعليمية للقوانين الديناميكية الحرارية ومفهوم النظام والعمليات.','Educational cross-check for thermodynamic laws, systems, and processes.'),
 'nasa-first-law': ('مراجعة للقانون الأول والطاقة الداخلية والتمييز بين الحرارة والشغل.','Cross-check for the first law, internal energy, and distinction between heat and work.'),
 'nasa-enthalpy': ('مراجعة علاقة الإنثالبي بالطاقة الداخلية وشغل الضغط والحجم في سياقات مناسبة.','Cross-check for enthalpy, internal energy, and pressure-volume work in applicable settings.'),
 'nasa-ideal-gas-law': ('التحقق من معادلة حالة الغاز المثالي وربط قوانين الغاز الجزئية في علاقة pV=nRT.','Verification of the ideal-gas equation and combination of gas laws in pV=nRT.'),
 'nasa-boyle': ('التحقق من علاقة الضغط والحجم عند ثبات درجة الحرارة وكمية الغاز في النموذج المثالي.','Verification of pressure-volume relation at fixed temperature and amount for an ideal gas.'),
 'nasa-charles-gaylussac': ('التحقق من علاقة الحجم أو الضغط بدرجة الحرارة المطلقة عند ثبات المتغيرات الأخرى.','Verification of volume or pressure relations with absolute temperature at fixed other variables.'),
 'nist-si-brochure': ('مرجع وحدات SI والرموز والوحدات المستخدمة في المعادلات الحرارية والغازية.','Reference for SI units, symbols, and units used in thermodynamic and gas equations.'),
}

DATA=[]
def add(id, ar, en, aliases, aliases_en, summary_ar, summary_en, *rest):
    if len(rest) == 11:
        (definition_ar, definition_en, basis_ar, basis_en, example_ar, example_en,
         limits_ar, limits_en, fields, related, source_ids) = rest
    elif len(rest) == 9:
        # Some concise records omit an explicit example paragraph; derive a
        # clearly labeled, field-based application prompt rather than duplicate
        # the definition or invent a numerical scenario.
        (definition_ar, definition_en, basis_ar, basis_en,
         limits_ar, limits_en, fields, related, source_ids) = rest
        field_ar = '؛ '.join(f'{row[0]}: {row[2]}' for row in fields[:3])
        field_en = '; '.join(f'{row[1]}: {row[3]}' for row in fields[:3])
        example_ar = f'يُستخدم هذا المفهوم عمليًا عند تحليل مسألة تتضمن {field_ar}. يبدأ التطبيق بتحديد النظام والمتغيرات والافتراضات ووحدات القياس، ثم تُختار العلاقة المناسبة قبل التعويض العددي.'
        example_en = f'A practical application uses this concept in a problem involving {field_en}. Begin by defining the system, variables, assumptions, and units, then select the applicable relation before numerical substitution.'
    else:
        raise ValueError(f'{id}: expected 9 or 11 trailing fields, got {len(rest)}')
    DATA.append({'id':id,'ar':ar,'en':en,'aliases':aliases,'aliasesEn':aliases_en,
      'summaryAr':summary_ar,'summaryEn':summary_en,'definitionAr':definition_ar,'definitionEn':definition_en,
      'basisAr':basis_ar,'basisEn':basis_en,'exampleAr':example_ar,'exampleEn':example_en,
      'limitsAr':limits_ar,'limitsEn':limits_en,'fields':fields,'related':related,'sources':source_ids})

# Thermodynamic systems and state descriptions.
add('thermodynamic-system','النظام الديناميكي الحراري','Thermodynamic System',['النظام الحراري'],['thermodynamic system boundary'],
'جزء محدد من الكون نختاره للدراسة، وتُدرس خصائصه وتبادلاته مع الوسط المحيط عبر حدود معلومة.',
'A defined portion of the universe selected for study, with its properties and exchanges with the surroundings described across a specified boundary.',
'يحدد الباحث النظام بحسب السؤال: قد يكون غازًا داخل أسطوانة، أو محلولًا في وعاء، أو تفاعلًا داخل مفاعل. يجب وصف حدود النظام وما إذا كانت تسمح بانتقال المادة أو الطاقة قبل كتابة موازنة حرارية أو مادية.',
'The system is selected for the question: it may be gas in a cylinder, a solution in a vessel, or a reaction in a reactor. Its boundary and permitted matter or energy transfers must be specified before writing a thermal or material balance.',
'يصنف النظام غالبًا إلى مفتوح أو مغلق أو معزول وفق تبادل المادة والطاقة. هذا التصنيف يعتمد على نموذج الحدود وظروف التشغيل، وقد تكون الحدود الحقيقية نافذة جزئيًا أو متغيرة مع الزمن.',
'A system is commonly classified as open, closed, or isolated according to matter and energy exchange. The classification depends on the boundary model and operating conditions; real boundaries may be partially permeable or time-dependent.',
'في أسطوانة ذات مكبس متحرك، يمكن اختيار الغاز وحده نظامًا مغلقًا إذا لم تعبر المادة حدوده، مع السماح بانتقال حرارة وشغل. أما عند دخول الغاز وخروجه من توربين فيناسبه نموذج نظام مفتوح أو حجم سيطرة.',
'For a piston-cylinder, the gas alone may be modeled as a closed system if no matter crosses its boundary, while heat and work may cross. A turbine with inlet and outlet flow is more naturally treated as an open system or control volume.',
'اختيار النظام ليس حقيقة مطلقة في الجهاز؛ إنه قرار نمذجة يجب إعلانه. ولا يكفي وصف الوعاء بأنه مغلق لإثبات العزل الحراري أو انعدام الشغل.',
'The system boundary is a modeling choice, not an intrinsic label of the apparatus. Calling a vessel closed does not establish thermal insulation or zero work.',
[('التحديد','Specification','جزء مختار للدراسة','Selected portion'),('التبادلات','Exchanges','مادة وطاقة','Matter and energy'),('الحدود','Boundary','معلنة بحسب المسألة','Defined for the problem')],
['thermodynamic-surroundings','thermodynamic-boundary','thermodynamic-universe','internal-energy-thermodynamics'],['nasa-thermodynamics','nasa-first-law'])

add('thermodynamic-surroundings','المحيط في الديناميكا الحرارية','Thermodynamic Surroundings',['المحيط الحراري'],['thermodynamic environment'],
 'كل ما يقع خارج النظام المختار ويمكن أن يتفاعل معه أو يتبادل معه مادة أو طاقة عبر الحدود.',
'Everything outside the chosen system that may interact with it or exchange matter or energy across its boundary.',
'يُعرّف المحيط بالاقتران مع تعريف النظام؛ فما يُعد جزءًا من المحيط في نموذج قد يصبح جزءًا من النظام في نموذج آخر. تُدرس تفاعلاته لتحديد الحرارة والشغل وتغيرات الحالة التي تؤثر في النظام.',
'The surroundings are defined together with the system; what counts as surroundings in one model may be included in the system in another. Their interactions are analyzed to determine heat, work, and state changes affecting the system.',
'قد يشمل المحيط جدران الوعاء والهواء المحيط ومصدر التسخين والمكبس. ليس كل جزء من المحيط متساوي التأثير؛ لذلك تُحدد حدود المراجعة العملية بحسب مسارات انتقال الطاقة والمادة.',
'The surroundings may include vessel walls, ambient air, a heater, and a piston. Not every part has equal influence, so the practical analysis identifies relevant paths for energy and matter transfer.',
'عند تسخين ماء في كأس، يمكن اختيار الماء نظامًا، ويكون الكأس والموقد والهواء المحيط ضمن المحيط. إذا أُدخل الكأس في النظام فسيتغير حساب الطاقة المتبادلة عبر الحدود.',
'When water is heated in a beaker, the water may be the system while the beaker, heater, and ambient air are surroundings. Including the beaker in the system changes the energy transfer counted across the boundary.',
'لا يعني المحيط أنه بعيد مكانيًا؛ فقد يلامس النظام مباشرة. كما أن وصف المحيط لا يحدد وحده مقدار الحرارة أو اتجاهها، بل يلزم فرق درجة الحرارة ومسار انتقال الطاقة.',
'Surroundings need not be spatially distant; they may contact the system directly. Naming the surroundings alone does not determine heat magnitude or direction; temperature differences and transfer paths matter.',
[('الموقع','Position','خارج حدود النظام','Outside the system boundary'),('العلاقة','Relation','يعرّف مع النظام','Defined relative to system'),('الدور','Role','مصدر أو مستقبل تبادل','Source or recipient of exchange')],
['thermodynamic-system','thermodynamic-boundary','heat-thermodynamics','thermodynamic-universe'],['nasa-thermodynamics','iupac-heat'])

add('thermodynamic-boundary','حدود النظام الحراري','Thermodynamic Boundary',['الحد الفاصل للنظام'],['system boundary'],
'سطح حقيقي أو تخيلي يفصل النظام عن محيطه ويحدد مواضع عبور المادة والطاقة أو منعها.',
'A real or imagined surface separating a system from its surroundings and defining where matter or energy may cross or be blocked.',
'قد تكون الحدود ثابتة أو متحركة، نافذة أو غير نافذة للمادة، وموصلة أو عازلة للحرارة. يؤثر اختيارها في صياغة موازنة الكتلة والطاقة وفي تحديد الشغل الحدّي.',
'A boundary may be fixed or moving, permeable or impermeable to matter, and conducting or insulating to heat. Its choice affects mass and energy balances and the definition of boundary work.',
'سطح المكبس المتحرك حد ميكانيكي يمكن أن ينجز عبره الغاز شغلًا عند تمدده. أما جدار وعاء صلب فيمثل حدًا ثابت الحجم، لكنه قد يسمح بانتقال الحرارة إذا لم يكن معزولًا.',
'A moving piston face is a mechanical boundary through which gas can perform work during expansion. A rigid vessel wall is a fixed-volume boundary, yet it may allow heat transfer if not insulated.',
'العزل الحراري خاصية انتقال حراري وليست مرادفًا لثبات الحجم. كذلك لا تعني الحدود غير النافذة للمادة أنها غير نافذة للطاقة. وفي موازنة الطاقة يجب بيان أي انتقال يعبر الحد وأي انتقال تمنعه فرضية النموذج.',
'Thermal insulation concerns heat transfer and is not synonymous with constant volume. An impermeable matter boundary is not necessarily impermeable to energy.',
[('الشكل','Geometry','ثابت أو متحرك','Fixed or moving'),('نفاذية المادة','Matter permeability','نافذ أو غير نافذ','Permeable or impermeable'),('الحرارة','Heat transfer','موصل أو عازل','Conducting or insulating')],
['thermodynamic-system','thermodynamic-surroundings','pressure-volume-work','first-law-of-thermodynamics'],['nasa-thermodynamics','nasa-first-law'])

add('thermodynamic-universe','الكون في الديناميكا الحرارية','Thermodynamic Universe',['النظام والمحيط معًا'],['system plus surroundings'],
'مجموع النظام ومحيطه في إطار التحليل؛ ويستخدم المفهوم عند مناقشة تغيرات الكون الحراري ككل، خصوصًا الإنتروبيا.',
'The combination of a system and its surroundings within an analysis, used when discussing changes of the thermodynamic whole, particularly entropy.',
'عندما يختار المرء نظامًا ومحيطًا يغطيان المجال المدروس، يمكن تحليل انتقال الطاقة داخليًا بينهما مع اعتبار الكون الحراري الكلي. لا يعني هذا أن كل النماذج العملية تشمل الكون الفيزيائي بأكمله.',
'When a system and surroundings encompass the domain of interest, energy transfer between them can be analyzed internally to the thermodynamic whole. This does not mean every practical model includes the entire physical universe.',
'في عملية تلقائية، يدرس اتجاه العملية من خلال مجموع تغير إنتروبيا النظام والمحيط، لا من تغير إنتروبيا النظام وحده. قد تنخفض إنتروبيا النظام بينما يزداد مجموع الكون الحراري.',
'For a spontaneous process, direction is assessed using the combined entropy change of system and surroundings, not the system entropy alone. System entropy may decrease while the thermodynamic total increases.',
'يجب تحديد حدود الكون الحراري المختار ودرجة عزله المفترضة. ولا تُستنتج تلقائية عملية من إشارة تغير إنتروبيا النظام منفردًا؛ فقد يعوض تغير المحيط انخفاض إنتروبيا النظام أو يتجاوزه.',
'The chosen thermodynamic whole and its isolation assumptions must be stated. Spontaneity cannot be inferred from the sign of the system entropy change alone.',
[('المكونات','Components','النظام + المحيط','System + surroundings'),('الاستخدام','Use','تحليل الإنتروبيا الكلية','Total entropy analysis'),('الافتراض','Assumption','تحديد المجال المدروس','Define the domain')],
['thermodynamic-system','thermodynamic-surroundings','entropy','second-law-of-thermodynamics'],['nasa-thermodynamics','iupac-entropy'])

add('state-function','دالة الحالة','State Function',['خاصية تعتمد على الحالة'],['state property'],
'خاصية تتحدد قيمتها بحالة النظام ولا تعتمد قيمة تغيرها على المسار الذي سلكته العملية بين حالتين.',
'A property determined by the state of a system whose change between two states is independent of the path taken.',
'إذا كانت الكمية دالة حالة فإن تغيرها يساوي قيمة الحالة النهائية ناقص الابتدائية. ومن أمثلتها الطاقة الداخلية والإنثالبي والإنتروبيا، بينما الحرارة والشغل طريقتا انتقال وليستا دالتي حالة.',
'For a state function, the change equals the final-state value minus the initial-state value. Internal energy, enthalpy, and entropy are examples; heat and work are transfer modes, not state functions.',
'يمكن أن تختلف الحرارة والشغل في مسارين مختلفين يصلان الغاز إلى الحالة نفسها، بينما يبقى ΔU بين النقطتين ثابتًا. يتيح ذلك حساب التغير دون معرفة تفاصيل كل مرحلة من المسار.',
'Heat and work can differ along two paths that take a gas to the same final state, while ΔU between the endpoints remains fixed. This permits calculation of the change without knowing every path detail.',
'لا تعني دالة الحالة أن قيمتها لا تتغير؛ بل يعني أن التغير يعتمد على حالتي البداية والنهاية فقط. ويجب أن تكون الحالتان معرفتين بمجموعة متسقة من المتغيرات المستقلة.',
'A state function is not constant; its change depends only on initial and final states. Both states must be specified by a consistent set of independent variables.',
[('أمثلة','Examples','U وH وS وG','U, H, S, and G'),('التمييز','Contrast','q وw يعتمدان على المسار','q and w are path-dependent'),('التغير','Change','نهائي − ابتدائي','Final minus initial')],
['path-function','internal-energy-thermodynamics','enthalpy','entropy','gibbs-free-energy'],['iupac-internal-energy','iupac-enthalpy'])

add('path-function','دالة المسار','Path Function',['كمية تعتمد على المسار'],['path-dependent quantity'],
'كمية انتقال لا تتحدد قيمتها من حالتي البداية والنهاية فقط، بل تعتمد على تفاصيل المسار والظروف التي تمت خلالها العملية.',
'A transfer quantity whose value is not determined by initial and final states alone, but depends on the path and conditions of the process.',
'الحرارة q والشغل w مثالان أساسيان على كميات تعتمد على المسار. لذلك يرمز لتفاضلهما غالبًا برمز غير تام مثل δ بدل d للدلالة على أن التكامل بين حالتين قد يختلف باختلاف المسار.',
'Heat q and work w are key path-dependent quantities. Their differentials are often written with an inexact symbol such as δ rather than d to indicate that integration between two states can vary with path.',
'قد يتمدد الغاز ببطء ضد ضغط خارجي ثابت أو عبر عدة خطوات ضغط؛ تختلف قيمة شغل التمدد في المسارين رغم إمكان الوصول إلى حالة نهائية مماثلة. لهذا يُحسب تكامل الشغل على المسار بدل استخراجه من نقطة النهاية فقط.',
'A gas may expand slowly against a constant external pressure or through several pressure steps; expansion work can differ between the paths even if the final state is similar.',
'لا تُسند قيمة وحيدة للشغل أو الحرارة إلى مادة اعتمادًا على اسم حالتها فقط. يجب بيان المسار أو تفاصيل العملية والاصطلاح المستخدم في الإشارة.',
'A unique heat or work value cannot be assigned to a substance from its state label alone. The path or process details and sign convention must be stated.',
[('أمثلة','Examples','الحرارة q والشغل w','Heat q and work w'),('الاعتماد','Dependence','مسار العملية','Process path'),('التفاضل','Differential','δq وδw','δq and δw')],
['state-function','heat-thermodynamics','pressure-volume-work','first-law-of-thermodynamics'],['iupac-heat','iupac-work'])

add('thermodynamic-equilibrium','الاتزان الديناميكي الحراري','Thermodynamic Equilibrium',['الاتزان الحراري والميكانيكي والكيميائي'],['thermodynamic equilibrium state'],
'حالة لا توجد فيها قوى دافعة كلية لتغيرات حرارية أو ميكانيكية أو كيميائية عيانية داخل النظام، وفق القيود المفروضة.',
'A state with no net macroscopic driving forces for thermal, mechanical, or chemical change within the system, subject to its constraints.',
'يتطلب الاتزان الكامل اتزانًا حراريًا وميكانيكيًا وكيميائيًا، وقد يتضمن اتزان الأطوار. الاتزان الحراري يعني تساوي درجات الحرارة داخل الأجزاء المتلامسة، والميكانيكي يعني عدم وجود فروق ضغط غير متوازنة تسبب حركة عيانية.',
'Complete equilibrium requires thermal, mechanical, and chemical equilibrium and may include phase equilibrium. Thermal equilibrium means equal temperatures among contacting parts; mechanical equilibrium means no unbalanced pressure differences causing bulk motion.',
'خليط غازي مغلق قد يبلغ الاتزان الكيميائي لتفاعل قابل للعكس، والاتزان الحراري مع الجدران، والاتزان الميكانيكي مع المكبس. استمرار الحركة الجزيئية لا يناقض الاتزان العياني.',
'A closed gas mixture may reach chemical equilibrium for a reversible reaction, thermal equilibrium with its walls, and mechanical equilibrium with a piston. Ongoing molecular motion does not contradict macroscopic equilibrium.',
'لا يكفي ثبات قراءة واحدة لإثبات الاتزان الكامل؛ فقد تكون هناك تفاعلات بطيئة أو تدرجات داخلية. ينبغي تحديد نوع الاتزان والقيود وزمن الملاحظة.',
'A constant single reading does not prove complete equilibrium; slow reactions or internal gradients may remain. The equilibrium type, constraints, and observation time should be specified.',
[('الأنواع','Types','حراري وميكانيكي وكيميائي','Thermal, mechanical, chemical'),('المقياس','Scale','عياني','Macroscopic'),('قيد','Caveat','قد توجد حركة مجهرية','Microscopic motion persists')],
['thermodynamic-system','state-function','entropy','chemical-equilibrium'],['nasa-thermodynamics','iupac-internal-energy'])

# Energy, heat, work, laws and thermodynamic potentials.
add('internal-energy-thermodynamics','الطاقة الداخلية','Internal Energy',['الطاقة المجهرية للنظام'],['thermodynamic internal energy'],
'كمية حالة تمثل مجموع أشكال الطاقة المجهرية داخل النظام، وتغيرها يرتبط بالحرارة والشغل المتبادلين عبر الحدود.',
'A state quantity representing the aggregate microscopic energy of a system; its change is related to heat and work exchanged across the boundary.',
'تشمل الطاقة الداخلية مساهمات الحركة والتآثرات المجهرية للجسيمات، ولا تشمل عادةً طاقة حركة النظام أو طاقة وضعه كجسم كلي في معادلة الموازنة الداخلية. يرمز لها U ويقاس تغيرها بالجول.',
'Internal energy includes microscopic kinetic and interaction contributions of particles, while bulk kinetic and potential energy of the system as a whole are usually treated separately in the energy balance. It is denoted U and changes are measured in joules.',
'وفق اتفاقية IUPAC الشائعة، ΔU=q+w؛ تكون q موجبة عندما تدخل الحرارة إلى النظام وw موجبًا عندما يُبذل الشغل على النظام. لذلك يؤدي تسخين الغاز أو ضغطه عادةً إلى زيادة U ضمن الشروط المناسبة.',
'Under the common IUPAC convention, ΔU=q+w; q is positive when heat enters the system and w is positive when work is done on it. Heating or compressing a gas therefore commonly raises U under suitable conditions.',
'لا تساوي الطاقة الداخلية الحرارة، فالحرارة انتقال للطاقة وليست مخزونًا في المادة. كما أن القيمة المطلقة لـU لا تقاس عادةً مباشرةً في التجارب الكيميائية، بينما تكون تغيراتها قابلة للتحديد.',
'Internal energy is not heat: heat is energy transfer, not energy stored in matter. The absolute value of U is not usually measured directly in chemical experiments, whereas changes can be determined.',
[('الرمز','Symbol','U','U'),('وحدة SI','SI unit','J','J'),('اتفاقية IUPAC','IUPAC convention','ΔU = q + w','ΔU = q + w'),('الحرارة الداخلة','Heat into system','q موجب','q positive')],
['first-law-of-thermodynamics','heat-thermodynamics','pressure-volume-work','enthalpy','state-function'],['iupac-internal-energy','nasa-first-law'])

add('heat-thermodynamics','الحرارة في الديناميكا الحرارية','Heat in Thermodynamics',['انتقال الطاقة حراريًا'],['heat transfer thermodynamics'],
'انتقال للطاقة عبر حدود النظام بسبب فرق في درجة الحرارة، وليس خاصية مخزونة في جسم مثل الطاقة الداخلية.',
'Energy transferred across a system boundary because of a temperature difference; it is not a stored property of a body like internal energy.',
'يرمز للحرارة عادةً q في الكيمياء. تنتقل تلقائيًا من الجزء الأعلى حرارة إلى الأقل حرارة، وقد تنتقل بالتوصيل أو الحمل أو الإشعاع. يحدد مقدار q مسار العملية والوسط والحدود وليس الحالة وحدها.',
'Heat is commonly denoted q in chemistry. It transfers spontaneously from higher to lower temperature regions and may move by conduction, convection, or radiation. Its amount depends on the path, medium, and boundary, not state alone.',
'عند تسخين عينة في حمام مائي، تكتسب العينة طاقة حرارية إذا دخلت الحرارة إليها، بينما يفقد الحمام مقدارًا يعتمد على التبادل والفقد إلى المحيط. في معايرة مسعرية تُستنتج حرارة التفاعل من استجابة الوسط.',
'When a sample is heated in a water bath, it gains thermal energy if heat enters it, while the bath loses an amount depending on exchange and environmental loss. In calorimetry, reaction heat is inferred from the medium response.',
'لا تُستخدم عبارة «حرارة الجسم» على أنها كمية مخزنة؛ الأدق طاقة داخلية أو طاقة حرارية وفق السياق. كما أن انتقال الحرارة يتوقف عند الوصول إلى الاتزان الحراري في النظام المعزول عن مؤثرات أخرى.',
'“Heat of a body” is not a stored quantity; internal energy or thermal energy is more precise depending on context. Heat transfer ceases at thermal equilibrium in the absence of other driving effects.',
[('الرمز','Symbol','q','q'),('الوحدة','Unit','J','J'),('اتجاه تلقائي','Spontaneous direction','من الساخن إلى الأبرد','Hotter to cooler'),('الآليات','Modes','توصيل وحمل وإشعاع','Conduction, convection, radiation')],
['internal-energy-thermodynamics','first-law-of-thermodynamics','calorimetry','temperature','heat-capacity'],['iupac-heat','nasa-first-law'])

add('first-law-of-thermodynamics','القانون الأول للديناميكا الحرارية','First Law of Thermodynamics',['مبدأ حفظ الطاقة حراريًا'],['first law'],
'صياغة لحفظ الطاقة في العمليات الحرارية؛ يربط تغير الطاقة الداخلية بالحرارة والشغل المتبادلين مع النظام وفق اصطلاح إشارة معلن.',
'A statement of energy conservation in thermodynamic processes, relating internal-energy change to heat and work exchanged with the system under a stated sign convention.',
'في اصطلاح IUPAC الكيميائي ΔU=q+w، حيث q الحرارة المضافة إلى النظام وw الشغل المبذول عليه. وفي اصطلاح هندسي شائع يكتب ΔU=Q−W عندما يرمز W للشغل المبذول بواسطة النظام؛ المعادلتان متوافقتان إذا عُرّفت الإشارات بوضوح.',
'In the IUPAC chemical convention, ΔU=q+w, where q is heat added to the system and w is work done on it. A common engineering convention writes ΔU=Q−W when W denotes work done by the system; the equations agree when signs are defined clearly.',
'إذا امتص نظام 500 J من الحرارة وبُذل عليه شغل 100 J، فإن ΔU=+600 J في اصطلاح IUPAC. وإذا تمدد وبذل 100 J على محيطه مع امتصاص 500 J، فتصبح ΔU=+400 J.',
'If a system absorbs 500 J of heat and 100 J of work is done on it, ΔU=+600 J in the IUPAC convention. If it expands and performs 100 J of work on the surroundings while absorbing 500 J, ΔU=+400 J.',
'القانون يحسب تغير الطاقة ولا يعطي وحده سرعة العملية أو آليتها أو اتجاهها التلقائي. يجب تضمين كل أشكال انتقال الطاقة المؤثرة في النظام المختار وعدم خلط شغل النظام بالشغل عليه.',
'The law determines energy change but does not by itself provide process rate, mechanism, or spontaneity. All relevant energy transfers for the chosen system must be included, with work by and on the system kept distinct.',
[('صيغة IUPAC','IUPAC form','ΔU = q + w','ΔU = q + w'),('q','Heat','إلى النظام موجبة','Into system is positive'),('w','Work','على النظام موجب','On system is positive'),('الأساس','Principle','حفظ الطاقة','Energy conservation')],
['internal-energy-thermodynamics','heat-thermodynamics','pressure-volume-work','second-law-of-thermodynamics'],['iupac-internal-energy','nasa-first-law'])

add('pressure-volume-work','شغل الضغط والحجم','Pressure–Volume Work',['شغل التمدد والانضغاط'],['expansion work','pV work'],
'شغل ميكانيكي ينتج عن تغير حجم النظام ضد ضغط خارجي أو بفعل ضغط خارجي، ويظهر كثيرًا في عمليات الغازات والتفاعلات ذات تغير الحجم.',
'Mechanical work associated with a system volume change against external pressure or by external pressure, common in gas processes and reactions involving volume change.',
'في اصطلاح IUPAC، الشغل المبذول على النظام عند ضغط خارجي ثابت يكتب w=−p_ext ΔV. لذا يكون التمدد ΔV موجبًا ويجعل w سالبًا، بينما يجعل الانضغاط w موجبًا. في المسار العام يحسب التكامل بالنسبة إلى الضغط الخارجي المتغير.',
'In the IUPAC convention, work done on the system at constant external pressure is w=−p_ext ΔV. Expansion has positive ΔV and negative w, whereas compression gives positive w. For a general path, integrate against the varying external pressure.',
'عند تمدد غاز من 2.0 L إلى 3.0 L ضد ضغط خارجي ثابت 100 kPa، يكون w=−100 kPa × 1.0 L=−100 J لأن 1 kPa·L=1 J. القيمة مثال حسابي تعتمد على ثبات الضغط الخارجي.',
'For a gas expanding from 2.0 L to 3.0 L against constant external pressure of 100 kPa, w=−100 kPa × 1.0 L=−100 J because 1 kPa·L=1 J. This is an illustrative calculation assuming constant external pressure.',
'لا تساوي الصيغة −p_extΔV شغل الغاز في كل مسار؛ فهي خاصة بضغط خارجي ثابت. كما أن شغل التمدد العكوس يستخدم ضغط النظام المتغير على طول المسار، ولا يجوز استبداله تلقائيًا بالضغط النهائي.',
'The expression −p_extΔV is not the work for every path; it assumes constant external pressure. Reversible expansion uses the changing system pressure along the path, not automatically the final pressure.',
[('صيغة ضغط ثابت','Constant-pressure form','w = −p_ext ΔV','w = −p_ext ΔV'),('وحدة','Unit','J','J'),('التمدد','Expansion','w سالب على النظام','Negative work on system'),('الانضغاط','Compression','w موجب على النظام','Positive work on system')],
['first-law-of-thermodynamics','internal-energy-thermodynamics','enthalpy','thermodynamic-boundary'],['iupac-work','nasa-first-law'])

add('enthalpy','الإنثالبي','Enthalpy',['المحتوى الحراري H'],['enthalpy function'],
'دالة حالة معرفة بالعلاقة H=U+pV، وتفيد خصوصًا في تحليل العمليات عند ضغط ثابت عندما يكون شغل الضغط والحجم هو الشغل الوحيد.',
'A state function defined by H=U+pV, especially useful for constant-pressure processes when pressure-volume work is the only work mode.',
'الإنثالبي H يساوي الطاقة الداخلية U مضافًا إليها حاصل ضغط النظام في حجمه. تغير الإنثالبي ΔH يساوي الحرارة المتبادلة عند ضغط ثابت تحت شروط محددة، مثل غياب أنواع الشغل الأخرى وإهمال تغيرات الطاقة الحركية والموضعية.',
'Enthalpy H equals internal energy U plus system pressure times volume. The enthalpy change ΔH equals heat exchanged at constant pressure under specified conditions, such as absence of other work modes and negligible bulk kinetic and potential energy changes.',
'تُستخدم ΔH في وصف حرارة التفاعلات عند ضغط ثابت، مثل تفاعل في كأس مفتوح للجو في تقريب مناسب. وتُستخدم قيم إنثالبي التكوين القياسية لحساب إنثالبي التفاعل من فروق مجموعات النواتج والمتفاعلات.',
'ΔH is used to describe reaction heat at constant pressure, such as a reaction in an open beaker under a suitable approximation. Standard formation enthalpies can calculate reaction enthalpy from product and reactant sums.',
'الإنثالبي ليس «حرارة مخزنة»؛ إنه خاصية حالة. كما لا يساوي ΔH الحرارة في كل الظروف، خصوصًا عند ضغط متغير أو وجود أشكال شغل غير تمددي أو تغيرات طاقة عيانية معتبرة.',
'Enthalpy is not “stored heat”; it is a state property. ΔH is not equal to heat under every condition, particularly with variable pressure, non-expansion work, or significant bulk energy changes.',
[('الرمز','Symbol','H','H'),('التعريف','Definition','H = U + pV','H = U + pV'),('الوحدة','Unit','J أو kJ mol⁻¹ للتغير المولي','J or kJ mol⁻¹ for molar change'),('شرط شائع','Common condition','ΔH = q_p بشروط محددة','ΔH = q_p under specified conditions')],
['internal-energy-thermodynamics','heat-thermodynamics','reaction-enthalpy','standard-enthalpy-of-formation','hess-law'],['iupac-enthalpy','nasa-enthalpy'])

add('entropy','الإنتروبيا','Entropy',['مقياس انتشار الطاقة'],['thermodynamic entropy'],
'دالة حالة ترموديناميكية تساهم في تحديد اتجاه العمليات والتوازن، وترتبط بعدد الحالات المجهرية الممكنة وبانتشار الطاقة والمادة.',
'A thermodynamic state function that helps determine process direction and equilibrium, related to the number of accessible microscopic states and dispersal of energy and matter.',
'يرمز للإنتروبيا S، ويعبر تغيرها في مسار عكوس تفاضليًا عن dS=δq_rev/T. وحدتها J K⁻¹، ويجب التمييز بين الإنتروبيا الكلية والمولية والنوعية وبين إنتروبيا النظام والمحيط.',
'Entropy is denoted S; for a reversible differential path its change is expressed as dS=δq_rev/T. Its unit is J K⁻¹. Total, molar, and specific entropy, and system versus surroundings entropy, must be distinguished.',
'عند انتقال حرارة مقدارها q_rev بصورة عكوسة عند درجة حرارة ثابتة T، يكون ΔS=q_rev/T. أما في عملية غير عكوسة فلا يجوز تعويض q الفعلي مباشرةً بهذه الصيغة دون مسار عكوس بديل بين الحالتين.',
'For reversible heat transfer q_rev at constant temperature T, ΔS=q_rev/T. In an irreversible process, the actual q cannot be inserted directly into this expression without a reversible reference path between the states.',
'لا تعني الإنتروبيا مجرد «فوضى» بصرية، ولا يحدد تغير إنتروبيا النظام وحده تلقائية العملية. يلزم النظر إلى النظام والمحيط أو إلى معيار طاقة غيبس في شروطه المناسبة.',
'Entropy is not simply visual “disorder,” and the system entropy change alone does not determine spontaneity. Consider system plus surroundings or an appropriate Gibbs-energy criterion under its required conditions.',
[('الرمز','Symbol','S','S'),('وحدة SI','SI unit','J K⁻¹','J K⁻¹'),('مسار عكوس','Reversible path','dS = δq_rev/T','dS = δq_rev/T'),('نوع الكمية','Quantity type','دالة حالة','State function')],
['second-law-of-thermodynamics','third-law-of-thermodynamics','gibbs-free-energy','thermodynamic-universe'],['iupac-entropy','nasa-thermodynamics'])

add('second-law-of-thermodynamics','القانون الثاني للديناميكا الحرارية','Second Law of Thermodynamics',['قانون اتجاه العمليات الحرارية'],['second law'],
'قانون يحدد اتجاه العمليات الممكنة؛ ففي عملية تلقائية تزداد إنتروبيا الكون الحراري الكلي، وتكون مساوية للصفر في الحد العكوس المثالي.',
'A law constraining the direction of processes: in a spontaneous process the entropy of the combined thermodynamic universe increases, reaching zero change in the reversible ideal limit.',
'الصياغة الشائعة ΔS_universe≥0 للعملية؛ وتساوي الصفر للعملية العكوسة وتكون موجبة للعملية غير العكوسة. يفسر القانون لماذا لا تتحول كل الحرارة من خزان واحد إلى شغل في دورة دون أثر آخر.',
'A common statement is ΔS_universe≥0: zero for a reversible process and positive for an irreversible process. It explains why heat from a single reservoir cannot be converted entirely into work in a cycle without another effect.',
'تنتقل الحرارة تلقائيًا من جسم أعلى حرارة إلى جسم أبرد عند التلامس الحراري، بينما يتطلب نقلها عكس الاتجاه شغلًا خارجيًا كما في الثلاجة أو المضخة الحرارية.',
'Heat spontaneously flows from a hotter body to a cooler one in thermal contact, while moving it in the opposite direction requires external work as in a refrigerator or heat pump.',
'لا يعني القانون أن إنتروبيا كل جزء يجب أن تزداد؛ قد تنخفض إنتروبيا النظام إذا زادت إنتروبيا المحيط بمقدار أكبر. كما لا يحدد وحده سرعة بلوغ الحالة النهائية.',
'The law does not require every subsystem entropy to increase; system entropy can decrease if surroundings entropy increases by a larger amount. It also does not determine the rate of reaching the final state.',
[('المعيار','Criterion','ΔS_universe ≥ 0','ΔS_universe ≥ 0'),('العكوس','Reversible','ΔS_universe = 0','ΔS_universe = 0'),('غير العكوس','Irreversible','ΔS_universe > 0','ΔS_universe > 0')],
['entropy','thermodynamic-spontaneity','gibbs-free-energy','thermodynamic-universe'],['iupac-entropy','nasa-thermodynamics'])

add('third-law-of-thermodynamics','القانون الثالث للديناميكا الحرارية','Third Law of Thermodynamics',['قانون الإنتروبيا عند الصفر المطلق'],['third law'],
'يربط القانون الثالث إنتروبيا بلورة نقية مثالية في الحالة الأرضية عند الاقتراب من الصفر المطلق بقيمة تؤول إلى الصفر وفق الصياغة المعتادة.',
'The third law relates the entropy of a perfect pure crystal in its ground state as temperature approaches absolute zero to a value approaching zero under the usual formulation.',
'تتيح هذه القاعدة بناء مقاييس إنتروبيا مطلقة انطلاقًا من السلوك عند درجات الحرارة المنخفضة، ثم دمج السعة الحرارية والتحولات الطورية للوصول إلى درجات أعلى. ترتبط الصياغة بحالة بلورية مثالية محددة.',
'This principle enables absolute entropy scales by integrating low-temperature behavior, heat capacity, and phase transitions to higher temperatures. Its usual statement applies to a specified ideal crystalline ground state.',
'يمكن حساب الإنتروبيا المولية القياسية لمادة من تكامل Cp/T عبر نطاقات الحرارة وإضافة قفزات الإنتروبيا عند التحولات الطورية العكوسة، مع اعتماد بيانات حرارية موثوقة.',
'Standard molar entropy can be calculated from integrals of Cp/T across temperature ranges plus entropy jumps at reversible phase transitions, using reliable thermophysical data.',
'لا يفرض القانون أن كل مادة حقيقية تمتلك إنتروبيا صفرًا عند 0 K؛ فعدم انتظام البلورة أو تعدد الحالات الأرضية قد يترك إنتروبيا متبقية. كما أن الصفر المطلق حد لا يمكن بلوغه بعملية محدودة.',
'The law does not require every real substance to have zero entropy at 0 K; crystal disorder or degenerate ground states may leave residual entropy. Absolute zero is also an unattainable limit through finite operations.',
[('الحالة المرجعية','Reference state','بلورة نقية مثالية','Perfect pure crystal'),('الحد الحراري','Temperature limit','T → 0 K','T → 0 K'),('الاستخدام','Use','الإنتروبيا المطلقة','Absolute entropy')],
['entropy','heat-capacity','phase-transition-enthalpy'],['iupac-entropy','nist-chemistry-webbook'])

add('gibbs-free-energy','طاقة غيبس الحرة','Gibbs Free Energy',['طاقة غيبس'],['Gibbs energy'],
'دالة حالة تعرف بـG=H−TS، وتستخدم لتقييم الاتزان واتجاه العمليات عند ثبات درجة الحرارة والضغط في الشروط المناسبة.',
'A state function defined by G=H−TS, used to assess equilibrium and process direction at constant temperature and pressure under appropriate conditions.',
'تربط طاقة غيبس بين الإنثالبي والإنتروبيا ودرجة الحرارة. عند ثبات T وp، يشير ΔG<0 إلى اتجاه تلقائي للعملية المحددة، وΔG=0 إلى الاتزان، وΔG>0 إلى عدم تلقائيتها في الاتجاه المكتوب.',
'Gibbs energy relates enthalpy, entropy, and temperature. At constant T and p, ΔG<0 indicates spontaneity in the written direction, ΔG=0 equilibrium, and ΔG>0 non-spontaneity in that direction.',
'للتفاعل الكيميائي تحت الشروط القياسية يمكن ربط ΔrG° بثابت الاتزان عبر ΔrG°=−RT ln K. أما أثناء سير التفاعل فتستخدم ΔrG=ΔrG°+RT ln Q لتمييز حالة النظام الفعلية عن الحالة القياسية.',
'For a chemical reaction under standard conditions, ΔrG° is related to the equilibrium constant by ΔrG°=−RT ln K. During reaction progress, ΔrG=ΔrG°+RT ln Q distinguishes the actual system from the standard state.',
'لا تكفي إشارة ΔG القياسية وحدها لتحديد اتجاه التفاعل في أي خليط؛ يجب معرفة Q والحرارة والضغط والحالة المرجعية. كما أن التلقائية لا تعني السرعة، فالحواجز الحركية قد تبطئ العملية.',
'The sign of standard ΔG alone does not determine direction in every mixture; Q, temperature, pressure, and reference state matter. Spontaneity is not rate, since kinetic barriers may slow a process.',
[('الرمز','Symbol','G','G'),('التعريف','Definition','G = H − TS','G = H − TS'),('عند T,p ثابتتين','At constant T,p','ΔG < 0 تلقائي في الاتجاه المكتوب','ΔG < 0 spontaneous in written direction'),('الاتزان','Equilibrium','ΔG = 0','ΔG = 0')],
['enthalpy','entropy','thermodynamic-spontaneity','second-law-of-thermodynamics','standard-state-chemistry'],['iupac-gibbs-energy','nist-chemistry-webbook'])

add('thermodynamic-spontaneity','التلقائية في الديناميكا الحرارية','Thermodynamic Spontaneity',['اتجاه العملية التلقائي'],['spontaneous process'],
'وصف لاتجاه عملية يمكن أن تحدث دون استمرار دفع خارجي صافٍ بعد تهيئة الشروط، ولا يحدد الوصف سرعة حدوثها.',
'A description of a process direction that can proceed without continuous net external driving after conditions are set; it does not specify the process rate.',
'في شروط ثبات الحرارة والضغط، يكون الاتجاه التلقائي مرتبطًا بانخفاض طاقة غيبس للنظام. وفي صياغة أعم، تزداد إنتروبيا النظام والمحيط معًا في العملية التلقائية غير العكوسة.',
'At constant temperature and pressure, the spontaneous direction is associated with decreasing system Gibbs energy. More generally, the combined entropy of system and surroundings increases in a spontaneous irreversible process.',
'قد يكون ذوبان مادة أو انتقال حرارة تلقائيًا في ظروف معينة، لكن الاتجاه قد يتغير بتغير التركيب أو الضغط أو الحرارة. لذلك يجب كتابة التفاعل والظروف بدل وصف مادة بأنها «تلقائية» دائمًا.',
'Dissolution or heat transfer may be spontaneous under particular conditions, but direction can change with composition, pressure, or temperature. State the process and conditions rather than labeling a substance always spontaneous.',
'التلقائية لا تعني حدوثًا فوريًا أو سريعًا، ولا تعني أن العملية تعطي شغلًا مفيدًا بالكامل. كما أن بعض العمليات التلقائية تحتاج إلى طاقة تنشيط أو بدء خارجي مؤقت.',
'Spontaneity does not mean instantaneous or fast, nor does it mean the process yields all energy as useful work. Some spontaneous processes require activation energy or a temporary external trigger.',
[('عند T,p ثابتتين','At constant T,p','ΔG < 0','ΔG < 0'),('الصياغة العامة','General statement','ΔS_universe > 0 لعملية لا عكوسة','ΔS_universe > 0 for irreversible process'),('السرعة','Rate','ليست جزءًا من معيار التلقائية','Not part of spontaneity criterion')],
['gibbs-free-energy','entropy','second-law-of-thermodynamics','chemical-equilibrium'],['iupac-gibbs-energy','nasa-thermodynamics'])

# Thermochemistry and heat measurements.
add('heat-capacity','السعة الحرارية','Heat Capacity',['سعة الجسم الحرارية'],['thermal capacity'],
'كمية الحرارة اللازمة لرفع درجة حرارة نظام بمقدار درجة واحدة ضمن شروط محددة، وتختلف باختلاف حالة النظام وطريقة التسخين.',
'The heat required to raise a system temperature by one degree under specified conditions; it depends on system state and the heating constraint.',
'ترمز السعة الحرارية إلى C وتساوي في تعريفها التفاضلي δq/dT على المسار المحدد. في الغازات تختلف السعة عند ضغط ثابت Cp عن السعة عند حجم ثابت Cv لأن التمدد قد يستلزم شغلًا.',
'Heat capacity is denoted C and defined differentially as δq/dT along a specified path. For gases, constant-pressure Cp differs from constant-volume Cv because expansion may require work.',
'عند ثبات الحجم في نظام مغلق لا يبذل الغاز شغل تمدد حدّي، فيرتبط انتقال الحرارة بتغير الطاقة الداخلية. وعند ضغط ثابت يمكن أن يظهر جزء من الطاقة في الشغل، لذلك تكون Cp غالبًا أكبر من Cv للغاز المثالي.',
'At constant volume in a closed system, the gas performs no boundary expansion work, linking heat transfer to internal-energy change. At constant pressure some energy can appear as work, so Cp is generally greater than Cv for an ideal gas.',
'لا توجد قيمة واحدة للسعة الحرارية مستقلة عن الحرارة والطور والتركيب. وقد تتغير C مع درجة الحرارة أو تحدث قفزة عند انتقال طوري؛ لذلك يجب ذكر شرط القياس.',
'Heat capacity is not a single universal value independent of temperature, phase, or composition. C may vary with temperature or change discontinuously at a phase transition, so measurement conditions must be stated.',
[('الرمز','Symbol','C','C'),('الوحدة','Unit','J K⁻¹','J K⁻¹'),('قيم الغاز','Gas capacities','Cp وCv','Cp and Cv'),('الشرط','Constraint','ضغط أو حجم ثابت','Constant pressure or volume')],
['specific-heat-capacity','molar-heat-capacity','calorimetry','enthalpy','internal-energy-thermodynamics'],['iupac-heat-capacity','nist-chemistry-webbook'])

add('specific-heat-capacity','السعة الحرارية النوعية','Specific Heat Capacity',['الحرارة النوعية'],['specific heat'],
'السعة الحرارية مقسومة على كتلة المادة، وتصف كمية الطاقة الحرارية المطلوبة لرفع درجة حرارة وحدة الكتلة بمقدار درجة واحدة ضمن شروط معلومة.',
'Heat capacity divided by the mass of a substance, describing the heat needed to raise a unit mass by one degree under specified conditions.',
'يرمز لها غالبًا c وتساوي C/m، ووحدتها J kg⁻¹ K⁻¹. في نموذج مادة متجانسة وسعة ثابتة تقريبًا تستخدم العلاقة q=mcΔT، مع تحديد أن c تمثل السعة المناسبة للعملية.',
'It is commonly denoted c and equals C/m, with units J kg⁻¹ K⁻¹. For a homogeneous material with approximately constant capacity, q=mcΔT is used, provided c corresponds to the process constraint.',
'إذا سخنت كتلة 0.50 kg بمقدار 10 K وكانت السعة النوعية المفترضة 4000 J kg⁻¹ K⁻¹، يكون مقدار الحرارة المحسوب 20 kJ في التقريب، قبل احتساب أي تغير طور أو فقد حراري.',
'If 0.50 kg is heated by 10 K and its assumed specific heat capacity is 4000 J kg⁻¹ K⁻¹, the estimated heat is 20 kJ, before accounting for phase change or heat loss.',
'تختلف السعة النوعية باختلاف المادة والطور ودرجة الحرارة. كما أن q=mcΔT لا يكفي عند تغير الطور أو تغير c بوضوح؛ عندها يلزم تكامل السعة أو إضافة إنثالبي التحول.',
'Specific heat varies with substance, phase, and temperature. q=mcΔT is insufficient for phase changes or strongly varying c; integrate heat capacity or include transition enthalpy.',
[('الرمز','Symbol','c','c'),('العلاقة','Relation','c = C/m','c = C/m'),('الوحدة','Unit','J kg⁻¹ K⁻¹','J kg⁻¹ K⁻¹'),('تقريب شائع','Common approximation','q = mcΔT','q = mcΔT')],
['heat-capacity','calorimetry','phase-transition-enthalpy'],['iupac-specific-heat','nist-chemistry-webbook'])

add('molar-heat-capacity','السعة الحرارية المولية','Molar Heat Capacity',['السعة الحرارية لكل مول'],['molar thermal capacity per mole'],
'السعة الحرارية مقسومة على كمية المادة بالمول، وتحدد الطاقة اللازمة لتغيير درجة حرارة مول من المادة بمقدار درجة واحدة عند شروط محددة.',
'Heat capacity divided by amount of substance in moles, describing energy required to change the temperature of one mole by one degree under specified conditions.',
'ترمز لها C_m أو C_p,m وC_v,m بحسب شرط الضغط أو الحجم، ووحدتها J mol⁻¹ K⁻¹. يجب التمييز بينها وبين السعة الكلية C والسعة النوعية الكتلية c.',
'It may be denoted C_m, C_p,m, or C_v,m depending on pressure or volume constraint, with units J mol⁻¹ K⁻¹. It differs from total capacity C and mass-specific capacity c.',
'في غاز مثالي، ترتبط الفروق بين Cp,m وCv,m بثابت الغاز R في حالات محددة، بينما تعتمد القيم المطلقة على درجات الحرية ونطاق الحرارة وسلوك الغاز.',
'For an ideal gas, Cp,m and Cv,m differ by R under the applicable model, while absolute values depend on degrees of freedom, temperature range, and gas behavior.',
'لا تخلط السعة المولية بالكتلية عند إدخالها في المعادلة؛ يجب أن تتوافق وحدة كمية المادة مع قيمة السعة. كما قد تتغير السعة المولية مع الحرارة أو تركيب الخليط.',
'Do not mix molar and mass-specific capacity in an equation; the amount unit must match the capacity value. Molar capacity may vary with temperature or mixture composition.',
[('الرمز','Symbol','C_m أو C_p,m','C_m or C_p,m'),('الوحدة','Unit','J mol⁻¹ K⁻¹','J mol⁻¹ K⁻¹'),('أنواع','Types','Cp,m وCv,m','Cp,m and Cv,m'),('التمييز','Distinction','لكل مول لا لكل كيلوجرام','Per mole, not per kilogram')],
['heat-capacity','specific-heat-capacity','ideal-gas','molar-gas-constant'],['iupac-heat-capacity','nist-webbook-guide'])

add('calorimetry','المسعرية وقياس الحرارة','Calorimetry',['القياس الحراري'],['calorimetric measurement'],
'طريقة تجريبية لقياس كمية الحرارة المتبادلة في تغير فيزيائي أو تفاعل كيميائي باستخدام استجابة مسعر معاير أو نموذج حراري معلوم.',
'An experimental method for measuring heat exchanged in a physical change or chemical reaction using a calibrated calorimeter or a known thermal model.',
'تعتمد المسعرية على موازنة الطاقة بين النظام المدروس وأجزاء المسعر والمحيط، مع معايرة ثابت المسعر وتحديد السعة الحرارية وتصحيح الفقد الحراري متى لزم.',
'Calorimetry relies on an energy balance among the studied system, calorimeter parts, and surroundings, with calibration of the calorimeter constant, heat capacity, and correction for heat loss when needed.',
'في مسعر ضغط ثابت مناسب يمكن استخدام تغير حرارة المحلول والمسعر لتقدير حرارة التفاعل. وفي المسعر القنبيلي ذي الحجم الثابت تقاس حرارة الاحتراق المرتبطة بتغير الطاقة الداخلية، ثم قد يلزم تحويلها إلى إنثالبي.',
'In a suitable constant-pressure calorimeter, solution and calorimeter temperature changes estimate reaction heat. A bomb calorimeter operates at constant volume and measures combustion heat related to internal-energy change, which may then be converted to enthalpy.',
'تعتمد الدقة على العزل والمعايرة والتحريك ودرجة الحرارة الابتدائية والنهائية وافتراضات السعة الحرارية. ولا يُفترض أن كل الحرارة المنطلقة وصلت إلى السائل المقاس.',
'Accuracy depends on insulation, calibration, stirring, initial and final temperatures, and heat-capacity assumptions. Not all released heat should be assumed to enter the measured liquid.',
[('المبدأ','Principle','موازنة الحرارة والطاقة','Heat and energy balance'),('القياس','Measured response','ΔT وثابت المسعر','ΔT and calorimeter constant'),('تطبيقات','Applications','تفاعلات واحتراق وتحولات طور','Reactions, combustion, phase changes')],
['bomb-calorimeter','heat-capacity','specific-heat-capacity','reaction-enthalpy','enthalpy-of-combustion'],['iupac-calorimetry','nist-chemistry-webbook'])

add('bomb-calorimeter','المسعر القنبيلي','Bomb Calorimeter',['مسعر الاحتراق ثابت الحجم'],['constant-volume combustion calorimeter'],
'مسعر احتراق يعمل عادةً بحجم ثابت داخل وعاء محكم قوي، ويستخدم لقياس الحرارة الناتجة من احتراق عينة في ظروف مضبوطة.',
'A combustion calorimeter that generally operates at constant volume in a sealed, strong vessel and measures heat released by a sample under controlled conditions.',
'توضع العينة في قنبلة مقاومة للضغط مع كمية مناسبة من الأكسجين، ويُقاس ارتفاع درجة حرارة حمام مائي محيط. بعد معايرة السعة الحرارية الكلية يمكن ربط الاستجابة بالحرارة عند حجم ثابت.',
'A sample is placed in a pressure-resistant bomb with an appropriate amount of oxygen, and the temperature rise of a surrounding water bath is measured. Calibration of total heat capacity relates the response to heat at constant volume.',
'يستخدم المسعر القنبيلي لقياس حرارة احتراق مواد مثل الوقود أو المركبات العضوية. وتؤخذ في الاعتبار تصحيحات السلك والحمض والتغيرات الثانوية وفق طريقة القياس.',
'A bomb calorimeter measures combustion heat for materials such as fuels or organic compounds. Wire, acid, and other side corrections are considered according to the measurement method.',
'القيمة الأولية تتعلق بتغير الطاقة الداخلية عند الحجم الثابت وليست تلقائيًا إنثالبي احتراق. كما تتطلب معايرة وتصحيحات موثقة، ولا تنطبق على أي تفاعل دون شروط تشغيل مناسبة.',
'The primary result relates to internal-energy change at constant volume, not automatically combustion enthalpy. Calibration and documented corrections are required, and the method is not suitable for every reaction.',
[('قيد التشغيل','Operating constraint','حجم ثابت','Constant volume'),('المخرج','Output','حرارة احتراق/ΔU','Combustion heat/ΔU'),('تصحيح','Corrections','سعة المسعر والتفاعلات الجانبية','Calorimeter capacity and side reactions')],
['calorimetry','enthalpy-of-combustion','internal-energy-thermodynamics','reaction-enthalpy'],['iupac-calorimetry','nist-chemistry-webbook'])

add('reaction-enthalpy','إنثالبي التفاعل','Reaction Enthalpy',['تغير الإنثالبي للتفاعل'],['enthalpy change of reaction'],
'تغير إنثالبي النظام المرتبط بحدوث تفاعل كيميائي كما كُتبت معادلته، ويعبر عن الفرق بين إنثالبي النواتج والمتفاعلات وفق معاملات التفاعل.',
'The enthalpy change associated with a chemical reaction as written, expressed as product enthalpy minus reactant enthalpy using reaction stoichiometry.',
'يحسب من Δ_rH=ΣνH_products−ΣνH_reactants، وعند استخدام إنثالبيات التكوين القياسية يحل محل إنثالبي كل مادة تكوينها من عناصرها في حالاتها المرجعية. وتتغير قيمة ΔH إذا عُكست المعادلة أو ضُربت معاملاتُها.',
'It is calculated from Δ_rH=ΣνH_products−ΣνH_reactants. With standard formation enthalpies, each species is represented by formation from its elements in reference states. Reversing or scaling the reaction changes ΔH accordingly.',
'إذا كُتبت المعادلة مضاعفة، تتضاعف قيمة إنثالبي التفاعل؛ وإذا عُكست يتغير sign. تستخدم هذه القاعدة عند تطبيق قانون هس وتجميع خطوات تفاعلية.',
'If a reaction equation is multiplied, its enthalpy change is multiplied; if reversed, the sign changes. This rule is used when applying Hess’s law and combining reaction steps.',
'يجب أن تتطابق الحالات الفيزيائية ودرجة الحرارة والضغط والظروف المرجعية في قيم الجداول. كما لا يساوي إنثالبي التفاعل حرارة التفاعل في كل نظام مفتوح أو مغلق بلا شروط إضافية.',
'Physical phases, temperature, pressure, and reference conditions must match tabulated values. Reaction enthalpy is not automatically identical to heat in every open or closed system without additional conditions.',
[('الرمز','Symbol','Δ_rH','Δ_rH'),('العلاقة','Expression','ΣνH للنواتج − ΣνH للمتفاعلات','ΣνH products − ΣνH reactants'),('الوحدة','Unit','kJ mol⁻¹ للتفاعل كما كتب','kJ mol⁻¹ per reaction as written'),('الاعتماد','Depends on','المعادلة والحالات والحرارة','Equation, phases, temperature')],
['enthalpy','standard-enthalpy-of-formation','hess-law','enthalpy-of-combustion'],['iupac-enthalpy','nist-webbook-guide'])

add('standard-enthalpy-of-formation','إنثالبي التكوين القياسي','Standard Enthalpy of Formation',['حرارة التكوين القياسية'],['standard formation enthalpy'],
'تغير الإنثالبي لتكوين مول واحد من مركب من عناصره في حالات مرجعية محددة عند الضغط ودرجة الحرارة المبينين.',
'The enthalpy change for forming one mole of a compound from its elements in specified reference states at stated pressure and temperature.',
'يرمز له Δ_fH°، ويُكتب للتفاعل الذي ينتج مولًا واحدًا من المركب. تكون قيمة إنثالبي التكوين القياسي للعنصر في حالته المرجعية صفرًا بالاصطلاح عند الحالة المرجعية نفسها، وليس لأن طاقته المطلقة تساوي صفرًا.',
'It is denoted Δ_fH° and refers to a formation reaction producing one mole of the compound. The standard formation enthalpy of an element in its reference state is zero by convention at that reference condition, not because its absolute energy is zero.',
'تستخدم قيم Δ_fH° لحساب إنثالبي التفاعل بجمع قيم النواتج مضروبة في معاملاتها ثم طرح مجموع المتفاعلات. وتوفر NIST WebBook بيانات تكوين لمواد كثيرة مع ضرورة فحص الطور والحرارة.',
'Standard formation enthalpies calculate reaction enthalpy by summing product values times stoichiometric coefficients and subtracting the reactant sum. NIST WebBook provides formation data for many substances; phase and temperature must be checked.',
'لا تقارن قيمة لمادة غازية بقيمة المادة السائلة دون مراعاة الحالة الفيزيائية. كما أن الرمز ° يشير إلى الحالة القياسية وليس إلى درجة حرارة صفر مئوية.',
'Do not compare a gas-phase value with a liquid-phase value without accounting for physical state. The superscript ° denotes a standard state, not a temperature of zero degrees Celsius.',
[('الرمز','Symbol','Δ_fH°','Δ_fH°'),('كمية المادة','Amount','مول واحد من المركب','One mole of compound'),('العناصر المرجعية','Element reference','Δ_fH° = 0 بالاصطلاح','Δ_fH° = 0 by convention'),('وحدة شائعة','Common unit','kJ mol⁻¹','kJ mol⁻¹')],
['reaction-enthalpy','hess-law','enthalpy','standard-state-chemistry'],['nist-chemistry-webbook','nist-webbook-guide'])

add('hess-law','قانون هس','Hess’s Law',['قانون جمع إنثالبي التفاعلات'],['Hess law of constant heat summation'],
'ينص قانون هس على أن تغير الإنثالبي الكلي لتفاعل يعتمد على حالتي البداية والنهاية، ولذلك يساوي مجموع تغيرات الإنثالبي للخطوات التي تقود إلى النتيجة نفسها.',
'Hess’s law states that the overall enthalpy change depends on initial and final states, so it equals the sum of enthalpy changes for steps leading to the same overall reaction.',
'لأن الإنثالبي دالة حالة، يمكن جمع معادلات تفاعلية وسيطة بعد موازنتها للوصول إلى المعادلة المستهدفة. عند عكس خطوة تتغير إشارة ΔH، وعند ضربها بمعامل تتغير قيمة ΔH بالمعامل نفسه.',
'Because enthalpy is a state function, balanced intermediate reactions can be added to obtain a target reaction. Reversing a step reverses the sign of ΔH; multiplying it scales ΔH by the same factor.',
'يمكن استخدام قيم إنثالبي التكوين القياسية أو معادلات احتراق وسيطة لتقدير إنثالبي تفاعل يصعب قياسه مباشرةً. يجب أن تختفي الأنواع الوسيطة عند جمع المعادلات لتبقى المعادلة المطلوبة.',
'Standard formation enthalpies or intermediate combustion reactions can estimate an enthalpy change that is difficult to measure directly. Intermediate species must cancel when equations are added to leave the target reaction.',
'لا يجيز القانون جمع قيم مأخوذة في درجات حرارة أو حالات طور أو مراجع غير متسقة. كما يجب التأكد من أن مجموع المعادلات يعطي التفاعل المستهدف تمامًا.',
'The law does not justify adding values measured at inconsistent temperatures, phases, or reference states. The summed equations must reproduce the target reaction exactly.',
[('الأساس','Basis','الإنثالبي دالة حالة','Enthalpy is a state function'),('عكس المعادلة','Reverse reaction','اعكس إشارة ΔH','Reverse the sign of ΔH'),('ضرب المعادلة','Scale reaction','اضرب ΔH بالعامل نفسه','Scale ΔH by the same factor')],
['state-function','enthalpy','reaction-enthalpy','standard-enthalpy-of-formation','enthalpy-of-combustion'],['iupac-enthalpy','nist-chemistry-webbook'])

add('enthalpy-of-combustion','إنثالبي الاحتراق','Enthalpy of Combustion',['حرارة الاحتراق'],['combustion heat'],
'تغير الإنثالبي المصاحب لاحتراق كمية محددة من مادة في الأكسجين، مع تحديد النواتج والحالات الفيزيائية والشروط المرجعية.',
'The enthalpy change associated with combustion of a specified amount of substance in oxygen, with products, physical states, and reference conditions specified.',
'غالبًا يعبر عن Δ_cH° لكل مول من الوقود وفق معادلة احتراق موزونة ونواتج محددة. تختلف القيمة عند تكوّن ماء سائل عن تكوّن بخار ماء بسبب إنثالبي التبخر.',
'It is often expressed as Δ_cH° per mole of fuel for a balanced combustion equation and specified products. The value differs for liquid versus water-vapor product because of vaporization enthalpy.',
'في احتراق هيدروكربون كامل تكون النواتج المثالية CO₂ وH₂O عند تحديد الأكسجين الكافي. تستخدم NIST WebBook بيانات الاحتراق لبعض المركبات، لكن يلزم التحقق من الحالة المرجعية لكل ناتج.',
'For complete combustion of a hydrocarbon, idealized products are CO₂ and H₂O when sufficient oxygen is specified. NIST WebBook provides combustion data for some compounds, but each product reference state must be checked.',
'الاحتراق غير الكامل قد ينتج CO أو كربونًا أو منتجات أخرى، فلا تستخدم قيمة الاحتراق الكامل له. كما لا تمثل حرارة الاحتراق دائمًا الطاقة المفيدة المستخرجة في جهاز حقيقي.',
'Incomplete combustion may produce CO, carbon, or other products, so complete-combustion values do not apply. Combustion enthalpy is not the useful energy extracted in a real device.',
[('الرمز','Symbol','Δ_cH°','Δ_cH°'),('الأساس','Basis','معادلة احتراق محددة','Specified combustion reaction'),('النواتج','Products','تحدد الحالات الفيزيائية','Physical states specified'),('مصدر البيانات','Data source','NIST Chemistry WebBook','NIST Chemistry WebBook')],
['reaction-enthalpy','standard-enthalpy-of-formation','hess-law','calorimetry'],['nist-chemistry-webbook','nist-webbook-guide'])

add('phase-transition-enthalpy','إنثالبي التحول الطوري','Enthalpy of Phase Transition',['حرارة التحول الطوري'],['latent enthalpy'],
'تغير الإنثالبي المصاحب لتحول مادة من طور إلى آخر عند شروط التحول، مثل الانصهار أو التبخر أو التسامي.',
'The enthalpy change accompanying a substance’s transition from one phase to another under the transition conditions, such as fusion, vaporization, or sublimation.',
'ترتبط قيمة التحول بطبيعة المادة ودرجة الحرارة والضغط. أثناء تحول طور نقي عند ضغط ثابت قد تتغير كمية المادة في الطورين بينما تبقى درجة الحرارة ثابتة تقريبًا عند نقطة التحول.',
'The transition value depends on substance, temperature, and pressure. During a pure-substance phase change at constant pressure, phase amounts can change while temperature remains approximately constant at the transition point.',
'في التبخر يكتسب النظام إنثالبي تبخر، وفي التكاثف تكون إشارة التغير معاكسة عند الشروط نفسها. تستخدم بيانات حرارة التبخر والانصهار في NIST WebBook ضمن توصيف الخواص الحرارية.',
'Vaporization absorbs enthalpy of vaporization, while condensation has the opposite sign under the same conditions. NIST WebBook includes vaporization and fusion data within thermophysical descriptions.',
'لا تستخدم إنثالبي تحول عند درجة حرارة معينة دون فحص اعتمادها على الحرارة. كما لا تساوي الحرارة الكلية لتسخين مادة من طور لآخر إنثالبي التحول وحده؛ قد تلزم سعات حرارية قبل التحول وبعده.',
'Do not use a phase-transition enthalpy at one temperature without checking temperature dependence. Total heating across phases is not just transition enthalpy; heat capacities before and after the transition may also be needed.',
[('أمثلة','Examples','انصهار وتبخر وتسامي','Fusion, vaporization, sublimation'),('الوحدة','Unit','kJ mol⁻¹ أو J g⁻¹','kJ mol⁻¹ or J g⁻¹'),('المتغيرات','Variables','T وp والطور','T, p, and phase')],
['enthalpy','heat-capacity','calorimetry','specific-heat-capacity'],['nist-chemistry-webbook','nist-webbook-guide'])

# Gas laws and real-gas behavior.
add('ideal-gas','الغاز المثالي','Ideal Gas',['نموذج الغاز المثالي'],['perfect gas'],
'نموذج افتراضي لجسيمات غازية تهمل أحجامها الذاتية وتآثراتها فيما عدا التصادمات المرنة، ويصفه القانون pV=nRT.',
'An idealized gas model whose particles have negligible individual volume and no intermolecular interactions except elastic collisions, described by pV=nRT.',
'يفترض النموذج أن الجسيمات تتحرك عشوائيًا وأن التصادمات تحفظ الطاقة الحركية الكلية، وأن حجم الجسيمات وقوى التجاذب لا يؤثران على المقياس المدروس. يتقارب سلوك الغازات الحقيقية معه غالبًا عند ضغط منخفض وكثافة قليلة.',
'The model assumes random particle motion, energy-conserving collisions, and negligible particle volume and attractive forces at the scale considered. Real gases often approach ideal behavior at low pressure and low density.',
'يستخدم نموذج الغاز المثالي لتقدير حجم غاز أو عدد مولاته أو ضغطه من متغيرات الحالة. وهو نموذج مفيد للمقارنة وبناء قوانين الغاز، وليس وصفًا حرفيًا لكل غاز في كل الظروف.',
'The ideal-gas model estimates gas volume, amount, or pressure from state variables. It is useful for comparisons and deriving gas laws, but it is not a literal description of every gas under all conditions.',
'تزداد الانحرافات قرب التكاثف أو عند الضغط العالي ودرجات الحرارة المنخفضة نسبيًا. كما يحتاج الغاز الحقيقي إلى معامل انضغاطية أو معادلة حالة أكثر تفصيلًا.',
'Deviations grow near condensation or at high pressure and relatively low temperature. Real-gas calculations may require a compressibility factor or a more detailed equation of state.',
[('المعادلة','Equation','pV = nRT','pV = nRT'),('الافتراضات','Assumptions','حجم جسيمات مهمل وتآثرات مهملة','Negligible particle volume and interactions'),('الاقتراب','Approach','ضغط منخفض وكثافة قليلة','Low pressure and density')],
['ideal-gas-law','molar-gas-constant','boyles-law','compressibility-factor','real-gas'],['iupac-ideal-gas','nasa-ideal-gas-law'])

add('ideal-gas-law','قانون الغاز المثالي','Ideal Gas Law',['معادلة الحالة للغاز المثالي'],['ideal gas equation of state'],
'معادلة حالة تربط ضغط الغاز المثالي وحجمه وكمية مادته ودرجة حرارته المطلقة: pV=nRT.',
'An equation of state relating ideal-gas pressure, volume, amount of substance, and absolute temperature: pV=nRT.',
'يمثل p الضغط المطلق وV الحجم وn عدد المولات وR ثابت الغاز المولي وT درجة الحرارة بالكلفن. يجب توحيد الوحدات بحيث تتوافق مع وحدة R؛ ولا تستخدم درجات سلسيوس مباشرة في T.',
'p is absolute pressure, V is volume, n is amount in moles, R is the molar gas constant, and T is absolute temperature in kelvin. Units must match the chosen R value; Celsius must not be inserted directly for T.',
'عند ثبات n وT، يتناسب p عكسيًا مع V؛ وعند ثبات n وp يتناسب V طرديًا مع T بالكلفن. تجمع هذه العلاقات في القانون نفسه بدل حفظ قوانين مستقلة دون شروطها.',
'At fixed n and T, p varies inversely with V; at fixed n and p, V varies directly with T in kelvin. These relationships are combined in the same equation rather than used without their constraints.',
'القانون تقريبي للغازات الحقيقية، ويستخدم الضغط المطلق لا الضغط المقاس بالنسبة إلى الجو. يجب عدم خلط L مع m³ أو bar مع Pa دون تحويل متسق.',
'The law is approximate for real gases and uses absolute pressure rather than gauge pressure. Do not mix L with m³ or bar with Pa without consistent conversion.',
[('المعادلة','Equation','pV = nRT','pV = nRT'),('p','Pressure','Pa في النظام الدولي','Pa in SI'),('T','Temperature','K','K'),('R','Molar gas constant','8.314462618… J mol⁻¹ K⁻¹','8.314462618… J mol⁻¹ K⁻¹')],
['ideal-gas','molar-gas-constant','boyles-law','charles-law','gay-lussacs-law','combined-gas-law'],['nasa-ideal-gas-law','nist-codata-gas-constant'])

add('molar-gas-constant','ثابت الغاز المولي','Molar Gas Constant',['الثابت العام للغازات R'],['universal gas constant'],
'ثابت تناسب في معادلة الغاز المثالي، وتربط قيمته بين الطاقة والحرارة وكمية المادة ودرجة الحرارة المطلقة.',
'A proportionality constant in the ideal-gas equation, connecting energy, amount of substance, and absolute temperature.',
'يرمز له R، والقيمة الموصى بها في CODATA 2022 هي 8.314462618… J mol⁻¹ K⁻¹ وهي قيمة دقيقة ضمن النظام الدولي المعاد تعريفه. يجب اختيار قيمة R ووحداتها بما يتسق مع p وV وn وT.',
'It is denoted R; the CODATA 2022 recommended value is 8.314462618… J mol⁻¹ K⁻¹, exact within the redefined SI. The value and units selected must be consistent with p, V, n, and T.',
'عند استخدام p بوحدة Pa وV بوحدة m³، يعطي حاصل pV وحدة الجول. أما عند استخدام L·bar أو L·atm فيلزم استعمال صيغة متوافقة من R أو تحويل الوحدات أولًا.',
'With p in Pa and V in m³, pV has units of joules. If L·bar or L·atm are used, choose a matching R form or convert units first. The constant is universal on a molar basis, while mass-specific gas constants depend on molar mass.',
'لا تخلط ثابت الغاز المولي مع ثابت بولتزمان k أو الثابت النوعي للغاز r_s. كما يجب عدم نسخ قيمة قديمة من مرجع تاريخي إذا كان الغرض استعمال أحدث توصية رقمية.',
'Do not confuse the molar gas constant with Boltzmann’s constant k or a gas-specific constant r_s. Do not carry a historical numerical value into a calculation that requires the current recommended value.',
[('الرمز','Symbol','R','R'),('قيمة CODATA 2022','CODATA 2022 value','8.314462618… J mol⁻¹ K⁻¹','8.314462618… J mol⁻¹ K⁻¹'),('الوحدات','Units','J mol⁻¹ K⁻¹','J mol⁻¹ K⁻¹'),('المعادلة','Equation','pV = nRT','pV = nRT')],
['ideal-gas-law','ideal-gas','molar-heat-capacity','boyles-law'],['nist-codata-gas-constant','iupac-gas-constant'])

add('boyles-law','قانون بويل','Boyle’s Law',['علاقة الضغط والحجم العكسية'],['Boyle law'],
'لغاز بكمية ثابتة ودرجة حرارة ثابتة، يتناسب الضغط عكسيًا مع الحجم في نموذج الغاز المثالي، ويظل حاصل pV ثابتًا.',
'For a fixed amount of gas at constant temperature, pressure varies inversely with volume in the ideal-gas model, so pV remains constant.',
'تكتب العلاقة p₁V₁=p₂V₂ عند ثبات درجة الحرارة وكمية الغاز. الضغط هنا مطلق، ويجب أن تكون وحدات الضغط والحجم متسقة بين الحالة الابتدائية والنهائية.',
'The relation is p₁V₁=p₂V₂ at fixed temperature and amount of gas. Pressure is absolute, and pressure and volume units must be consistent between initial and final states.',
'عند تقليل حجم عينة مثالية إلى النصف مع ثبات T وn، يتضاعف الضغط في النموذج. يفسر ذلك زيادة تصادمات الجزيئات مع الجدران في الحجم الأصغر، وتظهر النسبة نفسها من العلاقة pV=ثابت.',
'If an ideal-gas sample volume is halved at constant T and n, its pressure doubles in the model. This reflects more frequent molecular collisions with the walls in a smaller volume.',
'لا تنطبق العلاقة بدقة عند تغير الحرارة أو كمية الغاز أو عند انحراف الغاز عن المثالية. كما لا يجوز استخدام ضغط مقاس gauge دون تحويله إلى ضغط مطلق.',
'The relation is not exact if temperature or gas amount changes or the gas departs from ideality. Gauge pressure must not be used without converting to absolute pressure.',
[('العلاقة','Relation','p₁V₁ = p₂V₂','p₁V₁ = p₂V₂'),('الثوابت','Held constant','T وn','T and n'),('السلوك','Behavior','p ∝ 1/V','p ∝ 1/V')],
['ideal-gas-law','combined-gas-law','pressure','charles-law'],['nasa-boyle','nasa-ideal-gas-law'])

add('charles-law','قانون شارل','Charles’s Law',['علاقة الحجم ودرجة الحرارة عند ضغط ثابت'],['Charles law'],
'لغاز مثالي بكمية ثابتة وتحت ضغط ثابت، يتناسب حجمه طرديًا مع درجة حرارته المطلقة بالكلفن.',
'For a fixed amount of ideal gas at constant pressure, its volume is directly proportional to its absolute temperature in kelvin.',
'تكتب العلاقة V₁/T₁=V₂/T₂ عند ثبات p وn. تستخدم درجات الحرارة بالكلفن، لأن النسبة لا تكون صحيحة عند استخدام سلسيوس مباشرةً. ويرتبط القانون بخط مستقيم بين V وT المطلقة عند ثبات الضغط وكمية الغاز.',
'The relation is V₁/T₁=V₂/T₂ at fixed p and n. Temperatures must be in kelvin because the ratio is not valid with Celsius values directly.',
'إذا ارتفعت درجة حرارة غاز مثالي من 300 K إلى 450 K عند ضغط ثابت، يتوقع أن يزداد حجمه بنسبة 1.5 وفق النموذج، ما دامت كمية الغاز ثابتة. فالزيادة النسبية في الحجم تساوي الزيادة النسبية في T المطلقة في هذا الشرط.',
'If an ideal gas is heated from 300 K to 450 K at constant pressure, its volume is expected to increase by a factor of 1.5 in the model, provided the amount of gas is fixed.',
'يجب عدم تطبيق العلاقة خلال تغير طور أو تفاعل يغير عدد مولات الغاز دون إضافة موازنة المادة. كما تعتمد دقة العلاقة على اقتراب الغاز من السلوك المثالي.',
'Do not apply the relation across a phase change or reaction that changes gas moles without a material balance. Its accuracy also depends on ideal-gas behavior.',
[('العلاقة','Relation','V₁/T₁ = V₂/T₂','V₁/T₁ = V₂/T₂'),('الثوابت','Held constant','p وn','p and n'),('درجة الحرارة','Temperature','K فقط','K only')],
['ideal-gas-law','combined-gas-law','gay-lussacs-law','molar-gas-constant'],['nasa-charles-gaylussac','nasa-ideal-gas-law'])

add('gay-lussacs-law','قانون غاي-لوساك للضغط','Gay-Lussac’s Pressure Law',['علاقة الضغط ودرجة الحرارة عند حجم ثابت'],['pressure-temperature gas law'],
'لغاز مثالي بكمية ثابتة وحجم ثابت، يتناسب ضغطه المطلق طرديًا مع درجة حرارته بالكلفن.',
'For a fixed amount of ideal gas at constant volume, its absolute pressure is directly proportional to its temperature in kelvin.',
'تكتب العلاقة p₁/T₁=p₂/T₂ عندما يبقى الحجم وكمية الغاز ثابتين. يجب استخدام الضغط المطلق ودرجة الحرارة المطلقة لتجنب نتائج غير فيزيائية، لأن مقياسي الضغط والحرارة الصفريين مرجعيان مختلفان عن الصفر المطلق.',
'The relation is p₁/T₁=p₂/T₂ when volume and amount remain constant. Absolute pressure and absolute temperature are required to avoid nonphysical results.',
'يرتفع ضغط غاز محبوس في وعاء صلب عند تسخينه لأن متوسط طاقة حركة الجزيئات يزداد وتصبح التصادمات مع الجدران أشد أو أكثر تأثيرًا. ويُفهم هذا الاتجاه كعلاقة تناسبية تقريبية ضمن نموذج الغاز المثالي قبل حدوث تغير طور أو تفاعل.',
'The pressure of gas trapped in a rigid vessel rises on heating because average molecular kinetic energy increases and wall collisions become more energetic or influential.',
'لا تنطبق العلاقة على وعاء يتسرب منه الغاز أو يتمدد، ولا تفسر وحدها تغير الضغط إذا حدث تفاعل كيميائي أو تكاثف يغير كمية الطور الغازي. يجب عندها إعادة تحديد n أو الحجم الفعال أو عدد المولات الغازية بعد التفاعل.',
'The relation does not apply to a leaking or expanding vessel and does not alone describe pressure changes if a chemical reaction or condensation changes the gas-phase amount.',
[('العلاقة','Relation','p₁/T₁ = p₂/T₂','p₁/T₁ = p₂/T₂'),('الثوابت','Held constant','V وn','V and n'),('الضغط','Pressure','مطلق','Absolute'),('الحرارة','Temperature','K','K')],
['ideal-gas-law','combined-gas-law','charles-law','boyles-law'],['nasa-charles-gaylussac','nasa-ideal-gas-law'])

add('avogadros-gas-law','قانون أفوجادرو للغازات','Avogadro’s Gas Law',['علاقة الحجم بعدد المولات'],['Avogadro gas law'],
'عند ثبات الضغط ودرجة الحرارة، يتناسب حجم الغاز المثالي طرديًا مع كمية المادة بالمول.',
'At constant pressure and temperature, the volume of an ideal gas is directly proportional to the amount of substance in moles.',
'تكتب العلاقة V₁/n₁=V₂/n₂ عند ثبات p وT. يربط القانون حجم الغاز بعدد الجسيمات عبر عدد أفوجادرو، لكنه لا يحدد حجمًا مولاريًا واحدًا دون تحديد الحرارة والضغط.',
'The relation is V₁/n₁=V₂/n₂ at fixed p and T. The law links gas volume to particle count through Avogadro’s constant, but does not define one molar volume without specified temperature and pressure.',
'عند مضاعفة عدد مولات غاز مثالي مع بقاء p وT ثابتتين، يتضاعف الحجم المتوقع. يستخدم ذلك في الحسابات الستوكيومترية للغازات ضمن شروط متسقة.',
'Doubling the moles of an ideal gas at fixed p and T doubles its expected volume. This is used in gas stoichiometry under consistent conditions.',
'لا تخلط قانون الغاز مع ثابت أفوجادرو؛ القانون علاقة تناسب بين V وn، أما الثابت فيحول بين عدد الجسيمات وكمية المادة. ويلزم الانتباه إلى تغير ظروف الغاز.',
'Do not confuse the gas law with the Avogadro constant: the law relates V and n, while the constant converts particle number to amount of substance. Gas conditions must be tracked.',
[('العلاقة','Relation','V₁/n₁ = V₂/n₂','V₁/n₁ = V₂/n₂'),('الثوابت','Held constant','p وT','p and T'),('كمية المادة','Amount','mol','mol')],
['ideal-gas-law','avogadro-constant','combined-gas-law','molar-gas-constant'],['nasa-ideal-gas-law','nist-si-brochure'])

add('combined-gas-law','القانون العام المشترك للغازات','Combined Gas Law',['القانون المشترك للضغط والحجم والحرارة'],['combined gas relationship'],
'علاقة تجمع تناسبات الضغط والحجم ودرجة الحرارة لكمية ثابتة من الغاز المثالي بين حالتين.',
'A relation combining pressure, volume, and temperature changes for a fixed amount of ideal gas between two states.',
'تكتب p₁V₁/T₁=p₂V₂/T₂ عندما لا تتغير كمية الغاز. وهي ناتجة من pV=nRT بعد اختصار n وR الثابتين، وتتطلب الضغط المطلق ودرجة الحرارة بالكلفن.',
'The relation is p₁V₁/T₁=p₂V₂/T₂ when gas amount is unchanged. It follows from pV=nRT after canceling fixed n and R, and requires absolute pressure and kelvin temperature.',
'يمكن استخدامها لتقدير الحالة النهائية لغاز في أسطوانة عند تغير الحجم والحرارة معًا، إذا لم يحدث تسرب أو تفاعل يغير كمية الغاز ولم يبتعد الغاز كثيرًا عن المثالية.',
'It can estimate a gas final state in a cylinder when volume and temperature change together, provided no leak or reaction changes the amount and the gas remains sufficiently ideal.',
'لا تستخدم إذا تغير n أو حدث تحول طوري أو كان الغاز شديد اللاتمثالية. عندئذ يلزم الرجوع إلى معادلة حالة تناسب النظام أو معالجة تغير كمية المادة.',
'Do not use if n changes, a phase transition occurs, or the gas is strongly nonideal. Use an appropriate equation of state or account for changing gas amount instead.',
[('العلاقة','Relation','p₁V₁/T₁ = p₂V₂/T₂','p₁V₁/T₁ = p₂V₂/T₂'),('ثابت','Held constant','n','n'),('الوحدات','Units','ضغط مطلق وK وحجم متسق','Absolute pressure, K, consistent volume')],
['ideal-gas-law','boyles-law','charles-law','gay-lussacs-law','avogadros-gas-law'],['nasa-ideal-gas-law','nist-si-brochure'])

add('daltons-law-of-partial-pressures','قانون دالتون للضغوط الجزئية','Dalton’s Law of Partial Pressures',['قانون الضغوط الجزئية'],['Dalton law'],
'ينص على أن ضغط خليط من غازات مثالية غير متفاعلة يساوي مجموع الضغوط الجزئية التي يساهم بها كل غاز في الخليط.',
'The total pressure of a mixture of nonreacting ideal gases equals the sum of the partial pressures contributed by each gas.',
'تكتب p_total=Σp_i، ويرتبط ضغط المكون بالكسـر المولي وفق p_i=x_i p_total في النموذج المثالي. يجب أن يكون مجموع الكسور المولية واحدًا إذا شملت كل المكونات.',
'It is written p_total=Σp_i, and each component pressure relates to its mole fraction by p_i=x_i p_total in the ideal model. Mole fractions sum to one when all components are included.',
'في خليط جاف من غازين مثاليين، يمكن حساب مساهمة كل غاز بضرب كسره المولي في الضغط الكلي. وعند جمع بخار ماء فوق سائل، يلزم طرح ضغط بخار الماء عند درجة الحرارة المحددة من الضغط الكلي لاستخراج ضغط الغاز الجاف.',
'For a dry mixture of two ideal gases, each contribution is its mole fraction times total pressure. When gas is collected over liquid water, water-vapor pressure at the stated temperature is subtracted from total pressure to obtain dry-gas pressure.',
'قد تنحرف المخاليط الحقيقية عن قانون دالتون بسبب التآثرات بين الجزيئات. كما لا يجوز اعتبار الضغط الجزئي ضغطًا مستقلاً قابلاً للقياس بالضرورة دون نموذج أو تركيب الخليط.',
'Real mixtures may deviate from Dalton’s law because of intermolecular interactions. Partial pressure is not necessarily an independently measured pressure without a model or mixture composition.',
[('العلاقة','Relation','p_total = Σp_i','p_total = Σp_i'),('ضغط المكون','Component pressure','p_i = x_i p_total','p_i = x_i p_total'),('الافتراض','Assumption','خليط غازات مثالية تقريبًا','Approximately ideal gas mixture')],
['partial-pressure','ideal-gas-law','molar-gas-constant','real-gas'],['iupac-partial-pressure','nasa-ideal-gas-law'])

add('partial-pressure','الضغط الجزئي','Partial Pressure',['ضغط مكون في خليط غازي'],['component pressure'],
'مساهمة أحد مكونات خليط غازي في الضغط الكلي وفق نموذج الغاز المثالي، وتساوي حاصل ضرب كسره المولي في الضغط الكلي.',
'The contribution of one component in a gas mixture to total pressure in the ideal-gas model, equal to its mole fraction times total pressure.',
'يرمز له p_i، وفي الخليط المثالي p_i=x_i p_total. ويُعرّف الكسر المولي x_i=n_i/n_total، لذلك تعتمد القيمة على تركيب الخليط والضغط الكلي.',
'It is denoted p_i, and for an ideal mixture p_i=x_i p_total. The mole fraction is x_i=n_i/n_total, so the value depends on mixture composition and total pressure.',
'إذا كان الكسر المولي للأكسجين 0.21 في هواء جاف مثالي تقريبي عند ضغط كلي 100 kPa، يكون الضغط الجزئي نحو 21 kPa. النسبة هنا تقريبية وتعتمد على تركيب العينة.',
'If oxygen mole fraction is 0.21 in an approximately ideal dry-air sample at total pressure 100 kPa, its partial pressure is about 21 kPa. This fraction is approximate and depends on sample composition.',
'لا تخلط الضغط الجزئي بتركيز الغاز أو بضغط بخاره المشبع. في الغازات الحقيقية تكون الفوغازية أدق من الضغط الجزئي في حسابات الاتزان عند الضغوط أو التآثرات المهمة.',
'Do not confuse partial pressure with gas concentration or saturated vapor pressure. For real gases, fugacity may be more appropriate in equilibrium calculations when pressure or interactions matter.',
[('الرمز','Symbol','p_i','p_i'),('العلاقة المثالية','Ideal relation','p_i = x_i p_total','p_i = x_i p_total'),('الكسر المولي','Mole fraction','x_i = n_i/n_total','x_i = n_i/n_total')],
['daltons-law-of-partial-pressures','ideal-gas-law','molar-gas-constant'],['iupac-partial-pressure','nasa-ideal-gas-law'])

add('real-gas','الغاز الحقيقي','Real Gas',['الغاز غير المثالي'],['nonideal gas'],
'غاز فعلي تظهر فيه أحجام الجسيمات والتآثرات بينها، وقد ينحرف سلوكه عن معادلة الغاز المثالي حسب الضغط والحرارة والتركيب.',
'A real gas in which particle volume and intermolecular interactions matter, producing deviations from the ideal-gas equation depending on pressure, temperature, and composition.',
'عند ضغط منخفض وكثافة قليلة قد يقترب الغاز الحقيقي من المثالية، لكن الانحراف يزيد قرب التكاثف أو عند ارتفاع الضغط. يمكن وصفه بمعامل الانضغاطية أو معادلات حالة مثل فان دير فالس أو نماذج أدق.',
'At low pressure and density, a real gas may approach ideal behavior; deviations increase near condensation or at high pressure. It can be described by compressibility factors or equations of state such as van der Waals and more accurate models.',
'يظهر بخار مادة قرب نقطة تكاثفه انحرافًا واضحًا بسبب التجاذب بين الجزيئات. ويستخدم المهندس بيانات تجريبية أو نموذج حالة مناسبًا لتقدير الكثافة أو الضغط بدقة أكبر.',
'A vapor near its condensation point can show substantial deviation because of intermolecular attractions. Engineers use experimental data or an appropriate equation of state to estimate density or pressure more accurately.',
'لا يوجد حد ضغط عالمي واحد يفصل المثالي عن الحقيقي؛ فالسلوك يعتمد على نوع الغاز ودرجة الحرارة والخواص الحرجة. كما أن نموذج فان دير فالس تقريبي وليس دقيقًا لكل مادة.',
'There is no universal pressure threshold separating ideal from real behavior; it depends on gas identity, temperature, and critical properties. The van der Waals model is approximate, not exact for every substance.',
[('أسباب الانحراف','Sources of deviation','حجم الجزيئات والتآثرات','Molecular volume and interactions'),('مقياس شائع','Common measure','Z','Z'),('نماذج','Models','فان دير فالس ونماذج أخرى','van der Waals and other models')],
['ideal-gas','compressibility-factor','van-der-waals-equation','ideal-gas-law'],['iupac-ideal-gas','iupac-compressibility'])

add('compressibility-factor','معامل الانضغاطية للغاز','Compressibility Factor',['عامل الانحراف عن المثالية'],['gas compressibility factor Z'],
'كمية لابُعدية Z تقارن سلوك الغاز الحقيقي بالغاز المثالي، وتعرف بالعلاقة Z=pV_m/(RT) للغاز المولي.',
'A dimensionless quantity Z comparing real-gas behavior with the ideal-gas model, defined as Z=pV_m/(RT) for molar volume.',
'عندما Z=1 يتفق السلوك مع معادلة الغاز المثالي عند الظروف المدروسة. أما Z<1 فيشير غالبًا إلى سيادة تأثيرات التجاذب ضمن نطاق مناسب، وZ>1 إلى بروز تأثيرات التنافر أو الحجم المستبعَد، لكن التفسير يعتمد على الحالة.',
'When Z=1, behavior matches the ideal-gas equation under the stated conditions. Z<1 often indicates dominance of attractive effects in a suitable region, while Z>1 indicates repulsive or excluded-volume effects, though interpretation is state-dependent.',
'تستخدم مخططات Z مقابل الضغط المختزل ودرجة الحرارة المختزلة لمقارنة غازات مختلفة وفق مبدأ الحالات المتناظرة التقريبي، أو تستخدم بيانات قياس مباشرة لحساب الكثافة المولية.',
'Plots of Z against reduced pressure and reduced temperature compare gases approximately through corresponding-states behavior, while direct measurements can be used to calculate molar density.',
'لا يجعل Z ثابتًا للمادة؛ فهو يتغير مع الحرارة والضغط والتركيب. كما لا يعني Z=1 في نقطة واحدة أن الغاز مثالي في جميع الشروط. ينبغي ذكر درجة الحرارة والضغط والتركيب مع كل قيمة، ويفضل إرفاق مصدر البيانات أو معادلة الحالة المستخدمة.',
'Z is not a constant for a substance; it varies with temperature, pressure, and composition. Z=1 at one state does not make the gas ideal under all conditions.',
[('الرمز','Symbol','Z','Z'),('التعريف','Definition','Z = pV_m/(RT)','Z = pV_m/(RT)'),('الوحدة','Unit','بلا وحدة','Dimensionless'),('المثالي','Ideal limit','Z = 1','Z = 1')],
['real-gas','ideal-gas','van-der-waals-equation','ideal-gas-law'],['iupac-compressibility','nist-chemistry-webbook'])

add('van-der-waals-equation','معادلة فان دير فالس','van der Waals Equation',['معادلة الغاز الحقيقي لفان دير فالس'],['van der Waals equation of state'],
'معادلة حالة تقريبية للغاز الحقيقي تصحح معادلة الغاز المثالي لتأثير التجاذب بين الجزيئات والحجم المحدود للجسيمات.',
'An approximate real-gas equation of state that corrects the ideal-gas equation for intermolecular attraction and finite particle volume.',
'لعدد n من المولات تكتب (p+a n²/V²)(V−nb)=nRT. يمثل a تصحيح التجاذب وb الحجم المستبعَد المرتبط بالجسيمات، وتعتمد وحداتهما على نظام الوحدات المختار.',
'For n moles it is written (p+a n²/V²)(V−nb)=nRT. Parameter a corrects for attraction and b for excluded particle volume; their units depend on the unit system.',
'تستخدم المعادلة لتوضيح كيف يختلف ضغط الغاز الحقيقي عن المثالي عند حجم صغير أو ضغط مرتفع. ويمكنها تمثيل سلوك قريب من النقطة الحرجة بصورة نوعية، مع الحاجة إلى ملاءمة معاملات خاصة بكل غاز.',
'The equation illustrates how real-gas pressure differs from ideal behavior at small volume or high pressure. It can qualitatively represent behavior near a critical point, but requires gas-specific parameters.',
'المعادلة ليست نموذجًا دقيقًا لكل الغازات أو كل درجات الحرارة؛ نماذج أخرى قد تصف الاتزان الطوري والخواص الحجمية بصورة أفضل. يجب ألا تستخدم معاملات a وb دون مصدر للمادة المحددة.',
'The equation is not exact for all gases or temperatures; other models may better describe phase equilibrium and volumetric properties. Parameters a and b must not be used without a source for the specified substance.',
[('الصيغة','Equation','(p+a n²/V²)(V−nb)=nRT','(p+a n²/V²)(V−nb)=nRT'),('a','Attraction parameter','تصحيح التجاذب','Attraction correction'),('b','Co-volume parameter','تصحيح الحجم المستبعَد','Excluded-volume correction')],
['real-gas','compressibility-factor','ideal-gas-law','molar-gas-constant'],['iupac-compressibility','nist-chemistry-webbook'])

add('standard-state-chemistry','الحالة القياسية في الكيمياء','Standard State in Chemistry',['الحالة المرجعية القياسية'],['chemical standard state'],
'حالة مرجعية اصطلاحية لمادة أو مكون تستخدم لتعريف الخواص القياسية والأنشطة، ولا تحدد وحدها درجة حرارة واحدة لجميع القياسات.',
'A conventional reference state for a substance or component used to define standard properties and activities; it does not by itself prescribe one temperature for all measurements.',
'تعتمد الحالة القياسية على نوع المادة والطور والكمية المقاسة، مثل غاز مرجعي عند ضغط قياسي أو مذاب وفق معيار نشاط. يجب إظهار درجة الحرارة بصورة منفصلة لأن الرمز ° لا يعني تلقائيًا 298.15 K.',
'The standard state depends on substance, phase, and measured quantity, such as a gas reference at standard pressure or a solute defined by an activity convention. Temperature must be stated separately because ° does not automatically mean 298.15 K.',
'تكتب قيمة إنثالبي تكوين قياسية مع بيان درجة الحرارة والطور والضغط المرجعي، بينما قد يختار مصدر آخر درجة مختلفة. لا يجوز جمع قيم من شروط مختلفة دون تحويل أو توثيق.',
'A standard formation enthalpy is reported with temperature, phase, and reference pressure, while another source may use a different temperature. Values from different conditions must not be combined without adjustment or documentation.',
'الحالة القياسية ليست بالضرورة الحالة الأكثر استقرارًا للمادة عند كل الظروف، وليست مرادفًا لـSTP. كما يجب عدم افتراض أن جميع قواعد النشاط تستخدم التركيز نفسه أو معيارًا واحدًا لكل الأطوار.',
'The standard state is not necessarily the most stable state under all conditions and is not synonymous with STP. Activity conventions also differ by phase and quantity.',
[('الرمز','Symbol','°','°'),('الوظيفة','Purpose','مرجع تعريف الخواص','Reference for property definitions'),('درجة الحرارة','Temperature','تحدد صراحةً','Must be stated separately'),('تمييز','Distinction','ليست STP','Not STP')],
['standard-pressure-chemistry','standard-temperature-and-pressure','standard-enthalpy-of-formation','gibbs-free-energy'],['iupac-standard-state','nist-webbook-guide'])

add('standard-pressure-chemistry','الضغط القياسي','Standard Pressure',['ضغط الحالة القياسية'],['standard-state pressure'],
'ضغط مرجعي اصطلاحي يستخدم في تعريف حالات قياسية لبعض الخواص الكيميائية؛ القيمة الحديثة الموصى بها في IUPAC هي 10⁵ Pa أي 1 bar.',
'A conventional reference pressure used in defining standard states for chemical properties; the modern IUPAC recommendation is 10⁵ Pa, or 1 bar.',
'يساوي الضغط القياسي 100000 Pa، بينما يساوي الضغط الجوي القياسي 101325 Pa. الفرق صغير نسبيًا لكنه ليس صفرًا؛ لذلك لا يجوز استبدال أحدهما بالآخر في بيانات دقيقة أو حسابات حجم مولاري.',
'Standard pressure is 100000 Pa, whereas the standard atmosphere is 101325 Pa. The difference is relatively small but not zero, so the two must not be substituted in precise data or molar-volume calculations.',
'عند 273.15 K و100 kPa يكون الحجم المولي للغاز المثالي نحو 22.711 L mol⁻¹؛ وعند الضغط الجوي 101.325 kPa في الحرارة نفسها يكون نحو 22.414 L mol⁻¹.',
'At 273.15 K and 100 kPa, ideal-gas molar volume is about 22.711 L mol⁻¹; at 101.325 kPa at the same temperature it is about 22.414 L mol⁻¹.',
'قد تظهر مراجع تاريخية أو صناعية تستخدم 1 atm بوصفه ضغطًا قياسيًا؛ يجب قراءة تعريف المصدر نفسه وتاريخ توصيته بدل تعديل أرقام تاريخية أو افتراض اتفاقية واحدة.',
'Historical or industrial references may use 1 atm as a standard pressure; read the source definition and recommendation date rather than rewriting historical values or assuming one convention.',
[('الرمز','Symbol','p°','p°'),('قيمة IUPAC','IUPAC value','100 kPa = 1 bar','100 kPa = 1 bar'),('الضغط الجوي','Standard atmosphere','101.325 kPa','101.325 kPa'),('الفرق','Difference','1.325 kPa','1.325 kPa')],
['standard-state-chemistry','standard-temperature-and-pressure','standard-molar-volume','ideal-gas-law'],['iupac-standard-pressure','iupac-standard-gas-conditions'])

add('standard-temperature-and-pressure','شروط الحرارة والضغط القياسية للغازات','Standard Temperature and Pressure (STP)',['STP','الظروف القياسية للغاز'],['standard gas conditions'],
'اختصار يستخدم لوصف شروط مرجعية لقياسات الغازات؛ وتوصي IUPAC لظروف الغازات بدرجة 273.15 K وضغط 10⁵ Pa.',
'An abbreviation used for reference gas conditions; IUPAC standard conditions for gases specify 273.15 K and a pressure of 10⁵ Pa.',
'تعني شروط IUPAC للغازات 0 °C و100 kPa (1 bar). كانت بعض المراجع تستخدم 1 atm أي 101.325 kPa؛ لذا يجب تحديد الاصطلاح بدل افتراض أن STP له قيمة واحدة في جميع الكتب والمجالات.',
'IUPAC standard gas conditions mean 0 °C and 100 kPa (1 bar). Some references historically used 1 atm or 101.325 kPa, so the convention must be named rather than assuming STP has one value everywhere.',
'عند استخدام قانون الغاز المثالي يمكن حساب الحجم المولي من Vm=RT/p. عند T=273.15 K وp=100 kPa ينتج نحو 22.711 L mol⁻¹، بينما يختلف الناتج عند استخدام 1 atm.',
'Using the ideal-gas law, molar volume is Vm=RT/p. At T=273.15 K and p=100 kPa it is about 22.711 L mol⁻¹, while using 1 atm gives a different result.',
'لا تخلط STP بالحالة القياسية للأنشطة في الديناميكا الحرارية؛ فالحالة القياسية لا تحدد درجة حرارة بحد ذاتها. كما أن الشروط المرجعية ليست بالضرورة ظروف التشغيل الفعلية للعينة.',
'Do not confuse STP with the thermodynamic standard state for activities; the latter does not prescribe a temperature on its own. Reference conditions are not necessarily the sample’s actual operating conditions.',
[('درجة الحرارة','Temperature','273.15 K','273.15 K'),('ضغط IUPAC','IUPAC pressure','100 kPa = 1 bar','100 kPa = 1 bar'),('البديل التاريخي','Historical alternative','1 atm = 101.325 kPa','1 atm = 101.325 kPa'),('حجم مولاري مثالي','Ideal molar volume','نحو 22.711 L mol⁻¹ عند 1 bar','About 22.711 L mol⁻¹ at 1 bar')],
['standard-pressure-chemistry','standard-state-chemistry','standard-molar-volume','ideal-gas-law'],['iupac-standard-gas-conditions','nist-codata-gas-constant'])

add('standard-molar-volume','الحجم المولي القياسي للغاز','Standard Molar Volume of a Gas',['الحجم المولي عند شروط قياسية'],['molar gas volume at standard conditions'],
'الحجم الذي يشغله مول واحد من الغاز عند درجة حرارة وضغط محددين؛ ولا توجد قيمة واحدة دون ذكر الشروط ونموذج الغاز.',
'The volume occupied by one mole of gas at specified temperature and pressure; there is no single value without stating conditions and the gas model.',
'للغاز المثالي Vm=RT/p. عند 273.15 K و100 kPa يكون نحو 22.711 L mol⁻¹، وعند 273.15 K و101.325 kPa يكون نحو 22.414 L mol⁻¹. تعطي هذه القيم اختلاف الضغط المرجعي بوضوح.',
'For an ideal gas, Vm=RT/p. At 273.15 K and 100 kPa it is about 22.711 L mol⁻¹; at 273.15 K and 101.325 kPa it is about 22.414 L mol⁻¹. These values show the effect of reference pressure.',
'يمكن استخدام الحجم المولي لتحويل كمية الغاز إلى حجم أو العكس في مسائل ستوكيومترية، شريطة أن تكون درجة الحرارة والضغط متسقين وأن يكون تقريب الغاز المثالي مناسبًا.',
'Molar volume converts gas amount to volume or vice versa in stoichiometric calculations, provided temperature and pressure are consistent and the ideal-gas approximation is adequate.',
'لا تستخدم 22.4 L mol⁻¹ دون تحديد أنها تقريب تقليدي قرب 0 °C و1 atm. كما يختلف الحجم للغاز الحقيقي ويعتمد على تركيب المادة وخواصها. وعند اعتماد 1 bar بدل 1 atm تصبح قيمة الغاز المثالي قرب 0 °C نحو 22.711 L mol⁻¹ لا 22.414 L mol⁻¹.',
'Do not use 22.4 L mol⁻¹ without stating that it is a conventional approximation near 0 °C and 1 atm. Real-gas molar volume also depends on substance and conditions.',
[('المعادلة','Equation','V_m = RT/p','V_m = RT/p'),('عند 0 °C و1 bar','At 0 °C and 1 bar','نحو 22.711 L mol⁻¹','About 22.711 L mol⁻¹'),('عند 0 °C و1 atm','At 0 °C and 1 atm','نحو 22.414 L mol⁻¹','About 22.414 L mol⁻¹'),('الاعتماد','Depends on','T وp واللاتمثالية','T, p, and nonideality')],
['standard-temperature-and-pressure','standard-pressure-chemistry','ideal-gas-law','molar-gas-constant'],['nist-codata-gas-constant','iupac-standard-gas-conditions'])

# Validate, checkpoint and append atomically.
def norm(value: str) -> str:
    value = unicodedata.normalize('NFKD', str(value)).casefold()
    value = ''.join(ch for ch in value if not unicodedata.combining(ch))
    value = value.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
    return re.sub(r'[^\w\d]+','',value,flags=re.UNICODE)

def source_record(source_id: str) -> dict:
    title,publisher,url,kind=SOURCES[source_id]
    purpose_ar,purpose_en=PURPOSES[source_id]
    is_iupac=kind=='iupac'
    return {'id':source_id,'title':title,'publisher':publisher,'url':url,
      'usedFor':purpose_ar,'usedForEn':purpose_en,'verifiedAt':DATE,
      'status':'terminology-reference-citation-only' if is_iupac else 'official-reference',
      'reuseNote':IUPAC_REUSE_EN if is_iupac else OFFICIAL_REUSE_EN,
      'reuseNoteAr':IUPAC_REUSE_AR if is_iupac else OFFICIAL_REUSE_AR,
      'license':IUPAC_LICENSE if is_iupac else 'Citation/reference only; no source text or artwork reproduced.'}

def make_record(x: dict) -> dict:
    sources=[source_record(s) for s in x['sources']]
    sids=[s['id'] for s in sources]
    sections=[
      {'title':'التعريف والنطاق','titleEn':'Definition and scope','body':x['definitionAr'],'bodyEn':x['definitionEn'],'sourceIds':sids},
      {'title':'الأساس العلمي والعلاقات','titleEn':'Scientific basis and relationships','body':x['basisAr'],'bodyEn':x['basisEn'],'sourceIds':sids},
      {'title':'مثال أو تطبيق','titleEn':'Example or application','body':x['exampleAr'],'bodyEn':x['exampleEn'],'sourceIds':sids},
      {'title':'القيود والتمييزات المهمة','titleEn':'Limitations and important distinctions','body':x['limitsAr'],'bodyEn':x['limitsEn'],'sourceIds':sids},
    ]
    return {'id':x['id'],'type':'definition','category':'science','title':x['ar'],'titleEn':x['en'],
      'summary':x['summaryAr'],'summaryEn':x['summaryEn'],'description':x['definitionAr'],'descriptionEn':x['definitionEn'],
      'icon':'atom','visual':'definition-concept','imageStatus':'conceptual-no-photograph',
      'imageAlt':f'بطاقة معرفية مفاهيمية لموضوع {x["ar"]}؛ لا تمثل صورة تجربة أو أداة محددة.',
      'imageAltEn':f'Conceptual knowledge card for {x["en"]}; it is not a photograph of a specific experiment or instrument.',
      'imageNote':'مصطلح علمي مجرد؛ لا يحتاج صورة فوتوغرافية لإثبات مفهومه ولا تُنسب إليه صورة غير موثقة.',
      'imageNoteEn':'Abstract scientific term; no photograph is required to establish the concept and no unverified image is attributed to it.',
      'fields':[{'label':a,'labelEn':b,'value':c,'valueEn':d} for a,b,c,d in x['fields']],
      'sections':sections,'tags':[x['ar'],x['en'],*x['aliases'],'كيمياء','فيزياء','علوم','ديناميكا حرارية','قوانين الغازات'],
      'tagsEn':[x['en'],*x['aliasesEn'],'chemistry','physics','science','thermodynamics','gas laws'],
      'sources':sources,'relatedIds':x['related'],'primaryUrl':sources[0]['url'],
      'aliases':x['aliases'],'aliasesEn':x['aliasesEn'],'lastVerified':DATE,'lastReviewedAt':None,
      'contentStatus':'In Review','verificationStatus':'supported-by-official-or-academic-sources',
      'reviewNote':'مسودة تحريرية جديدة؛ يلزم تدقيق متخصص في الكيمياء الفيزيائية ومراجعة لغوية عربية وإنجليزية قبل الاعتماد أو النشر. الاتفاقيات والظروف المرجعية مذكورة داخل السجل، والأمثلة الحسابية توضيحية وليست بيانات تجريبية.',
      'reviewNoteEn':'New editorial draft; physical-chemistry and Arabic-English language review are required before approval or publication. Sign conventions and reference conditions are stated; numerical examples are illustrative, not experimental data.',
      'referencePolicy':'Functivo explanations are independently authored. IUPAC Gold Book entries are linked for terminology verification only. NIST and NASA pages are cited for official values or technical cross-checks; no protected prose or artwork is reproduced.',
      'referencePolicyAr':'شروح Functivo مؤلفة بصورة مستقلة. تُربط مداخل IUPAC Gold Book للتحقق الاصطلاحي فقط، وتُستشهد بمراجع NIST وNASA للقيم الرسمية أو التدقيق الفني؛ ولا يُعاد نشر نصوص أو رسومات محمية.'}

def atomic_write(path:Path,data:bytes):
    path.parent.mkdir(parents=True,exist_ok=True)
    fd,tmp=tempfile.mkstemp(prefix=path.name+'.',dir=str(path.parent))
    try:
      with os.fdopen(fd,'wb') as f: f.write(data); f.flush(); os.fsync(f.fileno())
      os.replace(tmp,path)
    except Exception:
      try: os.unlink(tmp)
      except OSError: pass
      raise

def main():
    raw=DATA_PATH.read_bytes(); payload=json.loads(raw.decode('utf-8')); records=payload.get('records')
    if not isinstance(records,list): raise SystemExit('Invalid records source')
    new=[make_record(x) for x in DATA]
    ids=[r['id'] for r in new]
    if len(ids)!=len(set(ids)): raise SystemExit('Duplicate IDs within batch')
    existing={r['id'] for r in records}; collided=existing.intersection(ids)
    if collided: raise SystemExit('Existing IDs: '+', '.join(sorted(collided)))
    name_map={}
    for r in records:
      for n in [r.get('title'),r.get('titleEn'),*(r.get('aliases') or []),*(r.get('aliasesEn') or [])]:
        if n: name_map.setdefault(norm(n),[]).append(r['id'])
    batch_names={}
    for r in new:
      local=set()
      for n in [r['title'],r['titleEn'],*r['aliases'],*r['aliasesEn']]:
        k=norm(n)
        if not k or k in local: raise SystemExit(f'Empty/duplicate name in {r["id"]}: {n}')
        local.add(k)
        if k in name_map: raise SystemExit(f'Name collision: {n!r} -> {name_map[k]}')
        if k in batch_names: raise SystemExit(f'Batch name collision: {n!r} -> {batch_names[k]}')
        batch_names[k]=r['id']
    valid=existing|set(ids)
    for r in new:
      if not set(r['relatedIds']).issubset(valid): raise SystemExit(f'Dangling relations: {r["id"]} {set(r["relatedIds"])-valid}')
      if len(r['sources'])<2 or len({s['id'] for s in r['sources']})<2: raise SystemExit(f'Insufficient sources: {r["id"]}')
      if any(not s['url'].startswith('https://') for s in r['sources']): raise SystemExit(f'Non-HTTPS source: {r["id"]}')
      if len(r['sections'])!=4 or len(r['fields'])<3: raise SystemExit(f'Incomplete structure: {r["id"]}')
      srcids={s['id'] for s in r['sources']}
      for sec in r['sections']:
        if not sec['sourceIds'] or not set(sec['sourceIds']).issubset(srcids): raise SystemExit(f'Invalid section sources: {r["id"]}')
        if min(len(sec['body']),len(sec['bodyEn']))<135: raise SystemExit(f'Section too short: {r["id"]}/{sec["titleEn"]}')
      if r['contentStatus']!='In Review': raise SystemExit(f'Unexpected status: {r["id"]}')
    if BACKUP.exists() or SNAPSHOT.exists() or MANIFEST_PATH.exists(): raise SystemExit('Checkpoint already exists; refusing overwrite')
    before=len(records); before_defs=sum(r.get('type')=='definition' for r in records); published_before=sum(r.get('contentStatus')=='Published' for r in records)
    atomic_write(BACKUP,raw); backup_hash=hashlib.sha256(raw).hexdigest()
    payload['records'].extend(new); payload['updatedAt']=STAMP
    updated=(json.dumps(payload,ensure_ascii=False,indent=2)+'\n').encode('utf-8')
    atomic_write(DATA_PATH,updated); atomic_write(SNAPSHOT,updated)
    after_published=sum(r.get('contentStatus')=='Published' for r in payload['records'])
    manifest={'batch':BATCH,'verifiedAt':DATE,'generatedAt':STAMP,'baselineRecords':before,'baselineDefinitions':before_defs,
      'addedRecords':len(new),'totalRecords':len(payload['records']),'addedDefinitions':len(new),
      'totalDefinitions':sum(r.get('type')=='definition' for r in payload['records']),'publishedBefore':published_before,
      'publishedAfter':after_published,'newStatuses':{'In Review':len(new)},'newIds':ids,
      'sources':sorted({s['id'] for r in new for s in r['sources']}),'recordDataBackupSha256':backup_hash,
      'recordDataSnapshotSha256':hashlib.sha256(updated).hexdigest(),
      'notes':['No public projection is generated from In Review records.','New abstract concepts intentionally use no photograph.','No external service or production feature was enabled.']}
    atomic_write(MANIFEST_PATH,(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode())
    print(json.dumps({'baselineRecords':before,'addedRecords':len(new),'totalRecords':len(payload['records']),
      'baselineDefinitions':before_defs,'addedDefinitions':len(new),'totalDefinitions':manifest['totalDefinitions'],
      'publishedBefore':published_before,'publishedAfter':after_published,'manifest':str(MANIFEST_PATH)},ensure_ascii=False,indent=2))

if __name__=='__main__': main()
