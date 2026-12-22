#!/usr/bin/env python3
"""Safely append the Phase 03 chemical bonding/geometry/intermolecular batch.

This script is deliberately fail-closed: it refuses duplicate IDs or normalized
name/alias collisions, writes a byte-exact pre-batch backup, then atomically
updates the private dataset and a batch manifest. It never publishes drafts.
"""
from __future__ import annotations

import copy
import hashlib
import json
import os
import re
import tempfile
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "server/private/records-data.json"
BACKUP_PATH = ROOT / "server/private/backups/records-data-pre-chemistry-bonding-20261217.json"
MANIFEST_PATH = ROOT / "PHASE-03-CHEMISTRY-BONDING-MANIFEST.json"
VERIFIED_AT = "2026-12-17"

OPENSTAX_72 = "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
OPENSTAX_73 = "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
OPENSTAX_74 = "https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance"
OPENSTAX_75 = "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds"
OPENSTAX_76 = "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
OPENSTAX_7KEY = "https://openstax.org/books/chemistry-2e/pages/7-key-terms"
OPENSTAX_101 = "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
LIBRETEXTS_METAL = "https://chem.libretexts.org/Courses/Westminster_College/CHE_180_-_Inorganic_Chemistry/04%3A_Chapter_4_-_Bonding_in_Metals/4.1%3A_Metallic_Bonding"
LIBRETEXTS_METAL2 = "https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/22%3A_Metals/22.02%3A_Metallic_Bonding"

IUPAC = {
    "coordination": ("C01329", "coordination", "التناسق/الرابطة التناسقية"),
    "bond_order": ("B00707", "bond order", "رتبة الرابطة"),
    "bond_length": ("BT07003", "bond length", "طول الرابطة"),
    "bond_dissociation": ("B00699", "bond-dissociation energy", "طاقة تفكك الرابطة"),
    "lewis": ("L03513", "Lewis formula", "صيغة لويس"),
    "formal_charge": ("08169", "formal charge", "الشحنة الشكلية"),
    "resonance": ("08205", "resonance form", "صيغة الرنين"),
    "hydrogen_bond": ("H02899", "hydrogen bond", "الرابطة الهيدروجينية"),
    "dipole_dipole": ("D01758", "dipole–dipole interaction", "تآثر ثنائي القطب–ثنائي القطب"),
    "london": ("L03617", "London forces", "قوى لندن"),
    "van_der_waals": ("V06597", "van der Waals forces", "قوى فان دير فالس"),
    "dipole": ("E01929", "electric dipole moment", "عزم ثنائي القطب الكهربائي"),
    "polarizability": ("P04711", "polarizability", "قابلية الاستقطاب"),
}

# Reuse source definitions, but keep each record's usage statement explicit.
def iupac_source(key: str, usage_ar: str, usage_en: str) -> dict:
    code, term, _ = IUPAC[key]
    return {
        "id": f"iupac-{code.lower()}-{key.replace('_', '-')}",
        "title": f"IUPAC Gold Book — {term}",
        "publisher": "International Union of Pure and Applied Chemistry (IUPAC)",
        "url": f"https://goldbook.iupac.org/terms/view/{code}",
        "usedFor": usage_ar,
        "usedForEn": usage_en,
        "verifiedAt": VERIFIED_AT,
        "status": "terminology-reference-citation-only",
        "reuseNote": "Functivo wording is independently authored. The IUPAC Gold Book entry is linked for terminology and factual cross-checking only; no source definition, figure, image or other protected expression is reproduced. Individual Gold Book terms are licensed CC BY-SA 4.0; this record does not redistribute or adapt the entry.",
        "reuseNoteAr": "صياغة Functivo مؤلفة بصورة مستقلة. يُربط مدخل IUPAC Gold Book للتحقق الاصطلاحي والواقعي فقط؛ ولا يُنسخ نص التعريف أو رسم أو صورة أو تعبير محمي. تُرخّص المداخل الفردية وفق CC BY-SA 4.0، ولا يعيد هذا السجل توزيع المدخل أو اشتقاقه.",
        "license": "IUPAC Gold Book individual terms: CC BY-SA 4.0; link/reference only in this record."
    }


def openstax_source(section: str, usage_ar: str, usage_en: str) -> dict:
    urls = {
        "7.2": OPENSTAX_72,
        "7.3": OPENSTAX_73,
        "7.4": OPENSTAX_74,
        "7.5": OPENSTAX_75,
        "7.6": OPENSTAX_76,
        "7-key-terms": OPENSTAX_7KEY,
        "10.1": OPENSTAX_101,
    }
    return {
        "id": f"openstax-chemistry2e-{section.replace('.', '-')}",
        "title": f"OpenStax Chemistry 2e — Section {section}",
        "publisher": "OpenStax, Rice University",
        "url": urls[section],
        "usedFor": usage_ar,
        "usedForEn": usage_en,
        "verifiedAt": VERIFIED_AT,
        "status": "academic-reference-citation-only",
        "reuseNote": "Functivo text is independently authored and this source is cited for factual and educational cross-checking only. No OpenStax wording, figure, image, table, exercise or other protected material is reproduced or adapted. Chemistry 2e carries CC BY-NC-SA 4.0 terms; no commercial reuse rights or permission for AI/LLM ingestion are claimed. Any future reuse or adaptation requires separate license review and applicable permission.",
        "reuseNoteAr": "نص Functivo مؤلف بصورة مستقلة، ويُستشهد بمصدر OpenStax للتحقق العلمي والتعليمي فقط. لم يُنسخ أو يُشتق أي نص أو شكل أو صورة أو جدول أو تمرين أو مادة محمية. يخضع Chemistry 2e لشروط CC BY-NC-SA 4.0؛ ولا يدّعي المشروع حق إعادة الاستخدام التجاري أو الإذن بإدخال المحتوى إلى خدمات الذكاء الاصطناعي. أي إعادة استخدام أو اشتقاق مستقبلي يتطلب مراجعة ترخيص منفصلة والأذونات اللازمة.",
        "license": "CC BY-NC-SA 4.0; citation/reference only; no reuse or AI ingestion."
    }


def libretexts_metal_source() -> dict:
    return {
        "id": "libretexts-metallic-bonding-westminster",
        "title": "Chemistry LibreTexts — Metallic Bonding (Westminster College)",
        "publisher": "Chemistry LibreTexts / Westminster College",
        "url": LIBRETEXTS_METAL,
        "usedFor": "التحقق من نموذج الترابط الفلزي والإلكترونات غير المتمركزة وارتباط ذلك بالتوصيل والليونة؛ مع التعامل مع نموذج بحر الإلكترونات بوصفه نموذجًا تمهيديًا لا وصفًا كموميًا كاملًا.",
        "usedForEn": "Cross-check of the introductory metallic-bonding model, delocalized electrons, and links to conductivity and malleability; the electron-sea picture is treated as an introductory model, not a complete quantum description.",
        "verifiedAt": VERIFIED_AT,
        "status": "academic-reference-citation-only",
        "reuseNote": "Functivo wording is independently authored; this page is cited for factual cross-checking only. No text, figures or images are reproduced or adapted. The source's applicable license is not relied on for redistribution in this record.",
        "reuseNoteAr": "صياغة Functivo مستقلة، ويُستشهد بهذه الصفحة للتحقق من الحقائق فقط. لم يُنسخ أو يُشتق نص أو شكل أو صورة. لا يعتمد هذا السجل على ترخيص المصدر لإعادة توزيع محتواه.",
        "license": "Citation/link only; no source content reused."
    }


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", str(s)).casefold()
    s = "".join(ch for ch in s if not unicodedata.combining(ch))
    return re.sub(r"[^\w\d]+", "", s, flags=re.UNICODE)

COMMON_AR = "تُقرأ هذه المعلومة ضمن سياقها الكيميائي المحدد، مع التمييز بين النموذج التفسيري والقياس التجريبي، وبين الرمز الاصطلاحي والخاصية الفيزيائية. لا يجوز تعميم المثال على جميع المواد أو اعتبار القيمة التقريبية ثابتًا عامًا خارج الشروط المذكورة."
COMMON_EN = "Interpret this information within its stated chemical context, distinguishing a useful model from an experimental measurement and a symbolic convention from a physical property. Do not generalize an illustrative example to every substance or treat an approximate value as universal outside the stated conditions."

# Each entry is deliberately specific: no inferred numerical thresholds or unsupported universal rules.
DATA = [
{
"id":"metallic-bond","ar":"الرابطة الفلزية","en":"Metallic Bond","a":["الترابط الفلزي","الرابطة المعدنية"],"ae":["metallic bonding","metal bond"],
"summary_ar":"ترابط ممتد في المواد الفلزية ينشأ من التجاذب بين مراكز فلزية موجبة وإلكترونات تكافؤ غير متمركزة على ذرة واحدة.","summary_en":"Extended bonding in metallic materials arising from attraction between positive metal cores and delocalized valence electrons.",
"desc_ar":"الرابطة الفلزية وصف للترابط داخل الفلز الصلب، حيث لا تُحصر إلكترونات التكافؤ في زوج رابط بين ذرتين محددتين. يفسر النموذج التمهيدي شبكة من المراكز الفلزية الموجبة وسط حالات إلكترونية ممتدة أو غير متمركزة، ويُستخدم لفهم بعض خواص الفلزات الجماعية.",
"desc_en":"Metallic bonding describes cohesion in a metallic solid where valence electrons are not confined to localized pairs between two specified atoms. Introductory models picture positive metal cores associated with delocalized electronic states extending through the solid, helping explain collective properties of metals.",
"mechanism_ar":"يُستخدم أحيانًا نموذج بحر الإلكترونات لتصوير إلكترونات التكافؤ المتحركة نسبيًا حول شبكة من المراكز الموجبة. هذا تبسيط تعليمي؛ فالوصف الحديث للفلزات يعتمد على البنية البلورية والحالات أو النطاقات الإلكترونية، ولا يعني وجود سائل حرفي من الإلكترونات.",
"mechanism_en":"The electron-sea model is often used to picture mobile or delocalized valence electrons associated with a lattice of positive metal cores. This is an introductory simplification: modern descriptions also require the crystal structure and electronic bands, and the model does not imply a literal liquid of electrons.",
"example_ar":"تُفسر الإلكترونات غير المتمركزة قدرة الفلزات على توصيل التيار والحرارة، كما يساعد عدم اتجاه الترابط في تفسير قابلية كثير من الفلزات للطرق والسحب. تختلف شدة الترابط والخواص الفعلية بين الفلزات ولا تُستنتج من عدد إلكترونات التكافؤ وحده.",
"example_en":"Delocalized electronic states help account for electrical and thermal conductivity, while the nonlocalized character of metallic bonding helps explain why many metals can be shaped by hammering or drawing. Bonding strength and measured properties vary among metals and cannot be inferred from valence-electron count alone.",
"limit_ar":"الرابطة الفلزية ليست رابطة تساهمية محلية عادية ولا تجاذبًا بين أيونين منفصلين. نموذج بحر الإلكترونات مفيد للتعليم لكنه لا يقدم وحده وصفًا كميًا للصلادة أو درجات الانصهار أو التوصيل، كما أن السبائك والبنى المختلفة تحتاج تحليلًا أكثر تخصصًا.",
"limit_en":"Metallic bonding is neither an ordinary localized covalent bond nor simply the attraction between an isolated pair of ions. The electron-sea picture is useful pedagogically but cannot by itself quantify hardness, melting points, or conductivity; alloys and different crystal structures require more detailed treatment.",
"fields":[("نوع الترابط","Bonding context","مواد فلزية صلبة وشبكات بلورية","Metallic solids and crystalline lattices"),("الوصف التمهيدي","Introductory model","مراكز موجبة وإلكترونات تكافؤ غير متمركزة","Positive cores and delocalized valence electrons"),("خواص مرتبطة","Associated properties","التوصيل الكهربائي والحراري وقابلية الطرق والسحب","Electrical and thermal conductivity; malleability and ductility")],
"related":["chemical-bond","sodium-element","iron-element","valence-electrons","electron-configuration","periodic-table"],"src":["metal","metal2"]
},
{
"id":"coordinate-covalent-bond","ar":"الرابطة التناسقية","en":"Coordinate Covalent Bond","a":["الرابطة التساهمية التناسقية","رابطة تناسقية"],"ae":["coordinate bond","coordinate covalence","donor-acceptor bond"],
"summary_ar":"رابطة تساهمية يتكون زوجها الإلكتروني الرابط من مانح واحد عند تكوّن الرابطة بين المانح والمستقبِل.","summary_en":"A covalent bond formed when both electrons in the shared pair are supplied by one donor in the donor–acceptor association.",
"desc_ar":"في الترابط التناسقي يقدّم طرف مانح زوجًا إلكترونيًا إلى طرف مستقبِل قادر على قبوله، مثل تفاعل قاعدة لويس مع حمض لويس. يصف المصطلح طريقة نشوء الرابطة أو تكوّن المعقّد، ولا يعني أن الرابطة الناتجة تظل فئة فيزيائية مختلفة بالضرورة عن رابطة تساهمية أخرى.",
"desc_en":"In coordinate bonding, a donor supplies an electron pair to an acceptor that can accommodate it, as in association of a Lewis base with a Lewis acid. The term describes how the bond or adduct is formed; it does not mean that the resulting bond must remain physically distinct from other covalent bonds.",
"mechanism_ar":"يمتلك المانح زوجًا غير رابط متاحًا، بينما يملك المستقبِل مدارًا أو موضعًا مناسبًا لاستقباله. بعد تكوّن الرابطة تتوزع الكثافة الإلكترونية وفق البنية والطاقة والتآثرات الكاملة؛ لذلك لا تُحدَّد خواص الرابطة النهائية من أصل الإلكترونين وحده.",
"mechanism_en":"The donor has an available lone pair, while the acceptor has a suitable orbital or electron-deficient site. After the bond forms, electron density is determined by the complete structure, energies, and interactions; the original source of the two electrons alone does not define the final bond properties.",
"example_ar":"يمكن تمثيل تكوّن أيون الأمونيوم من NH₃ وH⁺ بوصفه مثالًا تعليميًا: يقدّم النيتروجين زوجًا غير رابط إلى البروتون. كما تظهر روابط تناسقية في معقّدات الفلزات الانتقالية عندما تتبرع الليغاندات بأزواج إلكترونية إلى الفلز المركزي.",
"example_en":"Formation of ammonium from NH₃ and H⁺ is a common teaching example: nitrogen donates its lone pair to the proton. Coordinate bonding also occurs in metal complexes when ligands donate electron pairs to a central metal center.",
"limit_ar":"يجب عدم مساواة الرابطة التناسقية بفكرة أن أحد الطرفين يملك شحنة موجبة دائمًا أو أن الرابطة أضعف دائمًا. كما أن مصطلح dative bond يُعد قديمًا في مدخل IUPAC المرتبط؛ والأدق شرح دور المانح والمستقبِل وسياق المعقّد.",
"limit_en":"Do not infer that the acceptor must always carry a positive charge or that a coordinate bond is inherently weaker. The IUPAC entry treats “dative bond” as obsolete terminology; it is clearer to describe the donor, acceptor, and chemical environment.",
"fields":[("نوع الرابطة","Bond class","تساهمية ضمن تآثر مانح–مستقبِل","Covalent bond in a donor–acceptor association"),("مصدر الزوج الرابط","Electron-pair origin","يقدّمه المانح عند تكوّن الرابطة","Both electrons are supplied by the donor at formation"),("أمثلة","Examples","NH₄⁺ ومعقّدات الفلزات","NH₄⁺ and metal complexes")],
"related":["chemical-bond","covalent-bond","acid","base","lewis-structure","lone-electron-pair","molecule"],"src":["coordination","7.3"]
},
{
"id":"polar-covalent-bond","ar":"الرابطة التساهمية القطبية","en":"Polar Covalent Bond","a":["الرابطة القطبية","تساهمية قطبية"],"ae":["polar covalent bonding","polar bond"],
"summary_ar":"رابطة تساهمية تكون فيها الكثافة الإلكترونية المشتركة غير موزعة بالتساوي بسبب اختلاف جذب الذرتين للإلكترونات.","summary_en":"A covalent bond with an unequal electron-density distribution because the bonded atoms attract the shared electrons differently.",
"desc_ar":"تنشأ الرابطة التساهمية القطبية عندما تشترك ذرتان في إلكترونات رابطة مع انجذاب أكبر للكثافة الإلكترونية نحو إحداهما. ينتج عن ذلك استقطاب للرابطة وشحنات جزئية δ− وδ+، لا انتقال كامل للإلكترونات كما في النموذج الأيوني المثالي. وتعتمد درجة الاستقطاب على الذرتين والبيئة الكيميائية.",
"desc_en":"A polar covalent bond occurs when two atoms share bonding electrons unequally because one attracts the shared electron density more strongly. The bond becomes polarized, producing partial charges δ− and δ+, rather than the complete electron transfer of an idealized ionic model. The degree of polarization depends on the atoms and chemical environment.",
"mechanism_ar":"تُستخدم السالبية الكهربائية للمقارنة النوعية بين قدرة الذرات على جذب إلكترونات الرابطة. كلما ازداد الاختلاف غالبًا ازداد استقطاب الرابطة، لكن لا توجد عتبة رقمية واحدة تصلح للفصل القطعي بين التساهمية القطبية والأيونية في جميع المركبات.",
"mechanism_en":"Electronegativity is used to compare, qualitatively, how strongly bonded atoms attract shared electrons. A larger difference often corresponds to greater bond polarization, but no single numerical cutoff separates polar covalent from ionic bonding for every compound.",
"example_ar":"في رابطة H–Cl تنجذب الكثافة الإلكترونية نحو الكلور الأكثر سالبية، فيحمل الهيدروجين شحنة جزئية موجبة والكلور شحنة جزئية سالبة. أما الرابطة O–H في الماء فهي قطبية أيضًا، لكن قطبية الجزيء الكلي تحتاج مراعاة شكل الجزيء واتجاهات الروابط.",
"example_en":"In H–Cl, electron density is shifted toward the more electronegative chlorine, leaving hydrogen partially positive and chlorine partially negative. O–H bonds in water are also polar, but the polarity of the whole molecule additionally depends on molecular shape and the directions of its bond dipoles.",
"limit_ar":"لا تعني الرابطة القطبية بالضرورة أن الجزيء كله قطبي؛ فقد تتلاشى عزوم روابط متماثلة في ترتيب هندسي متناظر مثل CO₂. كذلك فإن الشحنات الجزئية ليست شحنات أيونية كاملة، ولا ينبغي استنتاجها من فرق السالبية وحده دون مراعاة السياق.",
"limit_en":"A polar bond does not necessarily make the whole molecule polar: equivalent bond dipoles can cancel in a symmetric geometry such as CO₂. Partial charges are not full ionic charges, and bond polarity should not be inferred from an electronegativity difference alone without chemical context.",
"fields":[("توزيع الإلكترونات","Electron distribution","مشاركة غير متساوية للكثافة الإلكترونية","Unequal sharing of electron density"),("الرموز الشائعة","Common notation","δ− على الطرف الأكثر جذبًا وδ+ على الآخر","δ− at the more electron-attracting end and δ+ at the other"),("مفهوم مرتبط","Related concept","السالبية الكهربائية وعزم الرابطة","Electronegativity and bond dipole")],
"related":["covalent-bond","electronegativity","bond-dipole-moment","molecular-polarity","chemical-bond"],"src":["7.2","7.6"]
},
{
"id":"nonpolar-covalent-bond","ar":"الرابطة التساهمية غير القطبية","en":"Nonpolar Covalent Bond","a":["الرابطة التساهمية النقية","الرابطة غير القطبية"],"ae":["pure covalent bond","nonpolar covalent bonding"],
"summary_ar":"رابطة تساهمية يكون فيها توزيع إلكترونات الرابطة متماثلًا أو متقاربًا جدًا بين الذرتين.","summary_en":"A covalent bond in which bonding electron density is shared equally or nearly equally between the bonded atoms.",
"desc_ar":"في الرابطة التساهمية غير القطبية تتشارك الذرتان الكثافة الإلكترونية بصورة متماثلة أو قريبة من التماثل، لذلك لا ينشأ عادةً عزم ثنائي قطب صافٍ للرابطة. يظهر ذلك بوضوح في الجزيئات ثنائية الذرة المتماثلة مثل H₂ وN₂ وCl₂، مع أن السياق البنيوي يظل مهمًا في الأنظمة الأكبر.",
"desc_en":"In a nonpolar covalent bond, the bonded atoms share electron density symmetrically or nearly symmetrically, so the bond generally has no net dipole. This is clear in homonuclear diatomic molecules such as H₂, N₂, and Cl₂, although structural context remains important in larger systems.",
"mechanism_ar":"عندما تكون الذرتان متماثلتين تكون السالبية الكهربائية متساوية على المقياس نفسه، فتتوزع الكثافة الإلكترونية بينهما بالتساوي في التقريب المعتاد. وقد تكون رابطة بين ذرتين مختلفتين ضعيفة الاستقطاب إذا كان اختلاف قدرتهما على جذب الإلكترونات صغيرًا.",
"mechanism_en":"For identical atoms, electronegativity is equal on the same scale, so the usual model gives equal electron sharing. A bond between different atoms can also be only weakly polarized when their electron-attracting tendencies are similar.",
"example_ar":"رابطة H–H في H₂ ورابطة Cl–Cl في Cl₂ مثالان على الرابطة التساهمية غير القطبية. لا تحمل الرابطة في هذين المثالين طرفًا δ+ وآخر δ− ناتجين عن استقطاب دائم، بخلاف رابطة H–Cl.",
"example_en":"The H–H bond in H₂ and the Cl–Cl bond in Cl₂ are examples of nonpolar covalent bonds. In these examples, the bond does not have persistent δ+ and δ− ends caused by unequal sharing, unlike the H–Cl bond.",
"limit_ar":"يصف المصطلح قطبية الرابطة نفسها لا قطبية الجزيء تلقائيًا. فقد يحتوي جزيء على روابط غير قطبية مع توزيع شحنة كلي معقد، كما قد يكون الجزيء غير قطبي رغم احتوائه على روابط قطبية تتعادل عزومها بسبب التناظر.",
"limit_en":"The term describes the polarity of a bond, not automatically the polarity of a whole molecule. A molecule may contain nonpolar bonds yet have a more complex charge distribution, and a molecule with polar bonds may still be nonpolar if symmetry cancels their dipoles.",
"fields":[("توزيع الإلكترونات","Electron distribution","متماثل أو شبه متماثل","Symmetric or nearly symmetric"),("أمثلة","Examples","H₂ وN₂ وCl₂","H₂, N₂ and Cl₂"),("العزم الرابط","Bond dipole","يساوي صفرًا في النموذج المتماثل","Zero in the symmetric idealized case")],
"related":["covalent-bond","electronegativity","polar-covalent-bond","bond-dipole-moment","molecular-polarity"],"src":["7.2","7.6"]
},
{
"id":"lewis-structure","ar":"تركيب لويس","en":"Lewis Structure","a":["بنية لويس","الصيغة البنائية الإلكترونية للويس"],"ae":["Lewis formula","electron-dot structure","Lewis dot structure"],
"summary_ar":"تمثيل ثنائي الأبعاد لإلكترونات التكافؤ والروابط والأزواج غير الرابطة في ذرة أو جزيء أو أيون متعدد الذرات.","summary_en":"A two-dimensional representation of valence electrons, bonds, and nonbonding pairs in an atom, molecule, or polyatomic ion.",
"desc_ar":"يُظهر تركيب لويس إلكترونات التكافؤ حول الرموز الكيميائية؛ وتمثل أزواج الإلكترونات بين الذرات روابط تساهمية، بينما تظهر الأزواج غير الرابطة قرب الذرة. تساعد هذه الرسوم في حساب الروابط والشحنات الشكلية وصيغ الرنين، لكنها لا تمثل الشكل الفراغي الحقيقي وحدها.",
"desc_en":"A Lewis structure shows valence electrons around chemical symbols. Electron pairs placed between atoms represent covalent bonds, while nonbonding pairs are shown beside atoms. These drawings help analyze bonding, formal charges, and resonance, but do not by themselves represent the true three-dimensional molecular shape.",
"mechanism_ar":"يبدأ رسم التركيب عادةً بحصر إلكترونات التكافؤ الكلية مع تعديل العدد بحسب شحنة الأيون، ثم اختيار الهيكل الذري وربط الذرات وإكمال الأزواج وتقييم الشحنات الشكلية. تُراجع القاعدة الثمانية مع استثناءات الهيدروجين والجزيئات ناقصة الإلكترونات والفردية والموسعة.",
"mechanism_en":"A typical construction begins by counting total valence electrons, adjusted for ionic charge, then selecting an atom framework, placing bonds and lone pairs, and checking formal charges. The octet guideline is considered alongside hydrogen's duet and electron-deficient, odd-electron, and hypervalent cases.",
"example_ar":"يمكن تمثيل الماء H₂O بذرة أكسجين مركزية ترتبط بذرتي هيدروجين، وعلى الأكسجين زوجان غير رابطين. يفسر الرسم عدد الروابط والأزواج، ثم تُستخدم نظرية تنافر أزواج إلكترونات غلاف التكافؤ لتقدير الشكل المنحني للجزيء.",
"example_en":"Water, H₂O, can be drawn with a central oxygen bonded to two hydrogen atoms and bearing two lone pairs. The drawing accounts for bonds and electron pairs; VSEPR reasoning is then used to predict the molecule's bent shape.",
"limit_ar":"تركيب لويس نموذج محاسبي للإلكترونات وليس صورة فوتوغرافية أو خريطة كثافة إلكترونية. لا يعطي أطوال الروابط أو زواياها الدقيقة، وقد تتطلب بعض الأنواع عدة صيغ رنين؛ ولا يجوز تفسير سهم الرنين ذي الرأسين على أنه اتزان كيميائي.",
"limit_en":"A Lewis structure is an electron-bookkeeping model, not a photograph or an electron-density map. It does not provide exact bond lengths or angles, and some species require multiple resonance forms. The double-headed resonance arrow must not be mistaken for a chemical-equilibrium arrow.",
"fields":[("ما يظهر","What is represented","إلكترونات التكافؤ والروابط والأزواج غير الرابطة","Valence electrons, bonds and lone pairs"),("الاستخدام","Use","تحليل الروابط والشحنات الشكلية والرنين","Bonding, formal-charge and resonance analysis"),("الحد الهندسي","Geometric limitation","لا يحدد الشكل الفراغي وحده","Does not determine 3D shape by itself")],
"related":["valence-electrons","electron","covalent-bond","lone-electron-pair","formal-charge","resonance-form","vsepr-theory","molecule"],"src":["lewis","7.3"]
},
{
"id":"lone-electron-pair","ar":"الزوج الإلكتروني غير الرابط","en":"Lone Electron Pair","a":["زوج حر من الإلكترونات","زوج إلكتروني حر","الأزواج غير الرابطة"],"ae":["lone pair","nonbonding electron pair","unshared pair"],
"summary_ar":"زوج من إلكترونات التكافؤ يبقى مرتبطًا بذرة واحدة ولا يشارك مباشرةً في رابطة تساهمية بين ذرتين.","summary_en":"A pair of valence electrons associated with one atom and not directly shared in a covalent bond between two atoms.",
"desc_ar":"الزوج الإلكتروني غير الرابط زوج من إلكترونات التكافؤ لا يُمثل رابطة بين ذرتين في تركيب لويس. يبقى منسوبًا إلى ذرة واحدة ضمن هذا النموذج، ويسهم في التوزيع الإلكتروني حول الذرة المركزية، وقد يؤثر في شكل الجزيء وزوايا الروابط بسبب تنافر مناطق الكثافة الإلكترونية.",
"desc_en":"A lone electron pair is a pair of valence electrons not represented as a bond between two atoms in a Lewis structure. It is assigned to one atom in that model, contributes to the electron-domain arrangement around a central atom, and can affect molecular shape and bond angles through electron-domain repulsions.",
"mechanism_ar":"في نموذج VSEPR تُحسب الأزواج غير الرابطة مناطق كثافة إلكترونية حول الذرة المركزية. وغالبًا تشغل حيزًا زاويًا أكبر من زوج رابط، لذلك يمكن أن تضغط زوايا الروابط المجاورة؛ لكن تقدير الزوايا يحتاج معرفة جميع مناطق الكثافة والذرات المرتبطة.",
"mechanism_en":"In VSEPR reasoning, lone pairs count as regions of electron density around a central atom. They often occupy more angular space than bonding regions and can compress neighboring bond angles; estimating a shape requires counting all electron domains and attached atoms.",
"example_ar":"في الماء يوجد زوجان غير رابطين على الأكسجين، بينما يوجد زوج غير رابط واحد على النيتروجين في NH₃. يفسر هذا الاختلاف لماذا يكون شكل الماء منحنيًا وشكل الأمونيا هرميًا ثلاثيًا، رغم أن لكل ذرة مركزية أربع مناطق إلكترونية في النموذج.",
"example_en":"Water has two lone pairs on oxygen, while NH₃ has one lone pair on nitrogen. This difference helps explain why water is bent and ammonia is trigonal pyramidal, even though each central atom has four electron domains in the introductory model.",
"limit_ar":"لا يعني وصف الزوج بأنه غير رابط أنه لا يؤثر في الترابط أو التفاعلية؛ فهو قد يشارك في تكوين رابطة تناسقية أو تفاعل كيميائي. كما أن مواقع الأزواج في رسم لويس تمثيل تقريبي وليست مدارات ثابتة مرسومة في الفراغ.",
"limit_en":"Calling a pair nonbonding does not mean it is irrelevant to bonding or reactivity; it may be donated in coordinate-bond formation or participate in chemical reactions. Positions in Lewis drawings are schematic and are not fixed orbitals drawn in space.",
"fields":[("نوع الإلكترونات","Electron type","إلكترونا تكافؤ غير مشاركين مباشرةً في رابطة","Two valence electrons not directly used as a bond"),("التمثيل","Representation","زوج نقاط قرب الذرة في تركيب لويس","A pair of dots beside an atom in a Lewis structure"),("أثر بنيوي","Structural effect","يؤثر في هندسة مناطق الإلكترونات والشكل الجزيئي","Affects electron-domain geometry and molecular shape")],
"related":["lewis-structure","valence-electrons","vsepr-theory","electron-pair-geometry","molecular-geometry","coordinate-covalent-bond"],"src":["7.3","7.6"]
},
{
"id":"octet-rule","ar":"قاعدة الثمانية","en":"Octet Rule","a":["قاعدة الثمانيات","قاعدة اكتمال الثمانية"],"ae":["octet guideline","octet rule in chemistry"],
"summary_ar":"قاعدة إرشادية تفيد بأن كثيرًا من ذرات العناصر الرئيسية تميل إلى ترتيبات تكافؤ تحيط فيها ثمانية إلكترونات.","summary_en":"A guideline that many main-group atoms tend to form arrangements with eight valence-shell electrons around them.",
"desc_ar":"تُستخدم قاعدة الثمانية في الكيمياء التمهيدية لتفسير عدد شائع من الروابط في مركبات العناصر الرئيسية؛ إذ تميل ذرات كثيرة إلى اكتساب أو فقد أو مشاركة إلكترونات للوصول إلى ترتيب تكافؤ شبيه بالغاز النبيل. هي قاعدة مفيدة وليست قانونًا عامًا يصف كل الذرات أو المركبات.",
"desc_en":"The octet rule is an introductory guideline for explaining common bonding patterns of main-group elements. Many atoms gain, lose, or share electrons to reach a valence arrangement resembling a noble-gas configuration. It is useful, but it is not a universal law for every atom or compound.",
"mechanism_ar":"يُطبّق المبدأ غالبًا عند بناء تراكيب لويس، مع عد إلكترونات التكافؤ حول كل ذرة وفق طريقة التمثيل. للهيدروجين قاعدة ثنائية مستقرة في نماذج كثيرة، كما توجد ذرات ناقصة الثمانية وأنواع ذات عدد فردي من الإلكترونات وأنواع فائقة التكافؤ.",
"mechanism_en":"The guideline is often applied while constructing Lewis structures by counting valence electrons around each atom. Hydrogen commonly follows a duet pattern, and important exceptions include electron-deficient species, odd-electron species, and hypervalent structures.",
"example_ar":"في CH₄ تشترك ذرة الكربون في أربع روابط تساهمية، فيُحسب حولها ثمانية إلكترونات رابطة في نموذج لويس. أما BF₃ فيُعد مثالًا تعليميًا لمركب تكون فيه ذرة البورون ناقصة الثمانية، فلا يصح فرض القاعدة عليه قسرًا.",
"example_en":"In CH₄, carbon forms four covalent bonds and is counted as having eight shared electrons around it in a Lewis model. BF₃ is a standard electron-deficient example in which boron has fewer than eight electrons, so the rule must not be forced onto it.",
"limit_ar":"لا تستخدم القاعدة وحدها لتوقع الاستقرار أو شكل الجزيء أو مسار التفاعل. وقد تكون معالجة مركبات عناصر الدورة الثالثة وما بعدها أو المعقّدات الفلزية أكثر تعقيدًا من قاعدة الثمانية؛ لذا تُستعمل مع نماذج وبراهين مناسبة.",
"limit_en":"The rule alone does not predict stability, molecular shape, or reaction pathways. Compounds involving elements in later periods and metal complexes can require descriptions beyond a simple octet count, so the guideline must be combined with appropriate models and evidence.",
"fields":[("طبيعة القاعدة","Rule status","إرشاد تعليمي لا قانون مطلق","An educational guideline, not an absolute law"),("النمط الشائع","Common pattern","ثمانية إلكترونات تكافؤ حول كثير من ذرات العناصر الرئيسية","Eight valence electrons around many main-group atoms"),("استثناءات","Exceptions","الهيدروجين وBF₃ والجذور الحرة وبعض الأنواع فائقة التكافؤ","Hydrogen, BF₃, radicals and some hypervalent species")],
"related":["lewis-structure","valence-electrons","covalent-bond","formal-charge","resonance-form"],"src":["7.3","7.4"]
},
{
"id":"formal-charge","ar":"الشحنة الشكلية","en":"Formal Charge","a":["الشحنة الصورية","الشحنة الرسمية للذرة"],"ae":["formal atomic charge","Lewis formal charge"],
"summary_ar":"كمية حسابية تُسند إلى ذرة في تركيب لويس بافتراض تقاسم إلكترونات الروابط بالتساوي.","summary_en":"A bookkeeping quantity assigned to an atom in a Lewis structure by assuming bonding electrons are shared equally.",
"desc_ar":"الشحنة الشكلية أداة محاسبية لتقييم تراكيب لويس؛ تُحسب من إلكترونات التكافؤ في الذرة الحرة مطروحًا منها الإلكترونات غير الرابطة ونصف إلكترونات الروابط وفق الصيغة الاصطلاحية. تساعد في مقارنة صيغ محتملة، لكنها لا تمثل بالضرورة الشحنة الفيزيائية الفعلية أو توزيع الكثافة الإلكترونية.",
"desc_en":"Formal charge is an electron-bookkeeping tool for evaluating Lewis structures. It is calculated from the valence electrons of the free atom minus nonbonding electrons and half the bonding electrons under the formal equal-sharing convention. It helps compare candidate structures but is not necessarily the atom's actual physical charge or electron-density distribution.",
"mechanism_ar":"الصيغة الشائعة هي: الشحنة الشكلية = إلكترونات التكافؤ للذرة الحرة − الإلكترونات غير الرابطة − نصف إلكترونات الروابط. يجب أن يساوي مجموع الشحنات الشكلية الشحنة الكلية للجزيء أو الأيون، مع استخدام عدد إلكترونات الروابط كاملًا قبل أخذ النصف.",
"mechanism_en":"A common expression is: formal charge = valence electrons of the free atom − nonbonding electrons − one-half of bonding electrons. The sum of formal charges must equal the total charge of the molecule or ion; count all bonding electrons before assigning one-half.",
"example_ar":"في تركيب لويس للأمونيوم NH₄⁺ تُسند عادةً شحنة شكلية موجبة إلى النيتروجين وفق عد الإلكترونات في هذا التمثيل، وتكون شحنات الهيدروجين صفرًا. مجموع الشحنات الشكلية يساوي +1، وهي شحنة الأيون الكلية.",
"example_en":"In a Lewis structure of NH₄⁺, nitrogen is assigned a positive formal charge under the electron-counting convention, while the hydrogen atoms have zero formal charge. The formal charges sum to +1, matching the overall ion charge.",
"limit_ar":"الشحنة الشكلية تختلف عن الشحنة الجزئية δ وعن حالة الأكسدة؛ فلكل منها قواعد وهدف مختلفان. لا يجوز اعتبار رسم الشحنة الشكلية قياسًا تجريبيًا لكثافة الشحنة أو استخدامه وحده لتحديد قطبية الجزيء.",
"limit_en":"Formal charge differs from partial charge δ and oxidation state; each uses a different convention and serves a different purpose. A formal-charge drawing is not an experimental measurement of charge density and cannot alone determine molecular polarity.",
"fields":[("الصيغة","Expression","VE − NBE − ½(BE)","VE − NBE − ½(BE)"),("الافتراض","Convention","تقاسم إلكترونات الرابطة بالتساوي","Equal allocation of bonding electrons"),("قيد التحقق","Consistency check","مجموع الشحنات يساوي الشحنة الكلية للنوع","Sum equals the overall charge of the species")],
"related":["lewis-structure","resonance-form","oxidation-state","electron","chemical-bond"],"src":["formal_charge","7.4"]
},
{
"id":"resonance-form","ar":"صيغة الرنين","en":"Resonance Form","a":["بنية رنينية","صيغة مساهمة في الرنين","تراكيب الرنين"],"ae":["resonance structure","canonical structure","contributing structure"],
"summary_ar":"إحدى صيغ لويس المساهمة في وصف نوع لا يكفي تركيب لويس واحد لتمثيل توزيعه الإلكتروني.","summary_en":"One of multiple contributing Lewis structures used when a single Lewis structure is insufficient to describe a species' electronic structure.",
"desc_ar":"تُستخدم صيغ الرنين عندما يمكن رسم أكثر من تركيب لويس مع بقاء مواقع الذرات ثابتة واختلاف توزيع الإلكترونات أو الروابط. لا تعني الصيغ وجود جزيئات تتنقل بينها بالتتابع؛ بل تسهم الصيغ في وصف حالة إلكترونية واحدة أكثر تعقيدًا، وتُعرف الصورة الكلية بهجين الرنين.",
"desc_en":"Resonance forms are used when multiple Lewis structures can be drawn with the same arrangement of atoms but different electron or bond placements. They do not mean that a molecule alternates between separate structures; the forms contribute to a single electronic description commonly called the resonance hybrid.",
"mechanism_ar":"تُربط صيغ الرنين بسهم ذي رأسين ↔، ويجب ألا يختلط هذا الرمز بسهم الاتزان ⇌. تكون مساهمة الصيغ عادةً غير متساوية، وتُقيّم تراكيبها بمراعاة الشحنة الشكلية ومواقع الشحنات والسالبية الكهربائية والبنية الكيميائية.",
"mechanism_en":"Resonance forms are connected by a double-headed arrow, ↔, which must not be confused with the equilibrium arrow, ⇌. Contributions are often unequal and are assessed using formal charges, charge placement, electronegativity, and chemical structure.",
"example_ar":"يمكن تمثيل أيون النترات NO₃⁻ بعدة صيغ لويس متكافئة شكليًا تتغير فيها مواضع الرابطة المزدوجة والشحنة السالبة، مع ثبات ترتيب N وO. لا تكون رابطة N–O في الوصف الحقيقي رابطة مزدوجة ثابتة في موضع واحد وفق رسم واحد.",
"example_en":"The nitrate ion, NO₃⁻, can be represented by several formally equivalent Lewis contributors in which the double bond and negative formal charge appear in different positions while the N and O atom framework remains fixed. The actual description is not one permanently localized double bond chosen from a single drawing.",
"limit_ar":"لا تُفسَّر صيغ الرنين كمتماكبات بنيوية لأن اتصال الذرات لا يتغير، ولا كحالات اتزان كيميائي. كذلك لا تعني عبارة «هجين الرنين» أن البنية مزيج زمني من الرسوم، بل وصفًا كميًا لحالة إلكترونية واحدة.",
"limit_en":"Resonance forms are not structural isomers because atom connectivity is unchanged, and they are not chemical-equilibrium states. A resonance hybrid is not a time mixture of drawings; it is a description of one electronic state.",
"fields":[("ما الذي يتغير؟","What changes?","توزيع الإلكترونات أو مواضع الروابط في صيغ المساهمة","Electron distribution or bond placement among contributors"),("ما الذي يبقى ثابتًا؟","What stays fixed?","ترتيب اتصال الذرات","Atom connectivity"),("التمثيل الكلي","Overall description","هجين رنين لصنف كيميائي واحد","Resonance hybrid for one chemical species")],
"related":["lewis-structure","formal-charge","chemical-bond","molecule","chemical-formula"],"src":["resonance","7.4"]
},
{
"id":"bond-order","ar":"رتبة الرابطة","en":"Bond Order","a":["رتبة الترابط","عدد الروابط النسبي"],"ae":["bond multiplicity","bonding order"],
"summary_ar":"مؤشر نظري لدرجة الترابط بين ذرتين مقارنةً برابطة أحادية وفق تعريف النموذج المستخدم.","summary_en":"A theoretical index of the degree of bonding between two atoms relative to a single bond, under the model being used.",
"desc_ar":"رتبة الرابطة مقياس نظري لدرجة الترابط بين ذرتين. في تمثيل لويس التعليمي تشير الرابطة الأحادية والثنائية والثلاثية عادةً إلى رتبة 1 و2 و3، بينما قد ينتج عن الوصف بالمدارات الجزيئية أو الرنين مقدار كسري يعكس عدم تمركز الترابط أو مساهمة عدة تراكيب.",
"desc_en":"Bond order is a theoretical measure of the degree of bonding between two atoms. In introductory Lewis notation, single, double, and triple bonds commonly correspond to orders 1, 2, and 3. Molecular-orbital or resonance descriptions can yield fractional values reflecting delocalized bonding or contributions from multiple structures.",
"mechanism_ar":"في نظرية المدارات الجزيئية تُحسب رتبة الرابطة في الصيغة التمهيدية من نصف الفرق بين عدد إلكترونات المدارات الرابطة وعدد إلكترونات المدارات المضادة للرابطة. ينبغي تحديد النظرية والاصطلاح قبل مقارنة قيم الرتبة بين أنواع كيميائية مختلفة.",
"mechanism_en":"In elementary molecular-orbital theory, bond order is commonly calculated as one-half the difference between electrons in bonding and antibonding molecular orbitals. The model and convention must be stated before comparing bond-order values across different species.",
"example_ar":"في جزيء H₂ تكون الرابطة بين الذرتين أحادية في تمثيل لويس، أي رتبتها التعليمية 1. أما في بعض الأيونات متعددة الذرات مثل NO₃⁻ فيعطي وصف الرنين روابط متكافئة ذات رتبة متوسطة بدل تثبيت رابطة مفردة ومزدوجة في موضعين محددين.",
"example_en":"H₂ has a single H–H bond in Lewis notation, giving the usual introductory bond order of 1. In species such as NO₃⁻, resonance describes equivalent N–O bonds with an intermediate bond character rather than fixing one single and one double bond at specific positions.",
"limit_ar":"لا يُساوى بين رتبة الرابطة وقوة الرابطة أو طولها على نحو مطلق؛ توجد اتجاهات عامة داخل مجموعات متقاربة، لكن البيئة الذرية والشحنة والطور والنموذج تؤثر. والرتبة الكسرية ليست عدد روابط جزئية حرفية منفصلة.",
"limit_en":"Bond order is not universally identical to bond strength or length; trends may hold within comparable series, but atomic environment, charge, phase, and model matter. A fractional bond order does not represent separate literal fragments of a bond.",
"fields":[("الطبيعة","Nature","مؤشر نظري يعتمد على نموذج الترابط","A theoretical index dependent on the bonding model"),("ترميز لويس التمهيدي","Introductory Lewis notation","أحادية 1، ثنائية 2، ثلاثية 3","Single 1, double 2, triple 3"),("صيغة المدارات الجزيئية","Molecular-orbital expression","½ × (إلكترونات رابطة − إلكترونات مضادة للرابطة)","½ × (bonding electrons − antibonding electrons)")],
"related":["covalent-bond","lewis-structure","resonance-form","bond-length","bond-dissociation-energy"],"src":["bond_order","7.5"]
},
{
"id":"bond-length","ar":"طول الرابطة","en":"Bond Length","a":["مسافة الرابطة","المسافة بين مركزي الذرتين المرتبطتين"],"ae":["internuclear bond distance","bond distance"],
"summary_ar":"المسافة بين مركزي الذرتين المشاركتين في رابطة كيميائية، وفق تعريف وطريقة القياس المستخدمة.","summary_en":"The distance between the atomic centers involved in a chemical bond, according to the definition and measurement method used.",
"desc_ar":"طول الرابطة هو المسافة بين مركزي الذرتين الداخلتين في رابطة. تتأثر القيمة بنوع الذرتين ورتبة الرابطة والبيئة الجزيئية والحالة الاهتزازية ودرجة الحرارة وطريقة القياس؛ لذلك ينبغي إرفاق القيم التجريبية بالسياق والمنهج بدل التعامل معها كأرقام مطلقة لكل رابطة اسمية.",
"desc_en":"Bond length is the distance between the atomic centers involved in a bond. Its value depends on the atoms, bond order, molecular environment, vibrational state, temperature, and measurement method; reported experimental values should therefore be tied to their context and method rather than treated as universal constants for a bond label.",
"mechanism_ar":"يُستنتج طول الرابطة من تقنيات بنيوية وطيفية مختلفة، وقد لا تعطي الطرق المختلفة القيمة نفسها تمامًا لأن تعريف المسافة الملائم يتباين مع طريقة تحديد البنية. تُستخدم وحدة البيكومتر أو الأنغستروم في كثير من الجداول، مع توضيح الوحدة وطبيعة القيمة.",
"mechanism_en":"Bond lengths are derived from structural and spectroscopic methods. Different methods may yield slightly different values because the relevant definition of distance depends on how molecular geometry is determined. Picometres or ångströms are common units, and the unit and type of value should be stated.",
"example_ar":"يُقارن طول رابطة C–C أحادية بطول رابطة C=C ثنائية داخل سياقات كيميائية متقاربة، وغالبًا تكون الرابطة الثنائية أقصر. لكن هذا اتجاه عام لا يغني عن قيمة موثقة للمركب والطور وطريقة القياس المحددة.",
"example_en":"A C–C single bond is often compared with a C=C double bond in similar chemical settings; the double bond is generally shorter. This is a trend, not a substitute for a documented value for the specific compound, phase, and measurement method.",
"limit_ar":"قد تختلف أطوال الرابطة المقيسة باختلاف حيود الأشعة السينية أو حيود الإلكترونات أو المطيافية الميكروية وغيرها. لا تخلط بين طول الرابطة ونصف القطر الذري أو مجموع أنصاف الأقطار التجريبية دون تحديد اصطلاح القياس.",
"limit_en":"Measured bond lengths can differ among X-ray diffraction, electron diffraction, microwave spectroscopy, and other approaches. Do not confuse bond length with atomic radius or an assumed sum of radii unless the measurement convention is specified.",
"fields":[("التعريف","Definition","المسافة بين مركزي الذرتين","Distance between the atomic centers"),("وحدات شائعة","Common units","pm أو Å","pm or Å"),("عوامل مؤثرة","Influencing factors","نوع الذرات والرتبة والبنية وطريقة القياس","Atom types, bond order, structure and method")],
"related":["chemical-bond","bond-order","covalent-bond","molecule"],"src":["bond_length","7.5"]
},
{
"id":"bond-dissociation-energy","ar":"طاقة تفكك الرابطة","en":"Bond-Dissociation Energy","a":["طاقة انفصام الرابطة","إنثالبي تفكك الرابطة"],"ae":["bond dissociation enthalpy","homolytic bond dissociation energy"],
"summary_ar":"إنثالبي التفاعل لكل مول اللازم لكسر رابطة محددة في كيان جزيئي بعملية انشطار متماثل.","summary_en":"The enthalpy per mole required to break a specified bond in a molecular entity by homolytic cleavage.",
"desc_ar":"طاقة تفكك الرابطة، وفق تعريف IUPAC المرتبط بالانشطار المتماثل، هي الإنثالبي اللازم لكسر رابطة محددة بحيث يحصل كل طرف على إلكترون من زوج الرابطة. ترتبط القيمة بالكيان الجزيئي المحدد وبالرابطة والبيئة الكيميائية، وتُعبّر عادةً بوحدة kJ·mol⁻¹.",
"desc_en":"Under the IUPAC definition associated with homolysis, bond-dissociation energy is the enthalpy required to break a specified bond so that each fragment receives one electron from the bonding pair. The value is tied to the particular molecular entity, bond, and chemical environment, and is commonly expressed in kJ·mol⁻¹.",
"mechanism_ar":"في الانشطار المتماثل تنكسر الرابطة وتنتج جذور حرة أو أنواع تحمل إلكترونات منفردة بحسب بنية الجزيء. أما الانشطار غير المتماثل فينتج أيونات ويحتاج تعريفًا طاقيًا مختلفًا؛ لذا يجب ذكر نوع الانشطار وعدم إسقاط قيمة أحدهما على الآخر.",
"mechanism_en":"In homolytic cleavage, the bond breaks and the fragments receive one electron each, often producing radical species. Heterolytic cleavage instead produces ions and has a different energetic definition; the cleavage mode must be stated and values must not be interchanged.",
"example_ar":"يمكن وصف تفكك H₂ إلى ذرتي هيدروجين غازيتين بعملية انشطار متماثل لرابطة H–H. القيمة الموثقة تخص الحالة القياسية أو الظروف المبينة للمصدر، ولا ينبغي نقلها إلى رابطة H–H في بيئة جزيئية مختلفة دون مراجعة.",
"example_en":"Dissociation of gaseous H₂ into two gaseous hydrogen atoms is an example of homolytic cleavage of an H–H bond. A reported value belongs to the stated standard state or source conditions and should not be transferred uncritically to an H–H bond in a different molecular environment.",
"limit_ar":"تختلف طاقة تفكك رابطة محددة عن متوسط طاقات الروابط المستخدم تقديريًا في حساب إنثالبيات التفاعل، كما تختلف عن طاقة الرابطة الأيونية في شبكة بلورية. لا تُذكر قيمة عددية دون تحديد الجزيء ودرجة الحرارة والحالة وطريقة المرجع.",
"limit_en":"A specific bond-dissociation enthalpy differs from an average bond enthalpy used in approximate reaction calculations, and both differ from lattice-energy descriptions of ionic solids. Do not report a numerical value without specifying the molecule, temperature, state, and reference basis.",
"fields":[("الكمية","Quantity","إنثالبي تفكك لكل مول","Dissociation enthalpy per mole"),("نمط الانشطار في التعريف","Cleavage mode in the definition","متماثل (Homolytic)","Homolytic"),("وحدة شائعة","Common unit","kJ·mol⁻¹","kJ·mol⁻¹")],
"related":["covalent-bond","bond-order","chemical-reaction","energy-physics","bond-length"],"src":["bond_dissociation","7.5"]
},
{
"id":"vsepr-theory","ar":"نظرية تنافر أزواج إلكترونات غلاف التكافؤ","en":"Valence-Shell Electron-Pair Repulsion (VSEPR) Theory","a":["نظرية VSEPR","نظرية تنافر أزواج الإلكترونات"],"ae":["VSEPR theory","valence shell electron pair repulsion theory"],
"summary_ar":"نموذج يتوقع ترتيب مناطق الكثافة الإلكترونية حول ذرة مركزية بما يقلل التنافر بينها، ومنه يُستنتج الشكل الجزيئي.","summary_en":"A model that predicts the arrangement of electron-density regions around a central atom to reduce their repulsions, helping infer molecular shape.",
"desc_ar":"تستخدم نظرية VSEPR تنافر مناطق الكثافة الإلكترونية حول الذرة المركزية لتقدير ترتيبها الفراغي. تُحسب الروابط والأزواج غير الرابطة مناطق إلكترونية؛ والرابطة الأحادية أو الثنائية أو الثلاثية تُعد عادةً منطقة واحدة في هذا العد التمهيدي. تُستخدم النتيجة لتوقع هندسة أزواج الإلكترونات ثم مواقع الذرات.",
"desc_en":"VSEPR theory uses repulsions among electron-density regions around a central atom to estimate their spatial arrangement. Bonds and lone pairs count as electron domains; a single, double, or triple bond is generally counted as one domain in this introductory procedure. The result helps predict electron-pair geometry and then atom positions.",
"mechanism_ar":"تبدأ الطريقة برسم تركيب لويس، ثم عد مناطق الكثافة حول المركز، وتحديد هندسة المجال الإلكتروني، ثم استنتاج الشكل بعد استبعاد الأزواج غير الرابطة من وصف مواقع الذرات. تؤثر الأزواج المنفردة بقوة في الزوايا، كما تختلف المواضع المحورية والاستوائية في الهندسة ثنائية الهرم الثلاثي.",
"mechanism_en":"The procedure begins with a Lewis structure, counts electron-density domains around the central atom, identifies electron-domain geometry, and then derives molecular shape by considering atom positions rather than lone-pair locations. Lone pairs affect angles, and axial and equatorial sites differ in trigonal-bipyramidal arrangements.",
"example_ar":"في CH₄ توجد أربع مناطق رابطة ولا توجد أزواج منفردة على الكربون، فتكون هندسة المجالات والشكل الجزيئي رباعي السطوح. في NH₃ توجد ثلاث روابط وزوج منفرد؛ تبقى هندسة المجالات رباعية السطوح، لكن شكل الذرات هرمي ثلاثي.",
"example_en":"CH₄ has four bonding domains and no lone pair on carbon, so both electron-domain geometry and molecular shape are tetrahedral. NH₃ has three bonds and one lone pair: its electron-domain geometry remains tetrahedral, but its molecular shape is trigonal pyramidal.",
"limit_ar":"VSEPR أداة تنبؤية تقريبية وليست حسابًا كميًا عامًا للروابط والزوايا. قد لا تكفي وحدها للمعقّدات الانتقالية أو الأنظمة ذات إزالة التمركز أو الروابط متعددة المراكز؛ وعند الحاجة يلزم الرجوع إلى بيانات بنيوية أو نماذج إلكترونية أعمق.",
"limit_en":"VSEPR is an approximate predictive tool, not a universal quantitative calculation of bonds and angles. It may be insufficient on its own for transition-metal complexes, delocalized systems, or multicenter bonding; structural measurements or more detailed electronic models may be needed.",
"fields":[("النموذج","Model","تنافر مناطق الكثافة الإلكترونية","Repulsion among electron-density domains"),("المدخلات","Inputs","تركيب لويس وعدد الروابط والأزواج المنفردة","Lewis structure, bonds and lone pairs"),("الناتج","Output","هندسة مجالات الإلكترونات والشكل الجزيئي","Electron-domain geometry and molecular shape")],
"related":["lewis-structure","lone-electron-pair","electron-pair-geometry","molecular-geometry","chemical-bond"],"src":["7.6","7-key-terms"]
},
{
"id":"electron-pair-geometry","ar":"هندسة أزواج الإلكترونات","en":"Electron-Pair Geometry","a":["هندسة المجالات الإلكترونية","هندسة مناطق الكثافة الإلكترونية"],"ae":["electron-domain geometry","electron geometry"],
"summary_ar":"الترتيب الفراغي لجميع مناطق الكثافة الإلكترونية حول الذرة المركزية، بما فيها الروابط والأزواج المنفردة.","summary_en":"The spatial arrangement of all electron-density domains around a central atom, including bonds and lone pairs.",
"desc_ar":"هندسة أزواج الإلكترونات تصف مواقع مناطق الكثافة الإلكترونية حول الذرة المركزية، لا مواقع الذرات وحدها. تشمل مناطق الترابط والأزواج غير الرابطة، وتُستخدم ضمن VSEPR لتحديد الترتيب الذي يقلل التنافر؛ لذلك قد تختلف عن الشكل الجزيئي عندما توجد أزواج منفردة.",
"desc_en":"Electron-pair geometry describes the positions of electron-density domains around a central atom, not merely the positions of atoms. It includes bonding regions and lone pairs and is used in VSEPR to identify arrangements that reduce repulsion; it can therefore differ from molecular shape when lone pairs are present.",
"mechanism_ar":"في العد التمهيدي تمثل الرابطة الأحادية أو الثنائية أو الثلاثية منطقة واحدة، ويضاف كل زوج منفرد كمنطقة مستقلة. عدد المناطق يحدد أحد الترتيبات الأساسية: خطي أو مثلثي مستوٍ أو رباعي السطوح أو ثنائي الهرم الثلاثي أو ثماني السطوح.",
"mechanism_en":"In the introductory count, a single, double, or triple bond is one domain, and each lone pair is another domain. The total guides one of the basic arrangements: linear, trigonal planar, tetrahedral, trigonal bipyramidal, or octahedral.",
"example_ar":"لذرة الأكسجين في H₂O أربع مناطق إلكترونية: رابطتان وزوجان منفردان؛ لذلك هندسة أزواج الإلكترونات رباعية السطوح، بينما الشكل الجزيئي منحني لأننا لا نعد موضعي الأزواج المنفردة ضمن مواقع الذرات.",
"example_en":"The oxygen atom in H₂O has four electron domains: two bonds and two lone pairs. Its electron-pair geometry is tetrahedral, while the molecular shape is bent because lone-pair locations are not counted as atom positions in the molecular shape.",
"limit_ar":"لا تخلط بين هندسة أزواج الإلكترونات والشكل الجزيئي؛ فهما يتطابقان فقط في الحالة التمهيدية التي لا توجد فيها أزواج منفردة على الذرة المركزية. كما أن ترتيب المجالات لا يعطي وحده أطوال الروابط أو القيم الزاوية الدقيقة لكل مركب.",
"limit_en":"Do not confuse electron-pair geometry with molecular shape; in the introductory model they coincide when the central atom has no lone pairs. Domain arrangement alone also does not provide exact bond lengths or precise angles for every compound.",
"fields":[("ما الذي يُحسب؟","What is counted?","روابط وأزواج إلكترونية منفردة","Bonds and lone pairs"),("الأنماط الأساسية","Basic arrangements","خطي، مثلثي مستوٍ، رباعي السطوح، ثنائي الهرم الثلاثي، ثماني السطوح","Linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral"),("التمييز","Distinction","يشمل الإلكترونات؛ الشكل الجزيئي يشمل مواقع الذرات","Includes electron domains; molecular shape tracks atom positions")],
"related":["vsepr-theory","molecular-geometry","lone-electron-pair","lewis-structure"],"src":["7.6","7-key-terms"]
},
{
"id":"molecular-geometry","ar":"الشكل الجزيئي","en":"Molecular Geometry","a":["الهندسة الجزيئية","البنية الفراغية للجزيء"],"ae":["molecular shape","molecular structure geometry"],
"summary_ar":"الترتيب الفراغي لمواضع الذرات في الجزيء أو الأيون، مع عدم عد الأزواج غير الرابطة ذرات طرفية.","summary_en":"The three-dimensional arrangement of atom positions in a molecule or ion, excluding lone pairs from the set of atom locations.",
"desc_ar":"يصف الشكل الجزيئي الترتيب ثلاثي الأبعاد للذرات في الجزيء أو الأيون متعدد الذرات. يُستنتج عادةً من تركيب لويس ونموذج VSEPR بعد تحديد هندسة مجالات الإلكترونات ثم أخذ الأزواج المنفردة في الحسبان بوصفها مؤثرة في التنافر لا مواضع ذرية.",
"desc_en":"Molecular geometry describes the three-dimensional arrangement of atoms in a molecule or polyatomic ion. It is commonly inferred from a Lewis structure and VSEPR by identifying electron-domain geometry and then accounting for lone pairs as repulsive domains rather than atom positions.",
"mechanism_ar":"قد تتطابق هندسة المجالات الإلكترونية مع الشكل الجزيئي عند غياب الأزواج المنفردة على الذرة المركزية، وتختلف عند وجودها. ويؤثر الشكل في زوايا الروابط والتراكب المداري وخواص مثل قطبية الجزيء والتآثرات بين الجزيئات.",
"mechanism_en":"Electron-domain geometry can match molecular shape when the central atom has no lone pairs, but the two differ when lone pairs are present. Molecular shape affects bond angles, orbital overlap, and properties such as molecular polarity and intermolecular interactions.",
"example_ar":"يكون CH₄ رباعي السطوح، وNH₃ هرميًا ثلاثيًا، وH₂O منحنيًا. تشترك الأمثلة الثلاثة في أربع مناطق إلكترونية تقريبًا حول الذرة المركزية في نموذج VSEPR، لكن عدد الأزواج المنفردة يغير اسم الشكل الذي تصنعه مواقع الذرات.",
"example_en":"CH₄ is tetrahedral, NH₃ is trigonal pyramidal, and H₂O is bent. In the introductory VSEPR model, each has four electron domains around its central atom, but the number of lone pairs changes the shape formed by atom positions.",
"limit_ar":"الشكل الجزيئي ليس مجرد شكل رسم ثنائي الأبعاد، ولا تُستنتج قطبية الجزيء من الشكل وحده دون معرفة قطبية الروابط. وقد تحتاج الجزيئات المرنة والمعقّدات الفلزية والمواد الصلبة الممتدة إلى وصف بنيوي يتجاوز تصنيفات VSEPR البسيطة.",
"limit_en":"Molecular geometry is not merely the appearance of a two-dimensional drawing, and polarity cannot be inferred from shape alone without bond-polarity information. Flexible molecules, metal complexes, and extended solids may require structural descriptions beyond simple VSEPR categories.",
"fields":[("ما الذي يصفه؟","What it describes","مواقع الذرات ثلاثية الأبعاد","Three-dimensional atom positions"),("مدخلات شائعة","Common inputs","تركيب لويس وVSEPR","Lewis structure and VSEPR"),("خواص تتأثر به","Affected properties","زوايا الروابط والقطبية والتآثرات","Bond angles, polarity and interactions")],
"related":["vsepr-theory","electron-pair-geometry","molecular-polarity","lewis-structure","lone-electron-pair"],"src":["7.6","7-key-terms"]
},
]

# Remaining geometries and intermolecular terms share one carefully controlled
# bilingual authoring template. Every entry still supplies unique, explicit science.
MORE = [
("linear-molecular-geometry","الشكل الجزيئي الخطي","Linear Molecular Geometry",["هندسة جزيئية خطية","ترتيب خطي للذرات"],["linear molecular shape","linear geometry"],"شكل تكون فيه مواقع الذرات الطرفية على خط واحد حول الذرة المركزية، ويكون نموذج الزاوية المثالية 180°.","A shape in which terminal atom positions lie on one line through the central atom, with an idealized angle of 180°.","في نموذج VSEPR البسيط يظهر عادةً مع منطقتي ترابط ولا أزواج منفردة على الذرة المركزية (AX₂).","In the simple VSEPR model it commonly occurs with two bonding domains and no lone pairs on the central atom (AX₂).","يمثل CO₂ مثالًا جزيئيًا خطيًا؛ تقع ذرة الكربون في الوسط والأكسجينان على جهتين متقابلتين، فتكون زاوية O–C–O المثالية 180°.","CO₂ is a linear molecular example: carbon is central and the two oxygen atoms lie on opposite sides, giving an ideal O–C–O angle of 180°.","لا يعني الشكل الخطي أن كل رابطة في الجزيء غير قطبية؛ وقد توجد روابط قطبية تتعادل عزومها بسبب التناظر. كما يجب تمييز شكل الذرات من هندسة المجالات إذا احتوى المركز على أزواج منفردة.","Linear shape does not mean each bond is nonpolar; polar bond dipoles may cancel because of symmetry. Distinguish atom geometry from electron-domain geometry when lone pairs are present.",[("النموذج الشائع","Common model","AX₂؛ منطقتا ترابط","AX₂; two bonding domains"),("الزاوية المثالية","Ideal angle","180°","180°"),("مثال","Example","CO₂","CO₂")],["molecular-geometry","electron-pair-geometry","vsepr-theory","carbon-dioxide-compound"],["7.6","7-key-terms"]),
("trigonal-planar-geometry","الشكل المثلثي المستوي","Trigonal Planar Geometry",["هندسة مثلثية مستوية","ترتيب مثلثي مستوٍ"],["trigonal planar molecular shape","three-coordinate planar arrangement"],"شكل تقع فيه ثلاث ذرات طرفية في مستوى واحد حول الذرة المركزية، بزوايا مثالية تقارب 120° في النموذج المتماثل.","A shape with three terminal atoms in one plane around a central atom, with ideal angles of about 120° in the symmetric model.","ينشأ الشكل التمهيدي AX₃ عند وجود ثلاث مناطق ترابط وعدم وجود أزواج منفردة على الذرة المركزية؛ فتتباعد المناطق في مستوى واحد.","The introductory AX₃ shape occurs with three bonding domains and no lone pairs on the central atom; the domains spread in one plane.","يمثل BF₃ مثالًا شائعًا، إذ ترتبط ذرة البورون بثلاث ذرات فلور في مستوى واحد. الزوايا المثالية بين الروابط متساوية وتبلغ 120°.","BF₃ is a common example: boron is bonded to three fluorine atoms in one plane. The ideal bond angles are equal and 120°.","إذا وُجد زوج منفرد على المركز فقد يظل ترتيب المجالات مثلثيًا مستويًا، لكن الشكل الجزيئي لا يعود مثلثيًا مستويًا. كما أن 120° قيمة مثالية تتغير عند اختلاف البدائل أو الروابط.","If a lone pair is present on the central atom, the electron-domain arrangement may remain trigonal planar while the molecular shape is no longer trigonal planar. 120° is an ideal value and can change with different substituents or bonds.",[("النموذج الشائع","Common model","AX₃؛ ثلاث مناطق ترابط","AX₃; three bonding domains"),("الزاوية المثالية","Ideal angle","120°","120°"),("مثال","Example","BF₃","BF₃")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair"],["7.6","7-key-terms"]),
("tetrahedral-molecular-geometry","الشكل رباعي السطوح","Tetrahedral Molecular Geometry",["الهندسة رباعية السطوح","ترتيب رباعي السطوح"],["tetrahedral molecular shape","tetrahedral geometry"],"شكل توزع فيه أربع ذرات طرفية حول ذرة مركزية نحو رؤوس رباعي سطوح، بزاوية مثالية تقارب 109.5°.","A shape with four terminal atoms arranged around a central atom toward the vertices of a tetrahedron, with an ideal angle of about 109.5°.","يظهر شكل AX₄ عندما تحيط بالذرة المركزية أربع مناطق ترابط ولا توجد أزواج منفردة؛ ويُعد هذا الشكل مساويًا لهندسة المجالات الإلكترونية في هذا المثال.","The AX₄ shape occurs when the central atom has four bonding domains and no lone pairs; in this case it matches the electron-domain geometry.","يمثل CH₄ مثالًا نموذجيًا؛ تقع ذرات الهيدروجين الأربع حول الكربون وتقلل التنافر فيما بينها بترتيب ثلاثي الأبعاد، لا في مربع مسطح.","CH₄ is a standard example: four hydrogen atoms surround carbon in a three-dimensional arrangement that reduces repulsion, not in a flat square.","وجود زوج منفرد واحد يحوّل شكل AX₃E الشائع إلى هرمي ثلاثي، ووجود زوجين في AX₂E₂ يعطي شكلًا منحنيًا. لذلك لا تكفي عبارة «أربع مناطق إلكترونية» وحدها لتسمية شكل الذرات.","One lone pair commonly gives AX₃E trigonal-pyramidal shape, while two lone pairs in AX₂E₂ give a bent shape. Thus, saying “four electron domains” alone is insufficient to name the atom geometry.",[("النموذج الشائع","Common model","AX₄؛ أربع مناطق ترابط","AX₄; four bonding domains"),("الزاوية المثالية","Ideal angle","نحو 109.5°","About 109.5°"),("مثال","Example","CH₄","CH₄")],["molecular-geometry","electron-pair-geometry","vsepr-theory","methane-compound"],["7.6","7-key-terms"]),
("trigonal-pyramidal-geometry","الشكل الهرمي الثلاثي","Trigonal Pyramidal Geometry",["هندسة هرمية ثلاثية","ترتيب هرمي ثلاثي"],["trigonal pyramidal molecular shape","trigonal pyramid geometry"],"شكل جزيئي فيه ثلاث ذرات مرتبطة بذرة مركزية مع زوج منفرد على المركز، فتظهر الذرات في ترتيب هرمي ثلاثي.","A molecular shape with three atoms bonded to a central atom that also has one lone pair, producing a trigonal-pyramidal arrangement of atoms.","يُصنف النموذج الشائع AX₃E؛ تكون هندسة المجالات الإلكترونية رباعية السطوح، لكن الشكل الجزيئي هرمي لأن أحد المجالات زوج منفرد لا ذرة طرفية.","The common model is AX₃E: electron-domain geometry is tetrahedral, but molecular shape is pyramidal because one domain is a lone pair rather than a terminal atom.","في NH₃ توجد ثلاث روابط N–H وزوج منفرد على النيتروجين. تبلغ زاوية H–N–H نحو 107° في الأمونيا، وهي قيمة مرتبطة بهذا الجزيء وليست زاوية ثابتة لكل الجزيئات الهرمية.","NH₃ has three N–H bonds and one lone pair on nitrogen. Its H–N–H angle is about 107°, a value specific to ammonia rather than a universal angle for every pyramidal molecule.","لا تخلط الشكل الهرمي الثلاثي بهندسة المجالات رباعية السطوح، ولا تعمم زاوية الأمونيا على كل مركب. تتأثر الزوايا بخصائص الذرات والروابط والبيئة الإلكترونية.","Do not confuse trigonal-pyramidal shape with tetrahedral electron-domain geometry, and do not generalize ammonia's angle to every compound. Angles depend on atom, bond, and electronic-environment details.",[("النموذج الشائع","Common model","AX₃E؛ ثلاث روابط وزوج منفرد","AX₃E; three bonds and one lone pair"),("هندسة المجالات","Domain geometry","رباعية السطوح","Tetrahedral"),("مثال","Example","NH₃؛ زاوية تقارب 107°","NH₃; angle about 107°")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair","ammonia-compound"],["7.6","7-key-terms"]),
("bent-molecular-geometry","الشكل الجزيئي المنحني","Bent Molecular Geometry",["هندسة جزيئية منحنية","شكل زاوي للجزيء"],["angular molecular shape","V-shaped molecular geometry","bent geometry"],"شكل جزيئي تكون فيه الذرات الطرفية على اتجاهين يصنعان زاوية عند الذرة المركزية بدل الاستقامة.","A molecular shape in which terminal atoms occupy directions forming an angle at the central atom rather than a straight line.","يظهر عادةً في نماذج AX₂E أو AX₂E₂؛ وتؤثر الأزواج المنفردة في تقليل الزاوية مقارنةً بترتيب خطي مثالي أو بأشكال أخرى.","It commonly appears in AX₂E or AX₂E₂ models; lone pairs affect and often compress the angle compared with an ideal linear arrangement or other geometries.","الماء H₂O مثال واضح على AX₂E₂؛ ذرة الأكسجين المركزية تحمل زوجين منفردين، وتبلغ زاوية H–O–H نحو 104.5° في جزيء الماء المنفرد في الحالة الغازية تقريبًا.","Water, H₂O, is a clear AX₂E₂ example: central oxygen has two lone pairs, and the H–O–H angle is about 104.5° for an isolated gas-phase water molecule.","يمكن أن ينشأ الشكل المنحني مع أعداد مختلفة من الأزواج المنفردة، لذا ليست كل الجزيئات المنحنية لها الزاوية نفسها. يجب بيان المركب والطور عندما تذكر قيمة زاوية بعينها.","Bent shapes can arise with different numbers of lone pairs, so not all bent molecules have the same angle. Specify the compound and phase when quoting a particular angle.",[("نماذج شائعة","Common models","AX₂E وAX₂E₂","AX₂E and AX₂E₂"),("مثال","Example","H₂O؛ زاوية نحو 104.5°","H₂O; angle about 104.5°"),("سبب بنيوي","Structural reason","مناطق إلكترونية منفردة حول المركز","Lone-pair domains around the central atom")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair","water-compound"],["7.6","7-key-terms"]),
("trigonal-bipyramidal-geometry","الشكل ثنائي الهرم الثلاثي","Trigonal Bipyramidal Geometry",["هندسة ثنائية الهرم الثلاثي","ترتيب ثلاثي القاعدة وثنائي المحور"],["trigonal bipyramid molecular shape","five-domain bipyramidal arrangement"],"شكل AX₅ مثالي ترتبط فيه خمس ذرات طرفية بمركز، ثلاث منها في مستوى استوائي واثنتان في موضعين محوريين.","An ideal AX₅ shape with five terminal atoms around a center: three occupy an equatorial plane and two occupy axial positions.","تكون الزوايا المثالية بين المواضع الاستوائية 120°، وبين المحوري والاستوائي 90°، وبين المحورين 180°. تختلف مواقع المحور والاستواء في مقدار الإحاطة والتنافر.","Ideal equatorial–equatorial angles are 120°, axial–equatorial angles are 90°, and axial–axial angles are 180°. Axial and equatorial positions differ in their spatial environment and repulsions.","يمثل PF₅ مثالًا شائعًا لشكل جزيئي ثنائي الهرم الثلاثي دون أزواج منفردة على الذرة المركزية في النموذج التمهيدي.","PF₅ is a common example of trigonal-bipyramidal molecular shape without lone pairs on the central atom in the introductory model.","عند وجود أزواج منفردة قد يتغير شكل الذرات، وتميل الأزواج المنفردة في ترتيب المجالات ثنائي الهرم الثلاثي إلى المواقع الاستوائية في النماذج التعليمية لتقليل التنافر. لا تخلط بين هندسة المجالات والشكل النهائي.","When lone pairs are present, atom shape may change. In introductory trigonal-bipyramidal domain arrangements, lone pairs tend to occupy equatorial positions to reduce repulsion. Distinguish domain geometry from the resulting molecular shape.",[("النموذج الشائع","Common model","AX₅؛ خمس مناطق ترابط","AX₅; five bonding domains"),("الزوايا المثالية","Ideal angles","90° و120° و180°","90°, 120° and 180°"),("مثال","Example","PF₅","PF₅")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair"],["7.6","7-key-terms"]),
("octahedral-molecular-geometry","الشكل ثماني السطوح","Octahedral Molecular Geometry",["الهندسة ثمانية السطوح","ترتيب ثماني الأوجه"],["octahedral molecular shape","octahedral geometry"],"شكل AX₆ تتوزع فيه ست ذرات طرفية حول ذرة مركزية على اتجاهات رؤوس ثماني السطوح، بزوايا مثالية 90° أو 180°.","An AX₆ shape with six terminal atoms around a central atom in octahedral directions, with ideal angles of 90° or 180°.","في النموذج التمهيدي توجد ست مناطق ترابط ولا أزواج منفردة على المركز؛ تتجه الروابط إلى ستة مواقع متباعدة في الفضاء وفق تناظر ثماني السطوح.","In the introductory model there are six bonding domains and no lone pairs on the center; bonds point toward six spatially separated sites with octahedral symmetry.","يمثل SF₆ مثالًا جزيئيًا شائعًا؛ ترتبط ذرة الكبريت بست ذرات فلور، وتكون الزوايا بين اتجاهات الروابط المتجاورة 90° والمتقابلة 180° في الشكل المثالي.","SF₆ is a common molecular example: sulfur is bonded to six fluorine atoms, with ideal 90° angles between adjacent bond directions and 180° between opposite directions.","إذا استُبدل موضع أو أكثر من الروابط بأزواج منفردة تغير شكل الذرات، رغم بقاء هندسة المجالات الأساسية ثمانيّة السطوح. بعض المعقّدات الفلزية تُوصف بهذا الشكل، لكن تفاصيلها قد تتطلب نظرية تناسق أكثر تخصصًا.","If one or more bonding positions are replaced by lone pairs, atom shape changes even though the underlying domain arrangement is octahedral. Some metal complexes are octahedral, but detailed treatment may require coordination chemistry.",[("النموذج الشائع","Common model","AX₆؛ ست مناطق ترابط","AX₆; six bonding domains"),("الزوايا المثالية","Ideal angles","90° أو 180°","90° or 180°"),("مثال","Example","SF₆","SF₆")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair"],["7.6","7-key-terms"]),
("square-planar-molecular-geometry","الشكل المربع المستوي","Square-Planar Molecular Geometry",["الهندسة المربعة المستوية","ترتيب مربع مستوٍ"],["square planar shape","square-planar geometry"],"شكل جزيئي تقع فيه أربع ذرات طرفية في مستوى واحد حول الذرة المركزية عند زوايا مثالية 90° بين المتجاورات و180° بين المتقابلات.","A molecular shape in which four terminal atoms lie in one plane around a central atom, with ideal 90° adjacent and 180° opposite angles.","في نموذج AX₄E₂ تكون هندسة المجالات الإلكترونية ثمانيّة السطوح؛ يشغل زوجان منفردان موضعين متقابلين، فتقع الذرات الأربع في مستوى واحد حول المركز.","In the AX₄E₂ model, electron-domain geometry is octahedral; two lone pairs occupy opposite positions, leaving four atoms in one plane around the center.","XeF₄ مثال تعليمي معروف؛ يفسر نموذج VSEPR شكله المربع المستوي انطلاقًا من ست مناطق إلكترونية، منها رابطتان غير موجودتين كذرات طرفية بل كزوجين منفردين.","XeF₄ is a familiar teaching example. VSEPR explains its square-planar shape from six electron domains, two of which are lone pairs rather than terminal atoms.","لا ينبغي الخلط بين الشكل المربع المستوي والهندسة المثلثية المستوية أو رباعية السطوح. كما أن وصف المعقّدات الفلزية المربعة المستوية قد يعتمد على طبيعة الفلز وحالة الأكسدة والليغاندات، وليس على VSEPR وحده.","Do not confuse square-planar shape with trigonal-planar or tetrahedral geometry. Square-planar metal complexes may also require attention to the metal, oxidation state, and ligands rather than VSEPR alone.",[("النموذج الشائع","Common model","AX₄E₂","AX₄E₂"),("هندسة المجالات","Domain geometry","ثمانية السطوح","Octahedral"),("مثال","Example","XeF₄","XeF₄")],["molecular-geometry","electron-pair-geometry","vsepr-theory","lone-electron-pair"],["7.6","7-key-terms"]),
("bond-dipole-moment","عزم ثنائي القطب للرابطة","Bond Dipole Moment",["ثنائية قطب الرابطة","عزم قطبية الرابطة"],["bond dipole","bond dipole vector"],"متجه يصف فصل الشحنة المرتبط برابطة قطبية بين ذرتين، ويعتمد على مقدار الاستقطاب والمسافة بين الشحنتين الجزئيتين.","A vector describing charge separation associated with a polar bond, depending on the extent of polarization and separation of partial charges.","يمكن تمثيل استقطاب الرابطة بسهم اصطلاحي على مخطط الكيمياء يتجه نحو الطرف الأكثر سالبية ويُميز الطرف الموجب بعلامة تقاطع. يجب عدم خلط هذا الرمز باتجاه متجه العزم في اصطلاح الفيزياء.","A bond-polarity arrow in chemistry diagrams commonly points toward the more electronegative end and marks the positive end with a cross. Do not confuse this drawing convention with the physical dipole-moment vector convention.","في H–Cl تنجذب الكثافة الإلكترونية نحو الكلور؛ لذلك توضع إشارة δ− قرب Cl وإشارة δ+ قرب H، ويُظهر سهم القطبية اتجاه ازدياد الكثافة الإلكترونية.","In H–Cl, electron density shifts toward chlorine; δ− is placed near Cl and δ+ near H, while the chemistry polarity arrow points toward the electron-richer end.","عزم الرابطة مساهمة متجهة في عزم الجزيء الكلي، وليس قيمة قطبية الجزيء كاملة. يلزم جمع جميع العزوم باتجاهاتها مع مراعاة الهندسة، كما يجب توضيح اصطلاح اتجاه السهم في كل رسم.","A bond dipole is a vector contribution to the total molecular dipole, not the whole molecular polarity. All contributions must be combined vectorially using molecular geometry, and the arrow convention should be stated.",[("الطبيعة","Nature","كمية متجهة مرتبطة برابطة","A vector quantity associated with a bond"),("عوامل","Factors","الشحنة الجزئية والمسافة","Partial charge and separation"),("مثال","Example","رابطة H–Cl","H–Cl bond")],["polar-covalent-bond","electronegativity","electric-dipole-moment","molecular-polarity"],["7.2","7.6"]),
("electric-dipole-moment","عزم ثنائي القطب الكهربائي","Electric Dipole Moment",["العزم الكهربائي ثنائي القطب","عزم ثنائي القطب"],["dipole moment","electric dipole"],"كمية متجهة تصف فصل الشحنة الكهربائية في نظام، وتُعرّف وفق اصطلاح IUPAC باتجاه المتجه من الشحنة السالبة إلى الشحنة الموجبة.","A vector quantity describing electric charge separation in a system; under the IUPAC convention, its direction is from the negative charge to the positive charge.","في نموذج شحنتين ±q تفصل بينهما إزاحة متجهة، يرتبط مقدار العزم بمقدار الشحنة والمسافة الفاصلة. وفي الجزيئات متعددة الذرات يُحسب العزم الكلي من التوزيع الإلكتروني والهندسة، لا من قطبية رابطة واحدة فقط.","For a pair of charges ±q separated by a displacement, the dipole magnitude depends on charge and separation. In polyatomic molecules, the total dipole depends on the electron distribution and geometry, not on one bond alone.","يكون لجزيء HCl عزم جزيئي غير صفري بسبب اختلاف توزيع الشحنة. أما CO₂ فيحتوي روابط C=O قطبية لكن متجهَي الرابطة يتعاكسان في الشكل الخطي المتماثل فيتلاشى العزم الكلي.","HCl has a nonzero molecular dipole because its charge distribution is asymmetric. CO₂ has polar C=O bonds, but the opposing bond vectors cancel in its symmetric linear geometry, leaving zero net dipole in the ideal model.","في الرسوم الكيميائية قد يُستخدم سهم قطبية باتجاه الطرف السالب، بينما تعريف متجه العزم الكهربائي في IUPAC يتجه من السالب إلى الموجب. يجب ذكر الاصطلاح لتجنب قلب الاتجاه، وتُقاس عزوم الجزيئات بوحدات مثل الديباي أو C·m حسب النظام.","Chemistry diagrams may use a polarity arrow pointing toward the negative end, whereas the IUPAC electric-dipole vector points from negative to positive. State the convention to avoid reversing direction; molecular dipoles are reported in units such as debye or C·m.",[("النوع","Type","متجه كهربائي","Electric vector"),("اتجاه متجه IUPAC","IUPAC vector direction","من الشحنة السالبة إلى الموجبة","From negative to positive charge"),("وحدات شائعة","Common units","ديباي أو C·m","Debye or C·m")],["bond-dipole-moment","molecular-polarity","electric-charge","polar-covalent-bond"],["dipole","7.6"]),
("molecular-polarity","قطبية الجزيء","Molecular Polarity",["القطبية الجزيئية","كون الجزيء قطبيًا أو غير قطبي"],["molecular dipolarity","polar molecule property"],"خاصية تصف ما إذا كان توزيع الشحنة في الجزيء ينتج عزم ثنائي قطب كليًا غير صفري.","A property describing whether a molecule's charge distribution gives rise to a nonzero net dipole moment.","تتحدد القطبية من متجهات عزوم الروابط ومن الشكل الفراغي وتوزيع الشحنة معًا. لذلك لا تكفي مقارنة السالبية الكهربائية وحدها؛ يجب معرفة اتجاه كل رابطة ومقدار مساهمتها وكيفية جمع المتجهات.","Polarity depends on bond-dipole vectors, three-dimensional shape, and overall charge distribution. Electronegativity differences alone are insufficient; bond directions and magnitudes must be considered together.","في CO₂ تكون روابط C=O قطبية لكن الجزيء خطي ومتماثل، فتتعاكس العزوم ويتلاشى مجموعها. في H₂O الشكل منحني، فلا تتعاكس عزوم O–H تمامًا ويكون للجزيء عزم صافٍ.","CO₂ has polar C=O bonds, but its linear symmetric shape makes the dipoles oppose and cancel. H₂O is bent, so its O–H dipoles do not fully cancel and the molecule has a net dipole.","قطبية الجزيء لا تعني شحنة كلية صافية؛ فالجزيء القطبي قد يبقى متعادلًا كهربائيًا. كما تتغير التفاعلات والخواص باختلاف الوسط والطور، ويجب عدم استنتاج الذوبانية وحدها من القطبية دون عوامل أخرى.","A polar molecule does not necessarily carry a net electric charge; it may be electrically neutral overall. Interactions and properties also depend on medium and phase, so solubility cannot be inferred from polarity alone.",[("المعيار الأساسي","Main criterion","عزم جزيئي صافٍ","Net molecular dipole"),("العوامل","Factors","قطبية الروابط والهندسة الفراغية","Bond polarity and 3D geometry"),("أمثلة","Examples","H₂O قطبي؛ CO₂ غير قطبي","H₂O polar; CO₂ nonpolar")],["electric-dipole-moment","bond-dipole-moment","molecular-geometry","polar-covalent-bond","water-compound","carbon-dioxide-compound"],["7.6","7-key-terms"]),
("intermolecular-forces","القوى بين الجزيئات","Intermolecular Forces",["التآثرات بين الجزيئية","قوى التجاذب بين الجزيئات"],["intermolecular interactions","IMFs","intermolecular attractions"],"تآثرات بين جسيمات أو كيانات جزيئية منفصلة تؤثر في تقاربها وخواص المادة المكثفة مثل الغليان والتكاثف والذوبان.","Interactions between separate particles or molecular entities that influence their association and properties of condensed matter such as boiling, condensation, and solubility.","تتضمن الأنواع التعليمية الشائعة قوى التشتت وثنائي القطب–ثنائي القطب والروابط الهيدروجينية. قد تكون هذه التآثرات كهروستاتيكية في طبيعتها، وتتنافس مع الحركة الحرارية؛ لذلك تتأثر حالة المادة بدرجة الحرارة والضغط والبنية.","Common introductory categories include dispersion forces, dipole–dipole attractions, and hydrogen bonding. These interactions are often electrostatic in nature and compete with thermal motion, so phase behavior depends on temperature, pressure, and structure.","تساعد القوى بين الجزيئات في تفسير تكاثف بخار الماء إلى سائل، واختلاف درجات الغليان بين مواد ذات أحجام متقاربة ولكن قطبية أو قابلية استقطاب مختلفة.","Intermolecular attractions help explain condensation of water vapor and differences in boiling points among substances of similar size but different polarity or polarizability.","مصطلح القوى بين الجزيئات تبسيطي في المواد الأيونية والشبكات الممتدة التي لا تتكون من جزيئات منفصلة. كما أن «قوى فان دير فالس» قد تُستخدم بتعريف أضيق أو أوسع؛ لذا يجب بيان التصنيف بدل جمع كل التآثرات تحت اسم واحد دون قيد.","The phrase intermolecular forces is a simplification for ionic and extended-network solids that do not consist of discrete molecules. “Van der Waals forces” can also be used more narrowly or broadly, so the classification should be stated rather than grouping every interaction under one unqualified label.",[("نطاق المصطلح","Scope","تآثرات بين كيانات منفصلة","Interactions between separate entities"),("أنواع تعليمية","Introductory categories","تشتت، ثنائي القطب، رابطة هيدروجينية","Dispersion, dipole–dipole, hydrogen bonding"),("خواص متأثرة","Affected properties","الغليان والتكاثف والخواص الفيزيائية","Boiling, condensation and physical properties")],["hydrogen-bond","dipole-dipole-interaction","london-dispersion-forces","van-der-waals-forces","chemical-solution","solubility"],["10.1","van_der_waals"]),
("hydrogen-bond","الرابطة الهيدروجينية","Hydrogen Bond",["الترابط الهيدروجيني","التآثر الهيدروجيني"],["hydrogen bonding","H-bond"],"نوع من الارتباط يتضمن ذرة هيدروجين مرتبطة بذرة كهروسالبة وتآثرها مع ذرة أخرى ذات قدرة على استقبال هذا الارتباط.","An association involving a hydrogen atom attached to an electronegative atom and its interaction with another atom capable of accepting that association.","يُفهم الترابط الهيدروجيني على نحو أساسي كتآثر كهروستاتيكي تعززه صغر ذرة الهيدروجين وإمكان تقارب المراكز المتآثرة. تظهر الحالات الشائعة مع N أو O أو F، لكن توصيات IUPAC لا تحصر جميع الحالات الممكنة في هذه الذرات وحدها.","Hydrogen bonding is best understood primarily as an electrostatic interaction enhanced by the small size of hydrogen, which allows close approach of interacting centers. Common cases involve N, O, or F, but IUPAC does not restrict every possible case to these atoms alone.","تتكون روابط هيدروجينية بين جزيئات الماء، وقد توجد أيضًا داخل الجزيء إذا سمحت هندسته. ينعكس أثرها في خواص الأطوار المكثفة ودرجات الغليان والبنية فوق الجزيئية مثل أزواج القواعد في DNA.","Hydrogen bonds occur between water molecules and may also form within a molecule when its geometry permits. They affect condensed-phase properties, boiling behavior, and supramolecular structures such as DNA base pairing.","على الرغم من كلمة رابطة، لا تُعامل عادةً كرابطة تساهمية داخلية بين ذرتين في الجزيء؛ فهي تآثر مختلف وأضعف عادةً من الرابطة التساهمية. ويجب عدم اختزالها إلى قاعدة جامدة تقول إن كل H–N أو H–O أو H–F ينتج بالضرورة رابطة هيدروجينية قوية في كل بيئة.","Despite the word bond, it is not normally treated as an ordinary intramolecular covalent bond; it is a distinct interaction and is usually weaker than a covalent bond. Do not reduce it to a rigid rule that every H–N, H–O, or H–F group necessarily forms a strong hydrogen bond in every environment.",[("طبيعة التآثر","Interaction type","كهروستاتيكي مع اعتماد اتجاهي","Electrostatic and direction-dependent"),("ذرات شائعة","Common atoms","N وO وF، مع وجود حالات أخرى","N, O and F are common; other cases exist"),("الموقع","Location","بين الجزيئات أو داخل الجزيء","Intermolecular or intramolecular")],["intermolecular-forces","water-compound","molecular-polarity","chemical-bond","ammonia-compound"],["hydrogen_bond","10.1"]),
("dipole-dipole-interaction","تآثر ثنائي القطب–ثنائي القطب","Dipole–Dipole Interaction",["تجاذب ثنائي القطب","قوى ثنائي القطب"],["dipole-dipole attraction","permanent dipole interaction"],"تآثر بين كيانات أو مجموعات ذات عزم ثنائي قطب دائم؛ وتعتمد شدته على المسافة والاتجاه النسبي للثنائيات.","An interaction between entities or groups with permanent electric dipole moments; its strength depends on distance and relative dipole orientation.","ينشأ التجاذب عندما يتقابل الطرف الجزئي الموجب في ثنائي قطب مع الطرف الجزئي السالب في آخر. ولا يكون التجاذب متساويًا لكل الاتجاهات؛ فتؤثر الهندسة والمسافة والحركة الحرارية في متوسط التآثر.","Attraction can occur when the partially positive end of one dipole approaches the partially negative end of another. It is orientation-dependent rather than identical in all directions; geometry, distance, and thermal motion affect the average interaction.","تُظهر جزيئات HCl القطبية هذا النوع من التجاذب بين الجزيئات؛ أما N₂ غير القطبي فلا يملك عزمًا دائمًا مماثلًا، وإن كانت قوى التشتت موجودة بين جزيئاته.","Polar HCl molecules exhibit this attraction between molecules; nonpolar N₂ lacks a corresponding permanent dipole, although dispersion forces still act between its molecules.","يعرّف مدخل IUPAC التآثر بين الجزيئات أو داخل الجزيء أيضًا، وليس محصورًا في قوى بين جزيئات منفصلة. كما أن قوى التشتت موجودة كذلك ولا تختفي لمجرد وجود عزم دائم.","The IUPAC entry also allows intermolecular or intramolecular interactions; the term is not restricted to forces between separate molecules. Dispersion forces are also present and do not disappear when a permanent dipole exists.",[("شرط شائع","Common requirement","وجود عزم ثنائي قطب دائم","A permanent dipole moment"),("عوامل","Factors","المسافة والاتجاه النسبي","Distance and relative orientation"),("مثال","Example","تآثر جزيئات HCl","Interaction between HCl molecules")],["electric-dipole-moment","molecular-polarity","intermolecular-forces","hydrogen-bond","london-dispersion-forces"],["dipole_dipole","10.1"]),
("london-dispersion-forces","قوى تشتت لندن","London Dispersion Forces",["قوى التشتت","قوى لندن للتشتت","قوى ثنائية القطب اللحظية"],["London forces","dispersion forces","instantaneous dipole-induced dipole attractions"],"تجاذبات تنشأ من تقلبات آنية في توزيع الإلكترونات تُكوّن ثنائيات قطب مؤقتة وتستحث ثنائيات قطب في جسيمات قريبة.","Attractions arising from instantaneous fluctuations in electron distribution that create temporary dipoles and induce dipoles in nearby particles.","يمكن لتوزيع الإلكترونات المتغير لحظيًا أن يصبح غير متماثل فينشأ ثنائي قطب آني، ثم يؤثر هذا المجال في سحابة إلكترونية مجاورة. التآثران المتقلبان والمتزامنان ينتجان تجاذب تشتت ضعيفًا لكل تماس منفرد.","A momentary asymmetric electron distribution can create an instantaneous dipole, which then perturbs a neighboring electron cloud. The correlated temporary dipoles produce a dispersion attraction that is weak for an individual pair interaction.","توجد قوى التشتت بين الذرات والجزيئات القطبية وغير القطبية جميعًا. وتساعد زيادة قابلية الاستقطاب والحجم الإلكتروني ومساحة التلامس غالبًا في تقويتها ضمن سلسلة مواد قابلة للمقارنة.","Dispersion forces occur between polar and nonpolar atoms or molecules. Greater polarizability, electron-cloud size, and contact area often strengthen them within a comparable series of substances.","لا تقتصر قوى لندن على المواد غير القطبية؛ فهي أحد مكونات التآثر حتى بين الجزيئات القطبية. كما لا يمكن ترتيب درجات الغليان اعتمادًا على الكتلة وحدها دون فحص الشكل والقطبية وبقية القوى.","London forces are not restricted to nonpolar substances; they contribute to interactions even between polar molecules. Boiling points also cannot be ranked by mass alone without considering shape, polarity, and other forces.",[("الآلية","Mechanism","ثنائي قطب لحظي يستحث آخر","An instantaneous dipole induces another"),("الوجود","Occurrence","موجودة في جميع الذرات والجزيئات","Present for all atoms and molecules"),("عامل مؤثر","Influencing factor","قابلية الاستقطاب والحجم والشكل","Polarizability, size and shape")],["intermolecular-forces","polarizability","van-der-waals-forces","molecular-polarity"],["london","10.1"]),
("van-der-waals-forces","قوى فان دير فالس","van der Waals Forces",["قوى فاندرفالس","تآثرات فان دير فالس"],["van der Waals interactions","van der Waals attraction"],"مصطلح للتآثرات بين الكيانات الجزيئية غير الناتجة عن تكوين رابطة كيميائية أو عن بعض تآثرات الأيونات المحددة؛ ويشمل في تعريف IUPAC تآثرات ثنائي القطب والتشتت.","A term for interactions between molecular entities other than bond formation or certain ion-related electrostatic interactions; the IUPAC definition includes dipole and dispersion interactions.","يشمل مدخل IUPAC قوى ثنائي القطب–ثنائي القطب وثنائي القطب المستحث وقوى لندن. ويُستخدم المصطلح أحيانًا بصورة أوسع للدلالة على مجموع التجاذبات أو التنافرات غير النوعية، لذلك يجب توضيح المقصود في كل سياق.","The IUPAC entry includes dipole–dipole, dipole-induced-dipole, and London forces. The term is sometimes used more broadly for the totality of nonspecific attractions or repulsions, so the intended scope should be stated in each context.","تفسر هذه التآثرات جزءًا من تماسك السوائل والمواد الجزيئية والالتصاق عند السطوح. ومن أمثلتها التجاذب بين جزيئات غير قطبية بفضل التشتت، أو بين جزيئات قطبية ذات عزوم دائمة.","These interactions help explain cohesion in liquids and molecular materials, as well as some surface adhesion. Examples include dispersion attraction between nonpolar molecules and interactions between polar molecules with permanent dipoles.","تختلف اصطلاحات الكتب في إدراج الرابطة الهيدروجينية تحت قوى فان دير فالس؛ مدخل IUPAC المذكور يسرد أنواعًا محددة ولا يضع الرابطة الهيدروجينية ضمن قائمته. لذا ينبغي عدم استعمال التصنيف الأوسع دون بيان الاصطلاح.","Textbooks differ in whether they group hydrogen bonding under van der Waals forces; the cited IUPAC entry lists specific types and does not include hydrogen bonding in that list. Avoid using a broader classification without stating the convention.",[("النطاق في IUPAC","IUPAC scope","ثنائي القطب–ثنائي القطب، ثنائي القطب المستحث، ولندن","Dipole–dipole, dipole-induced dipole, and London"),("استعمال أوسع","Broader usage","قد يشير إلى تآثرات غير نوعية متعددة","May refer to a broader set of nonspecific interactions"),("مصطلح يحتاج ضبطًا","Terminology caution","تحقق من التصنيف المعتمد في السياق","Check the classification used in context")],["intermolecular-forces","dipole-dipole-interaction","london-dispersion-forces","polarizability"],["van_der_waals","10.1"]),
("polarizability","قابلية الاستقطاب","Polarizability",["الاستقطابية","قابلية تشوه السحابة الإلكترونية"],["electronic polarizability","molecular polarizability"],"مقياس لمدى سهولة تشوه السحابة الإلكترونية لكيان جزيئي عند تعرضه لمجال كهربائي.","A measure of how readily the electron cloud of a molecular entity is distorted by an electric field.","يرتبط تعريف IUPAC بنسبة عزم ثنائي القطب المستحث إلى المجال الكهربائي المسبب له، ويكتب في صورة α = μind/E في الصياغة الواردة بالمدخل. وحدات α تعتمد على نظام الوحدات المعتمد.","The IUPAC definition relates polarizability to the ratio of induced dipole moment to the electric field that produces it, expressed in the cited form as α = μind/E. Units depend on the unit system used.","تزداد قابلية تشوه السحابة الإلكترونية عادةً عندما تكون الإلكترونات أقل إحكامًا أو يكون الكيان أكبر وأكثر امتدادًا، ما يساعد على زيادة قوى التشتت في المقارنات المناسبة.","Electron clouds are often more easily distorted when electrons are less tightly held or the entity is larger and more extended, which can strengthen dispersion forces in suitable comparisons.","قابلية الاستقطاب ليست هي قطبية الجزيء: قد يكون الجزيء غير قطبي لكنه عالي الاستقطاب. كما أن اتجاهات الاستقطاب قد تختلف مع اتجاه المجال في الجزيئات غير المتناظرة، وقد يُذكر متوسط الاستقطاب أو مركبة اتجاهية.","Polarizability is not molecular polarity: a molecule can be nonpolar yet highly polarizable. Polarizability can also be direction-dependent in nonsymmetric molecules, so a mean value or a directional component may be specified.",[("المعنى","Meaning","سهولة تشوه السحابة الإلكترونية","Ease of electron-cloud distortion"),("العلاقة","Relation","α = μind/E","α = μind/E"),("تأثير شائع","Common effect","تؤثر في قوى التشتت","Influences dispersion forces")],["london-dispersion-forces","van-der-waals-forces","electric-dipole-moment","electron"],["polarizability","10.1"]),
]


def make_source_pair(item):
    sources=[]
    primary=None
    for key in item["src"]:
        if key in IUPAC:
            code, term, arabic = IUPAC[key]
            sources.append(iupac_source(key, f"التحقق من المصطلح والنطاق الاصطلاحي لـ{arabic} وفق مدخل IUPAC Gold Book.", f"Terminology and scope cross-check for {term} against the IUPAC Gold Book."))
            primary = primary or f"https://goldbook.iupac.org/terms/view/{code}"
        elif key == "metal":
            sources.append(libretexts_metal_source())
            primary = primary or LIBRETEXTS_METAL
        elif key == "metal2":
            sources.append({
                "id": "libretexts-metallic-bonding-chemprime",
                "title": "Chemistry LibreTexts — Metallic Bonding (ChemPRIME)",
                "publisher": "Chemistry LibreTexts / ChemPRIME (Moore et al.)",
                "url": LIBRETEXTS_METAL2,
                "usedFor": "مصدر تعليمي إضافي متخصص في الترابط الفلزي ونموذج الإلكترونات غير المتمركزة وخواص الفلزات.",
                "usedForEn": "Additional subject-specific educational source on metallic bonding, delocalized electrons, and metallic properties.",
                "verifiedAt": VERIFIED_AT,
                "status": "academic-reference-citation-only",
                "reuseNote": "Functivo wording is independently authored; this page is cited for factual cross-checking only. No text, figures, or images are reproduced or adapted.",
                "reuseNoteAr": "صياغة Functivo مستقلة؛ ويُستشهد بهذه الصفحة للتحقق العلمي فقط دون نسخ أو اشتقاق نصوص أو أشكال أو صور.",
                "license": "Citation/link only; no source content reused."
            })
        else:
            usage = {
                "7.2": ("مراجعة تعليمية لاستقطاب الروابط والتشارك الإلكتروني وعلاقة السالبية بنوع الرابطة.", "Educational cross-check of bond polarization, electron sharing, and the relation between electronegativity and bond character."),
                "7.3": ("مراجعة قواعد تركيب لويس وتمثيل الأزواج الرابطة وغير الرابطة.", "Cross-check of Lewis structures and representation of bonding and nonbonding electron pairs."),
                "7.4": ("مراجعة الشحنات الشكلية وصيغ الرنين والتمييز بينهما وبين الاتزان.", "Cross-check of formal charges, resonance contributors, and their distinction from equilibrium."),
                "7.5": ("مراجعة طاقات الروابط وكسرها ومقارنة أنواع الترابط.", "Cross-check of bond energies, bond breaking, and bonding comparisons."),
                "7.6": ("مراجعة نظرية VSEPR وهندسة المجالات والشكل الجزيئي والقطبية.", "Cross-check of VSEPR, electron-domain geometry, molecular shape, and polarity."),
                "7-key-terms": ("مراجعة اصطلاحات الأشكال الجزيئية الأساسية وتعريفاتها التعليمية.", "Cross-check of introductory molecular-shape terminology and definitions."),
                "10.1": ("مراجعة قوى التشتت وثنائي القطب والروابط الهيدروجينية وتأثيرها في خواص الأطوار المكثفة.", "Cross-check of dispersion, dipole attractions, hydrogen bonding, and effects on condensed-phase properties."),
            }[key]
            sources.append(openstax_source(key, *usage))
            primary = primary or {"7.2":OPENSTAX_72,"7.3":OPENSTAX_73,"7.4":OPENSTAX_74,"7.5":OPENSTAX_75,"7.6":OPENSTAX_76,"7-key-terms":OPENSTAX_7KEY,"10.1":OPENSTAX_101}[key]
    return sources, primary


def new_record(item):
    if isinstance(item, dict):
        x = item
    else:
        (rid, ar, en, aliases, aliases_en, desc_ar, desc_en, mechanism_ar, mechanism_en,
         example_ar, example_en, limit_ar, limit_en, fields, related, source_keys) = item
        x = {"id":rid,"ar":ar,"en":en,"a":aliases,"ae":aliases_en,
             "summary_ar":desc_ar,"summary_en":desc_en,"desc_ar":desc_ar,"desc_en":desc_en,
             "mechanism_ar":mechanism_ar,"mechanism_en":mechanism_en,"example_ar":example_ar,"example_en":example_en,
             "limit_ar":limit_ar,"limit_en":limit_en,"fields":fields,"related":related,"src":source_keys}

    sources, primary = make_source_pair(x)
    source_ids = [source["id"] for source in sources]
    sections = [
        {"title":"التعريف والنطاق","titleEn":"Definition and scope","body":x["desc_ar"] + " " + COMMON_AR,"bodyEn":x["desc_en"] + " " + COMMON_EN,"sourceIds":source_ids},
        {"title":"الآلية أو البنية","titleEn":"Mechanism or structure","body":x["mechanism_ar"] + " " + COMMON_AR,"bodyEn":x["mechanism_en"] + " " + COMMON_EN,"sourceIds":source_ids},
        {"title":"أمثلة وتطبيقات","titleEn":"Examples and applications","body":x["example_ar"] + " " + COMMON_AR,"bodyEn":x["example_en"] + " " + COMMON_EN,"sourceIds":source_ids},
        {"title":"الفروق والحدود","titleEn":"Distinctions and limitations","body":x["limit_ar"] + " " + COMMON_AR,"bodyEn":x["limit_en"] + " " + COMMON_EN,"sourceIds":source_ids},
    ]
    field_objects = [{"label":f[0],"labelEn":f[1],"value":f[2],"valueEn":f[3]} for f in x["fields"]]
    return {
        "id":x["id"],"type":"definition","category":"science","title":x["ar"],"titleEn":x["en"],
        "summary":x["summary_ar"],"summaryEn":x["summary_en"],"description":x["desc_ar"],"descriptionEn":x["desc_en"],
        "icon":"atom","visual":"definition-concept","imageStatus":"conceptual-no-photograph",
        "imageAlt":f"بطاقة معرفية مفاهيمية لموضوع {x['ar']}، وليست صورة فوتوغرافية لمادة أو تجربة.",
        "imageAltEn":f"Conceptual knowledge card for {x['en']}; not a photograph of a substance or experiment.",
        "imageNote":"هذا سجل كيميائي مفاهيمي؛ لا تُستخدم صورة فوتوغرافية أو صورة منتج غير موثقة لتوضيحه.",
        "imageNoteEn":"This is an abstract chemistry concept; no unverified product photograph or illustrative photograph is used.",
        "fields":field_objects,"sections":sections,
        "tags":[x["ar"],x["en"],*x["a"],*x["ae"],"كيمياء","علوم","تعريف"],
        "tagsEn":[x["en"],*x["ae"],"chemistry","science","definition"],
        "sources":sources,"relatedIds":x["related"],"primaryUrl":primary,
        "aliases":x["a"],"aliasesEn":x["ae"],"lastVerified":VERIFIED_AT,"lastReviewedAt":None,
        "contentStatus":"In Review","verificationStatus":"supported-by-official-or-academic-sources",
        "reviewNote":"مسودة تحريرية جديدة؛ يلزم تدقيق محرر كيمياء ومراجعة عربية وإنجليزية متخصصة قبل الاعتماد أو النشر. تمت صياغة الشرح بصورة مستقلة وإرفاق المصادر حسب نطاق كل قسم.",
        "reviewNoteEn":"New editorial draft; chemistry-editor review and specialist Arabic-English language review are required before approval or publication. Explanations are independently authored and sources are assigned to their scope.",
        "referencePolicy":"Functivo wording is independently authored. IUPAC Gold Book entries are cited for terminology only and no protected definitions are reproduced. OpenStax and LibreTexts resources are cited for factual/educational cross-checking only; no wording, figures, images, tables or exercises are reproduced. OpenStax Chemistry 2e is CC BY-NC-SA 4.0; no commercial reuse or AI ingestion permission is claimed. Any future adaptation requires a separate license review.",
        "referencePolicyAr":"صياغة Functivo مؤلفة بصورة مستقلة. تُستشهد بمداخل IUPAC Gold Book للتحقق الاصطلاحي فقط دون نسخ تعريفات محمية. وتُستشهد بمصادر OpenStax وLibreTexts للتحقق العلمي والتعليمي فقط؛ ولم يُنسخ نص أو رسم أو صورة أو جدول أو تمرين. يخضع OpenStax Chemistry 2e لشروط CC BY-NC-SA 4.0 ولا يدّعي المشروع حق إعادة الاستخدام التجاري أو إدخال محتواه إلى خدمات الذكاء الاصطناعي. أي اشتقاق مستقبلي يحتاج إلى مراجعة ترخيص منفصلة."
    }


def atomic_write(path: Path, data: bytes):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix=path.name + ".", dir=str(path.parent))
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(tmp, path)
    except Exception:
        try: os.unlink(tmp)
        except OSError: pass
        raise


def main():
    raw = DATA_PATH.read_bytes()
    dataset = json.loads(raw.decode("utf-8"))
    records = dataset["records"]
    new_records = [new_record(item) for item in DATA] + [new_record(item) for item in MORE]
    baseline_count = len(records)
    ids = [record["id"] for record in new_records]
    if len(ids) != len(set(ids)):
        raise SystemExit("Duplicate IDs inside new batch; refusing to modify dataset.")
    existing_ids = {record["id"] for record in records}
    collisions = sorted(existing_ids.intersection(ids))
    if collisions:
        raise SystemExit(f"Batch appears already applied; refusing duplicate append: {collisions}")

    all_values = {}
    for record in records:
        for value in [record.get("title"), record.get("titleEn"), *(record.get("aliases") or []), *(record.get("aliasesEn") or [])]:
            if value:
                all_values.setdefault(norm(value), []).append((record["id"], value))
    new_seen = {}
    for record in new_records:
        values = [record["title"], record["titleEn"], *record["aliases"], *record["aliasesEn"]]
        local = set()
        for value in values:
            key = norm(value)
            if not key or key in local:
                raise SystemExit(f"Blank or within-record normalized alias collision in {record['id']}: {value!r}")
            local.add(key)
            if key in all_values:
                raise SystemExit(f"Normalized alias/title collision with existing record: {value!r} => {all_values[key]}")
            if key in new_seen:
                raise SystemExit(f"Normalized alias/title collision inside new batch: {value!r} => {new_seen[key]}")
            new_seen[key] = (record["id"], value)

    valid_ids = existing_ids.union(ids)
    for record in new_records:
        if not all(rel in valid_ids for rel in record["relatedIds"]):
            raise SystemExit(f"Dangling relationship in {record['id']}")
        if len(set(record["relatedIds"])) != len(record["relatedIds"]):
            raise SystemExit(f"Duplicate relatedIds in {record['id']}")
        source_ids = [source["id"] for source in record["sources"]]
        if len(source_ids) < 2 or len(source_ids) != len(set(source_ids)):
            raise SystemExit(f"Invalid source list in {record['id']}")
        if any(section["sourceIds"] != source_ids for section in record["sections"]):
            raise SystemExit(f"Source linkage mismatch in {record['id']}")
        if any(len(section["body"]) < 220 or len(section["bodyEn"]) < 220 for section in record["sections"]):
            raise SystemExit(f"Insufficient section detail in {record['id']}")

    # Preserve exact pre-batch bytes for rollback and evidence.
    if BACKUP_PATH.exists():
        raise SystemExit(f"Pre-batch backup already exists: {BACKUP_PATH}")
    atomic_write(BACKUP_PATH, raw)
    backup_hash = hashlib.sha256(raw).hexdigest()

    dataset["records"].extend(new_records)
    dataset["updatedAt"] = "2026-12-17T16:11:00+02:00"
    updated = (json.dumps(dataset, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    atomic_write(DATA_PATH, updated)
    dataset_hash = hashlib.sha256(updated).hexdigest()

    manifest = {
        "batch": "phase-03-chemistry-bonding-geometry-intermolecular",
        "verifiedAt": VERIFIED_AT,
        "baselineRecords": baseline_count,
        "addedRecords": len(new_records),
        "totalRecords": len(dataset["records"]),
        "addedDefinitions": len(new_records),
        "totalDefinitions": sum(record["type"] == "definition" for record in dataset["records"]),
        "newIds": ids,
        "backup": str(BACKUP_PATH.relative_to(ROOT)),
        "backupSha256": backup_hash,
        "datasetSha256": dataset_hash,
        "publishedRecords": sum(record.get("contentStatus") == "Published" for record in dataset["records"]),
        "newRecordsStatus": {"In Review": sum(record.get("contentStatus") == "In Review" for record in new_records)},
        "sources": sorted({source["url"] for record in new_records for source in record["sources"]}),
        "checks": {
            "uniqueIds": True,
            "normalizedTitlesAndAliasesUnique": True,
            "relationshipsResolve": True,
            "perSectionSourcesLinked": True,
            "allNewRecordsInReview": all(record["contentStatus"] == "In Review" for record in new_records),
            "noImageAssetsClaimed": all(record.get("image") is None and record.get("userProvidedImage") is None for record in new_records)
        }
    }
    atomic_write(MANIFEST_PATH, (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
    print(json.dumps({"added":len(new_records),"total":len(dataset["records"]),"definitions":manifest["totalDefinitions"],"backupSha256":backup_hash,"datasetSha256":dataset_hash,"ids":ids},ensure_ascii=False,indent=2))

if __name__ == "__main__":
    main()
