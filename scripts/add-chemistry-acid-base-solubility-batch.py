#!/usr/bin/env python3
"""Add the Phase 03 acid-base, buffer and solubility batch without overwriting existing data."""
from __future__ import annotations

import hashlib
import json
import os
import re
import tempfile
import unicodedata
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / 'server/private/records-data.json'
BACKUP_DIR = ROOT / 'server/private/backups'
SNAPSHOT_DIR = ROOT / 'server/private/snapshots'
DOCS_DIR = ROOT / 'docs'
MANIFEST_PATH = ROOT / 'PHASE-03-CHEMISTRY-ACID-BASE-SOLUBILITY-MANIFEST.json'
DATE = datetime.now(ZoneInfo('Africa/Cairo')).date().isoformat()
STAMP = datetime.now(ZoneInfo('Africa/Cairo')).isoformat(timespec='seconds')
BATCH = 'phase-03-chemistry-acid-base-solubility'
BACKUP = BACKUP_DIR / f'records-data-pre-{BATCH}-20261217.json'
SNAPSHOT = SNAPSHOT_DIR / f'records-data-after-{BATCH}-20261217.json'

IUPAC_LICENSE = 'CC BY-SA 4.0 for individual Gold Book terms; citation/reference only in this record.'
IUPAC_REUSE_EN = ('Functivo wording is independently authored. This IUPAC Gold Book entry is linked as a terminology '
                  'reference only; no definition text, image, diagram, or other protected expression is reproduced or adapted.')
IUPAC_REUSE_AR = ('صياغة Functivo مؤلفة بصورة مستقلة. يُربط مدخل IUPAC Gold Book بوصفه مرجعًا اصطلاحيًا فقط؛ '
                  'ولا يُعاد نشر نص التعريف أو الصور أو الرسوم أو أي تعبير محمي منه.')
OPENSTAX_LICENSE = 'CC BY-NC-SA 4.0; citation/reference only; no reuse, adaptation, commercial reuse, or AI ingestion.'
OPENSTAX_REUSE_EN = ('Functivo wording is independently authored. The cited OpenStax section is identified for bibliographic '
                     'and fact-checking reference only; no OpenStax wording, examples, tables, images, exercises, or other protected '
                     'material are reproduced or adapted. OpenStax Chemistry 2e is licensed CC BY-NC-SA 4.0 and expressly prohibits '
                     'ingestion into AI/LLM services without prior written permission. No such permission or reuse right is claimed.')
OPENSTAX_REUSE_AR = ('صياغة Functivo مستقلة. يشار إلى قسم OpenStax كمصدر مرجعي للتحقق الببليوغرافي والعلمي فقط؛ '
                     'ولا يُنسخ أو يُشتق أي نص أو مثال أو جدول أو صورة أو تمرين أو مادة محمية منه. يخضع OpenStax Chemistry 2e '
                     'لترخيص CC BY-NC-SA 4.0، ويحظر إدخال محتواه إلى خدمات الذكاء الاصطناعي دون إذن كتابي مسبق. لا يدّعي هذا السجل أي إذن أو حق إعادة استخدام.')

SOURCES = {
    'iupac-ka': {
        'title': 'IUPAC Gold Book — acid dissociation constant', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/15441', 'kind': 'iupac'
    },
    'iupac-ph': {
        'title': 'IUPAC Gold Book — pH', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/P04524', 'kind': 'iupac'
    },
    'iupac-conjugate': {
        'title': 'IUPAC Gold Book — conjugate acid–base pair', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/C01266', 'kind': 'iupac'
    },
    'iupac-solubility': {
        'title': 'IUPAC Gold Book — solubility', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/S05740', 'kind': 'iupac'
    },
    'iupac-ksp': {
        'title': 'IUPAC Gold Book — solubility product', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/S05742', 'kind': 'iupac'
    },
    'iupac-saturated': {
        'title': 'IUPAC Gold Book — saturated solution', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/S05471', 'kind': 'iupac'
    },
    'iupac-supersaturated': {
        'title': 'IUPAC Gold Book — supersaturated solution', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/12730', 'kind': 'iupac'
    },
    'iupac-indicator': {
        'title': 'IUPAC Gold Book — acid–base indicator', 'publisher': 'IUPAC',
        'url': 'https://goldbook.iupac.org/terms/view/A00075', 'kind': 'iupac'
    },
    'openstax-14-1': {
        'title': 'OpenStax Chemistry 2e — 14.1 Brønsted-Lowry Acids and Bases', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases', 'kind': 'openstax'
    },
    'openstax-14-2': {
        'title': 'OpenStax Chemistry 2e — 14.2 pH and pOH', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh', 'kind': 'openstax'
    },
    'openstax-14-3': {
        'title': 'OpenStax Chemistry 2e — 14.3 Relative Strengths of Acids and Bases', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases', 'kind': 'openstax'
    },
    'openstax-14-4': {
        'title': 'OpenStax Chemistry 2e — 14.4 Hydrolysis of Salts', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-4-hydrolysis-of-salts', 'kind': 'openstax'
    },
    'openstax-14-5': {
        'title': 'OpenStax Chemistry 2e — 14.5 Polyprotic Acids', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-5-polyprotic-acids', 'kind': 'openstax'
    },
    'openstax-14-6': {
        'title': 'OpenStax Chemistry 2e — 14.6 Buffers', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-6-buffers', 'kind': 'openstax'
    },
    'openstax-14-7': {
        'title': 'OpenStax Chemistry 2e — 14.7 Acid-Base Titrations', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations', 'kind': 'openstax'
    },
    'openstax-15-1': {
        'title': 'OpenStax Chemistry 2e — 15.1 Precipitation and Dissolution', 'publisher': 'OpenStax',
        'url': 'https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution', 'kind': 'openstax'
    },
}

# Each entry is authored independently. Four bilingual sections are composed per record.
# The fact payload is deliberately specific; no numerical equilibrium constants are invented.
DATA = []
def D(id, ar, en, aliases, aliases_en, *content):
    if len(content) == 13:
        (summary_ar, summary_en, definition_ar, definition_en, basis_ar, basis_en,
         example_ar, example_en, limits_ar, limits_en, fields, related, source_keys) = content
    elif len(content) == 11:
        (summary_ar, summary_en, basis_ar, basis_en, example_ar, example_en,
         limits_ar, limits_en, fields, related, source_keys) = content
        definition_ar, definition_en = summary_ar, summary_en
    else:
        raise ValueError(f'{id}: expected 11 or 13 content fields, got {len(content)}')
    DATA.append(dict(id=id, ar=ar, en=en, aliases=aliases, aliases_en=aliases_en,
        summary_ar=summary_ar, summary_en=summary_en,
        definition_ar=definition_ar, definition_en=definition_en,
        basis_ar=basis_ar, basis_en=basis_en, example_ar=example_ar, example_en=example_en,
        limits_ar=limits_ar, limits_en=limits_en, fields=fields, related=related, sources=source_keys))

D('conjugate-acid-base-pair', 'زوج حمض–قاعدة مترافقين', 'Conjugate Acid–Base Pair',
  ['الزوج المترافق','زوج مترافق','الأحماض والقواعد المترافقة'], ['conjugate pair','conjugate acid and base'],
  'نوعان كيميائيان يرتبطان بفقد بروتون واحد أو اكتسابه؛ فالحمض المترافق يختلف عن قاعدته المترافقة ببروتون واحد وبوحدة شحنة موجبة.',
  'Two species related by the loss or gain of one proton; the conjugate acid differs from its conjugate base by one proton and one positive charge.',
  'في مفهوم برونستد، ينتج الحمض المترافق عندما تستقبل القاعدة بروتونًا، بينما تنتج القاعدة المترافقة عندما يمنح الحمض بروتونًا. يجب أن يُحدد الزوج داخل تفاعل فعلي، لا بمجرد تشابه الصيغ.',
  'In the Brønsted concept, protonation of a base produces its conjugate acid, while deprotonation of an acid produces its conjugate base. A pair must be identified within a proton-transfer context, not by superficial formula similarity.',
  'في المعادلة HA + H₂O ⇌ H₃O⁺ + A⁻ يكون HA/A⁻ زوجًا مترافقًا، ويكون H₃O⁺/H₂O الزوج الآخر. ينتقل البروتون بين نوعين، ولا يلزم أن تكون الشحنات المطلقة للزوج متعاكسة.',
  'In HA + H₂O ⇌ H₃O⁺ + A⁻, HA/A⁻ is one conjugate pair and H₃O⁺/H₂O is the other. The proton is transferred between species; the absolute charges of a pair need not be opposite.',
  'تستخدم الأزواج المترافقة في تفسير المحاليل المنظمة وحسابات Ka وKb. ترتبط قوة الحمض وقاعدةُه المترافقة عكسيًا في الوسط نفسه، مع مراعاة درجة الحرارة والمذيب والحالة القياسية.',
  'Conjugate pairs are used in buffer interpretation and Ka/Kb calculations. Acid strength and conjugate-base strength are inversely related in the same medium, subject to temperature, solvent, and standard-state conditions.',
  'لا يعني وصف نوعين بأنهما مترافقان أنهما متساويان في القوة أو التركيز. كما أن تعريف برونستد قائم على انتقال البروتون؛ أما تفاعلات لويس التي لا تتضمن بروتونًا فلا تُصنف بهذه الطريقة.',
  'Calling two species conjugates does not imply equal strength or concentration. The Brønsted relationship is based on proton transfer; Lewis acid–base reactions without proton transfer are not classified by this pair relationship.',
  [('معيار الترابط','Relation criterion','اختلاف بروتون واحد','Differ by one proton'),('المفهوم','Concept','برونستد–لوري','Brønsted–Lowry'),('مثال','Example','HA / A⁻','HA / A⁻')],
  ['acid','base','pH','acid-dissociation-constant','base-ionization-constant','buffer-solution'], ['iupac-conjugate','openstax-14-1'] )

D('amphiprotic-species', 'نوع كيميائي أمفوبروتي', 'Amphiprotic Species',
  ['نوع مانح ومستقبل للبروتون','مادة أمفوبروتية','أمفوبروتي'], ['amphiprotic substance','proton donor and acceptor species'],
  'نوع كيميائي يستطيع منح بروتون أو استقباله بحسب شريكه وظروف التفاعل؛ وهو وصف أضيق من الأمفوتيرية العامة في مفاهيم الحمض والقاعدة.',
  'A chemical species that can donate or accept a proton depending on its reaction partner and conditions; this is narrower than general amphoterism.',
  'تظهر الخاصية الأمفوبروتية في تعريف برونستد–لوري: يعمل النوع حمضًا عندما يمنح H⁺، ويعمل قاعدة عندما يستقبل H⁺. لا يقتصر الحكم على الصيغة، بل يتحدد من معادلة التفاعل.',
  'Amphiprotic behavior follows the Brønsted–Lowry definition: the species acts as an acid when it donates H⁺ and as a base when it accepts H⁺. The role is determined by the reaction equation, not by the formula alone.',
  'يمكن لأيون البيكربونات HCO₃⁻ أن يستقبل بروتونًا ليعطي H₂CO₃، أو يمنح بروتونًا ليعطي CO₃²⁻. وتحدد قيم Ka وKb النسبية السلوك الغالب في محلول محدد.',
  'Bicarbonate, HCO₃⁻, can accept a proton to form H₂CO₃ or donate one to form CO₃²⁻. Relative Ka and Kb values determine its predominant behavior in a specified solution.',
  'تظهر هذه الخاصية في الأنظمة متعددة البروتون وفي التحلل المائي لبعض الأملاح. لا تعني أن النوع يؤدي الدورين في اللحظة نفسها أو أن النسبتين متساويتان.',
  'This behavior appears in polyprotic systems and the hydrolysis of some salts. It does not mean the species performs both roles simultaneously or that the two pathways are equally extensive.',
  'الأمفوبروتي يعني قبول البروتون ومنحه تحديدًا؛ أما الأمفوتيري فقد يُستخدم لنطاق أوسع من التفاعلات، بما فيها سلوك لويس أو التفاعل مع الأحماض والقواعد دون حصره في انتقال بروتون.',
  'Amphiprotic specifically means proton donation and acceptance. Amphoteric can be broader, including Lewis behavior or reactions with acids and bases that are not restricted to proton transfer.',
  [('الخاصية','Property','منح H⁺ واستقباله','Can donate and accept H⁺'),('المفهوم','Concept','برونستد–لوري','Brønsted–Lowry'),('مثال','Example','HCO₃⁻','HCO₃⁻')],
  ['acid','base','conjugate-acid-base-pair','polyprotic-acid','salt-hydrolysis'], ['iupac-conjugate','openstax-14-4'] )

D('monoprotic-acid', 'حمض أحادي البروتون', 'Monoprotic Acid',
  ['حمض أحادي التأين البروتوني','حمض يمنح بروتونًا واحدًا'], ['monobasic acid'],
  'حمض يمكن لجزيء واحد منه أن يمنح بروتونًا واحدًا في تفاعل برونستد المعتاد؛ وعدد ذرات الهيدروجين في الصيغة وحده لا يحدد ذلك.',
  'An acid whose molecule can donate one proton in the relevant Brønsted reaction; the total number of hydrogen atoms in its formula alone does not determine this classification.',
  'يعتمد التصنيف على عدد البروتونات القابلة للتأين أو الانتقال، لا على عدد ذرات H الكلي. لذلك قد يحتوي المركب على عدة ذرات هيدروجين ويبقى أحادي البروتون إذا كان موضع واحد فقط قابلًا للمنح في التفاعل المقصود.',
  'Classification depends on the number of ionizable or transferable protons, not the total number of hydrogen atoms. A molecule may contain several H atoms yet be monoprotic if only one site donates a proton in the specified reaction.',
  'حمض الأسيتيك CH₃COOH أحادي البروتون في تفاعلاته المعتادة مع القواعد؛ إذ ينتقل هيدروجين مجموعة الكربوكسيل، ولا تُعد هيدروجينات مجموعة CH₃ بروتونات حمضية في هذا التصنيف.',
  'Acetic acid, CH₃COOH, is monoprotic in its usual acid–base reactions: the carboxyl hydrogen is transferred, whereas the methyl hydrogens are not counted as acidic protons in this classification.',
  'عدد البروتونات القابلة للمنح لا يحدد قوة الحمض. فقد يكون الحمض أحادي البروتون قويًا أو ضعيفًا، كما أن درجة التأين تعتمد على الوسط والتركيز ودرجة الحرارة.',
  'The number of transferable protons does not determine acid strength. A monoprotic acid may be strong or weak, and its ionization depends on medium, concentration, and temperature.',
  [('البروتونات القابلة للمنح','Ionizable protons','واحد لكل جزيء في التفاعل المحدد','One per molecule in the specified reaction'),('مثال','Example','CH₃COOH','CH₃COOH'),('مقياس القوة','Strength measure','Ka وليس عدد H الكلي','Ka, not total H count')],
  ['acid','acid-dissociation-constant','polyprotic-acid','diprotic-acid','titration-curve'], ['openstax-14-5','openstax-14-3'] )

D('diprotic-acid', 'حمض ثنائي البروتون', 'Diprotic Acid',
  ['حمض ثنائي التأين البروتوني','حمض يمنح بروتونين'], ['dibasic acid'],
  'حمض يمكنه منح بروتونين في مرحلتين متتاليتين، ولكل مرحلة ثابت اتزان تأين خاص بها وظروفها الكيميائية.',
  'An acid capable of donating two protons in successive steps, each with its own acid-ionization equilibrium constant.',
  'يُكتب التأين على مرحلتين: H₂A ⇌ H⁺ + HA⁻ ثم HA⁻ ⇌ H⁺ + A²⁻، مع تمثيل الماء وأيون الهيدرونيوم صراحةً عند صياغة الاتزان في الماء. يرمز عادة إلى الثابتين Ka1 وKa2.',
  'Ionization is represented in two steps: H₂A ⇌ H⁺ + HA⁻, then HA⁻ ⇌ H⁺ + A²⁻. In aqueous equations, water and hydronium should be written explicitly. The constants are commonly denoted Ka1 and Ka2.',
  'حمض الكربونيك مثال لحمض ضعيف ثنائي البروتون، وتنتج المرحلة الأولى البيكربونات ثم تنتج المرحلة الثانية الكربونات. ويجب ألا يُخلط بين المرحلتين أو تُجمع ثوابت التأين دون اشتقاق.',
  'Carbonic acid is a weak diprotic acid: the first step forms bicarbonate and the second forms carbonate. The stages must not be conflated or their constants combined without a thermodynamic derivation.',
  'في كثير من الأحماض يكون Ka1 أكبر من Ka2 لأن نزع البروتون الثاني من نوع سالب الشحنة يكون أقل تفضيلًا، لكن يجب استخدام القيم الخاصة بالنظام بدل افتراض نسبة ثابتة عامة.',
  'For many acids Ka1 exceeds Ka2 because removing a second proton from an already negatively charged species is less favorable; use system-specific values rather than assuming a universal ratio.',
  [('عدد مراحل المنح','Donation steps','اثنتان','Two'),('الثوابت','Constants','Ka1 وKa2','Ka1 and Ka2'),('مثال','Example','H₂CO₃','H₂CO₃')],
  ['polyprotic-acid','acid-dissociation-constant','pKa','amphiprotic-species','acid-base-titration'], ['openstax-14-5','iupac-ka'] )

D('triprotic-acid', 'حمض ثلاثي البروتون', 'Triprotic Acid',
  ['حمض ثلاثي التأين البروتوني','حمض يمنح ثلاثة بروتونات'], ['tribasic acid'],
  'حمض يمكنه منح ثلاثة بروتونات في ثلاث مراحل متتابعة، ويولّد ذلك سلسلة من الأنواع المترافقة وثوابت التأين.',
  'An acid capable of donating three protons in three successive steps, producing a sequence of conjugate species and ionization constants.',
  'يمثل عادةً بالصيغة H₃A، وتتتابع المراحل H₃A/ H₂A⁻ ثم H₂A⁻/HA²⁻ ثم HA²⁻/A³⁻. لكل خطوة ثابت Ka مستقل، ولا يجوز التعامل مع المنح الثلاث كحدث واحد إذا كان الاتزان المرحلي مهمًا.',
  'It is commonly represented as H₃A, with successive pairs H₃A/H₂A⁻, H₂A⁻/HA²⁻, and HA²⁻/A³⁻. Each step has its own Ka; the three donations must not be treated as one event when stepwise equilibria matter.',
  'حمض الفوسفوريك H₃PO₄ مثال معروف، إذ ينتج H₂PO₄⁻ ثم HPO₄²⁻ ثم PO₄³⁻. تختلف وفرة هذه الأنواع مع pH، وهو أساس مهم لفهم الأنظمة الفوسفاتية.',
  'Phosphoric acid, H₃PO₄, is a familiar example, producing H₂PO₄⁻, then HPO₄²⁻, then PO₄³⁻. The abundance of these species varies with pH, which is central to phosphate-system behavior.',
  'الثوابت المتتالية ليست متساوية عادةً، كما أن وجود ثلاث ذرات هيدروجين في الصيغة لا يكفي وحده لإثبات أن كل واحدة قابلة للتأين في الوسط نفسه؛ يجب أن يدعم ذلك تركيب الحمض وبياناته.',
  'Successive constants are generally unequal. Three hydrogen atoms in a formula alone do not prove that all are ionizable in the same medium; the molecular structure and data must support the assignment.',
  [('عدد مراحل المنح','Donation steps','ثلاث','Three'),('الثوابت','Constants','Ka1 وKa2 وKa3','Ka1, Ka2, and Ka3'),('مثال','Example','H₃PO₄','H₃PO₄')],
  ['polyprotic-acid','acid-dissociation-constant','pKa','amphiprotic-species'], ['openstax-14-5','openstax-14-4'] )

D('polyprotic-acid', 'حمض متعدد البروتونات', 'Polyprotic Acid',
  ['حمض متعدد التأين البروتوني','حمض متعدد البروتون'], ['polybasic acid'],
  'حمض يستطيع منح أكثر من بروتون واحد في تفاعلات متتابعة، وتوصف كل مرحلة اتزانًا مستقلًا عند دراستها تفصيليًا.',
  'An acid able to donate more than one proton through successive reactions; each stage is treated as a separate equilibrium when detailed analysis is required.',
  'تتكون سلسلة من الأنواع بعد كل فقد لبروتون، ولكل مرحلة ثابت تأين مثل Ka1 وKa2 وKa3. يصف هذا النموذج الاتزان النوعي وتركيز الأنواع عند قيمة pH محددة، لا عدد ذرات H الإجمالي فقط.',
  'A sequence of species forms as each proton is lost, with a separate constant for each stage, such as Ka1, Ka2, and Ka3. This model describes speciation and equilibrium concentrations at a given pH, not merely the total hydrogen count.',
  'تشمل الأمثلة أحماضًا ثنائية البروتون مثل H₂CO₃ وأحماضًا ثلاثية مثل H₃PO₄. وتكون صورة النوع السائدة مرتبطة بقيم pH مقارنةً بقيم pKa المتعاقبة.',
  'Examples include diprotic H₂CO₃ and triprotic H₃PO₄. The predominant species is related to the solution pH compared with the successive pKa values.',
  'قد تُعامل المراحل منفصلة تقريبًا عندما تكون ثوابت التأين متباعدة بما يكفي؛ أما إذا تداخلت المراحل فيلزم حل اتزان مشترك. لا تُستخدم قاعدة الفصل التقريبية دون اختبار صلاحيتها.',
  'Stages may be approximated independently when their ionization constants are sufficiently separated; overlapping stages require a coupled equilibrium solution. The approximation must be checked rather than assumed.',
  [('عدد البروتونات','Proton count','أكثر من واحد','More than one'),('التمثيل','Representation','سلسلة Ka متتابعة','A sequence of Ka values'),('أمثلة','Examples','H₂CO₃ وH₃PO₄','H₂CO₃ and H₃PO₄')],
  ['acid','monoprotic-acid','diprotic-acid','triprotic-acid','acid-dissociation-constant','pKa'], ['openstax-14-5','iupac-ka'] )

D('polyprotic-base', 'قاعدة متعددة البروتونات', 'Polyprotic Base',
  ['قاعدة متعددة استقبال البروتون','قاعدة تقبل أكثر من بروتون'], ['polybasic base','multiprotic base'],
  'نوع قاعدي يستطيع استقبال أكثر من بروتون عبر مراحل متتابعة، وتكون لكل مرحلة اتزان وثابت استقبال أو تأين قاعدي مناسب.',
  'A basic species able to accept more than one proton through successive steps, with a separate equilibrium and appropriate protonation or base-ionization constant for each stage.',
  'يؤدي استقبال البروتون تدريجيًا إلى أنواع أكثر بروتنة، وقد تختلف شحناتها وخواصها. تُكتب كل خطوة بمعادلة مستقلة ويُحدد الثابت وفق الاصطلاح المستخدم للتفاعل مع الماء أو للانتقال البروتوني.',
  'Stepwise proton acceptance produces progressively protonated species, which may differ in charge and behavior. Each step is written separately, with the constant defined for the chosen water-ionization or proton-transfer convention.',
  'يمكن لأيون الكربونات CO₃²⁻ أن يستقبل بروتونًا ليعطي HCO₃⁻ ثم يستقبل بروتونًا آخر ليعطي H₂CO₃. وتظهر هذه السلسلة في اتزان الكربونات المائي.',
  'Carbonate, CO₃²⁻, can accept one proton to form HCO₃⁻ and another to form H₂CO₃. This sequence appears in aqueous carbonate equilibria.',
  'لا تُعامل كل المواقع القاعدية على أنها متكافئة، ولا تُفترض قيم ثوابت متساوية. كما يجب التمييز بين عدد البروتونات الممكن استقبالها وبين القوة القاعدية في كل مرحلة.',
  'The protonation sites are not necessarily equivalent, and equal constants must not be assumed. The number of protons that can be accepted is distinct from base strength at each step.',
  [('العملية','Process','استقبال بروتونات متتابعة','Successive proton acceptance'),('مثال','Example','CO₃²⁻ → HCO₃⁻ → H₂CO₃','CO₃²⁻ → HCO₃⁻ → H₂CO₃'),('النموذج','Model','اتزان مرحلي','Stepwise equilibria')],
  ['base','amphiprotic-species','conjugate-acid-base-pair','base-ionization-constant','salt-hydrolysis'], ['openstax-14-5','openstax-14-4'] )

D('acid-dissociation-constant', 'ثابت تفكك الحمض (Ka)', 'Acid Dissociation Constant (Ka)',
  ['ثابت تأين الحمض','ثابت الحموضة','كا'], ['acid ionization constant','acidity constant'],
  'ثابت اتزان يصف مدى تفكك حمض في تفاعل محدد، ويستخدم لمقارنة قوة الأحماض في المذيب ودرجة الحرارة والظروف المرجعية نفسها.',
  'An equilibrium constant describing the dissociation of an acid in a specified reaction; it compares acid strengths only under the same solvent, temperature, and reference conditions.',
  'للتفاعل HA + H₂O ⇌ H₃O⁺ + A⁻ يُكتب التعبير الترموديناميكي بدلالة الأنشطة: Ka=a(H₃O⁺)a(A⁻)/a(HA)، وهو ثابت لابُعدي. وعند استعمال تقريب التراكيز يظهر التركيز القياسي صراحةً: Ka≈([H₃O⁺][A⁻])/([HA]c°)، حيث c°=1 mol L⁻¹؛ وهذا تقريب شرطي تتأثر دقته بالقوة الأيونية.',
  'For HA + H₂O ⇌ H₃O⁺ + A⁻, the thermodynamic expression is Ka=a(H₃O⁺)a(A⁻)/a(HA), a dimensionless equilibrium constant. In a concentration approximation the standard concentration is explicit: Ka≈([H₃O⁺][A⁻])/([HA]c°), where c°=1 mol L⁻¹; this is conditional and its accuracy depends on ionic strength.',
  'ارتفاع Ka يعني تفككًا أكبر للحمض في الظروف نفسها، ويقابله pKa أصغر. يمكن استخدام Ka لحل تراكيز الاتزان لحمض ضعيف، مع اختبار أي تقريب مثل إهمال مقدار x مقارنةً بالتركيز الابتدائي.',
  'A larger Ka means greater acid dissociation under the same conditions and corresponds to a smaller pKa. Ka can be used to solve weak-acid equilibria, while approximations such as neglecting x must be tested.',
  'لا تُقارن قيم Ka من مذيبات أو درجات حرارة أو تعريفات شرطية مختلفة مباشرةً. كما أن القيمة العددية تعتمد على طريقة التعبير عن الأنشطة أو تقريب التراكيز والقوة الأيونية.',
  'Ka values from different solvents, temperatures, or conditional conventions are not directly comparable. The numerical expression depends on activity treatment, concentration approximation, and ionic strength.',
  [('الرمز','Symbol','Ka','Ka'),('العلاقة اللوغاريتمية','Logarithmic form','pKa = −log₁₀ Ka','pKa = −log₁₀ Ka'),('التركيز القياسي','Standard concentration','c° = 1 mol L⁻¹','c° = 1 mol L⁻¹'),('التفسير','Interpretation','كلما زاد Ka زادت قوة الحمض نسبيًا','Larger Ka indicates stronger acid')],
  ['acid','conjugate-acid-base-pair','pKa','water-ion-product','buffer-solution','polyprotic-acid'], ['iupac-ka','openstax-14-3'] )

D('base-ionization-constant', 'ثابت تأين القاعدة (Kb)', 'Base Ionization Constant (Kb)',
  ['ثابت تفكك القاعدة','ثابت القاعدية','كب'], ['base dissociation constant','basicity constant'],
  'ثابت اتزان يصف تفاعل قاعدة مع المذيب، وغالبًا الماء، لتكوين حمضها المترافق وأيون الهيدروكسيد في النموذج المائي.',
  'An equilibrium constant describing the reaction of a base with the solvent, commonly water, to form its conjugate acid and hydroxide in the aqueous model.',
  'للقاعدة B: B + H₂O ⇌ BH⁺ + OH⁻، ويُكتب التعبير الترموديناميكي بدلالة الأنشطة: Kb=a(BH⁺)a(OH⁻)/a(B)، وهو لابُعدي. وفي تقريب التراكيز يظهر التركيز القياسي: Kb≈([BH⁺][OH⁻])/([B]c°)، حيث c°=1 mol L⁻¹؛ وهو تقريب شرطي يتأثر بالقوة الأيونية. لا يُدرج الماء السائل النقي عادةً في التعبير.',
  'For base B: B + H₂O ⇌ BH⁺ + OH⁻, the thermodynamic expression is Kb=a(BH⁺)a(OH⁻)/a(B), which is dimensionless. In a concentration approximation the standard concentration is explicit: Kb≈([BH⁺][OH⁻])/([B]c°), where c°=1 mol L⁻¹; this is conditional and depends on ionic strength. Pure liquid water is normally omitted.',
  'تصف Kb مقدار تفاعل القاعدة مع الماء؛ فالقيمة الأكبر تشير إلى قاعدة أقوى نسبيًا في الظروف نفسها. ولزوج مترافق محدد في الماء يرتبط Kb بـKa للحمض المترافق عبر Kw.',
  'Kb describes the extent of base reaction with water; a larger value indicates a relatively stronger base under the same conditions. For a specified conjugate pair in water, Kb is related to Ka of the conjugate acid through Kw.',
  'لا تساوي Kb تركيز OH⁻ مباشرةً، ولا يصح استخدام علاقة Kb=Kw/Ka إلا عندما تكون Ka وKb للزوج المترافق نفسه وفي درجة الحرارة والوسط والحالات القياسية المتسقة.',
  'Kb is not the hydroxide concentration itself. The relation Kb=Kw/Ka applies only to the same conjugate pair under consistent temperature, medium, and standard-state conventions.',
  [('الرمز','Symbol','Kb','Kb'),('المعادلة النموذجية','Model reaction','B + H₂O ⇌ BH⁺ + OH⁻','B + H₂O ⇌ BH⁺ + OH⁻'),('التركيز القياسي','Standard concentration','c° = 1 mol L⁻¹','c° = 1 mol L⁻¹'),('علاقة الزوج المترافق','Conjugate relation','Ka × Kb = Kw','Ka × Kb = Kw')],
  ['base','conjugate-acid-base-pair','pKb','water-ion-product','weak-base','buffer-solution'], ['openstax-14-3','openstax-14-4'] )

D('pKa', 'قيمة pKa', 'pKa',
  ['مقياس قوة الحمض اللوغاريتمي','بي كا'], ['negative logarithm of Ka'],
  'مقدار لوغاريتمي يساوي سالب اللوغاريتم العشري لثابت تفكك الحمض، ويسهّل التعامل مع ثوابت اتزان تمتد على نطاقات واسعة.',
  'A logarithmic quantity equal to the negative base-10 logarithm of an acid dissociation constant, making widely varying equilibrium constants easier to handle.',
  'تعرف العلاقة pKa=−log₁₀(Ka) عندما يكون Ka معرفًا بالصيغة القياسية اللابُعدية. كلما انخفضت pKa زادت قوة الحمض نسبيًا في الوسط نفسه.',
  'The relation is pKa=−log₁₀(Ka) when Ka is defined as a dimensionless standard-state equilibrium constant. A lower pKa indicates a relatively stronger acid in the same medium.',
  'عند pH قريب من pKa لزوج حمض ضعيف وقاعدته المترافقة، تكون نسبتا الشكلين متقاربتين وفق تقريب هندرسون–هاسلبالخ، وتكون قدرة التنظيم غالبًا جيدة عندما يكون التركيزان متقاربتين.',
  'When pH is near the pKa of a weak-acid/conjugate-base pair, the two forms are comparable under the Henderson–Hasselbalch approximation, and buffering is often effective when their concentrations are similar.',
  'لا تقارن pKa بين مذيبات مختلفة دون مرجعية موحدة. كما لا تعني pKa الأصغر أن الحمض أكثر تركيزًا؛ القوة خاصية اتزان منفصلة عن كمية المادة الموجودة.',
  'Do not compare pKa values across different solvents without a consistent reference. A lower pKa does not mean the acid is more concentrated; strength is an equilibrium property, distinct from amount present.',
  [('التعريف','Definition','−log₁₀(Ka)','−log₁₀(Ka)'),('المعنى','Meaning','pKa أصغر ⇐ حمض أقوى نسبيًا','Lower pKa ⇐ relatively stronger acid'),('الاستخدام','Use','المحاليل المنظمة والاتزان الحمضي','Buffers and acid equilibria')],
  ['acid-dissociation-constant','base-ionization-constant','buffer-solution','henderson-hasselbalch-equation','polyprotic-acid'], ['iupac-ka','openstax-14-3'] )

D('pKb', 'قيمة pKb', 'pKb',
  ['مقياس قوة القاعدة اللوغاريتمي','بي كب'], ['negative logarithm of Kb'],
  'مقدار لوغاريتمي يساوي سالب اللوغاريتم العشري لثابت تأين القاعدة، ويستخدم لمقارنة القواعد في شروط متسقة.',
  'A logarithmic quantity equal to the negative base-10 logarithm of a base-ionization constant, used to compare bases under consistent conditions.',
  'تكتب العلاقة pKb=−log₁₀(Kb). في الماء ولزوج مترافق محدد، يرتبط pKa للحمض المترافق وpKb للقاعدة بالعلاقة pKa+pKb=pKw عند ثبات درجة الحرارة والحالات المرجعية.',
  'The relation is pKb=−log₁₀(Kb). In water for a specified conjugate pair, the conjugate acid pKa and base pKb are related by pKa+pKb=pKw at a fixed temperature and consistent standard states.',
  'تُستخدم pKb لتقدير موضع الاتزان وحساب pH لمحاليل القواعد الضعيفة، ويمكن التحويل إلى pOH ثم pH باستخدام pKw الموافق لدرجة الحرارة.',
  'pKb is used to assess equilibrium position and calculate the pH of weak-base solutions, converting through pOH and the pKw applicable at the stated temperature.',
  'لا تستخدم 14 كقيمة ثابتة لـpKw في كل درجات الحرارة. كما يجب عدم خلط pKb للقاعدة بثابت Ka لحمض غير مترافق معها.',
  'Do not use 14 as a universal pKw at all temperatures. Also do not pair a base pKb with a Ka belonging to an unrelated acid.',
  [('التعريف','Definition','−log₁₀(Kb)','−log₁₀(Kb)'),('علاقة الزوج','Conjugate relation','pKa + pKb = pKw','pKa + pKb = pKw'),('الاستخدام','Use','اتزان القواعد الضعيفة','Weak-base equilibria')],
  ['base-ionization-constant','acid-dissociation-constant','water-ion-product','pOH','henderson-hasselbalch-equation'], ['openstax-14-3','openstax-14-2'] )

D('water-ion-product', 'حاصل تأين الماء (Kw)', 'Ion Product of Water (Kw)',
  ['ثابت تأين الماء','ثابت تفكك الماء','ك دبليو'], ['water dissociation constant','ionic product of water'],
  'ثابت اتزان للتأين الذاتي للماء، يربط نشاط أو تركيز أيوني الهيدرونيوم والهيدروكسيد في الوسط المائي وفق درجة الحرارة.',
  'An equilibrium constant for water autoionization, relating hydronium and hydroxide activities or concentrations in aqueous media at a specified temperature.',
  'للتفاعل 2H₂O ⇌ H₃O⁺ + OH⁻ يكتب التعبير المعتاد Kw=a(H₃O⁺)a(OH⁻) مع إهمال نشاط الماء السائل النقي. تستخدم التراكيز بدل الأنشطة تقريبًا في المحاليل المخففة.',
  'For 2H₂O ⇌ H₃O⁺ + OH⁻, the usual expression is Kw=a(H₃O⁺)a(OH⁻), omitting the activity of pure liquid water. Concentrations are approximations in dilute solutions.',
  'في الماء المخفف عند 25 °C تكون Kw تقريبًا 1.0×10⁻¹⁴، وبالتالي pKw≈14.00. وعند هذه الدرجة تكون pH وpOH للماء المتعادل قرابة 7.00 لكل منهما.',
  'In dilute water at 25 °C, Kw is approximately 1.0×10⁻¹⁴ and pKw≈14.00. At that temperature, neutral water has pH and pOH each close to 7.00.',
  'تتغير Kw مع درجة الحرارة، وتتأثر الصياغة الترموديناميكية بالأنشطة. لذلك لا يُستنتج التعادل من pH=7 إلا عند درجة الحرارة المرجعية المناسبة، ولا يُفترض أن Kw ثابت عالميًا.',
  'Kw changes with temperature, and its thermodynamic expression uses activities. Neutrality must not be inferred from pH=7 except under the appropriate reference temperature; Kw is not a universal constant independent of conditions.',
  [('الرمز','Symbol','Kw','Kw'),('العلاقة','Expression','a(H₃O⁺) × a(OH⁻)','a(H₃O⁺) × a(OH⁻)'),('قيمة تقريبية عند 25 °C','Approximate value at 25 °C','1.0×10⁻¹⁴','1.0×10⁻¹⁴')],
  ['pH','pOH','acid-dissociation-constant','base-ionization-constant','neutral-aqueous-solution'], ['openstax-14-2','iupac-ph'] )

D('pOH', 'الرقم الهيدروكسيدي (pOH)', 'pOH',
  ['الأس الهيدروكسيدي','مقياس الهيدروكسيد'], ['hydroxide ion logarithmic measure'],
  'مقدار لوغاريتمي يستخدم لوصف نشاط أيون الهيدروكسيد، ويُحسب عمليًا من تركيزه في المحاليل المخففة وفق الاصطلاح التعليمي.',
  'A logarithmic quantity used to describe hydroxide-ion activity, commonly approximated from concentration in dilute solutions under the usual educational convention.',
  'الصيغة المبسطة pOH=−log₁₀[OH⁻]، أما المعالجة الترموديناميكية فتستخدم نشاط OH⁻ بالنسبة إلى حالته القياسية. وفي الوسط المائي ترتبط pH وpOH بعلاقة pH+pOH=pKw.',
  'The simplified expression is pOH=−log₁₀[OH⁻], while the thermodynamic treatment uses OH⁻ activity relative to its standard state. In aqueous media pH+pOH=pKw.',
  'إذا كانت [OH⁻] تساوي 1.0×10⁻³ mol L⁻¹ في محلول مخفف مثالي تقريبًا، تكون pOH≈3.00. ويحسب pH من pKw الموافق للحرارة، لا من ثابت مفترض دائمًا.',
  'If [OH⁻] is 1.0×10⁻³ mol L⁻¹ in an approximately ideal dilute solution, pOH≈3.00. pH is then obtained using the pKw for the stated temperature, not an assumed universal constant.',
  'لا ينبغي الخلط بين pOH وتركيز OH⁻؛ فاللوغاريتم يحول القيمة إلى مقياس لوغاريتمي. كما أن علاقة 14.00 تخص تقريبًا الماء المخفف عند 25 °C.',
  'pOH is not the hydroxide concentration itself; the logarithm converts it to a logarithmic scale. The 14.00 relation is an approximation for dilute water at 25 °C.',
  [('التعريف التعليمي','Educational definition','−log₁₀[OH⁻]','−log₁₀[OH⁻]'),('العلاقة','Relation','pH + pOH = pKw','pH + pOH = pKw'),('الوحدة','Unit','بلا وحدة','Dimensionless')],
  ['pH','water-ion-product','base-ionization-constant','pKb','neutral-aqueous-solution'], ['openstax-14-2','iupac-ph'] )

D('neutral-aqueous-solution', 'المحلول المائي المتعادل', 'Neutral Aqueous Solution',
  ['محلول متعادل','تعادل حمضي قاعدي'], ['neutral solution'],
  'محلول مائي تتساوى فيه أنشطة أيونات الهيدرونيوم والهيدروكسيد وفق التعريف الترموديناميكي، أو تتساوى تراكيزهما في التقريب المخفف.',
  'An aqueous solution in which hydronium and hydroxide activities are equal thermodynamically, or their concentrations are equal in the dilute-solution approximation.',
  'يرتبط التعادل بتوازن مساهمة الحمض والقاعدة في الماء وليس بغياب الأيونات. قيمة pH المتعادلة تساوي نصف pKw عند الاتزان المائي المناسب، ولذلك تعتمد على درجة الحرارة.',
  'Neutrality means balance between the acid and base contributions of water, not absence of ions. The neutral pH equals one-half of pKw under the relevant aqueous equilibrium and therefore depends on temperature.',
  'عند 25 °C يكون pKw قريبًا من 14، فيكون pH المتعادل قريبًا من 7.00. عند ارتفاع درجة الحرارة تتغير Kw، وقد يصبح pH المتعادل مختلفًا عن 7 رغم بقاء المحلول متعادلًا.',
  'At 25 °C pKw is close to 14, so neutral pH is close to 7.00. As temperature increases Kw changes, and neutral pH can differ from 7 even though the solution remains neutral.',
  'لا تُصنف المحاليل على أنها متعادلة اعتمادًا على رقم ثابت دون معرفة الحرارة والوسط. كما قد تؤثر الأملاح والأنواع الذائبة في pH دون أن تغير معيار تعريف التعادل.',
  'Do not classify a solution as neutral using a fixed pH number without temperature and medium information. Dissolved salts and species may affect pH without changing the criterion for neutrality.',
  [('معيار التعادل','Neutrality criterion','a(H₃O⁺) = a(OH⁻)','a(H₃O⁺) = a(OH⁻)'),('العلاقة','Relation','pHneutral = pKw/2','pHneutral = pKw/2'),('مثال مرجعي','Reference condition','نحو 7 عند 25 °C','About 7 at 25 °C')],
  ['pH','pOH','water-ion-product','acid','base'], ['openstax-14-2','iupac-ph'] )

D('strong-acid', 'الحمض القوي', 'Strong Acid',
  ['أحماض قوية','حمض تام التأين تقريبًا في الماء'], ['strong acids'],
  'حمض يتأين إلى حد كبير جدًا في الماء ضمن شروط محددة، فتكون نسبة صورته المتأينة مرتفعة مقارنةً بالحمض غير المتأين.',
  'An acid that ionizes to a very large extent in water under specified conditions, leaving a high fraction in its ionized form.',
  'تعني القوة مدى تقدم اتزان انتقال البروتون، لا تركيز الحمض. في الماء تُعامل أحماض قوية شائعة على أن تأينها شبه كامل في المسائل التمهيدية، مع مراعاة تأثير التسوية للمذيب.',
  'Strength describes the extent of proton-transfer equilibrium, not acid concentration. Common strong acids in water are treated as nearly completely ionized in introductory problems, subject to the solvent leveling effect.',
  'قد يعطي محلول مخفف من حمض قوي pH أعلى من محلول مركز لحمض ضعيف؛ لذلك يجب الفصل بين قوة الحمض والتركيز والتحليل الكلي للمادة.',
  'A dilute strong-acid solution can have a higher pH than a concentrated weak-acid solution; acid strength, concentration, and total analytical amount must be distinguished.',
  'مصطلح «قوي» يعتمد على المذيب ودرجة الحرارة والظروف. لا تعني القوة أن الحمض خطر بالضرورة أكثر في كل استخدام، ولا يجوز استنتاج قيمة pH دون بيانات كمية كافية.',
  'The term strong is medium- and condition-dependent. It does not by itself rank all hazards, and pH cannot be calculated without sufficient quantitative data.',
  [('معيار القوة','Strength criterion','مدى التأين/انتقال البروتون','Extent of ionization/proton transfer'),('العلاقة','Relation','Ka كبيرة نسبيًا في الوسط نفسه','Relatively large Ka in the same medium'),('ما لا تعنيه','Does not mean','تركيز مرتفع','High concentration')],
  ['acid','acid-dissociation-constant','pKa','weak-acid','acid-base-titration'], ['openstax-14-3','iupac-ka'] )

D('weak-acid', 'الحمض الضعيف', 'Weak Acid',
  ['أحماض ضعيفة','حمض يتأين جزئيًا'], ['weak acids'],
  'حمض لا يتأين بالكامل في الماء؛ فينشأ اتزان بين صورته غير المتأينة وقاعدته المترافقة وأيونات الهيدرونيوم.',
  'An acid that does not ionize completely in water, establishing an equilibrium between its undissociated form, conjugate base, and hydronium ions.',
  'يُدرس عادةً بتفاعل HA + H₂O ⇌ H₃O⁺ + A⁻ ويُستخدم Ka لتحديد نسب الأنواع. قوة الحمض خاصية اتزان، أما التركيز الابتدائي فيحدد كمية المادة المتاحة.',
  'It is commonly represented by HA + H₂O ⇌ H₃O⁺ + A⁻, with Ka used to determine species ratios. Acid strength is an equilibrium property, while initial concentration sets the amount available.',
  'حمض الأسيتيك مثال معروف؛ وتستخدم أحماض ضعيفة مع قواعدها المترافقة في تحضير محاليل منظمة. يجب إجراء حساب الاتزان إذا لم يكن التأين مهملًا أو إذا فشلت التقريبات.',
  'Acetic acid is a familiar example. Weak acids and their conjugate bases are used to prepare buffers. Equilibrium calculations are required when ionization cannot be neglected or approximations fail.',
  'ضعيف لا يعني مخففًا أو غير ضار، ولا يعني أن جميع الجزيئات لا تتفاعل. كما تختلف قيمة Ka بحسب المذيب والحرارة والظروف المرجعية.',
  'Weak does not mean dilute or harmless, nor does it mean no molecules react. Ka depends on solvent, temperature, and reference conditions.',
  [('معيار القوة','Strength criterion','تأين جزئي واتزان','Partial ionization and equilibrium'),('الثابت','Constant','Ka صغيرة نسبيًا','Relatively small Ka'),('مثال','Example','CH₃COOH','CH₃COOH')],
  ['acid','acid-dissociation-constant','pKa','strong-acid','buffer-solution'], ['openstax-14-3','iupac-ka'] )

D('strong-base', 'القاعدة القوية', 'Strong Base',
  ['قواعد قوية','قاعدة تتفاعل كليًا مع الماء'], ['strong bases'],
  'قاعدة تتفاعل أو تتفكك إلى حد كبير جدًا في الوسط المائي المحدد، مولدةً أيونات الهيدروكسيد أو صورة قاعدية قوية بحسب طبيعة المركب.',
  'A base that reacts or dissociates to a very large extent in the specified aqueous medium, producing hydroxide ions or a strongly basic species depending on the compound.',
  'تتضمن الأمثلة هيدروكسيدات فلزات قلوية كثيرة التي تتفكك بدرجة كبيرة في الماء. يجب التمييز بين ذوبان المركب الأيوني وتفككه، وبين تفاعل قاعدة جزيئية مع الماء.',
  'Many alkali-metal hydroxides are examples and dissociate extensively in water. Solubility and dissociation of an ionic solid must be distinguished from reaction of a molecular base with water.',
  'عند توفر بيانات التركيز والتفكك يمكن حساب pOH من [OH⁻] ثم pH باستخدام pKw المناسب. وفي المحاليل المركزة قد تصبح أنشطة الأيونات مهمة بدل تقريب التراكيز.',
  'With sufficient concentration and dissociation data, pOH can be calculated from [OH⁻], then pH using the appropriate pKw. In concentrated solutions, ion activities may matter more than concentration approximations.',
  'قوة القاعدة لا تساوي ذوبانها أو تركيزها. قد تكون مادة قوية قاعديًا لكنها قليلة الذوبان، وقد يحد الترسيب أو النشاط من الحساب البسيط.',
  'Base strength is not the same as solubility or concentration. A substance may be strongly basic yet sparingly soluble, and precipitation or activity effects may limit simple calculations.',
  [('معيار القوة','Strength criterion','مدى التفاعل القاعدي','Extent of base reaction'),('مثال','Example','NaOH في الماء','NaOH in water'),('تمييز لازم','Key distinction','القوة ≠ الذوبانية','Strength ≠ solubility')],
  ['base','base-ionization-constant','pOH','weak-base','neutralization-reaction'], ['openstax-14-3','openstax-14-2'] )

D('weak-base', 'القاعدة الضعيفة', 'Weak Base',
  ['قواعد ضعيفة','قاعدة تتأين جزئيًا في الماء'], ['weak bases'],
  'قاعدة تتفاعل جزئيًا مع الماء أو تستقبل البروتون ضمن اتزان، فتوجد صورتها غير البروتونية وحمضها المترافق معًا.',
  'A base that reacts only partially with water or accepts protons in an equilibrium, so both the unprotonated form and its conjugate acid are present.',
  'للقاعدة B يوصف التفاعل عادةً B + H₂O ⇌ BH⁺ + OH⁻ ويحدد Kb موضع الاتزان. وتربط Kb وKa للزوج المترافق عبر Kw عند اتساق الشروط.',
  'For base B, the reaction is commonly written B + H₂O ⇌ BH⁺ + OH⁻, with Kb describing the equilibrium. Kb and Ka of the conjugate pair are related through Kw under consistent conditions.',
  'الأمونيا NH₃ مثال لقاعدة ضعيفة في الماء؛ إذ يتكون NH₄⁺ وOH⁻ جزئيًا. يستخدم هذا النظام أيضًا في تحضير محلول منظم مع NH₄Cl.',
  'Ammonia, NH₃, is a weak base in water, forming NH₄⁺ and OH⁻ partially. This system is also used to prepare a buffer with NH₄Cl.',
  'ضعف القاعدة لا يعني أنها لا تنتج OH⁻، ولا يعني تركيزًا منخفضًا. يجب استخدام Kb أو بيانات الاتزان بدل افتراض التفكك الكامل.',
  'A weak base still produces OH⁻ and need not be dilute. Use Kb or equilibrium data rather than assuming complete dissociation.',
  [('الثابت','Constant','Kb','Kb'),('المعادلة','Reaction','B + H₂O ⇌ BH⁺ + OH⁻','B + H₂O ⇌ BH⁺ + OH⁻'),('مثال','Example','NH₃','NH₃')],
  ['base','base-ionization-constant','pKb','strong-base','buffer-solution'], ['openstax-14-3','openstax-14-6'] )

D('buffer-solution', 'المحلول المنظّم (Buffer)', 'Buffer Solution',
  ['محلول عازل','محلول منظم للأس الهيدروجيني','البافر'], ['buffer','buffered solution'],
  'محلول يحتوي كميات معتبرة من زوج حمض ضعيف وقاعدته المترافقة أو قاعدة ضعيفة وحمضها المترافق، فيقاوم تغير pH عند إضافة كميات صغيرة من حمض أو قاعدة.',
  'A solution containing appreciable amounts of a weak acid and its conjugate base, or a weak base and its conjugate acid, that resists pH change when small amounts of acid or base are added.',
  'يستهلك أحد مكوني الزوج المضاف الحمضي أو القاعدي، فيتحول إلى الصورة المترافقة الأضعف. لذلك يتغير تركيب المحلول لكن يتغير pH بدرجة أقل من محلول غير منظم مماثل.',
  'One member of the pair consumes the added acid or base and is converted to the weaker conjugate form. Composition changes, but pH changes less than in a comparable unbuffered solution.',
  'مزيج CH₃COOH/CH₃COO⁻ مثال لمنظم حمضي، ومزيج NH₃/NH₄⁺ مثال لمنظم قاعدي. ويُختار الزوج عادةً بحيث تكون pKa أو pKb ملائمة لمجال pH المطلوب.',
  'CH₃COOH/CH₃COO⁻ is an acidic buffer example, while NH₃/NH₄⁺ is a basic buffer. The pair is selected so its pKa or pKb is suitable for the target pH range.',
  'لا يحافظ المنظم على pH ثابتًا تمامًا ولا يمتلك سعة غير محدودة. تنفد فعاليته عندما تُستهلك كمية كبيرة من أحد مكوني الزوج أو تتجاوز الإضافة قدرة المحلول.',
  'A buffer does not keep pH perfectly constant and has finite capacity. Its effectiveness is exhausted when much of one pair component is consumed or the addition exceeds its capacity.',
  [('التركيب','Composition','زوج مترافق ضعيف','Weak conjugate pair'),('الوظيفة','Function','مقاومة تغير pH','Resist pH change'),('أمثلة','Examples','CH₃COOH/CH₃COO⁻؛ NH₃/NH₄⁺','CH₃COOH/CH₃COO⁻; NH₃/NH₄⁺')],
  ['acid','base','conjugate-acid-base-pair','buffer-capacity','buffer-range','henderson-hasselbalch-equation','pH'], ['openstax-14-6','iupac-conjugate'] )

D('buffer-capacity', 'سعة المحلول المنظّم', 'Buffer Capacity',
  ['القدرة التنظيمية للمحلول','سعة التنظيم الحمضي القاعدي'], ['buffering capacity'],
  'مقياس لقدرة حجم معين من المحلول المنظم على مقاومة تغير pH عند إضافة حمض أو قاعدة، ويرتبط بكمية مكونات الزوج المنظم وتركيبه.',
  'A measure of the ability of a given volume of buffer to resist pH change upon acid or base addition, related to the amount and ratio of its buffer components.',
  'يمكن التعبير عنها تفاضليًا بكمية الحمض أو القاعدة القوية اللازمة لإحداث تغير محدد في pH لكل وحدة حجم ولكل وحدة تغير في pH، وفق تعريف ووحدات القياس المعتمدة.',
  'It may be expressed differentially as the amount of strong acid or base required per unit volume and per unit pH change, according to the adopted definition and measurement units.',
  'تزداد السعة عادةً عند زيادة التركيز الكلي لمكونات الزوج مع الحفاظ على نسبة مناسبة، وتكون غالبًا أعلى قرب pH≈pKa للمنظم الحمضي عندما تتقارب كميتا الشكلين.',
  'Capacity generally increases as the total buffer-component concentration increases at a suitable ratio, and is often greatest near pH≈pKa for an acidic buffer when both forms are comparable.',
  'السعة ليست هي مجال التنظيم؛ الأول يقيس كمية الإضافة الممكن تحملها، والثاني يصف المجال الذي يبقى فيه التنظيم فعالًا نسبيًا. تتأثر السعة بالحجم والحرارة والوسط.',
  'Capacity is not the same as buffer range: capacity concerns the amount of addition tolerated, while range describes where buffering remains relatively effective. Volume, temperature, and medium matter.',
  [('العوامل','Factors','التركيز الكلي ونسبة مكونات الزوج','Total concentration and component ratio'),('موضع مفضل تقريبي','Approximate favorable region','pH قريب من pKa','pH near pKa'),('حد جوهري','Key limit','سعة محدودة','Finite capacity')],
  ['buffer-solution','buffer-range','pKa','henderson-hasselbalch-equation'], ['openstax-14-6','openstax-14-7'] )

D('buffer-range', 'مجال عمل المحلول المنظّم', 'Buffer Range',
  ['مدى التنظيم','مجال التنظيم الحمضي القاعدي'], ['effective buffer range','buffering range'],
  'نطاق قيم pH الذي يستطيع فيه زوج منظم معين مقاومة تغيرات pH بدرجة مفيدة، ويعتمد على الزوج ونسبة مكوناته ومعيار الأداء.',
  'The pH interval over which a given buffer pair provides useful resistance to pH change; it depends on the pair, component ratio, and performance criterion.',
  'يستخدم تقريبًا تعليميًا شائعًا المجال pKa±1 للزوج الحمضي، لأنه يقابل نسبًا ليست شديدة الاختلال بين الحمض وقاعدته المترافقة. هذا تقدير عملي وليس حدًا ترموديناميكيًا حادًا.',
  'A common educational rule of thumb is pKa±1 for an acidic buffer, corresponding to ratios that are not extremely unbalanced. This is a practical estimate, not a sharp thermodynamic boundary.',
  'عند اختيار منظم لمجال pH مستهدف، يُفضل زوج ذو pKa قريب من pH المطلوب، ثم تُختبر السعة والتركيز والتوافق مع بقية مكونات النظام.',
  'To select a buffer for a target pH, choose a pair whose pKa is near the target, then assess capacity, concentration, and compatibility with other system components.',
  'قد يتغير المجال الفعال باختلاف تركيز المنظم ودرجة الحرارة والقوة الأيونية والتعريف العملي المقبول لتغير pH. لا تجعل ±1 قاعدة مطلقة لكل التطبيقات.',
  'The effective range can vary with buffer concentration, temperature, ionic strength, and the tolerated pH change. Do not treat ±1 as an absolute rule for every application.',
  [('قاعدة تقريبية','Rule of thumb','pKa ± 1','pKa ± 1'),('معيار الاختيار','Selection criterion','قرب pKa من pH المطلوب','pKa near the target pH'),('الطبيعة','Nature','مجال عملي وليس حدًا مطلقًا','Practical range, not an absolute boundary')],
  ['buffer-solution','buffer-capacity','pKa','henderson-hasselbalch-equation'], ['openstax-14-6','openstax-14-3'] )

D('henderson-hasselbalch-equation', 'معادلة هندرسون–هاسلبالخ', 'Henderson–Hasselbalch Equation',
  ['معادلة حساب pH للمنظم'], ['Henderson Hasselbalch formula'],
  'صيغة مشتقة من اتزان تفكك حمض ضعيف، تستخدم لتقدير pH لمحلول يحتوي الحمض وقاعدته المترافقة أو لتفسير نسبهما.',
  'A form derived from a weak-acid dissociation equilibrium, used to estimate buffer pH from the acid and conjugate-base ratio.',
  'للزوج HA/A⁻ تكتب pH≈pKa+log₁₀([A⁻]/[HA]) في التقريب المعتمد على التراكيز. الصياغة الترموديناميكية تستخدم نسبة الأنشطة، ويجب المحافظة على إشارة النسبة الصحيحة.',
  'For HA/A⁻, the common concentration form is pH≈pKa+log₁₀([A⁻]/[HA]). The thermodynamic form uses the activity ratio, and the ratio order must be kept consistent with the sign.',
  'إذا تساوى تركيز الشكل القاعدي والشكل الحمضي، يكون الحد اللوغاريتمي صفرًا تقريبًا في نموذج التراكيز، فيكون pH≈pKa. يفسر ذلك اختيار منظم حول قيمة pKa.',
  'When the conjugate-base and acid concentrations are equal, the logarithmic term is approximately zero in the concentration model, so pH≈pKa. This explains buffer selection near pKa.',
  'تكون المعادلة تقريبية عند محاليل غير مثالية أو قرب نفاد أحد المكونين أو عند تفاعل إضافي كبير. ينبغي إجراء ميزان المادة أولًا بعد إضافة الحمض/القاعدة قبل إدخال النسب.',
  'The equation is approximate in nonideal solutions, when one component is nearly exhausted, or after substantial side reactions. Perform material balances after acid/base addition before using the ratio.',
  [('الصيغة','Equation','pH ≈ pKa + log₁₀([A⁻]/[HA])','pH ≈ pKa + log₁₀([A⁻]/[HA])'),('الشروط','Conditions','زوج ضعيف مترافق ومزيج قائم','Weak conjugate pair in solution'),('الاستخدام','Use','تقدير pH المنظم','Estimate buffer pH')],
  ['buffer-solution','buffer-capacity','buffer-range','acid-dissociation-constant','pKa'], ['iupac-ka','openstax-14-6'] )

D('acid-base-titration', 'المعايرة الحمضية القاعدية', 'Acid–Base Titration',
  ['المعايرة الحمضية','المعايرة القاعدية','معايرة حمض بقاعدة'], ['acidimetric titration','alkalimetric titration'],
  'طريقة تحليل حجمي تُضاف فيها كمية معلومة التركيز من محلول معاير إلى عينة حتى يتحقق شرط التكافؤ الستوكيومتري، لتحديد كمية أو تركيز مادة حمضية أو قاعدية.',
  'A volumetric analytical method in which a solution of known concentration is added to a sample until stoichiometric equivalence is reached, determining the amount or concentration of an acidic or basic analyte.',
  'تتطلب كتابة معادلة التعادل الموزونة وحساب مولات المتفاعلات وفق النسب الستوكيومترية، مع تصحيح الحجم الكلي عند حساب تراكيز الأنواع أثناء المعايرة.',
  'It requires a balanced neutralization equation and stoichiometric mole calculations, with total solution volume accounted for when calculating species concentrations during titration.',
  'في معايرة حمض أحادي البروتون بقاعدة أحادية الهيدروكسيد، تتساوى المولات عند التكافؤ. أما الأحماض متعددة البروتونات أو التفاعلات ذات النسب المختلفة فتتبع معاملاتها الموزونة.',
  'For a monoprotic acid titrated with a monohydroxide base, moles are equal at equivalence. Polyprotic acids or reactions with different stoichiometric ratios follow their balanced coefficients.',
  'نقطة التكافؤ لا تساوي دائمًا pH=7، ولا تساوي بالضرورة نقطة نهاية لون الدليل. يتوقف اختيار الدليل والحساب على قوة الحمض والقاعدة ودرجة الحرارة والتركيب.',
  'The equivalence point does not always occur at pH 7 and is not necessarily the indicator endpoint. Indicator selection and calculations depend on acid/base strength, temperature, and composition.',
  [('النوع','Method','تحليل حجمي','Volumetric analysis'),('شرط القياس','Measurement condition','تكافؤ ستوكيومتري','Stoichiometric equivalence'),('المدخلات','Inputs','تركيز وحجم ومعادلة موزونة','Concentration, volume, balanced equation')],
  ['neutralization-reaction','equivalence-point','titration-endpoint','titration-curve','acid-base-indicator','molarity'], ['openstax-14-7','openstax-14-3'] )

D('titration-curve', 'منحنى المعايرة', 'Titration Curve',
  ['منحنى pH مقابل حجم المعايِر','منحنى المعايرة الحمضية القاعدية'], ['pH titration curve'],
  'رسم يبين تغير خاصية المحلول، غالبًا pH، مع كمية أو حجم المحلول المعاير المضاف أثناء المعايرة.',
  'A plot showing how a solution property, commonly pH, changes with the amount or volume of titrant added during a titration.',
  'يتشكل المنحنى من حسابات مختلفة قبل التكافؤ وعنده وبعده؛ فقد يهيمن الحمض المتبقي أو المحلول المنظم أو تحلل الملح أو المعاير الزائد بحسب مرحلة المعايرة.',
  'The curve contains different calculation regimes before, at, and after equivalence: excess analyte, buffer composition, salt hydrolysis, or excess titrant may dominate depending on the stage.',
  'يساعد شكل الانحدار حول نقطة التكافؤ في اختيار دليل مناسب وتحديد نقطة نهاية عملية. وتختلف هيئة المنحنى بين حمض قوي وقاعدة قوية أو حمض ضعيف وقاعدة قوية.',
  'The slope near equivalence helps select a suitable indicator and locate a practical endpoint. Curve shape differs between strong-acid/strong-base and weak-acid/strong-base systems.',
  'لا يمثل المنحنى وصفًا مستقلًا عن النظام؛ يجب تحديد التركيزات والحرارة والتفاعلات الجانبية ونوع القطب أو الدليل إن كانت البيانات تجريبية.',
  'A curve is not independent of its system: concentrations, temperature, side reactions, and electrode or indicator type must be specified for experimental data.',
  [('المحور الرأسي الشائع','Common vertical axis','pH','pH'),('المحور الأفقي','Horizontal axis','حجم أو كمية المعاير','Titrant volume or amount'),('الاستخدام','Use','تحديد منطقة التكافؤ والدليل','Locate equivalence region and indicator')],
  ['acid-base-titration','equivalence-point','titration-endpoint','acid-base-indicator','pH'], ['openstax-14-7','openstax-14-2'] )

D('equivalence-point', 'نقطة التكافؤ في المعايرة', 'Equivalence Point',
  ['نقطة التكافؤ','حالة التكافؤ الستوكيومتري'], ['stoichiometric equivalence point'],
  'اللحظة التي تكون فيها كمية المعايِر المضافة مكافئة ستوكيومتريًا لكمية المادة المراد تحليلها وفق المعادلة الكيميائية الموزونة.',
  'The point at which the amount of titrant added is stoichiometrically equivalent to the analyte amount according to the balanced chemical reaction.',
  'يحدد التكافؤ من معاملات المعادلة، لا من تغير لون الدليل وحده. في الحمض متعدد البروتونات قد توجد نقاط تكافؤ متتابعة إذا أمكن فصل مراحل التعادل عمليًا.',
  'Equivalence is determined from reaction stoichiometry, not indicator color alone. A polyprotic acid may have successive equivalence points if its neutralization stages are experimentally resolvable.',
  'في معايرة HA أحادي البروتون بقاعدة OH⁻ تكون النسبة المولية عند التكافؤ 1:1. لكن قيمة pH عند هذه النقطة تعتمد على خواص الملح المتكون والتحلل المائي والحرارة.',
  'For monoprotic HA titrated with OH⁻, the mole ratio at equivalence is 1:1. However, pH at this point depends on the formed salt, hydrolysis, and temperature.',
  'نقطة التكافؤ مفهوم حسابي ستوكيومتري، بينما نقطة النهاية إشارة رصدية؛ يجب عدم اعتبارهما مترادفتين أو افتراض أن pH يساوي 7 في كل معايرة.',
  'Equivalence is a stoichiometric concept, whereas the endpoint is an observed signal. They are not synonyms, and pH must not be assumed to equal 7 for every titration.',
  [('المعيار','Criterion','التكافؤ الستوكيومتري','Stoichiometric equivalence'),('التحديد','Determination','المعادلة الموزونة ومولات المواد','Balanced equation and mole amounts'),('تمييز','Distinction','ليست نقطة النهاية بالضرورة','Not necessarily the endpoint')],
  ['acid-base-titration','titration-curve','titration-endpoint','acid-base-indicator','neutralization-reaction'], ['openstax-14-7','iupac-indicator'] )

D('titration-endpoint', 'نقطة نهاية المعايرة', 'Titration Endpoint',
  ['نهاية المعايرة','نقطة تغير الدليل'], ['endpoint of titration','indicator endpoint'],
  'النقطة العملية التي يعلن عندها المحلل توقف المعايرة استنادًا إلى إشارة قابلة للرصد، مثل تغير لون دليل أو قفزة إشارة جهازية.',
  'The practical point at which the analyst stops a titration based on an observable signal, such as an indicator color change or an instrumental signal jump.',
  'تُختار إشارة النهاية لتقع قريبة من نقطة التكافؤ، لكن قد يوجد فرق صغير بينهما يسمى خطأ المعايرة. يعتمد حجم الفرق على الدليل وظروف القياس ومنحنى المعايرة.',
  'The endpoint signal is selected to occur near equivalence, but a small difference may remain and is called titration error. Its magnitude depends on indicator choice, measurement conditions, and curve shape.',
  'في معايرة قوية-قوية يمكن اختيار مؤشر يتغير لونه داخل القفزة الحادة حول التكافؤ. وفي معايرة حمض ضعيف بقاعدة قوية يلزم مجال انتقال مناسب لمنطقة pH الأعلى عند التكافؤ.',
  'In a strong-acid/strong-base titration, an indicator whose transition lies within the steep change near equivalence may work. A weak-acid/strong-base titration requires a transition range suited to its higher equivalence pH.',
  'لا تُساوِ نقطة النهاية بالتكافؤ دون تحقق، ولا تستخدم لونًا عامًا للدليل خارج مجال انتقاله. القياس الجهدي أو الآلي يحدد إشارة النهاية وفق خوارزمية ومواصفات الجهاز.',
  'Do not equate endpoint with equivalence without validation, and do not interpret an indicator color outside its transition interval. Instrumental endpoints depend on the method and device specification.',
  [('الطبيعة','Nature','إشارة رصدية عملية','Practical observed signal'),('أمثلة','Examples','تغير لون أو تغير جهد','Color or potential change'),('الفرق عن التكافؤ','Difference from equivalence','قد يحدث خطأ نهاية','Endpoint error may occur')],
  ['acid-base-titration','equivalence-point','acid-base-indicator','titration-curve'], ['openstax-14-7','iupac-indicator'] )

D('acid-base-indicator', 'دليل حمضي قاعدي', 'Acid–Base Indicator',
  ['كاشف حمضي قاعدي','مؤشر pH','دليل لوني للمعايرة'], ['pH indicator'],
  'نوع حمضي أو قاعدي يتغير لونه ضمن مجال pH نتيجة تغير نسبة صورته البروتونية وغير البروتونية، ويستخدم لملاحظة نقطة نهاية المعايرة.',
  'An acidic or basic species whose color changes over a pH interval as the ratio of protonated and deprotonated forms changes, used to observe a titration endpoint.',
  'يرتبط مجال تغير اللون باتزان الدليل نفسه، ويقع عادة حول pKa للدليل ضمن مدى عملي. يجب أن يتداخل هذا المجال مع الجزء الحاد من منحنى المعايرة قرب التكافؤ.',
  'The color-transition interval is related to the indicator’s own equilibrium and is commonly centered around its pKa within a practical range. It should overlap the steep section of the titration curve near equivalence.',
  'يمكن استخدام الفينولفثالين في بعض معايرات الحمض الضعيف بقاعدة قوية، بينما قد يناسب الميثيل البرتقالي أنظمة أخرى. لا يعني المثال أن الدليل مناسب لجميع المعايرات.',
  'Phenolphthalein can be suitable for some weak-acid/strong-base titrations, while methyl orange may suit other systems. These examples do not make either indicator universal.',
  'يؤثر لون العينة والعكارة والمذيبات ودرجة الحرارة وتركيز الدليل في الرصد. ويجب ألا يُخلط بين لون الدليل عند نقطة النهاية والقيمة الدقيقة لـpH أو موضع التكافؤ.',
  'Sample color, turbidity, solvent, temperature, and indicator concentration can affect observation. Indicator color at endpoint is not an exact pH value or a direct measurement of equivalence.',
  [('آلية الإشارة','Signal mechanism','تغير نسبة الشكلين الملونين','Change in colored-form ratio'),('مجال الانتقال','Transition interval','مرتبط بـpKa للدليل','Related to indicator pKa'),('الاستخدام','Use','رصد نهاية المعايرة','Observe titration endpoint')],
  ['acid-base-titration','titration-endpoint','equivalence-point','titration-curve','pH'], ['iupac-indicator','openstax-14-7'] )

D('neutralization-reaction', 'تفاعل التعادل الحمضي القاعدي', 'Acid–Base Neutralization Reaction',
  ['تفاعل التعادل','التعادل الكيميائي الحمضي القاعدي'], ['neutralisation reaction','acid base neutralization'],
  'تفاعل حمض مع قاعدة يؤدي إلى انتقال بروتون أو إزالة الأنواع الحمضية والقاعدية المتفاعلة، وقد ينتج ماء وملح في الأنظمة المائية المعتادة.',
  'A reaction between an acid and a base involving proton transfer or consumption of acidic and basic species; common aqueous cases produce water and a salt.',
  'في حالة حمض قوي وقاعدة قوية في الماء، تختزل المعادلة الأيونية الصافية غالبًا إلى H₃O⁺ + OH⁻ → 2H₂O. أما الأملاح والمواد الضعيفة فتتطلب مراعاة الاتزانات المتبقية.',
  'For a strong acid and strong base in water, the net ionic equation often reduces to H₃O⁺ + OH⁻ → 2H₂O. Weak species and resulting salts require their remaining equilibria to be considered.',
  'في معايرة حمض الأسيتيك بهيدروكسيد الصوديوم يتكون الأسيتات والماء، لكن أيون الأسيتات قد يتحلل مائيًا، لذلك لا يلزم أن يكون المحلول عند التكافؤ متعادل pH.',
  'Titrating acetic acid with sodium hydroxide forms acetate and water, but acetate can hydrolyze; therefore the solution at equivalence need not have neutral pH.',
  'مصطلح التعادل لا يعني دائمًا pH=7 أو تساوي المولات دون الرجوع إلى معاملات المعادلة. كما توجد تفاعلات حمض–قاعدة أوسع في مفهوم لويس لا تنحصر في إنتاج الماء.',
  'Neutralization does not always mean pH=7 or equal moles without checking stoichiometric coefficients. Broader Lewis acid–base reactions are not restricted to water formation.',
  [('النموذج الأيوني الشائع','Common net ionic form','H₃O⁺ + OH⁻ → 2H₂O','H₃O⁺ + OH⁻ → 2H₂O'),('المنتجات الشائعة','Common products','ماء وملح','Water and salt'),('قيد','Caveat','قد يحدث تحلل مائي للملح','The salt may hydrolyze')],
  ['acid','base','acid-base-titration','equivalence-point','salt-hydrolysis'], ['openstax-14-7','openstax-14-4'] )

D('salt-hydrolysis', 'التحلل المائي لأيونات الأملاح', 'Salt Hydrolysis',
  ['التحلل المائي للأملاح','حلمهة الأملاح','تأين أيونات الملح بالماء'], ['hydrolysis of salts','salt ion hydrolysis'],
  'تفاعل أيون أو أكثر من أيونات الملح مع الماء بما يغير توزيع الأنواع الحمضية والقاعدية، وقد يجعل محلول الملح حمضيًا أو قاعديًا أو قريبًا من التعادل.',
  'Reaction of one or more salt ions with water that changes acid–base speciation and may make the salt solution acidic, basic, or approximately neutral.',
  'قد يعمل كاتيون مشتق من قاعدة ضعيفة حمضًا مترافقًا، وقد يعمل أنيون مشتق من حمض ضعيف قاعدة مترافقة. يعتمد pH على مقارنة ثوابت الاتزان ذات الصلة، لا على كون المادة ملحًا فقط.',
  'A cation derived from a weak base may act as a conjugate acid, while an anion derived from a weak acid may act as a conjugate base. pH depends on the relevant equilibrium constants, not merely on the fact that the solute is a salt.',
  'أيون الأمونيوم NH₄⁺ يمكنه منح بروتون للماء، بينما الأسيتيت CH₃COO⁻ يمكنه استقبال بروتون من الماء. أما Na⁺ وCl⁻ فيمثلان غالبًا أيونين لا يؤثران كثيرًا في pH ضمن النموذج التمهيدي.',
  'Ammonium, NH₄⁺, can donate a proton to water, while acetate, CH₃COO⁻, can accept one. Na⁺ and Cl⁻ are often treated as spectator ions with little pH effect in introductory models.',
  'قد تكون بعض الكاتيونات المعدنية المميهة حمضية بسبب استقطاب روابط O–H في جزيئات الماء المرتبطة بها. كما قد تكون الأيونات أمفوبروتية، فيلزم مقارنة سلوكها الحمضي والقاعدي.',
  'Some hydrated metal cations are acidic because they polarize O–H bonds in coordinated water molecules. Amphiprotic ions can show both behaviors, requiring comparison of acid and base equilibria.',
  [('المتغير الحاسم','Key determinant','Ka وKb للأيونات','Ka and Kb of ions'),('مثال حمضي','Acidic example','NH₄⁺','NH₄⁺'),('مثال قاعدي','Basic example','CH₃COO⁻','CH₃COO⁻')],
  ['acid','base','conjugate-acid-base-pair','amphiprotic-species','pH','water-ion-product'], ['openstax-14-4','openstax-14-3'] )

D('solubility-product-constant', 'ثابت حاصل الإذابة (Ksp)', 'Solubility Product Constant (Ksp)',
  ['حاصل الإذابة','ثابت حاصل ضرب الذوبانية','كي إس بي'], ['solubility product','solubility product equilibrium constant'],
  'ثابت اتزان لتفكك مادة أيونية قليلة الذوبان في محلولها المشبع، ويُكتب حاصل أنشطة الأيونات مرفوعة إلى معاملات ظهورها في معادلة التفكك.',
  'An equilibrium constant for dissolution of a sparingly soluble ionic solid in its saturated solution, expressed as the product of ion activities raised to their stoichiometric powers.',
  'إذا كان التفكك MₘXₙ(s) ⇌ mMⁿ⁺ + nXᵐ⁻، فالصيغة الترموديناميكية تتضمن أنشطة الأيونات بأسس المعاملات، ولا يتضمن التعبير نشاط الصلب النقي لأنه يساوي واحدًا في حالته القياسية.',
  'For MₘXₙ(s) ⇌ mMⁿ⁺ + nXᵐ⁻, the thermodynamic expression uses ion activities raised to stoichiometric powers. A pure solid is omitted because its standard-state activity is unity.',
  'لـAgCl(s) ⇌ Ag⁺ + Cl⁻ يكون Ksp=a(Ag⁺)a(Cl⁻). وفي المحاليل المخففة قد تستخدم التراكيز تقريبًا، مع بيان أن ذلك تقريب مرتبط بالقوة الأيونية.',
  'For AgCl(s) ⇌ Ag⁺ + Cl⁻, Ksp=a(Ag⁺)a(Cl⁻). Concentrations may approximate activities in dilute solutions, but this is an approximation tied to ionic strength.',
  'لا تقارن Ksp لمادتين مختلفتي الستوكيومترية على أنهما ترتيب مباشر للذوبانية؛ فالعلاقة بين Ksp والذوبانية المولارية تتغير مع الصيغة ومع التفاعلات الجانبية والحرارة.',
  'Do not rank solubilities directly by comparing Ksp values for compounds with different stoichiometries. The relation between Ksp and molar solubility depends on formula, side equilibria, and temperature.',
  [('الرمز','Symbol','Ksp','Ksp'),('أسس التعبير','Expression powers','معاملات التفكك الموزونة','Balanced dissolution coefficients'),('الطور الصلب','Solid phase','لا يظهر للصلب النقي في التعبير','Pure solid omitted from expression')],
  ['solubility','molar-solubility','saturated-solution','solubility-reaction-quotient','precipitation-prediction'], ['iupac-ksp','openstax-15-1'] )

D('molar-solubility', 'الذوبانية المولارية', 'Molar Solubility',
  ['الذوبانية بوحدة مول لكل لتر','الذوبانية المولية'], ['molar solubility in molar units'],
  'كمية المادة المذابة، بالمول، في حجم محدد من المحلول المشبع؛ ويُعبّر عنها عادةً بوحدة mol L⁻¹ عند تحديد درجة الحرارة والضغط.',
  'The amount of dissolved substance, in moles, per specified volume of saturated solution, commonly expressed in mol L⁻¹ at stated temperature and pressure.',
  'يرمز لها غالبًا s، وتربط بين مقدار المادة في المحلول المشبع وتراكيز الأيونات عبر معادلة التفكك الستوكيومترية. تُشتق علاقة s بـKsp من عدد الأيونات ومعاملاتها.',
  'It is often denoted s and links the amount dissolved at saturation to ion concentrations through the stoichiometric dissolution equation. The relation between s and Ksp follows the ion count and coefficients.',
  'إذا تفكك MX إلى M⁺ وX⁻ فقط، وفي محلول نقي مثالي بلا مصادر أخرى للأيونات، يمكن أن تكون تراكيز الأيونين مساوية لـs. أما M₃X₂ فينتج تراكيز 3s و2s على الترتيب.',
  'If MX dissolves only to M⁺ and X⁻ in a pure ideal solution with no other ion sources, each ion concentration may equal s. For M₃X₂, the corresponding concentrations are 3s and 2s.',
  'لا يصح هذا التحويل البسيط عند وجود أيون مشترك أو تعقيد أو تحلل مائي أو أكثر من اتزان ذوبان. كما يجب التمييز بين mol L⁻¹ وحجم المذيب وحجم المحلول.',
  'This simple conversion fails when common ions, complexation, hydrolysis, or multiple dissolution equilibria are present. Also distinguish mol L⁻¹ of solution from solvent volume.',
  [('الرمز الشائع','Common symbol','s','s'),('الوحدة','Unit','mol L⁻¹','mol L⁻¹'),('تتأثر بـ','Affected by','الحرارة والطور والوسط والتفاعلات الجانبية','Temperature, phase, medium, side equilibria')],
  ['solubility','solubility-product-constant','saturated-solution','common-ion-effect-on-solubility'], ['iupac-solubility','openstax-15-1'] )

D('saturated-solution', 'المحلول المشبع', 'Saturated Solution',
  ['محلول عند حد الذوبانية','محلول متزن مع مذاب غير ذائب'], ['saturated aqueous solution'],
  'محلول يحتوي مقدارًا من المذاب يوافق حالة الاتزان مع مذاب غير ذائب عند درجة حرارة وضغط محددين.',
  'A solution whose solute composition corresponds to equilibrium with undissolved solute at specified temperature and pressure.',
  'في النظام المشبع يتساوى معدلا الذوبان والترسيب على المستوى الديناميكي إذا وُجد الطور الصلب والاتزان قائم. وقد تتغير الذوبانية عند تغيير الحرارة أو الضغط أو تركيب المذيب.',
  'In a saturated system, dissolution and precipitation rates are equal dynamically when the solid phase is present and equilibrium is established. Solubility may change with temperature, pressure, or solvent composition.',
  'يستخدم محلول AgCl المشبع لتوضيح اتزان الصلب مع أيوناته. ويمكن حساب Ksp من أنشطة الأيونات عند الاتزان، أو تقديرها بالتراكيز في نموذج مخفف.',
  'A saturated AgCl solution illustrates equilibrium between a solid and its ions. Ksp can be expressed through ion activities at equilibrium or approximated by concentrations in a dilute model.',
  'قد يكون المحلول مشبعًا دون وجود بلورات ظاهرة لحظيًا إذا تحقق الاتزان بطريقة مناسبة، بينما وجود صلب غير ذائب ليس كافيًا وحده لإثبات أن العينة وصلت إلى الاتزان.',
  'A solution may be saturated without visible crystals at a given instant if equilibrium was established appropriately; conversely, merely seeing undissolved solid does not prove equilibrium has been reached.',
  [('شرط الحالة','State condition','اتزان مع المذاب غير الذائب','Equilibrium with undissolved solute'),('العوامل المحددة','Specified variables','درجة الحرارة والضغط','Temperature and pressure'),('الثابت المرتبط','Related constant','Ksp للأملاح قليلة الذوبان','Ksp for sparingly soluble salts')],
  ['solubility','molar-solubility','solubility-product-constant','supersaturated-solution'], ['iupac-saturated','iupac-solubility','openstax-15-1'] )

D('supersaturated-solution', 'المحلول فوق المشبع', 'Supersaturated Solution',
  ['محلول فائق الإشباع','محلول أعلى من حد الذوبانية'], ['supersaturated liquid solution'],
  'محلول يحتوي عند شروط محددة كمية من المذاب تتجاوز التركيب الموافق لاتزان التشبع؛ وقد يكون في حالة شبه مستقرة قبل بدء التبلور.',
  'A solution containing, at specified conditions, more solute than the composition corresponding to saturation equilibrium; it may remain metastable before crystallization begins.',
  'يمكن تكوينه بتغيير الحرارة أو المذيب أو إزالة جزء من المذيب ثم تبريد النظام دون بدء التبلور. ويكون النظام قابلًا للعودة نحو الاتزان عند حدوث التنوية ونمو البلورات.',
  'It may be prepared by changing temperature or solvent conditions, or by removing solvent and cooling without initiating crystallization. Nucleation and crystal growth can move it toward equilibrium.',
  'قد يبدأ التبلور بإضافة بلورة بذرة أو خدش الوعاء أو وجود جسيمات مناسبة. وتختلف سرعة بدء الترسيب عن شرط الاتزان الترموديناميكي.',
  'Crystallization may be initiated by adding a seed crystal, scratching the vessel, or introducing suitable particles. The rate of precipitation onset is distinct from the thermodynamic equilibrium condition.',
  'ليس كل محلول فوق مشبع يترسب فورًا؛ فالحاجز الحركي للتنوية قد يؤخر ذلك. كما يجب تحديد درجة الحرارة والضغط والمذيب عند وصف حالة فوق الإشباع.',
  'A supersaturated solution does not necessarily precipitate immediately because a nucleation barrier may delay the process. Temperature, pressure, and solvent must be specified.',
  [('الحالة','State','تركيب أعلى من اتزان التشبع','Composition above saturation equilibrium'),('الاستقرار','Stability','قد تكون شبه مستقرة','May be metastable'),('عامل بدء شائع','Common trigger','التنوية','Nucleation')],
  ['saturated-solution','solubility','molar-solubility','solubility-product-constant'], ['iupac-supersaturated','iupac-solubility','openstax-15-1'] )

D('solubility-reaction-quotient', 'حاصل التفاعل لاتزان الذوبان (Qsp)', 'Solubility Reaction Quotient (Qsp)',
  ['حاصل الأيونات للترسيب','حاصل التفاعل الأيوني','Qsp'], ['ionic product for precipitation','ion product Qsp'],
  'تعبير لحاصل التفاعل يحسب من أنشطة الأيونات الموجودة حاليًا، مرفوعة إلى معاملات التفكك، ثم يقارن بثابت حاصل الإذابة Ksp.',
  'A reaction quotient calculated from the current ion activities, raised to dissolution stoichiometric coefficients, and compared with the solubility product Ksp.',
  'يكتب للتفكك MₘXₙ(s) ⇌ mM + nX مثلًا Qsp=a(M)^m a(X)^n. بخلاف Ksp، يمكن أن تتغير قيمة Qsp مع التراكيز أو الأنشطة اللحظية قبل بلوغ الاتزان.',
  'For MₘXₙ(s) ⇌ mM + nX, Qsp=a(M)^m a(X)^n. Unlike Ksp, Qsp changes with instantaneous concentrations or activities before equilibrium is reached.',
  'إذا كان Qsp أقل من Ksp يكون المحلول غير مشبع بالنسبة إلى ذلك الصلب؛ وإذا زاد عليه يصبح الترسيب مفضلًا ترموديناميكيًا؛ وإذا تساويا يكون النظام عند حد الاتزان.',
  'If Qsp is below Ksp, the solution is undersaturated with respect to that solid; if it exceeds Ksp, precipitation is thermodynamically favored; equality corresponds to the equilibrium boundary.',
  'لا تخلط بين Qsp وحاصل التفاعل العام لتفاعل مختلف، ولا تستخدم التركيزات بدل الأنشطة دون توضيح التقريب. وقد تؤخر العوامل الحركية ظهور الراسب رغم تفضيل الترسيب.',
  'Do not confuse Qsp with the quotient for a different reaction, and do not replace activities with concentrations without stating the approximation. Kinetic factors may delay visible precipitation even when it is favored.',
  [('الرمز','Symbol','Qsp','Qsp'),('المقارنة','Comparison','Qsp مقابل Ksp','Qsp versus Ksp'),('المدخلات','Inputs','أنشطة/تراكيز الأيونات ومعاملات التفكك','Ion activities/concentrations and dissolution coefficients')],
  ['reaction-quotient','solubility-product-constant','precipitation-prediction','saturated-solution'], ['openstax-15-1','iupac-ksp'] )

D('common-ion-effect-on-solubility', 'تأثير الأيون المشترك في الذوبانية', 'Common-Ion Effect on Solubility',
  ['تأثير الأيون المشترك على الترسيب','انخفاض الذوبانية بسبب أيون مشترك'], ['common-ion suppression of solubility'],
  'انخفاض ذوبانية ملح قليل الذوبان غالبًا عند إضافة إلكتروليت يزود المحلول بأحد الأيونات الداخلة في اتزان ذوبانه، نتيجة تغير موضع الاتزان.',
  'A commonly observed decrease in the solubility of a sparingly soluble salt when an electrolyte supplies one of the ions in its dissolution equilibrium, shifting the equilibrium position.',
  'يُفسر التأثير باستخدام حاصل التفاعل ومبدأ لوشاتيليه: زيادة نشاط أيون مشترك تدفع اتزان الذوبان عادةً نحو الصلب. يجب حساب التوازن الجديد بدل القول إن الذوبانية تساوي صفرًا.',
  'The effect is interpreted using the reaction quotient and Le Châtelier reasoning: increasing the activity of a common ion usually shifts dissolution toward the solid. The new equilibrium must be calculated; solubility does not become zero.',
  'إضافة NaCl إلى نظام AgCl قد تزود Cl⁻ فتقل الذوبانية في النموذج البسيط. لكن عند تركيزات أعلى قد تظهر معقدات فضية كلوريدية أو تغيرات نشاط، فتتعقد النتيجة.',
  'Adding NaCl to an AgCl system may supply Cl⁻ and reduce solubility in a simple model. At higher concentrations, silver–chloride complexes or activity changes may complicate the result.',
  'لا يعني التأثير أن قيمة Ksp الترموديناميكية تتغير عند درجة حرارة ثابتة؛ الذي يتغير هو التراكيب والأنشطة. كما قد تغير الحرارة والتعقيد والرقم الهيدروجيني الذوبانية الكلية.',
  'The effect does not mean the thermodynamic Ksp changes at fixed temperature; species composition and activities change. Temperature, complexation, and pH can also affect total solubility.',
  [('سبب التأثير','Cause','زيادة أيون موجود في اتزان الذوبان','Increase of an ion in dissolution equilibrium'),('النتيجة المعتادة','Usual result','انخفاض الذوبانية','Lower solubility'),('الثابت','Constant','Ksp لا يتغير ترموديناميكيًا عند T ثابتة','Thermodynamic Ksp is unchanged at fixed T')],
  ['solubility','solubility-product-constant','molar-solubility','solubility-reaction-quotient','le-chatelier-principle'], ['openstax-15-1','iupac-ksp'] )

D('selective-precipitation', 'الترسيب الانتقائي', 'Selective Precipitation',
  ['الفصل بالترسيب الانتقائي','ترسيب أيون قبل آخر'], ['selective precipitation method'],
  'طريقة فصل تعتمد على ضبط الظروف بحيث يترسب نوع أيوني أو مجموعة محددة بدرجة ملحوظة قبل أنواع أخرى موجودة في المحلول.',
  'A separation method that adjusts conditions so one ionic species or selected group precipitates appreciably before other species in solution.',
  'يعتمد القرار على مقارنة Qsp وKsp لكل راسب محتمل عند تراكيز الأيونات الحالية، ثم تتبع التغيرات أثناء إضافة الكاشف. ينبغي إدخال المعاملات الستوكيومترية في كل حاصل تفاعل.',
  'The decision depends on comparing Qsp and Ksp for each possible precipitate at current ion levels, then tracking changes as reagent is added. Stoichiometric coefficients must be included in each quotient.',
  'يمكن فصل كاتيونات بإضافة كاشف يكوّن أملاحًا قليلة الذوبان بدرجات متفاوتة. ويجب اختيار مقدار الكاشف بحيث لا يترسب النوع الثاني قبل اكتمال فصل الأول ضمن هامش عملي.',
  'Cations may be separated by adding a reagent that forms sparingly soluble salts to different extents. Reagent amount must be controlled so the second species does not precipitate before the first is adequately separated.',
  'لا يكفي ترتيب قيم Ksp وحده؛ فالتركيز الابتدائي والستوكيومترية ودرجة الحرارة وpH والتعقيد والقوة الأيونية تؤثر في ترتيب بدء الترسيب ونقاوته.',
  'Ranking Ksp values alone is insufficient; initial concentrations, stoichiometry, temperature, pH, complexation, and ionic strength affect precipitation order and purity.',
  [('هدف الطريقة','Goal','فصل الأنواع الأيونية','Separate ionic species'),('معيار التحليل','Analysis criterion','Qsp وKsp لكل راسب','Qsp and Ksp for each solid'),('متغيرات الضبط','Control variables','تركيز الكاشف وpH والحرارة','Reagent concentration, pH, temperature')],
  ['solubility-product-constant','solubility-reaction-quotient','precipitation-prediction','common-ion-effect-on-solubility'], ['openstax-15-1','iupac-ksp'] )

D('pH-dependent-solubility', 'الذوبانية المعتمدة على الرقم الهيدروجيني', 'pH-Dependent Solubility',
  ['تأثير pH في الذوبانية','الذوبانية المتأثرة بالحموضة'], ['pH dependence of solubility'],
  'تغير الذوبانية الكلية لمادة مع تغير pH عندما تشارك صور المذاب الحمضية أو القاعدية في اتزانات بروتنة أو تحلل مائي أو تعقيد.',
  'A change in a substance’s total solubility with pH when acidic or basic dissolved forms participate in protonation, hydrolysis, or complexation equilibria.',
  'قد يستهلك الحمض الأيون القاعدي الناتج من ذوبان ملح، فيسحب الاتزان نحو مزيد من الذوبان. وقد يرفع OH⁻ تركيز بعض أيونات المعادن عبر الترسيب، بينما يمكن أن تذوب هيدروكسيدات أمفوتيرية في فائض القاعدة بتكوين معقدات.',
  'Acid may consume a basic anion produced by dissolution and pull the equilibrium toward more dissolution. OH⁻ may precipitate some metal ions as hydroxides, while amphoteric hydroxides can dissolve in excess base through complex formation.',
  'تتأثر كربونات الكالسيوم بوجود الحمض لأن CO₃²⁻ يتحول تدريجيًا إلى HCO₃⁻ ثم أنواع كربونية أخرى. ويجب كتابة جميع الاتزانات ذات الصلة بدل تطبيق Ksp منفردًا.',
  'Calcium carbonate solubility is affected by acid because CO₃²⁻ can be converted to HCO₃⁻ and other carbon-containing forms. Relevant equilibria must be written together rather than applying Ksp alone.',
  'لا توجد قاعدة واحدة تقول إن زيادة pH تزيد أو تنقص ذوبانية كل الأملاح. يلزم تحديد الأيونات وتفاعلاتها، وقد تسيطر المعقدات أو الترسيب أو تبادل البروتون على النتيجة.',
  'There is no universal rule that raising pH increases or decreases the solubility of every salt. Identify the ions and their reactions; complexation, precipitation, or proton transfer may dominate.',
  [('العامل','Factor','pH','pH'),('الاتزانات المتداخلة','Coupled equilibria','Ka وKb وKsp والتعقيد','Ka, Kb, Ksp, and complexation'),('تنبيه','Caveat','الاعتماد نوعي وليس قاعدة عامة','System-dependent, not universal')],
  ['solubility','solubility-product-constant','salt-hydrolysis','amphiprotic-species','common-ion-effect-on-solubility'], ['openstax-15-1','openstax-14-4'] )

D('precipitation-prediction', 'التنبؤ بحدوث الترسيب', 'Precipitation Prediction',
  ['معيار بدء الترسيب','توقع تكون الراسب','شرط الترسيب'], ['precipitation criterion','predicting precipitation'],
  'تحديد ما إذا كان خلط محلولين أو تغيير ظروف نظام سيؤدي إلى ترسيب صلب أيوني، بمقارنة حاصل التفاعل الأيوني مع Ksp الخاص بالصلب المحتمل.',
  'Determining whether mixing solutions or changing conditions will form an ionic solid by comparing the ion reaction quotient with the Ksp of the possible solid.',
  'بعد خلط المحاليل، تُحسب التراكيز الجديدة مع مراعاة الحجم الكلي والتخفيف، ثم يُحسب Qsp. إذا كان أكبر من Ksp فالاتجاه نحو تكوين الصلب مفضل ترموديناميكيًا، وإذا كان أقل فلا يتوقع التشبع بذلك الصلب.',
  'After mixing, calculate the new concentrations accounting for total volume and dilution, then compute Qsp. If it exceeds Ksp, solid formation is thermodynamically favored; if lower, the solution is not saturated with respect to that solid.',
  'في نظام CaF₂(s) ⇌ Ca²⁺ + 2F⁻ يحسب Qsp=a(Ca²⁺)a(F⁻)². ويجب تربيع نشاط الفلوريد بسبب معامله 2، لا بسبب الشحنة الأيونية.',
  'For CaF₂(s) ⇌ Ca²⁺ + 2F⁻, Qsp=a(Ca²⁺)a(F⁻)². Fluoride activity is squared because its stoichiometric coefficient is 2, not because of its ionic charge.',
  'تؤثر الأنشطة والمعقدات وتغير pH ودرجة الحرارة في النتيجة؛ كما أن تجاوز Ksp يحدد الاتجاه الترموديناميكي لا سرعة ظهور الراسب أو حجمه النهائي.',
  'Activities, complexes, pH, and temperature can affect the result. Exceeding Ksp indicates a thermodynamic direction, not the precipitation rate or final precipitate mass.',
  [('المقارنة','Comparison','Qsp مع Ksp','Qsp versus Ksp'),('التخفيف','Dilution','يحسب بعد جمع الحجوم','Calculate after combining volumes'),('المعاملات','Coefficients','تحدد أسس الأيونات','Determine ion exponents')],
  ['solubility-product-constant','solubility-reaction-quotient','molar-solubility','selective-precipitation'], ['openstax-15-1','iupac-ksp'] )

# Source-specific usage text prevents a generic citation from overstating what it supports.
PURPOSES = {
 'iupac-ka': ('التحقق من تعريف ثابت تفكك الحمض والعلاقة الاصطلاحية بـpKa، مع مراعاة الأنشطة والحالات القياسية.', 'Terminology cross-check for acid dissociation constant and pKa, including activity and standard-state qualifications.'),
 'iupac-ph': ('التحقق من تعريف pH بوصفه كمية تعتمد على نشاط أيون الهيدروجين، لا تركيزه وحده.', 'Verification that pH is defined from hydrogen-ion activity rather than concentration alone.'),
 'iupac-conjugate': ('التحقق من نطاق الزوج الحمضي القاعدي المترافق وفق انتقال بروتون واحد في مفهوم برونستد.', 'Terminology cross-check for a conjugate acid–base pair in the Brønsted proton-transfer sense.'),
 'iupac-solubility': ('التحقق من أن الذوبانية تركيب تحليلي لمحلول مشبع ويمكن التعبير عنها بمقاييس تركيب مختلفة.', 'Terminology cross-check for solubility as the analytical composition of a saturated solution.'),
 'iupac-ksp': ('التحقق من تعريف حاصل الإذابة بوصفه حاصل أنشطة الأيونات مع الأسس الستوكيومترية المناسبة.', 'Terminology cross-check for solubility product as a product of ion activities raised to appropriate powers.'),
 'iupac-saturated': ('التحقق من تعريف المحلول المشبع وعلاقته بالاتزان مع مذاب غير ذائب عند حرارة وضغط محددين.', 'Terminology cross-check for a saturated solution at specified temperature and pressure.'),
 'iupac-supersaturated': ('التحقق من تعريف المحلول فوق المشبع مقارنةً بتركيب الاتزان عند الظروف المحددة.', 'Terminology cross-check for a supersaturated solution relative to equilibrium composition at specified conditions.'),
 'iupac-indicator': ('التحقق من تعريف الدليل الحمضي القاعدي وعلاقته بالتغير قرب نقطة التكافؤ.', 'Terminology cross-check for acid–base indicators and their color response near equivalence.'),
 'openstax-14-1': ('مراجعة تعليمية مستقلة لمفاهيم أحماض وقواعد برونستد–لوري والأزواج المترافقة وانتقال البروتون.', 'Independent educational cross-check for Brønsted–Lowry acids and bases, conjugate pairs, and proton transfer.'),
 'openstax-14-2': ('مراجعة تعليمية مستقلة لعلاقات pH وpOH وKw وتصنيف المحاليل مع مراعاة درجة الحرارة.', 'Independent educational cross-check for pH, pOH, Kw, and solution classification with temperature context.'),
 'openstax-14-3': ('مراجعة تعليمية مستقلة للتمييز بين قوة الحمض/القاعدة ومدى التأين وثوابتهما.', 'Independent educational cross-check distinguishing acid/base strength, ionization extent, and equilibrium constants.'),
 'openstax-14-4': ('مراجعة تعليمية مستقلة للتحلل المائي للأملاح وسلوك الأيونات الحمضية والقاعدية.', 'Independent educational cross-check for salt hydrolysis and acidic/basic ion behavior.'),
 'openstax-14-5': ('مراجعة تعليمية مستقلة للتأين المرحلي للأحماض والقواعد متعددة البروتونات.', 'Independent educational cross-check for stepwise ionization of polyprotic acids and bases.'),
 'openstax-14-6': ('مراجعة تعليمية مستقلة لتركيب المحاليل المنظمة وسعتها ومجالها التقريبي.', 'Independent educational cross-check for buffer composition, capacity, and approximate range.'),
 'openstax-14-7': ('مراجعة تعليمية مستقلة للمعايرة ومنحنياتها والفرق بين التكافؤ وإشارة النهاية.', 'Independent educational cross-check for titration, titration curves, and the distinction between equivalence and endpoint.'),
 'openstax-15-1': ('مراجعة تعليمية مستقلة لاتزانات الذوبان وKsp وQsp والتنبؤ بالترسيب.', 'Independent educational cross-check for dissolution equilibria, Ksp, Qsp, and precipitation prediction.'),
}


def norm(value: str) -> str:
    value = unicodedata.normalize('NFKD', str(value)).casefold()
    value = ''.join(ch for ch in value if not unicodedata.combining(ch))
    value = value.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ى', 'ي').replace('ة', 'ه')
    return re.sub(r'[^\w\d]+', '', value, flags=re.UNICODE)


def source_record(source_id: str) -> dict:
    source = SOURCES[source_id]
    used_ar, used_en = PURPOSES[source_id]
    iupac = source['kind'] == 'iupac'
    return {
        'id': source_id,
        'title': source['title'],
        'publisher': source['publisher'],
        'url': source['url'],
        'usedFor': used_ar,
        'usedForEn': used_en,
        'verifiedAt': DATE,
        'status': 'terminology-reference-citation-only' if iupac else 'academic-reference-citation-only',
        'reuseNote': IUPAC_REUSE_EN if iupac else OPENSTAX_REUSE_EN,
        'reuseNoteAr': IUPAC_REUSE_AR if iupac else OPENSTAX_REUSE_AR,
        'license': IUPAC_LICENSE if iupac else OPENSTAX_LICENSE,
    }


def make_record(item: dict) -> dict:
    sources = [source_record(sid) for sid in item['sources']]
    source_ids = [source['id'] for source in sources]
    sections = [
        {'title': 'التعريف والنطاق', 'titleEn': 'Definition and scope', 'body': item['definition_ar'], 'bodyEn': item['definition_en'], 'sourceIds': source_ids},
        {'title': 'الأساس العلمي والعلاقات', 'titleEn': 'Scientific basis and relationships', 'body': item['basis_ar'], 'bodyEn': item['basis_en'], 'sourceIds': source_ids},
        {'title': 'مثال أو تطبيق', 'titleEn': 'Example or application', 'body': item['example_ar'], 'bodyEn': item['example_en'], 'sourceIds': source_ids},
        {'title': 'القيود والتمييزات المهمة', 'titleEn': 'Limitations and important distinctions', 'body': item['limits_ar'], 'bodyEn': item['limits_en'], 'sourceIds': source_ids},
    ]
    return {
        'id': item['id'], 'type': 'definition', 'category': 'science',
        'title': item['ar'], 'titleEn': item['en'],
        'summary': item['summary_ar'], 'summaryEn': item['summary_en'],
        'description': item['definition_ar'], 'descriptionEn': item['definition_en'],
        'icon': 'atom', 'visual': 'definition-concept',
        'imageStatus': 'conceptual-no-photograph',
        'imageAlt': f'بطاقة معرفية مفاهيمية لموضوع {item["ar"]}؛ ليست صورة فوتوغرافية لمادة أو تجربة.',
        'imageAltEn': f'Conceptual knowledge card for {item["en"]}; not a photograph of a substance or experiment.',
        'imageNote': 'سجل كيميائي مفاهيمي؛ لا تُنسب إليه صورة فوتوغرافية أو صورة تجربة غير موثقة.',
        'imageNoteEn': 'Conceptual chemistry record; no unverified substance or experiment photograph is claimed.',
        'fields': [{'label': f[0], 'labelEn': f[1], 'value': f[2], 'valueEn': f[3]} for f in item['fields']],
        'sections': sections,
        'tags': [item['ar'], item['en'], *item['aliases'], 'كيمياء', 'علوم', 'اتزان', 'محاليل'],
        'tagsEn': [item['en'], *item['aliases_en'], 'chemistry', 'science', 'equilibrium', 'solutions'],
        'sources': sources,
        'relatedIds': item['related'],
        'primaryUrl': sources[0]['url'],
        'aliases': item['aliases'],
        'aliasesEn': item['aliases_en'],
        'lastVerified': DATE,
        'lastReviewedAt': None,
        'contentStatus': 'In Review',
        'verificationStatus': 'supported-by-official-or-academic-sources',
        'reviewNote': 'مسودة تحريرية جديدة؛ يلزم تدقيق محرر كيمياء ومراجعة لغوية عربية وإنجليزية قبل الاعتماد أو النشر. الصياغة مستقلة، والمصادر مرتبطة بحسب نطاق كل قسم. القيم التقريبية مشروطة بالظروف المبينة ولا تمثل ثوابت عامة.',
        'reviewNoteEn': 'New editorial draft; chemistry-editor review and Arabic-English language review are required before approval or publication. Wording is independently authored, and sources are assigned by section scope. Approximate values are condition-dependent, not universal constants.',
        'referencePolicy': 'Functivo wording is independently authored. IUPAC Gold Book entries are linked for terminology verification only. OpenStax Chemistry 2e is listed as a bibliographic/academic cross-check only; no wording, examples, tables, images, exercises, or other protected material are reproduced or adapted. OpenStax Chemistry 2e is CC BY-NC-SA 4.0 and prohibits ingestion into AI/LLM services without prior written permission. No reuse, commercial-use, or AI-ingestion permission is claimed.',
        'referencePolicyAr': 'صياغة Functivo مؤلفة بصورة مستقلة. تُربط مداخل IUPAC Gold Book للتحقق الاصطلاحي فقط. ويُدرج OpenStax Chemistry 2e كمرجع ببليوغرافي ومراجعة أكاديمية فقط دون نسخ أو اشتقاق نصوص أو أمثلة أو جداول أو صور أو تمارين أو مواد محمية. يخضع OpenStax Chemistry 2e لترخيص CC BY-NC-SA 4.0 ويحظر إدخال محتواه إلى خدمات الذكاء الاصطناعي دون إذن كتابي مسبق. ولا يُدّعى أي إذن بإعادة الاستخدام أو الاستخدام التجاري أو الإدخال إلى نماذج الذكاء الاصطناعي.'
    }


def atomic_write(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix=path.name + '.', dir=str(path.parent))
    try:
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except Exception:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def all_name_map(records):
    result = {}
    for record in records:
        for value in [record.get('title'), record.get('titleEn'), *(record.get('aliases') or []), *(record.get('aliasesEn') or [])]:
            if value:
                result.setdefault(norm(value), []).append((record.get('id'), value))
    return result


def main():
    raw = DATA_PATH.read_bytes()
    payload = json.loads(raw.decode('utf-8'))
    records = payload.get('records')
    if not isinstance(records, list):
        raise SystemExit('Invalid private records source: records array missing.')
    new_records = [make_record(item) for item in DATA]
    new_ids = [record['id'] for record in new_records]
    if len(new_ids) != len(set(new_ids)):
        raise SystemExit('Duplicate IDs inside the proposed batch.')
    existing_ids = {record['id'] for record in records}
    collided_ids = existing_ids.intersection(new_ids)
    if collided_ids:
        raise SystemExit('Already-present IDs; refusing duplicate insert: ' + ', '.join(sorted(collided_ids)))

    names = all_name_map(records)
    batch_names = {}
    for record in new_records:
        local = set()
        for value in [record['title'], record['titleEn'], *record['aliases'], *record['aliasesEn']]:
            key = norm(value)
            if not key or key in local:
                raise SystemExit(f'Empty or duplicate normalized name within {record["id"]}: {value!r}')
            local.add(key)
            if key in names:
                raise SystemExit(f'Name/alias already exists: {value!r} -> {names[key]}')
            if key in batch_names:
                raise SystemExit(f'Name/alias collides in new batch: {value!r} -> {batch_names[key]}')
            batch_names[key] = (record['id'], value)

    valid_ids = existing_ids | set(new_ids)
    for record in new_records:
        if len(record['relatedIds']) != len(set(record['relatedIds'])):
            raise SystemExit(f'Duplicate related IDs: {record["id"]}')
        unresolved = set(record['relatedIds']) - valid_ids
        if unresolved:
            raise SystemExit(f'Dangling relationships for {record["id"]}: {sorted(unresolved)}')
        source_ids = [source['id'] for source in record['sources']]
        if len(source_ids) < 2 or len(source_ids) != len(set(source_ids)):
            raise SystemExit(f'Invalid source set: {record["id"]}')
        if any(section['sourceIds'] != source_ids for section in record['sections']):
            raise SystemExit(f'Section source references do not match declared sources: {record["id"]}')
        if any(not section['body'] or not section['bodyEn'] for section in record['sections']):
            raise SystemExit(f'Empty bilingual section: {record["id"]}')
        if any(len(section['body']) < 85 or len(section['bodyEn']) < 85 for section in record['sections']):
            raise SystemExit(f'Section below substantive length threshold: {record["id"]}')
        if len(record['fields']) < 3 or len(record['sections']) != 4:
            raise SystemExit(f'Incomplete structured record: {record["id"]}')
        if record['contentStatus'] != 'In Review':
            raise SystemExit(f'Unexpected status: {record["id"]}')
        if any(not source['url'].startswith('https://') for source in record['sources']):
            raise SystemExit(f'Non-HTTPS source: {record["id"]}')

    if BACKUP.exists() or SNAPSHOT.exists() or MANIFEST_PATH.exists():
        raise SystemExit('Checkpoint file already exists; refusing to overwrite it.')

    baseline_count = len(records)
    baseline_definitions = sum(r.get('type') == 'definition' for r in records)
    published_before = sum(r.get('contentStatus') == 'Published' for r in records)
    atomic_write(BACKUP, raw)
    backup_hash = hashlib.sha256(raw).hexdigest()

    payload['records'].extend(new_records)
    payload['updatedAt'] = STAMP
    updated = (json.dumps(payload, ensure_ascii=False, indent=2) + '\n').encode('utf-8')
    atomic_write(DATA_PATH, updated)
    dataset_hash = hashlib.sha256(updated).hexdigest()

    snapshot_bytes = updated
    atomic_write(SNAPSHOT, snapshot_bytes)
    snapshot_hash = hashlib.sha256(snapshot_bytes).hexdigest()

    manifest = {
        'batch': BATCH,
        'verifiedAt': DATE,
        'generatedAt': STAMP,
        'baselineRecords': baseline_count,
        'baselineDefinitions': baseline_definitions,
        'addedRecords': len(new_records),
        'totalRecords': len(payload['records']),
        'addedDefinitions': len(new_records),
        'totalDefinitions': sum(r.get('type') == 'definition' for r in payload['records']),
        'newIds': new_ids,
        'backup': str(BACKUP.relative_to(ROOT)),
        'backupSha256': backup_hash,
        'snapshotAfter': str(SNAPSHOT.relative_to(ROOT)),
        'snapshotAfterSha256': snapshot_hash,
        'datasetSha256': dataset_hash,
        'publishedRecordsBefore': published_before,
        'publishedRecords': sum(r.get('contentStatus') == 'Published' for r in payload['records']),
        'newRecordsStatus': {'In Review': len(new_records)},
        'sources': sorted({source['url'] for record in new_records for source in record['sources']}),
        'checks': {
            'uniqueIds': True,
            'normalizedTitlesAndAliasesUnique': True,
            'relationshipsResolve': True,
            'perSectionSourcesLinked': True,
            'allNewRecordsInReview': True,
            'noImagesClaimed': True,
            'backupAndSnapshotChecksummed': True,
        }
    }
    atomic_write(MANIFEST_PATH, (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    print(json.dumps({
        'batch': BATCH, 'addedRecords': len(new_records), 'baselineRecords': baseline_count,
        'totalRecords': len(payload['records']), 'definitions': manifest['totalDefinitions'],
        'publishedRecords': manifest['publishedRecords'], 'backupSha256': backup_hash,
        'snapshotSha256': snapshot_hash, 'datasetSha256': dataset_hash, 'ids': new_ids
    }, ensure_ascii=False, indent=2))

if __name__ == '__main__':
    main()
