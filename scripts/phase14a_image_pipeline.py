#!/usr/bin/env python3
"""Fail-closed Phase 14-A pipeline for licensed, public-display images.

The pipeline performs a complete network preflight before invoking the downloader.
If Wikimedia Commons or its media host cannot resolve, it exits without touching
image binaries or the historical sync-status file. On a connected machine it runs
source/license validation and atomic downloads, then creates and verifies responsive
WebP variants. Withheld/private uploads are never copied into public assets.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import importlib.util
import json
import socket
import subprocess
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
SYNC_SCRIPT = ROOT / "scripts" / "sync_knowledge_images.py"
RESPONSIVE_SCRIPT = ROOT / "scripts" / "build-responsive-images.py"
STATUS_FILE = ROOT / "assets" / "knowledge-image-sync-status.json"
RESPONSIVE_MANIFEST = ROOT / "assets" / "knowledge-image-responsive-manifest.json"
REPORT_FILE = ROOT / "docs" / "phase14" / "phase14a-image-pipeline-last-run.json"
NETWORK_HOSTS = ("commons.wikimedia.org", "upload.wikimedia.org")


def load_sync_module():
    spec = importlib.util.spec_from_file_location("functivo_phase14a_sync", SYNC_SCRIPT)
    if spec is None or spec.loader is None:
        raise RuntimeError("تعذر تحميل وحدة مزامنة الصور الحالية.")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def safe_project_path(relative: str, root: Path = ROOT) -> Path:
    if not isinstance(relative, str) or not relative.strip():
        raise ValueError("مسار أصل فارغ.")
    candidate = (root / relative).resolve()
    resolved_root = root.resolve()
    if resolved_root not in candidate.parents:
        raise ValueError(f"مسار يتجاوز مجلد المشروع: {relative}")
    parts = {part.casefold() for part in candidate.parts}
    if "private" in parts or "quarantine" in parts or "user-provided" in parts:
        raise ValueError(f"رفض مسار خاص أو محجور: {relative}")
    return candidate


def build_sync_plan(sync: Any) -> dict[str, Any]:
    records = sync.load_records()
    primary = sync.validate_manifest(records)
    gallery = sync.validate_gallery_manifest(records)
    all_items = primary + gallery
    unique_files = {item["image"]["filename"].casefold() for item in all_items}
    blocked_gallery = []
    for record in records:
        for image in record.get("imageGallery", []) or []:
            if not isinstance(image, dict):
                continue
            if (image.get("syncAsset") is True or image.get("syncBlockReason")) and not sync.is_publicly_cleared_cc0(image):
                blocked_gallery.append({
                    "recordId": record.get("id"),
                    "imageId": image.get("id"),
                    "reason": image.get("syncBlockReason") or "public-display-rights-not-cleared",
                })
    return {
        "recordsTotal": len(records),
        "primaryUses": len(primary),
        "contextualUses": len(gallery),
        "syncUses": len(all_items),
        "uniqueSourceFiles": len(unique_files),
        "uniqueSourceNames": sorted(unique_files),
        "blockedGallery": blocked_gallery,
        "items": all_items,
    }


def resolve_network(hosts: tuple[str, ...] = NETWORK_HOSTS) -> dict[str, Any]:
    result: dict[str, Any] = {}
    for host in hosts:
        try:
            addresses = sorted({item[4][0] for item in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)})
            result[host] = {"resolved": bool(addresses), "addresses": addresses}
        except OSError as exc:
            result[host] = {"resolved": False, "error": f"{type(exc).__name__}: {exc}"}
    return result


def require_image_library() -> str:
    try:
        import PIL  # type: ignore
        from PIL import Image  # noqa: F401
    except ImportError as exc:
        raise RuntimeError("مكتبة Pillow غير مثبتة. نفّذ: python -m pip install -r requirements-images.txt") from exc
    return str(PIL.__version__)


def verify_jpeg(path: Path, expected: dict[str, Any], require_4k: bool) -> dict[str, Any]:
    from PIL import Image

    if not path.is_file():
        raise ValueError(f"ملف الصورة غير موجود بعد المزامنة: {path}")
    raw = path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    with Image.open(path) as image:
        image.verify()
    with Image.open(path) as image:
        width, height = image.size
        image_format = image.format
    if image_format != "JPEG":
        raise ValueError(f"MIME/تنسيق أصل العرض غير JPEG: {path.name}")
    if width != int(expected["width"]) or height != int(expected["height"]):
        raise ValueError(f"اختلاف أبعاد ملف الصورة: {path.name}")
    if require_4k and (max(width, height) < 3840 or width * height < 8_294_400):
        raise ValueError(f"أصل العرض لا يحقق حد 4K+: {path.name} ({width}×{height})")
    if len(raw) != int(expected["bytes"]) or digest != expected["sha256"]:
        raise ValueError(f"فشل تطابق حجم أو SHA-256 لملف الصورة: {path.name}")
    return {"width": width, "height": height, "bytes": len(raw), "sha256": digest}


def validate_offline_cached_sources(plan: dict[str, Any], sync: Any) -> dict[str, Any]:
    """Verify every unique public source from a fresh, hash-matched local sync cache.

    This mode is safe only when the prior source/license verification is still fresh
    and every unique display/card asset matches its recorded bytes, dimensions and hash.
    It never contacts Wikimedia and never promotes private/quarantined assets.
    """
    import datetime as dt

    verified_at, previous_items = sync.load_previous_status()
    if verified_at is None:
        raise ValueError("لا يوجد سجل مزامنة سابق موثوق لاستخدام الوضع المحلي.")
    age = dt.datetime.now(dt.timezone.utc) - verified_at.astimezone(dt.timezone.utc)
    if age < dt.timedelta(0) or age > dt.timedelta(days=sync.VERIFICATION_MAX_AGE_DAYS):
        raise ValueError("انتهت صلاحية تحقق المصدر المخزن؛ يلزم اتصال حي بمصدر الصور.")

    seen: set[tuple[str, str, str, str, str]] = set()
    verified_sources = 0
    verified_displays: set[str] = set()
    verified_cards: set[str] = set()
    for entry in plan.get("items", []):
        image = entry["image"]
        key = (
            str(image["filename"]).casefold(),
            str(image["sourceUrl"]),
            str(image["license"]),
            str(image["assetPath"]),
            str(image["cardAssetPath"]),
        )
        if key in seen:
            continue
        seen.add(key)
        previous = previous_items.get(str(entry["id"]))
        if not previous or previous.get("status") not in {"downloaded", "verified-existing"}:
            raise ValueError(f"لا يوجد سجل مصدر ناجح حديث للأصل {entry['id']}؛ تعذر الوضع المحلي.")

        ratio = int(image["width"]) / int(image["height"])
        display_path = safe_project_path(image["assetPath"])
        card_path = safe_project_path(image["cardAssetPath"])
        display_existing = sync.read_existing(display_path, sync.MIN_LONG_EDGE, sync.MIN_PIXELS, ratio)
        card_existing = sync.read_existing(card_path, 640, 300_000, ratio)
        if not sync.cached_file_is_verified(
            display_existing, previous.get("display"), image["assetPath"], image["sourceUrl"], image["license"]
        ):
            raise ValueError(f"فشل تطابق SHA-256/الأبعاد لملف العرض المحلي: {entry['id']}")
        if not sync.cached_file_is_verified(
            card_existing, previous.get("card"), image["cardAssetPath"], image["sourceUrl"], image["license"]
        ):
            raise ValueError(f"فشل تطابق SHA-256/الأبعاد للصورة المصغرة المحلية: {entry['id']}")
        verify_jpeg(display_path, previous["display"], require_4k=True)
        verify_jpeg(card_path, previous["card"], require_4k=False)
        verified_displays.add(image["assetPath"])
        verified_cards.add(image["cardAssetPath"])
        verified_sources += 1

    return {
        "mode": "offline-verified-cache",
        "previousSourceVerificationAt": verified_at.isoformat(),
        "cacheAgeSeconds": int(age.total_seconds()),
        "uniqueSources": verified_sources,
        "uniqueDisplayFiles": len(verified_displays),
        "uniqueCardFiles": len(verified_cards),
        "remoteRequests": 0,
    }


def validate_sync_status(plan: dict[str, Any], status_path: Path = STATUS_FILE, root: Path = ROOT) -> dict[str, Any]:
    if not status_path.is_file():
        raise ValueError("لم ينشأ سجل حالة مزامنة الصور.")
    payload = json.loads(status_path.read_text(encoding="utf-8"))
    summary = payload.get("summary") or {}
    items = payload.get("items") or []
    if summary.get("failedRecords") != 0:
        raise ValueError(f"هناك {summary.get('failedRecords')} سجلات صور فاشلة؛ لن يبدأ توليد المشتقات.")
    if summary.get("records") != plan["syncUses"] or len(items) != plan["syncUses"]:
        raise ValueError("عدد عناصر سجل المزامنة لا يطابق خطة الحقوق الحالية.")

    expected_by_id = {str(entry["id"]): entry for entry in plan.get("items", [])}
    blocked_ids = {
        f"{entry.get('recordId')}::gallery::{entry.get('imageId')}"
        for entry in plan.get("blockedGallery", [])
        if entry.get("recordId") and entry.get("imageId")
    }
    unique_display: set[str] = set()
    unique_cards: set[str] = set()
    verified_items: dict[str, dict[str, Any]] = {}
    for item in items:
        item_id = str(item.get("id") or "")
        if item_id in blocked_ids:
            raise ValueError(f"تسربت صورة محجوبة إلى سجل المزامنة: {item_id}")
        expected_item = expected_by_id.get(item_id)
        if expected_item is None:
            raise ValueError(f"سجل مزامنة غير موجود في الخطة الحالية: {item_id}")
        expected_image = expected_item["image"]
        if item.get("source") != expected_image.get("sourceUrl") or item.get("filename") != expected_image.get("filename"):
            raise ValueError(f"مصدر/اسم ملف لا يطابق الخطة الحالية: {item_id}")
        if item.get("status") not in {"downloaded", "verified-existing", "shared-asset-reused"}:
            raise ValueError(f"حالة صورة غير مكتملة: {item_id}: {item.get('status')}")
        if item.get("status") == "shared-asset-reused":
            prior_id = str(item.get("sharedAssetOf") or "")
            if not prior_id or prior_id not in verified_items:
                raise ValueError(f"إعادة استخدام صورة دون سجل سابق متحقق: {item_id}")
        display = item.get("display") or {}
        card = item.get("card") or {}
        display_path = display.get("path")
        card_path = card.get("path")
        if not display_path or not card_path:
            raise ValueError(f"مسارات أصول ناقصة في سجل المزامنة: {item_id}")
        if display_path != expected_image.get("assetPath") or card_path != expected_image.get("cardAssetPath"):
            raise ValueError(f"مسارات أصول لا تطابق الخطة الحالية: {item_id}")
        display_file = safe_project_path(display_path, root)
        card_file = safe_project_path(card_path, root)
        verify_jpeg(display_file, display, require_4k=True)
        verify_jpeg(card_file, card, require_4k=False)
        if display.get("source") != item.get("source") or card.get("source") != item.get("source"):
            raise ValueError(f"تعارض مصدر الصورة بين السجل والملف: {item_id}")
        if display.get("license") != "CC0 1.0 Universal Public Domain Dedication" or card.get("license") != display.get("license"):
            raise ValueError(f"ترخيص الصورة غير مطابق لسياسة المزامنة: {item_id}")
        unique_display.add(display_path)
        unique_cards.add(card_path)
        if item.get("status") == "shared-asset-reused":
            previous_item = verified_items[str(item["sharedAssetOf"])]
            for key in ("path", "width", "height", "bytes", "sha256", "source", "license"):
                if previous_item["display"].get(key) != display.get(key) or previous_item["card"].get(key) != card.get(key):
                    raise ValueError(f"إعادة استخدام أصل لا تطابق الأصل السابق: {item_id}")
        verified_items[item_id] = item

    return {
        "records": len(items),
        "uniqueDisplayFiles": len(unique_display),
        "uniqueCardFiles": len(unique_cards),
        "displayDownloaded": summary.get("displayDownloaded", 0),
        "cardsDownloaded": summary.get("cardsDownloaded", 0),
        "displayVerifiedExisting": summary.get("displayVerifiedExisting", 0),
        "cardsVerifiedExisting": summary.get("cardsVerifiedExisting", 0),
        "sharedAssetReuses": summary.get("sharedAssetReuses", 0),
        "failedRecords": 0,
        "generatedAt": payload.get("generatedAt"),
    }


def validate_responsive_manifest(manifest_path: Path = RESPONSIVE_MANIFEST, root: Path = ROOT) -> dict[str, int]:
    from PIL import Image

    if not manifest_path.is_file():
        raise ValueError("ملف بيان الصور المتجاوبة لم يُنشأ.")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    if not isinstance(manifest, dict) or not manifest:
        raise ValueError("بيان الصور المتجاوبة فارغ؛ لا توجد مشتقات قابلة للاعتماد.")
    source_count = 0
    variant_count = 0
    for source_relative, entry in manifest.items():
        source_path = safe_project_path(source_relative, root)
        if not source_path.is_file():
            raise ValueError(f"ملف مصدر متجاوب غير موجود: {source_relative}")
        with Image.open(source_path) as source_image:
            if source_image.size != (int(entry["sourceWidth"]), int(entry["sourceHeight"])):
                raise ValueError(f"أبعاد المصدر لا تطابق البيان: {source_relative}")
        source_width = int(entry["sourceWidth"])
        source_height = int(entry["sourceHeight"])
        source_ratio = source_width / source_height
        variants = entry.get("variants") or []
        if not variants:
            raise ValueError(f"لا توجد مشتقات متجاوبة للمصدر: {source_relative}")
        for variant in variants:
            variant_relative = variant.get("path")
            variant_path = safe_project_path(variant_relative, root)
            if variant_path.suffix.lower() != ".webp" or not variant_path.is_file():
                raise ValueError(f"ملف WebP غير موجود أو امتداده غير صحيح: {variant_relative}")
            with Image.open(variant_path) as image:
                if image.format != "WEBP":
                    raise ValueError(f"الملف ليس WebP فعليًا: {variant_relative}")
                width, height = image.size
            if width != int(variant["width"]) or height != int(variant["height"]):
                raise ValueError(f"أبعاد WebP لا تطابق البيان: {variant_relative}")
            if width >= source_width or height >= source_height:
                raise ValueError(f"تم اكتشاف تكبير/مساواة غير مسموحة: {variant_relative}")
            if abs((width / height) - source_ratio) > 0.015:
                raise ValueError(f"تغيرت نسبة أبعاد الصورة في WebP: {variant_relative}")
            variant_count += 1
        source_count += 1
    return {"sources": source_count, "variants": variant_count}


def write_report(report: dict[str, Any], path: Path | None = None) -> None:
    target = path or REPORT_FILE
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def run_command(command: list[str]) -> int:
    completed = subprocess.run(command, cwd=ROOT, text=True, check=False)
    return int(completed.returncode)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run the fail-closed Phase 14-A image synchronization and responsive asset pipeline.")
    parser.add_argument("--preflight-only", action="store_true", help="Check plan, permissions, dependencies and DNS without downloading or writing images.")
    parser.add_argument("--offline-cached-only", action="store_true",
                        help="Use only fresh hash-verified local image assets; never contact Wikimedia.")
    args = parser.parse_args(argv)

    generated_at = dt.datetime.now(dt.timezone.utc).isoformat()
    report: dict[str, Any] = {
        "phase": "14-A",
        "generatedAt": generated_at,
        "status": "not-started",
        "environment": {"python": sys.version.split()[0], "platform": sys.platform},
        "plan": None,
        "network": None,
        "dependencies": None,
        "sync": None,
        "responsive": None,
        "writesBeforeNetworkPass": False,
        "blockedAssetsRemainExcluded": None,
        "errors": [],
    }
    try:
        sync = load_sync_module()
        plan = build_sync_plan(sync)
        report["plan"] = {key: value for key, value in plan.items() if key != "items"}
        if plan["primaryUses"] != 11 or plan["contextualUses"] != 1 or plan["uniqueSourceFiles"] != 8:
            raise ValueError("تغيرت خطة الأصول المتوقعة (8 مصادر فريدة)؛ يلزم تدقيق عدد/حقوق الصور قبل أي تنزيل.")
        if len(plan["blockedGallery"]) < 1:
            raise ValueError("لم يتم العثور على سجل صورة محجوبة متوقع؛ يلزم مراجعة بوابة الخصوصية.")
        report["blockedAssetsRemainExcluded"] = True
        report["dependencies"] = {"pillow": require_image_library()}

        offline_cache_summary = None
        if args.offline_cached_only:
            offline_cache_summary = validate_offline_cached_sources(plan, sync)
            report["network"] = {
                "mode": "offline-cached-only",
                "remoteRequests": 0,
                "note": "لم يُطلب اتصال خارجي؛ جميع أصول المصدر اجتازت تحقق Cache حديثًا وبصمات SHA-256.",
            }
            report["offlineCacheVerification"] = offline_cache_summary
            if args.preflight_only:
                report["status"] = "preflight-passed-offline-cache-no-write"
                write_report(report)
                print("PASS: جميع صور المصدر المحلية مطابقة لسجل تحقق حديث؛ لم يتم الاتصال بالشبكة أو الكتابة.")
                return 0
        else:
            network = resolve_network()
            report["network"] = network
            unresolved = [host for host, item in network.items() if not item.get("resolved")]
            if unresolved:
                report["status"] = "blocked-network-preflight"
                report["errors"].append("تعذر حل أسماء المضيفين: " + ", ".join(unresolved))
                write_report(report)
                print("BLOCKED: فشل فحص DNS قبل أي مزامنة؛ لم يتم تشغيل المنزّل أو تعديل سجل الحالة.", file=sys.stderr)
                for host, item in network.items():
                    if not item.get("resolved"):
                        print(f"{host}: {item.get('error')}", file=sys.stderr)
                return 2

            if args.preflight_only:
                report["status"] = "preflight-passed-no-write"
                write_report(report)
                print("PASS: الحقوق والخطة وPillow وDNS جاهزة. لم يتم تنزيل أو تعديل أي صورة.")
                return 0

        if args.offline_cached_only:
            original_resolver = sync.resolve_imageinfo
            sync.resolve_imageinfo = lambda *args, **kwargs: (_ for _ in ()).throw(
                RuntimeError("network access forbidden in offline-cached-only mode")
            )
            try:
                sync_result_payload = sync.run_sync(sync.load_records())
            finally:
                sync.resolve_imageinfo = original_resolver
            sync_result = 0 if sync_result_payload["summary"]["failedRecords"] == 0 else 1
        else:
            sync_result = run_command([sys.executable, str(SYNC_SCRIPT)])
        if sync_result != 0:
            report["status"] = "sync-failed"
            report["errors"].append(f"مزامن الصور أعاد رمز خروج {sync_result}.")
            write_report(report)
            return 1
        sync_summary = validate_sync_status(plan)
        report["sync"] = sync_summary
        if offline_cache_summary is not None:
            report["offlineCacheVerification"] = offline_cache_summary

        responsive_result = run_command([sys.executable, str(RESPONSIVE_SCRIPT)])
        if responsive_result != 0:
            report["status"] = "responsive-build-failed"
            report["errors"].append(f"مولد الصور المتجاوبة أعاد رمز خروج {responsive_result}.")
            write_report(report)
            return 1
        responsive_summary = validate_responsive_manifest()
        report["responsive"] = responsive_summary
        report["status"] = "completed"
        write_report(report)
        print(
            f"PASS: تمت مزامنة {sync_summary['records']} موضعًا عبر "
            f"{plan['uniqueSourceFiles']} ملفات مصدر، وإنشاء {responsive_summary['variants']} مشتق WebP."
        )
        return 0
    except Exception as exc:
        report["status"] = "failed-closed"
        report["errors"].append(f"{type(exc).__name__}: {exc}")
        try:
            write_report(report)
        except OSError:
            pass
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
