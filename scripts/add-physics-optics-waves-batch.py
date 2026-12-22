#!/usr/bin/env python3
"""Fail-closed, one-shot addition of Phase 03 oscillations, waves, sound, and optics."""
from __future__ import annotations

import hashlib
import json
import pathlib
import re
import unicodedata
import subprocess
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / "server/private/records-data.json"
ROWS_FILE = ROOT / "data/batches/phase-03-physics-optics-waves-20261218.jsonl"
BACKUP_DIR = ROOT / "server/private/backups"
SNAPSHOT_DIR = ROOT / "server/private/snapshots"
DATE = "2026-12-18"
BASELINE_RECORDS = 432
BASELINE_DEFINITIONS = 419
BASELINE_SHA256 = "c6066f691a3eb45adc50c4d7470ed9d2cb6835d9707401f9b487bc1b21f04732"

MIT_BASE = "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/"
SOURCE_GROUPS = {
    "oscillation": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion",
        "open_title": "15.1 Simple Harmonic Motion — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-1/",
        "mit_title": "Lecture 1: Periodic Oscillations, Harmonic Oscillators — MIT OpenCourseWare",
        "used_ar": "التحقق من الحركة الدورية والحركة التوافقية البسيطة والسعة والزمن الدوري والطور ومهتزات النابض.",
        "used_en": "Verification of periodic motion, simple harmonic motion, amplitude, period, phase, and spring oscillators.",
    },
    "pendulum": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
        "open_title": "15.4 Pendulums — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-1/",
        "mit_title": "Lecture 1: Periodic Oscillations, Harmonic Oscillators — MIT OpenCourseWare",
        "used_ar": "التحقق من نموذج البندول البسيط والقوة المعيدة وتقريب الزاوية الصغيرة والزمن الدوري والتردد الزاوي.",
        "used_en": "Verification of the simple-pendulum model, restoring force, small-angle approximation, period, and angular frequency.",
    },
    "damping": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations",
        "open_title": "15.5 Damped Oscillations — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-2/",
        "mit_title": "Lecture 2: Damped Free Oscillators — MIT OpenCourseWare",
        "used_ar": "التحقق من الاهتزاز المخمد وأنظمة التخميد والاستجابة الحرة المتناقصة.",
        "used_en": "Verification of damped oscillations, damping systems, and decaying free responses.",
    },
    "forced": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
        "open_title": "15.6 Forced Oscillations — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-3/",
        "mit_title": "Lecture 3: Driven Oscillators, Transient Phenomena, Resonance — MIT OpenCourseWare",
        "used_ar": "التحقق من الاهتزاز القسري والرنين والاستجابة للتردد الخارجي وتأثير التخميد.",
        "used_en": "Verification of forced oscillations, resonance, driving-frequency response, and damping effects.",
    },
    "wave": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves",
        "open_title": "16.2 Mathematics of Waves — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-10/",
        "mit_title": "Lecture 10: Traveling Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من خصائص الموجات المنتقلة ودالة الموجة والطول الموجي والسرعة والتردد.",
        "used_en": "Verification of traveling-wave properties, wave functions, wavelength, speed, and frequency.",
    },
    "wave_interference": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves",
        "open_title": "16.5 Interference of Waves — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-20/",
        "mit_title": "Lecture 20: Interference, Soap Bubble — MIT OpenCourseWare",
        "used_ar": "التحقق من مبدأ التراكب وتداخل الموجات وشروط التوافق أو التعارض في الطور.",
        "used_en": "Verification of superposition, wave interference, and constructive or destructive phase conditions.",
    },
    "standing": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
        "open_title": "16.6 Standing Waves and Resonance — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-9/",
        "mit_title": "Lecture 9: Wave Equation, Standing Waves, Fourier Series — MIT OpenCourseWare",
        "used_ar": "التحقق من الموجات الواقفة والعقد والبطون والرنين وشروط الحدود.",
        "used_en": "Verification of standing waves, nodes, antinodes, resonance, and boundary conditions.",
    },
    "power": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/16-4-energy-and-power-of-a-wave",
        "open_title": "16.4 Energy and Power of a Wave — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-10/",
        "mit_title": "Lecture 10: Traveling Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من انتقال الطاقة والقدرة في الموجات واعتماد القدرة على السعة وخصائص الوسط.",
        "used_en": "Verification of wave energy transport and power dependence on amplitude and medium properties.",
    },
    "sound": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves",
        "open_title": "17.1 Sound Waves — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-11/",
        "mit_title": "Lecture 11: Sound Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من طبيعة الصوت بوصفه موجة ميكانيكية وخصائص الانتشار والضغط والتردد.",
        "used_en": "Verification of sound as a mechanical wave and its propagation, pressure, and frequency properties.",
    },
    "sound_speed": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound",
        "open_title": "17.2 Speed of Sound — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-11/",
        "mit_title": "Lecture 11: Sound Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من سرعة الصوت وعلاقتها بالتردد والطول الموجي وخواص الوسط.",
        "used_en": "Verification of sound speed, its relation to frequency and wavelength, and medium properties.",
    },
    "sound_level": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity",
        "open_title": "17.3 Sound Intensity — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-11/",
        "mit_title": "Lecture 11: Sound Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من شدة الصوت ومستوى الشدة اللوغاريتمي والديسيبل والمرجع القياسي.",
        "used_en": "Verification of sound intensity, logarithmic intensity level, decibels, and the standard reference.",
    },
    "beats": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/17-6-beats",
        "open_title": "17.6 Beats — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-5/",
        "mit_title": "Lecture 5: Beat Phenomena — MIT OpenCourseWare",
        "used_ar": "التحقق من ظاهرة الخفقان وتردد الخفقان الناتج من تراكب ترددين متقاربين.",
        "used_en": "Verification of beats and beat frequency produced by superposing two nearby frequencies.",
    },
    "doppler": {
        "open_url": "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
        "open_title": "17.7 The Doppler Effect — University Physics Volume 1",
        "mit_url": MIT_BASE + "part-i-mechanical-vibrations-and-waves/lecture-11/",
        "mit_title": "Lecture 11: Sound Waves — MIT OpenCourseWare",
        "used_ar": "التحقق من تغير التردد الصوتي المرصود بسبب الحركة النسبية للمصدر والراصد.",
        "used_en": "Verification of observed acoustic-frequency shifts caused by relative source and observer motion.",
    },
    "light": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-summary",
        "open_title": "Chapter 1 Summary: The Nature of Light — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من انتشار الضوء وسرعته ونموذج الأشعة والتمييز بين الأوصاف الموجية والهندسية.",
        "used_en": "Verification of light propagation, speed, ray model, and distinctions between wave and geometric descriptions.",
    },
    "geometric": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/2-introduction",
        "open_title": "Chapter 2 Introduction: Geometric Optics and Image Formation — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من نموذج الأشعة وتكوين الصور في المرايا والعدسات وحدود البصريات الهندسية.",
        "used_en": "Verification of the ray model, image formation by mirrors and lenses, and limits of geometric optics.",
    },
    "reflection": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-2-the-law-of-reflection",
        "open_title": "1.2 The Law of Reflection — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من قانون الانعكاس واصطلاح قياس الزوايا عن العمود المقام.",
        "used_en": "Verification of the reflection law and angle measurement from the surface normal.",
    },
    "plane_mirror": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/2-1-images-formed-by-plane-mirrors",
        "open_title": "2.1 Images Formed by Plane Mirrors — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من موضع الصورة الوهمية وخواص الصورة في المرآة المستوية.",
        "used_en": "Verification of virtual-image location and image properties in a plane mirror.",
    },
    "mirror": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/2-2-spherical-mirrors",
        "open_title": "2.2 Spherical Mirrors — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من المرايا الكروية ومعادلة المرآة والبؤرة والتقريب المحوري.",
        "used_en": "Verification of spherical mirrors, mirror equation, focal point, and paraxial approximation.",
    },
    "refraction": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction",
        "open_title": "1.3 Refraction — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من انكسار الضوء وقانون سنيل وعلاقة السرعة بمعامل الانكسار.",
        "used_en": "Verification of refraction, Snell's law, and the relation between propagation speed and refractive index.",
    },
    "critical": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection",
        "open_title": "1.4 Total Internal Reflection — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من شرط الانعكاس الكلي والزاوية الحرجة وتطبيقات الألياف الضوئية.",
        "used_en": "Verification of total-internal-reflection conditions, critical angle, and optical-fiber applications.",
    },
    "dispersion": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion",
        "open_title": "1.5 Dispersion — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-13/",
        "mit_title": "Lecture 13: Dispersive Medium, Phase Velocity, Group Velocity — MIT OpenCourseWare",
        "used_ar": "التحقق من اعتماد معامل الانكسار على الطول الموجي وتشتت الضوء في المواد.",
        "used_en": "Verification of wavelength-dependent refractive index and optical dispersion in materials.",
    },
    "huygens": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-6-huygenss-principle",
        "open_title": "1.6 Huygens's Principle — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من بناء الجبهات الموجية بالمويجات الثانوية وتفسير الانعكاس والانكسار والحيود.",
        "used_en": "Verification of wavefront construction from secondary wavelets and explanations of reflection, refraction, and diffraction.",
    },
    "polarization": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization",
        "open_title": "1.7 Polarization — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-17/",
        "mit_title": "Lecture 17: Polarization, Polarizer — MIT OpenCourseWare",
        "used_ar": "التحقق من استقطاب الضوء وأنواعه وقانون مالوس والمرشحات المستقطبة.",
        "used_en": "Verification of light polarization, its forms, Malus's law, and polarizing filters.",
    },
    "lens": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
        "open_title": "2.4 Thin Lenses — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-ii-electromagnetic-waves/lecture-16/",
        "mit_title": "Lecture 16: 2D and 3D Waves, Snell's Law — MIT OpenCourseWare",
        "used_ar": "التحقق من معادلة العدسة الرقيقة وتكوين الصور ومخططات الأشعة.",
        "used_en": "Verification of the thin-lens equation, image formation, and ray diagrams.",
    },
    "interference": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/3-4-interference-in-thin-films",
        "open_title": "3.4 Interference in Thin Films — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-20/",
        "mit_title": "Lecture 20: Interference, Soap Bubble — MIT OpenCourseWare",
        "used_ar": "التحقق من التداخل الضوئي وفروق المسار والطور والتداخل في الأغشية الرقيقة.",
        "used_en": "Verification of optical interference, path and phase differences, and thin-film interference.",
    },
    "young": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference",
        "open_title": "3.1 Young's Double-Slit Interference — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-20/",
        "mit_title": "Lecture 20: Interference, Soap Bubble — MIT OpenCourseWare",
        "used_ar": "التحقق من شروط الأهداب المضيئة والمظلمة في تجربة الشقين.",
        "used_en": "Verification of bright- and dark-fringe conditions in the double-slit experiment.",
    },
    "diffraction": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction",
        "open_title": "4.1 Single-Slit Diffraction — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-22/",
        "mit_title": "Lecture 22: Diffraction, Resolution — MIT OpenCourseWare",
        "used_ar": "التحقق من حيود الشق المفرد وانتشار الموجات وشروط الأهداب المعتمة.",
        "used_en": "Verification of single-slit diffraction, wave spreading, and dark-fringe conditions.",
    },
    "grating": {
        "open_url": "https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings",
        "open_title": "4.4 Diffraction Gratings — University Physics Volume 3",
        "mit_url": MIT_BASE + "part-iii-optics/lecture-22/",
        "mit_title": "Lecture 22: Diffraction, Resolution — MIT OpenCourseWare",
        "used_ar": "التحقق من محزوزات الحيود والرتب الطيفية وزوايا الأهداب الرئيسية.",
        "used_en": "Verification of diffraction gratings, spectral orders, and principal-maximum angles.",
    },
}

AR_REVIEW = "مسودة تعليمية مستقلة مدعومة بمراجع أكاديمية؛ تتطلب مراجعة علمية وتحريرية نهائية قبل اعتمادها أو نشرها."
EN_REVIEW = "Independently authored educational draft supported by academic references; final scientific and editorial review is required before approval or publication."
REUSE_AR = "المراجع للاستشهاد والتحقق العلمي فقط؛ شروح Functivo وأمثلته مؤلفة بصورة مستقلة، ولا يعاد نشر نصوص أو أشكال أو تمارين أو صور من المصادر."
REUSE_EN = "Sources are cited for academic verification only; Functivo explanations and examples are independently authored, with no source prose, figures, exercises, or images republished."
LICENSE_NOTE = "Citation only; no source content reused and no license-based reuse claimed."


def normalize(value: str) -> str:
    value = "".join(
        char for char in unicodedata.normalize("NFKD", str(value).lower())
        if not unicodedata.category(char).startswith("M")
    )
    value = value.translate(str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه"}))
    return re.sub(r"[^\w]", "", value, flags=re.UNICODE)


def sha256(path: pathlib.Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def make_source(record_id: str, index: int, publisher: str, group: dict) -> dict:
    if publisher == "OpenStax":
        url = group["open_url"]
        title = group["open_title"]
    else:
        url = group["mit_url"]
        title = group["mit_title"]
    return {
        "id": f"{record_id}-source-{index + 1}",
        "title": title,
        "publisher": publisher,
        "url": url,
        "usedFor": group["used_ar"],
        "usedForEn": group["used_en"],
        "verifiedAt": DATE,
        "status": "academic-reference-citation-only",
        "reuseNote": REUSE_EN,
        "reuseNoteAr": REUSE_AR,
        "license": LICENSE_NOTE,
    }


def build(row: dict) -> dict:
    group = SOURCE_GROUPS.get(row["src"])
    if not group:
        raise ValueError(f"Unknown source group for {row['id']}: {row['src']}")

    sources = [make_source(row["id"], 0, "OpenStax", group), make_source(row["id"], 1, "MIT OpenCourseWare", group)]
    source_ids = [source["id"] for source in sources]
    summary_ar = row["desc"][:180].rsplit(" ", 1)[0].rstrip()
    summary_en = row["descEn"][:180].rsplit(" ", 1)[0].rstrip()

    return {
        "id": row["id"],
        "type": "definition",
        "category": "science",
        "title": row["ar"],
        "titleEn": row["en"],
        "summary": summary_ar,
        "summaryEn": summary_en,
        "description": row["desc"],
        "descriptionEn": row["descEn"],
        "icon": row["id"][:2].upper(),
        "visual": "definition-concept",
        "imageStatus": "conceptual-no-photograph",
        "imageAlt": f"تمثيل مفاهيمي نصي لمصطلح {row['ar']}، وليس صورة فوتوغرافية أو نتيجة قياس حقيقية.",
        "imageAltEn": f"Text-based conceptual representation of {row['en']}; not a photograph or a real measurement result.",
        "imageNote": "هذا مفهوم فيزيائي مجرد؛ لا يحتاج إلى صورة منتج أو صورة فوتوغرافية. تعرض الصفحة بطاقة مفاهيمية بدل صورة غير مرتبطة أو صورة مولدة توحي بأنها دليل تجريبي.",
        "imageNoteEn": "This is an abstract physics concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or generated content presented as experimental evidence.",
        "fields": [
            {"label": "المعنى الفيزيائي", "labelEn": "Physical meaning", "value": summary_ar, "valueEn": summary_en},
            {"label": "العلاقة الأساسية", "labelEn": "Core relation", "value": row["formula"], "valueEn": row["formula"]},
            {"label": "الوحدة أو الوحدات", "labelEn": "Unit or units", "value": row["unit"], "valueEn": row["unit"]},
            {"label": "شرط الاستخدام", "labelEn": "Condition of use", "value": row["limit"][:220], "valueEn": row["limitEn"][:220]},
        ],
        "sections": [
            {
                "title": "المفهوم والسياق",
                "titleEn": "Concept and context",
                "body": row["desc"] + " يُفسر المفهوم ضمن شروط النظام والافتراضات المختارة، مع تحديد الكميات والاتجاهات والمرجع قبل تطبيق العلاقة.",
                "bodyEn": row["descEn"] + " Interpret the concept under the selected system conditions and assumptions, defining quantities, directions, and references before applying a relation.",
                "sourceIds": source_ids,
            },
            {
                "title": "العلاقات الرياضية والوحدات",
                "titleEn": "Equations and units",
                "body": row["formula"] + " توحّد الوحدات قبل التعويض، وتعرّف الرموز واصطلاح الإشارات. عند اختلاف الوسط أو الهندسة أو شروط الزمن يجب اختيار الصيغة المناسبة بدل تعميم نموذج مثالي.",
                "bodyEn": row["formula"] + " Keep units consistent and define symbols and sign conventions before substitution. If the medium, geometry, or time conditions differ, select the appropriate expression instead of extending an ideal model.",
                "sourceIds": source_ids,
            },
            {
                "title": "مثال تطبيقي محلول",
                "titleEn": "Worked application example",
                "body": row["example"] + " يوضح المثال تطبيق العلاقة في الشروط المذكورة، ولا يمثل قيمة عامة لكل الأنظمة؛ فالنتيجة تتغير بتغير المدخلات والافتراضات والوسط.",
                "bodyEn": row["exampleEn"] + " This example applies the relation under the stated conditions and is not a universal value for all systems; results vary with inputs, assumptions, and medium.",
                "sourceIds": source_ids,
                "exampleKind": "worked-or-contextual-example",
            },
            {
                "title": "الحدود والتمييزات",
                "titleEn": "Limitations and distinctions",
                "body": row["limit"] + " قبل اعتماد النتيجة، تحقق من شروط النموذج وحدود انطباقه وافصل بين الحقيقة الفيزيائية والتقريب المستخدم في الحساب.",
                "bodyEn": row["limitEn"] + " Before accepting a result, check the model conditions and applicability limits, and distinguish the physical principle from the approximation used in the calculation.",
                "sourceIds": source_ids,
            },
        ],
        "tags": [row["ar"], "الاهتزازات والموجات والبصريات", "فيزياء", "علوم"],
        "tagsEn": [row["en"], "oscillations waves and optics", "physics", "science"],
        "sources": sources,
        "relatedIds": row["related"],
        "primaryUrl": sources[0]["url"],
        "aliases": [row["ar"]],
        "aliasesEn": [row["en"]],
        "lastVerified": DATE,
        "lastReviewedAt": None,
        "contentStatus": "In Review",
        "verificationStatus": "supported-by-official-or-academic-sources",
        "reviewNote": AR_REVIEW,
        "reviewNoteEn": EN_REVIEW,
        "referencePolicy": "Original explanatory text; academic references are cited for verification only. No source prose, figures, exercises, or images are republished.",
        "referencePolicyAr": REUSE_AR,
    }


def main() -> None:
    if not DATA.is_file() or not ROWS_FILE.is_file():
        raise SystemExit("Required project data or optics/waves batch is missing")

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
    if not rows:
        raise SystemExit("Optics/waves batch is empty")

    new_ids = [row["id"] for row in rows]
    if len(new_ids) != len(set(new_ids)):
        raise SystemExit("Duplicate IDs inside optics/waves batch")
    current_ids = {record.get("id") for record in records}
    collisions = sorted(current_ids.intersection(new_ids))
    if collisions:
        raise SystemExit(f"Refusing to overwrite existing IDs: {collisions}")

    names: dict[str, set[str]] = {}
    display_names: dict[str, set[str]] = {}
    for record in records:
        for value in [record.get("title"), record.get("titleEn"), *record.get("aliases", []), *record.get("aliasesEn", [])]:
            if value:
                key = normalize(value)
                names.setdefault(key, set()).add(record["id"])
                display_names.setdefault(key, set()).add(str(value))
    preexisting_name_ambiguities = [
        {"normalizedKey": key, "recordIds": sorted(record_ids), "labels": sorted(display_names.get(key, set()))}
        for key, record_ids in sorted(names.items()) if len(record_ids) > 1
    ]

    for row in rows:
        required = ["id", "ar", "en", "desc", "descEn", "formula", "unit", "example", "exampleEn", "limit", "limitEn", "src", "related"]
        missing = [key for key in required if key not in row or row[key] in (None, "", [])]
        if missing:
            raise SystemExit(f"Missing required fields in {row.get('id', '<unknown>')}: {missing}")
        for value in (row["ar"], row["en"]):
            key = normalize(value)
            if not key or key in names:
                raise SystemExit(f"Normalized title collision: {value!r} with {sorted(names.get(key, set()))}")
            names[key] = {row["id"]}
        if len(row["desc"]) < 130 or len(row["descEn"]) < 130:
            raise SystemExit(f"Bilingual description too short: {row['id']}")
        if len(row["example"]) < 80 or len(row["exampleEn"]) < 80:
            raise SystemExit(f"Bilingual example too short: {row['id']}")
        if not isinstance(row["related"], list) or len(row["related"]) < 2 or len(row["related"]) != len(set(row["related"])):
            raise SystemExit(f"Insufficient or duplicate relationships: {row['id']}")

    new_records = [build(row) for row in rows]
    valid_ids = current_ids | set(new_ids)
    for record in new_records:
        if any(related_id not in valid_ids for related_id in record["relatedIds"]):
            raise SystemExit(f"Broken relatedIds in {record['id']}")
        if len(record["sources"]) != 2 or any(not source["url"].startswith("https://") for source in record["sources"]):
            raise SystemExit(f"Insufficient or insecure sources in {record['id']}")
        if len({source["id"] for source in record["sources"]}) != 2:
            raise SystemExit(f"Duplicate source IDs in {record['id']}")
        source_ids = {source["id"] for source in record["sources"]}
        for section in record["sections"]:
            if any(source_id not in source_ids for source_id in section["sourceIds"]):
                raise SystemExit(f"Broken section source links in {record['id']}")
            if len(section["body"]) < 150 or len(section["bodyEn"]) < 150:
                raise SystemExit(f"Insufficient bilingual section content in {record['id']}")

    backup = BACKUP_DIR / "records-data-pre-phase-03-physics-optics-waves-20261218.json"
    snapshot = SNAPSHOT_DIR / "records-data-after-phase-03-physics-optics-waves-20261218.json"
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

    subprocess.run(["node", "scripts/build-public-records.mjs"], cwd=ROOT, check=True, capture_output=True, text=True)

    manifest = {
        "batch": "phase-03-physics-optics-waves",
        "verifiedAt": DATE,
        "baselineRecords": BASELINE_RECORDS,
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
        "preexistingNormalizedNameAmbiguityCount": len(preexisting_name_ambiguities),
        "preexistingNormalizedNameAmbiguities": preexisting_name_ambiguities,
        "backup": str(backup.relative_to(ROOT)),
        "backupSha256": sha256(backup),
        "snapshot": str(snapshot.relative_to(ROOT)),
        "snapshotSha256": sha256(snapshot),
        "newIds": new_ids,
        "publicProjectionRecordsAfterBuild": len([record for record in records if record.get("contentStatus") == "Published"]),
        "externalServicesActivated": False,
        "productionDeploymentPerformed": False,
        "visualBrowserTestingPerformed": False,
        "scientificExpertReviewPerformed": False,
    }
    (ROOT / "PHASE-03-OPTICS-WAVES-MANIFEST.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
