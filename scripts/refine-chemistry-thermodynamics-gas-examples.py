#!/usr/bin/env python3
"""Replace generic thermodynamics/gas-law prompts with explicit bilingual teaching examples."""
from __future__ import annotations
import hashlib, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'server/private/records-data.json'
MANIFEST = ROOT / 'PHASE-03-CHEMISTRY-THERMODYNAMICS-GASES-MANIFEST.json'
SNAPSHOT = ROOT / 'server/private/snapshots/records-data-after-phase-03-chemistry-thermodynamics-gases-20261217.json'

EXAMPLES = {
 'thermodynamic-system': (
  'في أسطوانة ذات مكبس متحرك يمكن اختيار الغاز وحده نظامًا مغلقًا إذا لم تعبر المادة حدوده؛ تعبر الحرارة أو طاقة الشغل الحد. أما التوربين ذو مدخل ومخرج فيناسبه نموذج نظام مفتوح، ولذلك يتغير ميزان الطاقة المستخدم.',
  'In a piston-cylinder, the gas alone can be treated as a closed system when no matter crosses its boundary; heat or work may still cross. A turbine with inlet and outlet flow is instead modeled as an open system, so the appropriate energy balance changes.'),
 'thermodynamic-surroundings': (
  'عند دراسة ماء داخل كأس موضوع على سطح، يمكن اعتبار الماء هو النظام، بينما الكأس والهواء والسطح المحيط جزءًا من المحيط بحسب حدود النموذج. إذا برد الماء، تُتبع الطاقة المنتقلة إلى الأجزاء المحيطة بدل وصفها بأنها اختفت.',
  'For water in a beaker on a bench, the water may be the system, while the beaker, air, and bench belong to the surroundings under that model. If the water cools, the transferred energy is accounted for in the surroundings rather than treated as having disappeared.'),
 'thermodynamic-boundary': (
  'في تجربة ضغط غاز بمكبس، سطح المكبس المتحرك جزء من حد النظام؛ انتقاله يسمح بحدوث شغل ضغط-حجم. إذا ثُبّت المكبس يصبح الحجم ثابتًا ويختفي شغل التمدد/الانضغاط الحدّي في هذا النموذج، مع بقاء إمكان انتقال الحرارة.',
  'In a gas-compression experiment, the moving piston surface is part of the system boundary; its motion permits pressure-volume work. Locking the piston makes the volume constant and removes boundary expansion/compression work in this model, although heat transfer may still occur.'),
 'thermodynamic-universe': (
  'إذا كان النظام هو الماء داخل وعاء والمحيط هو الوعاء والهواء، فإن تحليل العملية العكوسة أو غير العكوسة يتطلب النظر إلى تغير الإنتروبيا في النظام والمحيط معًا. لا يكفي أن تنخفض إنتروبيا الماء وحده للحكم على القانون الثاني.',
  'If the system is water in a vessel and the surroundings are the vessel and air, assessing reversibility requires considering entropy changes in both. A decrease in the water’s entropy alone is not enough to assess the second law.'),
 'state-function': (
  'يمكن نقل عينة بين الحالة الابتدائية والنهائية عبر تسخين مباشر أو عبر سلسلة خطوات تبريد وتسخين. إذا كانت درجة الحرارة والضغط والتركيب والحالة النهائية نفسها، فإن ΔU وΔH لا يعتمدان على المسار، مع أن الحرارة والشغل المتبادلين قد يختلفان.',
  'A sample can reach the same final state by direct heating or by several cooling and heating steps. If the initial and final thermodynamic states are the same, ΔU and ΔH are path-independent, although the heat and work exchanged along the different paths can differ.'),
 'path-function': (
  'قد يصل غاز إلى الحالة النهائية نفسها بطريقين: تسخين عند حجم ثابت، أو تمدد مع تسخين. لا يلزم أن تكون قيمة q أو w متساوية في الطريقين؛ لذلك تُسجل الحرارة والشغل مع وصف المسار، بخلاف تغير دالة الحالة بين الطرفين.',
  'A gas may reach the same final state by heating at constant volume or by expanding while being heated. The values of q and w need not be equal for the two paths, so heat and work must be reported with the process path, unlike a state-function change.'),
 'thermodynamic-equilibrium': (
  'في وعاء مغلق يحوي سائلًا وبخاره عند درجة حرارة ثابتة، يستمر التبخر والتكاثف على المستوى الجزيئي، لكن المعدلين يتساويان عند الاتزان. ثبات الضغط أو المظهر العياني وحده لا يثبت اتزانًا كيميائيًا وحراريًا وميكانيكيًا كاملًا.',
  'In a closed vessel containing a liquid and its vapor at fixed temperature, evaporation and condensation continue microscopically, but their rates are equal at equilibrium. A steady pressure or macroscopic appearance alone does not establish complete thermal, mechanical, and chemical equilibrium.'),
 'internal-energy-thermodynamics': (
  'إذا دخل إلى نظام 500 J من الحرارة وبُذل عليه 120 J من الشغل، فإن اتفاقية IUPAC تعطي ΔU=q+w=500+120=620 J. الإشارة الموجبة للشغل هنا تعني أن الوسط المحيط بذل الشغل على النظام، لا أن النظام بذله على الوسط.',
  'If 500 J of heat enters a system and 120 J of work is done on it, the IUPAC convention gives ΔU=q+w=500+120=620 J. Positive work here means the surroundings did work on the system, not that the system did work on the surroundings.'),
 'heat-thermodynamics': (
  'عند وضع ملعقة باردة في ماء دافئ تنتقل الطاقة الحرارية تلقائيًا من الماء الأعلى حرارة إلى الملعقة الأبرد حتى يقترب النظامان من الاتزان الحراري. الحرارة هنا انتقال للطاقة بسبب فرق درجة الحرارة، وليست مادة مخزنة داخل الماء.',
  'When a cold spoon is placed in warm water, thermal energy transfers spontaneously from the warmer water to the cooler spoon until they approach thermal equilibrium. Heat is energy in transfer because of a temperature difference, not a substance stored inside the water.'),
 'first-law-of-thermodynamics': (
  'في مثال افتراضي يدخل فيه 2.0 kJ من الحرارة إلى غاز ويؤدي الغاز 0.5 kJ من الشغل على المكبس، يكون w=-0.5 kJ وفق اتفاقية IUPAC، ومن ثم ΔU=2.0-0.5=1.5 kJ. يجب إعلان اتفاقية الإشارة قبل التعويض.',
  'In an illustrative case, 2.0 kJ of heat enters a gas while the gas performs 0.5 kJ of work on a piston. Under the IUPAC convention, w=-0.5 kJ and ΔU=2.0-0.5=1.5 kJ. The sign convention must be stated before substitution.'),
 'pressure-volume-work': (
  'إذا تمدد غاز بمقدار 2.0 L ضد ضغط خارجي ثابت 100 kPa، فإن w=−p_extΔV=−200 kPa·L=−200 J، لأن 1 kPa·L يساوي 1 J. لو انضغط الغاز بالمقدار نفسه تصبح إشارة الشغل موجبة على النظام.',
  'If a gas expands by 2.0 L against a constant external pressure of 100 kPa, w=−p_extΔV=−200 kPa·L=−200 J because 1 kPa·L equals 1 J. Compression by the same volume change gives positive work on the system.'),
 'enthalpy': (
  'في تفاعل يجري في كأس مفتوح عند ضغط ثابت، وإذا كان شغل الضغط-الحجم هو الشغل الوحيد وكانت الشروط مناسبة، فإن الحرارة المتبادلة عند الضغط الثابت تساوي ΔH. لذلك قد تقاس حرارة التفاعل بمسعر كوب قهوة مع مراعاة سعة المسعر وفقد الحرارة.',
  'For a reaction in an open beaker at constant pressure, if pressure-volume work is the only work mode and the required assumptions hold, the heat exchanged at constant pressure equals ΔH. A coffee-cup calorimeter can estimate this heat, with corrections for calorimeter capacity and heat loss.'),
 'entropy': (
  'عند انتشار قطرة صبغة في كأس ماء تزداد الحالات المجهرية المتاحة ويصبح توزيع الصبغة أكثر انتشارًا. هذا مثال نوعي على زيادة الإنتروبيا، لكنه لا يتيح حساب ΔS دون تحديد النظام والحالات والبيانات الحرارية أو نموذج إحصائي مناسب.',
  'When a drop of dye disperses through a glass of water, more microscopic arrangements become accessible and the dye becomes more spread out. This is a qualitative illustration of increasing entropy; calculating ΔS requires defined states and suitable thermodynamic or statistical data.'),
 'second-law-of-thermodynamics': (
  'عند خلط غازين كان كل منهما في حجرة منفصلة داخل وعاء معزول، يحدث الانتشار تلقائيًا بعد فتح الفاصل. تزداد إنتروبيا الكون للعملية غير العكوسة، مع أن طاقة النظام الكلية قد تبقى محفوظة وفق القانون الأول.',
  'When two gases initially separated in an insulated vessel are allowed to mix, diffusion occurs spontaneously. The entropy of the universe increases for this irreversible process, even though the total energy of the system can remain conserved under the first law.'),
 'third-law-of-thermodynamics': (
  'عند حساب إنتروبيا مادة بلورية، يوفر الحد المرجعي للبلورة النقية المثالية عند الاقتراب من 0 K نقطة انطلاق مطلقة ضمن صياغة القانون الثالث. لا يعني ذلك أن بلوغ الصفر المطلق ممكن عمليًا بعدد محدود من العمليات.',
  'When evaluating a crystal’s entropy, the ideal perfect crystal limit as temperature approaches 0 K provides an absolute reference under the third-law formulation. This does not mean absolute zero can be reached in practice through a finite number of operations.'),
 'gibbs-free-energy': (
  'مثال حسابي افتراضي عند T=298 K: إذا كان ΔH=−20 kJ mol⁻¹ وΔS=−50 J mol⁻¹ K⁻¹، نحول ΔS إلى −0.050 kJ mol⁻¹ K⁻¹؛ عندها ΔG=ΔH−TΔS≈−5.1 kJ mol⁻¹، ما يشير إلى التلقائية في الاتجاه المكتوب عند ثبات T وp.',
  'Illustrative calculation at T=298 K: if ΔH=−20 kJ mol⁻¹ and ΔS=−50 J mol⁻¹ K⁻¹, convert ΔS to −0.050 kJ mol⁻¹ K⁻¹. Then ΔG=ΔH−TΔS≈−5.1 kJ mol⁻¹, indicating spontaneity in the written direction at constant T and p.'),
 'thermodynamic-spontaneity': (
  'قد يكون تفاعل ما ذا ΔG سالبًا في الشروط المحددة، فيكون اتجاهه مفضلًا ترموديناميكيًا، لكنه بطيء جدًا بسبب حاجز طاقة التنشيط. لذلك لا تُستخدم إشارة ΔG وحدها لتوقع الزمن أو سرعة حدوث التفاعل.',
  'A reaction may have negative ΔG under specified conditions and thus be thermodynamically favored, yet proceed very slowly because of an activation-energy barrier. The sign of ΔG alone does not predict the reaction time or rate.'),
 'heat-capacity': (
  'إذا كانت سعة جسم حرارية مقاسة 500 J K⁻¹ ضمن مجال حراري معين، فإن إدخال 1000 J يرفع حرارته بنحو 2 K إذا ظلت السعة ثابتة ولم يحدث تغير طور أو فقد حراري. القيمة هنا مثال افتراضي وليست خاصية لمادة محددة.',
  'If an object has a measured heat capacity of 500 J K⁻¹ over a specified temperature range, supplying 1000 J raises its temperature by about 2 K if the capacity remains constant and no phase change or heat loss occurs. This is an illustrative value, not a property assigned to a particular material.'),
 'specific-heat-capacity': (
  'لعينة افتراضية كتلتها 0.50 kg وسعتها الحرارية النوعية 900 J kg⁻¹ K⁻¹، فإن رفع حرارتها 10 K يحتاج تقريبًا q=mcΔT=4500 J، بشرط ثبات c وإهمال تغيرات الطور وفقد الحرارة.',
  'For an illustrative 0.50 kg sample with specific heat capacity 900 J kg⁻¹ K⁻¹, a 10 K temperature rise requires approximately q=mcΔT=4500 J, assuming c is constant and phase changes and heat losses are negligible.'),
 'molar-heat-capacity': (
  'إذا كانت السعة الحرارية المولية لعينة 25 J mol⁻¹ K⁻¹، فإن تسخين 2.0 mol بمقدار 4 K يتطلب 200 J تقريبًا. يجب بيان ما إذا كانت القيمة عند ضغط ثابت Cₚ,m أو حجم ثابت Cᵥ,m لأنهما ليسا قابلين للاستبدال عمومًا.',
  'If a sample has molar heat capacity 25 J mol⁻¹ K⁻¹, heating 2.0 mol by 4 K requires about 200 J. State whether the value is at constant pressure, Cₚ,m, or constant volume, Cᵥ,m; they are not generally interchangeable.'),
 'calorimetry': (
  'في مسعر معزول تقريبًا، إذا فقد المحلول 800 J واكتسبت الأداة 100 J، فيجب أن تذهب الطاقة المتبقية إلى أجزاء أخرى من النظام أو تُفسر بفقد حراري غير محسوب. تستخدم موازنة q_system+q_surroundings≈0 بعد تحديد ما يشمله كل طرف.',
  'In an approximately insulated calorimeter, if the solution loses 800 J and the instrument gains 100 J, the remaining energy must be accounted for by other parts of the system or unmeasured heat loss. Use q_system+q_surroundings≈0 after defining what each term includes.'),
 'bomb-calorimeter': (
  'في مسعر القنبلة يحترق مقدار معلوم من عينة داخل وعاء صلب مغلق، ويُستنتج تغير درجة حرارة المسعر بعد معايرته. لأن الحجم ثابت تقريبًا، ترتبط الحرارة المقاسة بتغير الطاقة الداخلية ΔU، لا مباشرةً بإنثالبي التفاعل دون تحويل مناسب.',
  'In a bomb calorimeter, a measured sample burns in a sealed rigid vessel and the calorimeter temperature change is recorded after calibration. Because the volume is nearly constant, the measured heat relates to ΔU, not directly to reaction enthalpy without an appropriate conversion.'),
 'reaction-enthalpy': (
  'عند كتابة معادلة تفاعل موزونة، تُحسب ΔᵣH وفق معاملات المعادلة: مجموع إنثالبيات تكوين النواتج مطروحًا منه مجموع إنثالبيات تكوين المتفاعلات، مع توحيد الحالة الفيزيائية ودرجة الحرارة والضغط المرجعي.',
  'For a balanced reaction, ΔᵣH is calculated from stoichiometric coefficients: the sum of product formation enthalpies minus that of reactants, using consistent physical states, temperature, and reference pressure.'),
 'standard-enthalpy-of-formation': (
  'لحساب ΔᵣH° لتفاعل، تضرب ΔfH° لكل مادة في معاملها الستوكيومتري ثم تجمع قيم النواتج وتطرح مجموع المتفاعلات. قيمة ΔfH° للعنصر في حالته المرجعية القياسية تساوي صفرًا بالاصطلاح، وليس لأي صورة أو طور للعنصر.',
  'To calculate ΔᵣH° for a reaction, multiply each species’ ΔfH° by its stoichiometric coefficient, sum products, and subtract reactants. An element’s ΔfH° is zero by convention only in its reference standard state, not in every form or phase.'),
 'hess-law': (
  'إذا أمكن الحصول على التفاعل المطلوب بجمع خطوتين، ΔH₁=−100 kJ وΔH₂=+35 kJ، فإن ΔH الكلي يساوي −65 kJ. عند عكس أي خطوة تتغير إشارة ΔH، وعند ضرب معادلتها في عدد تتغير القيمة بالعامل نفسه.',
  'If a target reaction is obtained by adding two steps with ΔH₁=−100 kJ and ΔH₂=+35 kJ, the total is −65 kJ. Reversing a step changes the sign of its ΔH; multiplying its equation by a factor multiplies ΔH by the same factor.'),
 'enthalpy-of-combustion': (
  'عند مقارنة حرارة احتراق وقودين، يجب كتابة معادلة احتراق موزونة وتحديد أن الماء الناتج سائل أو بخار؛ فاختلاف الحالة الفيزيائية يغير إنثالبي التفاعل. لا تقارن القيم قبل توحيد أساس كمية الوقود وشروط المرجع.',
  'When comparing the heats of combustion of two fuels, write a balanced combustion equation and specify whether product water is liquid or vapor; the physical state changes the reaction enthalpy. Do not compare values until the amount basis and reference conditions are consistent.'),
 'phase-transition-enthalpy': (
  'أثناء انصهار مادة نقية عند ضغط ثابت، قد تستمر إضافة الحرارة بينما تبقى درجة الحرارة قريبة من درجة الانصهار؛ تُستهلك الطاقة في تغيير الطور. لذلك لا تستخدم q=mcΔT عبر منطقة التحول وحدها، بل استخدم إنثالبي التحول أو الحرارة الكامنة المناسبة.',
  'During melting of a pure substance at constant pressure, heat may continue to enter while the temperature stays near the melting point; energy is used for the phase change. Do not apply q=mcΔT across the transition itself; use the appropriate transition enthalpy or latent heat.'),
 'ideal-gas': (
  'يقترب نموذج الغاز المثالي من السلوك الفعلي في ظروف يكون فيها تأثير حجم الجسيمات وقوى التجاذب صغيرًا نسبيًا، مثل كثير من الغازات عند ضغط منخفض وحرارة مرتفعة. عند الضغط العالي أو قرب التكاثف قد يصبح النموذج غير كافٍ.',
  'The ideal-gas model approximates real behavior when molecular volume and intermolecular attractions are relatively small, as for many gases at low pressure and high temperature. At high pressure or near condensation, the model may become inadequate.'),
 'ideal-gas-law': (
  'لمول واحد عند 300 K وضغط 100 kPa، يعطي V=nRT/p باستخدام R=8.314462618 J mol⁻¹ K⁻¹ حجمًا يقارب 0.02494 m³ أو 24.94 L. يتطلب الحساب ضغطًا مطلقًا ودرجة حرارة بالكلفن ووحدات متسقة.',
  'For one mole at 300 K and 100 kPa, V=nRT/p using R=8.314462618 J mol⁻¹ K⁻¹ gives about 0.02494 m³, or 24.94 L. The calculation requires absolute pressure, kelvin temperature, and consistent units.'),
 'molar-gas-constant': (
  'في قانون الغاز المثالي pV=nRT، يجب أن تتوافق الوحدات: عند p بوحدة Pa وV بوحدة m³ تكون وحدة R هي J mol⁻¹ K⁻¹. إذا استُخدم L·bar في الطرف الآخر، فيجب تحويل R إلى قيمة ووحدات متوافقة بدل إدخال 8.314 مباشرة.',
  'In pV=nRT, units must be consistent: with p in Pa and V in m³, R is used in J mol⁻¹ K⁻¹. If using L·bar on the left, convert R to a compatible value and unit rather than inserting 8.314 unchanged.'),
 'boyles-law': (
  'إذا شغل غاز 2.0 L عند ضغط 200 kPa ثم تضاعف حجمه إلى 4.0 L مع ثبات درجة الحرارة وكمية الغاز، ينخفض الضغط المثالي إلى 100 kPa وفق p₁V₁=p₂V₂. لا تطبق العلاقة عند تغير الحرارة أو حدوث تسرب.',
  'If a gas occupies 2.0 L at 200 kPa and its volume doubles to 4.0 L while temperature and amount remain constant, its ideal pressure falls to 100 kPa by p₁V₁=p₂V₂. The relation does not apply unchanged if temperature changes or gas escapes.'),
 'charles-law': (
  'عند ضغط وكمية غاز ثابتين، إذا ارتفعت الحرارة المطلقة من 300 K إلى 600 K يتضاعف الحجم المثالي. لا يصح استخدام درجتي 27 °C و54 °C مباشرة في النسبة؛ يجب التحويل إلى 300 K و327 K تقريبًا.',
  'At constant pressure and amount of gas, raising absolute temperature from 300 K to 600 K doubles the ideal volume. Do not use 27 °C and 54 °C directly in the ratio; convert to about 300 K and 327 K.'),
 'gay-lussacs-law': (
  'في وعاء صلب مغلق يحوي كمية غاز ثابتة، إذا ارتفعت الحرارة من 300 K إلى 450 K وكان السلوك مثاليًا، يرتفع الضغط المطلق بنسبة 1.5 وفق p₁/T₁=p₂/T₂. العلاقة لا تستخدم الضغط المقاس بالنسبة إلى الجو دون تحويله إلى ضغط مطلق.',
  'In a rigid sealed vessel containing a fixed amount of gas, raising temperature from 300 K to 450 K increases absolute pressure by a factor of 1.5 for ideal behavior, using p₁/T₁=p₂/T₂. Use absolute pressure, not an unconverted gauge pressure.'),
 'avogadros-gas-law': (
  'في بالونين عند درجة الحرارة والضغط نفسيهما، يتطلب تضاعف كمية الغاز المثالي داخل أحدهما تضاعف الحجم عند ثبات الشروط. المقارنة لا تصح إذا اختلف الضغط أو الحرارة أو كان أحد البالونين يتسرب.',
  'For two ideal-gas samples at the same temperature and pressure, doubling the amount of gas doubles the volume under those fixed conditions. The comparison fails if pressure or temperature differs or one balloon leaks.'),
 'combined-gas-law': (
  'إذا تغير ضغط عينة وحجمها وحرارتها بين حالتين مع ثبات كمية الغاز، تستخدم p₁V₁/T₁=p₂V₂/T₂. مثال ذلك مقارنة غاز في أسطوانة قبل التسخين وبعده؛ يجب قياس الضغط المطلق واستخدام الكلفن والحفاظ على وحدات الحجم.',
  'If a fixed amount of gas changes pressure, volume, and temperature between two states, use p₁V₁/T₁=p₂V₂/T₂. A gas cylinder before and after heating is an example; use absolute pressure, kelvin, and consistent volume units.'),
 'daltons-law-of-partial-pressures': (
  'في خليط مثالي يحوي غازين بضغطين جزئيين 20 و80 kPa، يكون الضغط الكلي 100 kPa وفق p_total=Σp_i. يجب أن تكون الضغوط مقاسة في الحجم ودرجة الحرارة نفسيهما، وأن يكون تقريب الخليط المثالي مقبولًا.',
  'For an ideal mixture with component partial pressures of 20 and 80 kPa, the total pressure is 100 kPa by p_total=Σp_i. The pressures refer to the same volume and temperature, and the ideal-mixture approximation must be suitable.'),
 'partial-pressure': (
  'إذا كان الكسر المولي للأكسجين في خليط جاف مثالي 0.21 والضغط الكلي 100 kPa، فإن p_O2=x_O2p_total=21 kPa. هذه نتيجة نموذجية لخليط مثالي؛ قد تتطلب الأنظمة غير المثالية وصفًا أكثر تفصيلًا.',
  'If oxygen has mole fraction 0.21 in a dry ideal-gas mixture at 100 kPa total pressure, p_O2=x_O2p_total=21 kPa. This is an ideal-mixture result; non-ideal systems may require a more detailed description.'),
 'real-gas': (
  'عند ضغط مرتفع أو قرب نقطة التكاثف قد لا تتبع عينة الغاز pV=nRT بدقة بسبب الحجم الجزيئي والتآثرات. عندها تُقارن البيانات بمعادلة حالة حقيقية مناسبة بدل اعتبار الانحراف خطأ قياس تلقائيًا.',
  'At high pressure or near condensation, a gas sample may not follow pV=nRT closely because of molecular volume and intermolecular interactions. Compare the data with an appropriate real-gas equation of state rather than automatically treating the deviation as measurement error.'),
 'compressibility-factor': (
  'إذا أعطت بيانات عينة قيمة Z=0.92 عند درجة حرارة وضغط محددين، فهي تنحرف عن نموذج الغاز المثالي عند هذه الظروف؛ لا تعني القيمة أن الغاز أكثر قابلية للانضغاط في كل الحالات. يجب تسجيل T وp والتركيب مع Z.',
  'If measured data give Z=0.92 at a specified temperature and pressure, the sample deviates from ideal-gas behavior under those conditions. It does not mean the gas is more compressible in every state. Record T, p, and composition with Z.'),
 'van-der-waals-equation': (
  'عند استخدام معادلة فان دير فالس لمادة نقية، تُختار ثوابتا a وb الخاصان بالغاز وبوحدات متوافقة مع p وV وn وT. يمثل a أثر التجاذب ويمثل b الحجم المستبعَد؛ لا تستخدم ثوابت غاز في معادلة غاز آخر.',
  'When applying the van der Waals equation to a pure substance, use that gas’s own a and b constants with units consistent with p, V, n, and T. Parameter a represents attraction and b excluded volume; constants for one gas must not be reused for another.'),
 'standard-state-chemistry': (
  'عند الإبلاغ عن إنثالبي تكوين قياسي، تحدد الحالة القياسية لكل عنصر ومركب والضغط القياسي ودرجة الحرارة التي أُخذت عندها القيمة. الرمز ° يشير إلى الحالة المرجعية المحددة، لكنه لا يفرض درجة حرارة واحدة لجميع الجداول.',
  'When reporting a standard enthalpy of formation, specify the standard states of each element and compound, the standard pressure, and the temperature at which the value applies. The ° denotes a defined reference state; it does not impose one universal temperature for all tables.'),
 'standard-pressure-chemistry': (
  'في جدول خواص عند الضغط القياسي وفق IUPAC، استخدم 100 kPa (1 bar). إذا نقلت قيمة مأخوذة عند الضغط الجوي 101.325 kPa، فاذكر ذلك صراحةً ولا تستبدل الرقمين عند حسابات دقيقة.',
  'For a property table using the IUPAC standard pressure, use 100 kPa (1 bar). If a value was measured or tabulated at standard atmospheric pressure, 101.325 kPa, state that explicitly and do not interchange the two in precise calculations.'),
 'standard-temperature-and-pressure': (
  'عند وصف حجم غاز وفق شروط IUPAC للغازات، اذكر 273.15 K و100 kPa. إذا كان كتاب أقدم يستخدم 273.15 K و101.325 kPa، اذكر تعريفه لأن الحجم المولي المثالي سيكون مختلفًا.',
  'When stating a gas volume at IUPAC standard gas conditions, specify 273.15 K and 100 kPa. If an older textbook uses 273.15 K and 101.325 kPa, state its definition because the ideal molar volume will differ.'),
 'standard-molar-volume': (
  'من Vm=RT/p وعند 273.15 K، يكون الحجم المولي المثالي نحو 22.711 L mol⁻¹ عند 100 kPa ونحو 22.414 L mol⁻¹ عند 101.325 kPa. اختلاف الرقمين ناتج عن اختلاف الضغط المرجعي، لا عن تناقض في قانون الغاز.',
  'From Vm=RT/p at 273.15 K, the ideal molar volume is about 22.711 L mol⁻¹ at 100 kPa and about 22.414 L mol⁻¹ at 101.325 kPa. The difference comes from the reference pressure, not a contradiction in the gas law.'),
}

def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

payload = json.loads(DATA.read_text(encoding='utf-8'))
manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
records = {r['id']: r for r in payload['records']}
expected = set(manifest['newIds'])
assert set(EXAMPLES) == expected, f'Example map mismatch: missing={sorted(expected-set(EXAMPLES))}, extra={sorted(set(EXAMPLES)-expected)}'
changed = 0
for record_id, (ar, en) in EXAMPLES.items():
    record = records[record_id]
    section = record['sections'][2]
    assert section['title'] == 'مثال أو تطبيق' and section['titleEn'] == 'Example or application'
    assert len(ar) >= 135 and len(en) >= 135
    section['body'] = ar
    section['bodyEn'] = en
    section['exampleKind'] = 'worked-or-contextual-example'
    changed += 1

# Keep the original pre-batch backup immutable; refresh only the after-batch snapshot.
raw = (json.dumps(payload, ensure_ascii=False, indent=2) + '\n').encode('utf-8')
DATA.write_bytes(raw)
SNAPSHOT.write_bytes(raw)
manifest['recordDataSnapshotSha256'] = sha256(raw)
manifest['examplesRefined'] = changed
manifest['notes'] = [
    'No public projection is generated from In Review records.',
    'New abstract concepts intentionally use no photograph.',
    'The example/application section was rewritten with a specific bilingual example for every record; numeric values are explicitly illustrative where used.',
    'No external service or production feature was enabled.'
]
MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'examplesRefined': changed, 'records': len(payload['records']), 'definitions': sum(r.get('type') == 'definition' for r in payload['records']), 'snapshotSha256': manifest['recordDataSnapshotSha256']}, ensure_ascii=False))
