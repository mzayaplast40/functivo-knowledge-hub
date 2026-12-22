#!/usr/bin/env python3
"""Fail-closed, one-shot addition of the Phase 03 electricity and magnetism batch."""
from __future__ import annotations

import hashlib
import json
import pathlib
import re
import unicodedata
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / "server/private/records-data.json"
ROWS_FILE = ROOT / "data/batches/phase-03-electromagnetism-20261218.jsonl"
BACKUP_DIR = ROOT / "server/private/backups"
SNAPSHOT_DIR = ROOT / "server/private/snapshots"
DATE = "2026-12-18"
BASELINE_RECORDS = 397
BASELINE_DEFINITIONS = 384
BASELINE_SHA256 = "8e8698deded8da6597b7e245d3468b20d300c97b1a2811198188e32545350003"
OPENSTAX = "https://openstax.org/books/university-physics-volume-2/pages/"
MIT_URL = "https://ocw.mit.edu/courses/8-02x-physics-ii-electricity-magnetism-with-an-experimental-focus-spring-2005/pages/lecture-notes/"
MIT_TITLE = "Lecture Notes — Physics II: Electricity & Magnetism with an Experimental Focus — MIT OpenCourseWare"

CHAPTERS = {
    "ch5": ("5-summary", "Ch. 5 Summary — University Physics Volume 2"),
    "ch6": ("6-introduction", "Ch. 6 Introduction — University Physics Volume 2"),
    "ch7": ("7-summary", "Ch. 7 Summary — University Physics Volume 2"),
    "ch8": ("8-summary", "Ch. 8 Summary — University Physics Volume 2"),
    "ch9": ("9-summary", "Ch. 9 Summary — University Physics Volume 2"),
    "ch10": ("10-summary", "Ch. 10 Summary — University Physics Volume 2"),
    "ch11": ("11-summary", "Ch. 11 Summary — University Physics Volume 2"),
    "ch12": ("12-introduction", "Ch. 12 Introduction — University Physics Volume 2"),
    "ch13": ("13-introduction", "Ch. 13 Introduction — University Physics Volume 2"),
    "ch14": ("14-summary", "Ch. 14 Summary — University Physics Volume 2"),
    "ch16": ("16-1-maxwells-equations-and-electromagnetic-waves", "16.1 Maxwell’s Equations and Electromagnetic Waves — University Physics Volume 2"),
}

AR_REVIEW = "مسودة تعليمية مستقلة مدعومة بمراجع أكاديمية؛ تتطلب مراجعة علمية وتحريرية نهائية قبل اعتمادها أو نشرها."
EN_REVIEW = "Independently authored educational draft supported by academic references; final scientific and editorial review is required before approval or publication."
OPENSTAX_AR = "يُستشهد بالمصدر للتحقق العلمي فقط. شرح Functivo وأمثلته مؤلفة بصورة مستقلة، ولا تُنسخ نصوص المصدر أو أشكاله أو تمارينه أو صوره. لا تتضمن هذه الدفعة إعادة استخدام نصية أو بصرية من OpenStax."
OPENSTAX_EN = "Cited for scientific verification only. Functivo explanations and examples are independently authored; no OpenStax prose, figures, exercises, or images are reproduced in this batch."
MIT_AR = "مرجع أكاديمي للاستشهاد والتحقق فقط؛ شروح Functivo وأمثلته مؤلفة بصورة مستقلة، ولا يعاد نشر نصوص المحاضرات أو ملفاتها أو تمارينها أو وسائطها."
MIT_EN = "Academic reference cited for verification only; Functivo explanations and examples are independently authored, with no lecture text, files, exercises, or media republished."


def normalize(value: str) -> str:
    value = "".join(
        c for c in unicodedata.normalize("NFKD", str(value).lower())
        if not unicodedata.category(c).startswith("M")
    )
    value = value.translate(str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه"}))
    return re.sub(r"[^\w]", "", value, flags=re.UNICODE)


def sha256(path: pathlib.Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def make_source(record: dict, index: int, publisher: str, url: str, title: str) -> dict:
    if publisher == "OpenStax":
        reuse_ar, reuse_en = OPENSTAX_AR, OPENSTAX_EN
        license_note = "OpenStax CC BY 4.0 textbook; citation only; no content reused"
        status = "academic-reference-citation-only"
    else:
        reuse_ar, reuse_en = MIT_AR, MIT_EN
        license_note = "MIT OpenCourseWare reference; citation only; no content reused"
        status = "academic-reference-citation-only"

    source_usage = {
        "ch5": ("التحقق من مفاهيم الشحنة والموصلات وقانون كولوم والمجال الكهربائي وثنائي القطب.", "Verification of charge, conductors, Coulomb’s law, electric fields, and dipoles."),
        "ch6": ("التحقق من الفيض الكهربائي وقانون غاوس والاتزان الكهروستاتيكي للموصلات.", "Verification of electric flux, Gauss’s law, and electrostatic equilibrium in conductors."),
        "ch7": ("التحقق من طاقة الوضع والجهد الكهربائي والأسطح متساوية الجهد.", "Verification of electric potential energy, electric potential, and equipotential surfaces."),
        "ch8": ("التحقق من المواد العازلة وسلوكها في المكثفات الكهربائية.", "Verification of dielectric materials and their behavior in capacitors."),
        "ch9": ("التحقق من المقاومية وعلاقتها بالتيار والمقاومة وقانون أوم.", "Verification of resistivity and its relation to current, resistance, and Ohm’s law."),
        "ch10": ("التحقق من القوة الدافعة الكهربائية وتوصيلات الدوائر وقواعد كيرشوف.", "Verification of electromotive force, circuit connections, and Kirchhoff’s rules."),
        "ch11": ("التحقق من المجال المغناطيسي وقوة لورنتز والقوى والعزوم المغناطيسية وتأثير هول.", "Verification of magnetic fields, Lorentz force, magnetic forces and torque, and the Hall effect."),
        "ch12": ("التحقق من قانون بيوت–سافار وقانون أمبير والملفات اللولبية ومصادر المجال المغناطيسي.", "Verification of the Biot–Savart law, Ampère’s law, solenoids, and sources of magnetic fields."),
        "ch13": ("التحقق من الفيض المغناطيسي وقانوني فاراداي ولنـز ومبادئ الحث الكهرومغناطيسي.", "Verification of magnetic flux, Faraday’s and Lenz’s laws, and electromagnetic induction."),
        "ch14": ("التحقق من الحث الذاتي والطاقة المخزنة في المجال المغناطيسي.", "Verification of self-inductance and energy stored in magnetic fields."),
        "ch16": ("التحقق من الصياغة الموحدة لمعادلات ماكسويل والحقول الكهرومغناطيسية المتغيرة.", "Verification of the unified Maxwell-equation description of time-varying electromagnetic fields."),
    }
    used_ar, used_en = source_usage[record["src"]]
    if publisher == "MIT":
        used_ar = "مرجع مقرر جامعي يغطي الكهروستاتيكا والدوائر والمجالات المغناطيسية والحث ومعادلات ماكسويل؛ يُستخدم للتحقق الأكاديمي المساند."
        used_en = "Undergraduate course reference covering electrostatics, circuits, magnetic fields, induction, and Maxwell’s equations; used as supporting academic verification."
    return {
        "id": f"{record['id']}-source-{index + 1}",
        "title": title,
        "publisher": "OpenStax" if publisher == "OpenStax" else "MIT OpenCourseWare",
        "url": url,
        "usedFor": used_ar,
        "usedForEn": used_en,
        "verifiedAt": DATE,
        "status": status,
        "reuseNote": reuse_en,
        "reuseNoteAr": reuse_ar,
        "license": license_note,
    }


def build(row: dict) -> dict:
    if row["src"] not in CHAPTERS:
        raise ValueError(f"Unknown source group for {row['id']}: {row['src']}")
    locator, source_title = CHAPTERS[row["src"]]
    sources = [
        make_source(row, 0, "OpenStax", OPENSTAX + locator, source_title),
        make_source(row, 1, "MIT", MIT_URL, MIT_TITLE),
    ]
    source_ids = [source["id"] for source in sources]
    title_ar, title_en = row["ar"], row["en"]
    summary_ar = row["desc"][:180].rsplit(" ", 1)[0].rstrip()
    summary_en = row["descEn"][:180].rsplit(" ", 1)[0].rstrip()

    section_one_ar = row["desc"] + " ويُفسر المصطلح ضمن النظام والافتراضات المختارة، مع التمييز بين الكمية المتجهة والقياسية وتحديد اتجاهات القياس قبل تطبيق أي علاقة."
    section_one_en = row["descEn"] + " Interpret the term within the selected system and assumptions, distinguish vector from scalar quantities, and specify measurement directions before applying a relation."
    section_two_ar = row["formula"] + " توحّد الوحدات قبل التعويض، وتعرّف الرموز والاتجاهات والمرجع المستخدم. عند اختلاف الوسط أو الهندسة أو شروط الزمن يجب اختيار الصيغة الملائمة بدل تعميم علاقة مثالية."
    section_two_en = row["formula"] + " Keep units consistent and define symbols, directions, and references before substitution. If the medium, geometry, or time conditions differ, choose the appropriate relation instead of extending an ideal formula."
    section_three_ar = row["example"] + " يوضح المثال طريقة استخدام العلاقة في الشروط المذكورة، ولا يمثل قيمة عامة لكل المواد أو الأجهزة؛ فالنتيجة تتغير بتغير المدخلات والافتراضات."
    section_three_en = row["exampleEn"] + " This example applies the relation under the stated conditions and is not a universal value for all materials or devices; results change with inputs and assumptions."
    section_four_ar = row["limit"] + " قبل اعتماد النتيجة، تحقق من حدود النموذج وشروطه، وافصل ما يثبته القانون عمّا يعتمد على تقريب هندسي أو مادة بعينها أو إعداد تجريبي."
    section_four_en = row["limitEn"] + " Before accepting a result, check the model boundaries and separate what the law establishes from assumptions tied to geometry, material, or experimental setup."

    return {
        "id": row["id"], "type": "definition", "category": "science",
        "title": title_ar, "titleEn": title_en,
        "summary": summary_ar, "summaryEn": summary_en,
        "description": row["desc"], "descriptionEn": row["descEn"],
        "icon": row["id"][:2].upper(), "visual": "definition-concept",
        "imageStatus": "conceptual-no-photograph",
        "imageAlt": f"تمثيل مفاهيمي نصي لمصطلح {title_ar}، وليس صورة فوتوغرافية أو نتيجة قياس حقيقية.",
        "imageAltEn": f"Text-based conceptual representation of {title_en}; not a photograph or a real measurement result.",
        "imageNote": "هذا مفهوم فيزيائي مجرد؛ لا يحتاج إلى صورة منتج أو صورة فوتوغرافية. تعرض الصفحة بطاقة مفاهيمية بدل صورة غير مرتبطة أو صورة مولدة توحي بأنها دليل تجريبي.",
        "imageNoteEn": "This is an abstract physics concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or generated content presented as experimental evidence.",
        "fields": [
            {"label": "المعنى الفيزيائي", "labelEn": "Physical meaning", "value": summary_ar, "valueEn": summary_en},
            {"label": "العلاقة الأساسية", "labelEn": "Core relation", "value": row["formula"], "valueEn": row["formula"]},
            {"label": "الوحدة أو الوحدات", "labelEn": "Unit or units", "value": row["unit"], "valueEn": row["unit"]},
            {"label": "شرط الاستخدام", "labelEn": "Condition of use", "value": row["limit"][:220], "valueEn": row["limitEn"][:220]},
        ],
        "sections": [
            {"title": "المفهوم والسياق", "titleEn": "Concept and context", "body": section_one_ar, "bodyEn": section_one_en, "sourceIds": source_ids},
            {"title": "العلاقات الرياضية والوحدات", "titleEn": "Equations and units", "body": section_two_ar, "bodyEn": section_two_en, "sourceIds": source_ids},
            {"title": "مثال تطبيقي محلول", "titleEn": "Worked application example", "body": section_three_ar, "bodyEn": section_three_en, "sourceIds": source_ids, "exampleKind": "worked-or-contextual-example"},
            {"title": "الحدود والتمييزات", "titleEn": "Limitations and distinctions", "body": section_four_ar, "bodyEn": section_four_en, "sourceIds": source_ids},
        ],
        "tags": [title_ar, "كهرباء ومغناطيسية", "فيزياء", "علوم", "كهرباء"],
        "tagsEn": [title_en, "electricity and magnetism", "physics", "science", "electromagnetism"],
        "sources": sources,
        "relatedIds": row["related"],
        "primaryUrl": sources[0]["url"],
        "aliases": [title_ar],
        "aliasesEn": [title_en],
        "lastVerified": DATE,
        "lastReviewedAt": None,
        "contentStatus": "In Review",
        "verificationStatus": "supported-by-official-or-academic-sources",
        "reviewNote": AR_REVIEW,
        "reviewNoteEn": EN_REVIEW,
        "referencePolicy": "Original explanatory text; academic references are cited for verification only. No source prose, figures, exercises, or images are republished.",
        "referencePolicyAr": "الشرح مؤلف بصورة مستقلة؛ والمراجع الأكاديمية للاستشهاد والتحقق فقط. لا يعاد نشر نص أو شكل أو تمرين أو صورة من المصدر.",
    }


def main() -> None:
    if not DATA.is_file() or not ROWS_FILE.is_file():
        raise SystemExit("Required project data or electromagnetism batch is missing")
    current_bytes = DATA.read_bytes()
    if hashlib.sha256(current_bytes).hexdigest() != BASELINE_SHA256:
        raise SystemExit("Baseline SHA-256 mismatch; refusing to mutate an unexpected project state")
    data = json.loads(current_bytes.decode("utf-8"))
    records = data.get("records")
    if not isinstance(records, list) or len(records) != BASELINE_RECORDS:
        raise SystemExit(f"Expected exactly {BASELINE_RECORDS} baseline records")
    if sum(record.get("type") == "definition" for record in records) != BASELINE_DEFINITIONS:
        raise SystemExit(f"Expected exactly {BASELINE_DEFINITIONS} baseline definitions")

    rows = [json.loads(line) for line in ROWS_FILE.read_text(encoding="utf-8").splitlines() if line.strip()]
    new_ids = [row["id"] for row in rows]
    if len(new_ids) != len(set(new_ids)):
        raise SystemExit("Duplicate IDs inside electromagnetism batch")
    current_ids = {record.get("id") for record in records}
    collisions = sorted(current_ids.intersection(new_ids))
    if collisions:
        raise SystemExit(f"Refusing to overwrite existing IDs: {collisions}")

    names: dict[str, str] = {}
    for record in records:
        for value in [record.get("title"), record.get("titleEn"), *record.get("aliases", []), *record.get("aliasesEn", [])]:
            if value:
                names.setdefault(normalize(value), record["id"])
    for row in rows:
        for value in (row["ar"], row["en"]):
            key = normalize(value)
            if not key or key in names:
                raise SystemExit(f"Normalized title collision: {value!r} with {names.get(key)}")
            names[key] = row["id"]

    new_records = [build(row) for row in rows]
    valid_ids = current_ids | set(new_ids)
    for record in new_records:
        if any(related_id not in valid_ids for related_id in record["relatedIds"]):
            raise SystemExit(f"Broken relatedIds in {record['id']}")
        if len(record["sources"]) != 2 or any(not source["url"].startswith("https://") for source in record["sources"]):
            raise SystemExit(f"Insufficient or insecure sources in {record['id']}")
        source_ids = {source["id"] for source in record["sources"]}
        if any(any(source_id not in source_ids for source_id in section["sourceIds"]) for section in record["sections"]):
            raise SystemExit(f"Broken source references in {record['id']}")
        for section in record["sections"]:
            if len(section["body"]) < 150 or len(section["bodyEn"]) < 150:
                raise SystemExit(f"Insufficient bilingual section content in {record['id']}")

    backup = BACKUP_DIR / "records-data-pre-phase-03-electromagnetism-20261218.json"
    snapshot = SNAPSHOT_DIR / "records-data-after-phase-03-electromagnetism-20261218.json"
    if backup.exists() or snapshot.exists():
        raise SystemExit("Backup or snapshot already exists; refusing to overwrite prior artifacts")
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    SNAPSHOT_DIR.mkdir(parents=True, exist_ok=True)
    backup.write_bytes(current_bytes)

    records.extend(new_records)
    timestamp = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    data["generatedAt"] = timestamp
    data["updatedAt"] = timestamp
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    snapshot.write_bytes(DATA.read_bytes())

    report = {
        "batch": "phase-03-physics-electromagnetism",
        "verifiedAt": DATE,
        "baselineRecords": len(records) - len(new_records),
        "baselineDefinitions": BASELINE_DEFINITIONS,
        "addedRecords": len(new_records),
        "addedDefinitions": len(new_records),
        "totalRecords": len(records),
        "totalDefinitions": sum(record.get("type") == "definition" for record in records),
        "inReviewAdded": sum(record.get("contentStatus") == "In Review" for record in new_records),
        "publishedAdded": sum(record.get("contentStatus") == "Published" for record in new_records),
        "sourceCount": sum(len(record["sources"]) for record in new_records),
        "uniqueSourceUrls": len({source["url"] for record in new_records for source in record["sources"]}),
        "relatedEdges": sum(len(record["relatedIds"]) for record in new_records),
        "backup": str(backup.relative_to(ROOT)),
        "backupSha256": sha256(backup),
        "snapshot": str(snapshot.relative_to(ROOT)),
        "snapshotSha256": sha256(snapshot),
        "newIds": new_ids,
    }
    manifest = ROOT / "PHASE-03-ELECTROMAGNETISM-MANIFEST.json"
    manifest.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
