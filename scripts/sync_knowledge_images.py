#!/usr/bin/env python3
"""Resolve and download verified Functivo knowledge photos from Wikimedia Commons.

The downloader intentionally resolves files by their exact Commons filename through
MediaWiki's Action API. It never trusts a precomputed upload hash path, and it checks
source dimensions, license metadata, final host, MIME type and JPEG dimensions before
atomically writing local image assets.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "server" / "private" / "records-data.json"
STATUS_FILE = ROOT / "assets" / "knowledge-image-sync-status.json"
API_URL = "https://commons.wikimedia.org/w/api.php"
API_HOST = "commons.wikimedia.org"
MEDIA_HOSTS = {"upload.wikimedia.org", "thumb.wikimedia.org"}
USER_AGENT = "FunctivoKnowledgeHub/1.1 (verified knowledge image sync)"
MIN_LONG_EDGE = 3840
MIN_PIXELS = 8_294_400
MAX_DISPLAY_BYTES = 48 * 1024 * 1024
MAX_CARD_BYTES = 12 * 1024 * 1024
NETWORK_TIMEOUT = 60
VERIFICATION_MAX_AGE_DAYS = 7


class ImageSyncError(RuntimeError):
    pass


def load_records() -> list[dict[str, Any]]:
    try:
        payload = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ImageSyncError("تعذر قراءة مصدر بيانات المحتوى الخاص.") from exc
    records = payload.get("records")
    if not isinstance(records, list):
        raise ImageSyncError("قائمة السجلات غير موجودة أو غير صالحة.")
    return records


def strip_html(value: Any) -> str:
    text = html.unescape(str(value or ""))
    return re.sub(r"<[^>]*>", "", text).strip()


def jpeg_dimensions(data: bytes) -> tuple[int, int]:
    if len(data) < 4 or data[:2] != b"\xff\xd8":
        raise ImageSyncError("الملف ليس JPEG صالحًا.")
    offset = 2
    start_of_frame = {0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF}
    while offset + 4 <= len(data):
        if data[offset] != 0xFF:
            offset += 1
            continue
        while offset < len(data) and data[offset] == 0xFF:
            offset += 1
        if offset >= len(data):
            break
        marker = data[offset]
        offset += 1
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7 or marker == 0x01:
            continue
        if offset + 2 > len(data):
            break
        segment_length = int.from_bytes(data[offset:offset + 2], "big")
        if segment_length < 2 or offset + segment_length > len(data):
            break
        if marker in start_of_frame:
            if segment_length < 7:
                break
            height = int.from_bytes(data[offset + 3:offset + 5], "big")
            width = int.from_bytes(data[offset + 5:offset + 7], "big")
            if width <= 0 or height <= 0:
                break
            return width, height
        offset += segment_length
    raise ImageSyncError("تعذر قراءة أبعاد صورة JPEG.")


def safe_asset_path(relative: str) -> Path:
    if not isinstance(relative, str) or not relative.strip():
        raise ImageSyncError("مسار الصورة المحلي غير موجود.")
    target = (ROOT / relative).resolve()
    if ROOT.resolve() not in target.parents:
        raise ImageSyncError(f"مسار صورة خارج مجلد المشروع: {relative}")
    return target


def is_publicly_cleared_cc0(image: dict[str, Any]) -> bool:
    evidence = urllib.parse.urlparse(str(image.get("licenseEvidenceUrl", "")))
    return (
        image.get("publicDisplayAllowed") is True
        and image.get("rightsStatus") == "license-verified-cc0"
        and image.get("reusePermissionType") == "cc0"
        and bool(re.match(r"^CC0 1\.0", str(image.get("license", ""))))
        and evidence.scheme == "https"
        and evidence.hostname == API_HOST
        and evidence.path.startswith("/wiki/File:")
    )


def display_request_edge(image: dict[str, Any]) -> int:
    """Return the Commons thumbnail bounding edge requested for the display asset.

    The stored display dimensions are the reviewed target derivative dimensions.
    For portrait images (e.g. 3840x5760), requesting only 3840x3840 would cap
    the long edge and return a smaller 2560x3840 file.
    """
    width = image.get("displayWidth")
    height = image.get("displayHeight")
    if isinstance(width, int) and isinstance(height, int) and width > 0 and height > 0:
        return max(MIN_LONG_EDGE, width, height)
    return MIN_LONG_EDGE


def validate_record(record: dict[str, Any]) -> None:
    image = record.get("image")
    if not isinstance(image, dict):
        raise ImageSyncError("بيانات الصورة غير موجودة.")
    if image.get("kind") != "photograph" or image.get("generated") is not False:
        raise ImageSyncError("المصدر ليس صورة فوتوغرافية غير مولدة.")
    if not is_publicly_cleared_cc0(image):
        raise ImageSyncError("الصورة لا تملك تصريح عرض عام ودليل CC0 فرديًا صالحًا؛ رُفضت المزامنة.")
    source = urllib.parse.urlparse(str(image.get("sourceUrl", "")))
    if source.scheme != "https" or source.hostname != API_HOST or not source.path.startswith("/wiki/File:"):
        raise ImageSyncError("رابط إثبات ملف Wikimedia Commons غير صالح.")
    filename = image.get("filename")
    if not isinstance(filename, str) or not filename.strip() or "/" in filename or "\\" in filename:
        raise ImageSyncError("اسم الملف غير صالح.")
    width, height = image.get("width"), image.get("height")
    if not isinstance(width, int) or not isinstance(height, int) or min(width, height) <= 0:
        raise ImageSyncError("أبعاد المصدر غير صالحة.")
    if max(width, height) < MIN_LONG_EDGE or width * height < MIN_PIXELS:
        raise ImageSyncError(f"المصدر لا يحقق معيار 4K+: {width}×{height}.")
    display_width, display_height = image.get("displayWidth"), image.get("displayHeight")
    if (display_width is None) != (display_height is None):
        raise ImageSyncError("أبعاد نسخة العرض ناقصة؛ يجب تحديد العرض والارتفاع معًا.")
    if display_width is not None:
        if not isinstance(display_width, int) or not isinstance(display_height, int) or min(display_width, display_height) <= 0:
            raise ImageSyncError("أبعاد نسخة العرض غير صالحة.")
        if display_width > width or display_height > height:
            raise ImageSyncError("نسخة العرض أكبر من المصدر؛ رُفض التكبير الاصطناعي.")
        if abs((display_width / display_height) - (width / height)) / (width / height) > 0.01:
            raise ImageSyncError("نسبة أبعاد نسخة العرض لا تطابق المصدر.")
    if not image.get("assetPath") or not image.get("cardAssetPath"):
        raise ImageSyncError("مسارات حفظ الصورة أو الصورة المصغرة ناقصة.")
    safe_asset_path(image["assetPath"])
    safe_asset_path(image["cardAssetPath"])


def commons_api_url(filename: str, max_edge: int) -> str:
    params = {
        "action": "query",
        "format": "json",
        "formatversion": "2",
        "prop": "imageinfo",
        "titles": f"File:{filename}",
        "iiprop": "canonicaltitle|url|size|mime|thumbmime|extmetadata",
        "iiextmetadatalanguage": "en",
    }
    if max_edge:
        params["iiurlwidth"] = str(max_edge)
        params["iiurlheight"] = str(max_edge)
    return API_URL + "?" + urllib.parse.urlencode(params)


def http_get(url: str, accept: str, max_bytes: int | None = None) -> tuple[bytes, str, str]:
    parsed = urllib.parse.urlparse(url)
    allowed = {API_HOST} if parsed.hostname == API_HOST else MEDIA_HOSTS
    if parsed.scheme != "https" or parsed.hostname not in allowed:
        raise ImageSyncError(f"تم رفض مضيف غير موثوق: {parsed.scheme}://{parsed.netloc}")
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
    try:
        with urllib.request.urlopen(request, timeout=NETWORK_TIMEOUT) as response:
            final = urllib.parse.urlparse(response.geturl())
            if final.scheme != "https" or final.hostname not in (allowed if parsed.hostname == API_HOST else MEDIA_HOSTS):
                raise ImageSyncError(f"تحويل الصورة إلى مضيف غير مسموح: {response.geturl()}")
            mime = response.headers.get_content_type().lower()
            declared = int(response.headers.get("Content-Length", "0") or 0)
            if max_bytes is not None and declared > max_bytes:
                raise ImageSyncError(f"حجم الصورة يتجاوز الحد المسموح ({max_bytes // 1048576} MB).")
            data = response.read((max_bytes + 1) if max_bytes is not None else -1)
            if max_bytes is not None and len(data) > max_bytes:
                raise ImageSyncError(f"تجاوز تنزيل الصورة الحد المسموح ({max_bytes // 1048576} MB).")
            return data, mime, response.geturl()
    except urllib.error.HTTPError as exc:
        raise ImageSyncError(f"HTTP {exc.code} أثناء تحميل المصدر.") from exc
    except urllib.error.URLError as exc:
        raise ImageSyncError(f"تعذر الاتصال بمصدر الصور: {exc.reason}") from exc
    except TimeoutError as exc:
        raise ImageSyncError("انتهت مهلة الاتصال بمصدر الصور.") from exc


def resolve_imageinfo(image: dict[str, Any], max_edge: int) -> dict[str, Any]:
    api_url = commons_api_url(image["filename"], max_edge)
    payload_bytes, mime, _ = http_get(api_url, "application/json")
    if mime not in ("application/json", "text/plain"):
        raise ImageSyncError(f"استجابة Wikimedia API ليست JSON: {mime}")
    try:
        payload = json.loads(payload_bytes.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ImageSyncError("استجابة Wikimedia API غير صالحة.") from exc
    pages = payload.get("query", {}).get("pages", [])
    if not pages or pages[0].get("missing"):
        raise ImageSyncError(f"لم يعد الملف موجودًا في Wikimedia Commons: {image['filename']}")
    page = pages[0]
    infos = page.get("imageinfo") or []
    if not infos:
        raise ImageSyncError("لم تُرجع Wikimedia بيانات الصورة.")
    info = infos[0]
    if info.get("mime") != "image/jpeg":
        raise ImageSyncError(f"نوع الملف الأصلي ليس JPEG: {info.get('mime')}")
    if int(info.get("width", 0)) != int(image["width"]) or int(info.get("height", 0)) != int(image["height"]):
        raise ImageSyncError(
            f"أبعاد الملف على Commons تغيرت؛ السجل يتوقع {image['width']}×{image['height']}، "
            f"والمصدر يعرض {info.get('width')}×{info.get('height')}. يلزم تدقيق يدوي قبل التحديث."
        )
    metadata = info.get("extmetadata") or {}
    license_name = strip_html((metadata.get("LicenseShortName") or {}).get("value", ""))
    license_url = strip_html((metadata.get("LicenseUrl") or {}).get("value", ""))
    if "CC0" not in license_name.upper() or "creativecommons.org/publicdomain/zero/1.0" not in license_url.lower():
        raise ImageSyncError(f"ترخيص Commons الحالي غير مطابق لـ CC0 1.0: {license_name or 'غير معروف'}")
    thumb_url = info.get("thumburl")
    thumb_width = int(info.get("thumbwidth", 0))
    thumb_height = int(info.get("thumbheight", 0))
    thumb_mime = str(info.get("thumbmime", "image/jpeg")).lower()
    if not thumb_url or thumb_mime != "image/jpeg" or thumb_width <= 0 or thumb_height <= 0:
        raise ImageSyncError("لم تُرجع Wikimedia صورة JPEG مصغرة صالحة.")
    original_width, original_height = int(info["width"]), int(info["height"])
    if thumb_width > original_width or thumb_height > original_height:
        raise ImageSyncError("مصغّر المصدر أكبر من الصورة الأصلية؛ رُفض التكبير الاصطناعي.")
    if max(thumb_width, thumb_height) < MIN_LONG_EDGE or thumb_width * thumb_height < MIN_PIXELS:
        raise ImageSyncError(f"نسخة العرض التي وفرها Commons لا تحقق 4K+: {thumb_width}×{thumb_height}")
    ratio_original = original_width / original_height
    ratio_thumb = thumb_width / thumb_height
    if abs(ratio_original - ratio_thumb) / ratio_original > 0.01:
        raise ImageSyncError("نسبة أبعاد الصورة المصغرة لا تطابق المصدر.")
    return {
        "title": page.get("title", ""),
        "originalUrl": info.get("url", ""),
        "thumbUrl": thumb_url,
        "sourceWidth": original_width,
        "sourceHeight": original_height,
        "width": thumb_width,
        "height": thumb_height,
        "license": license_name,
        "licenseUrl": license_url,
        "mime": thumb_mime,
    }


def file_sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def read_existing(path: Path, min_long_edge: int, min_pixels: int, reference_ratio: float) -> dict[str, Any] | None:
    try:
        size = path.stat().st_size
        max_bytes = MAX_DISPLAY_BYTES if min_long_edge >= MIN_LONG_EDGE else MAX_CARD_BYTES
        if size < 10_000 or size > max_bytes:
            return None
        data = path.read_bytes()
        width, height = jpeg_dimensions(data)
        ratio = width / height
        if (max(width, height) >= min_long_edge and width * height >= min_pixels
                and abs(ratio - reference_ratio) / reference_ratio <= 0.01):
            return {"width": width, "height": height, "bytes": len(data), "sha256": file_sha256(data), "existing": True}
    except (OSError, ImageSyncError):
        return None
    return None


def download_to(url: str, destination: Path, expected: dict[str, Any], max_bytes: int, require_4k: bool) -> dict[str, Any]:
    data, mime, final_url = http_get(url, "image/jpeg,image/*;q=0.8", max_bytes)
    if mime != "image/jpeg":
        raise ImageSyncError(f"المصدر أعاد MIME غير متوقع: {mime}")
    if len(data) < 10_000:
        raise ImageSyncError(f"حجم صورة غير متوقع: {len(data)} bytes.")
    width, height = jpeg_dimensions(data)
    if width != expected["width"] or height != expected["height"]:
        raise ImageSyncError(f"اختلاف دقة الملف الفعلية: متوقع {expected['width']}×{expected['height']}، ووجد {width}×{height}.")
    if require_4k and (max(width, height) < MIN_LONG_EDGE or width * height < MIN_PIXELS):
        raise ImageSyncError(f"ملف العرض الفعلي لا يحقق 4K+: {width}×{height}.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_name(destination.name + ".part")
    try:
        with temporary.open("wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, destination)
    finally:
        if temporary.exists():
            temporary.unlink(missing_ok=True)
    return {"width": width, "height": height, "bytes": len(data), "sha256": file_sha256(data), "existing": False, "finalUrl": final_url}


def validate_manifest(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    # Primary Wikimedia-licensed photographs are validated independently from
    # contextual gallery photographs. Official manufacturer images (e.g. HP
    # hotlinks) are rendered remotely and are never copied without permission.
    photos = [record for record in records if (record.get("image") or {}).get("kind") == "photograph"]
    seen_ids: set[str] = set()
    seen_files: dict[str, dict[str, Any]] = {}
    for record in photos:
        record_id = str(record.get("id") or "")
        if record_id in seen_ids:
            raise ImageSyncError(f"معرّف صورة مكرر: {record_id}")
        seen_ids.add(record_id)
        validate_record(record)
        image = record["image"]
        filename = image["filename"].casefold()
        previous = seen_files.get(filename)
        if previous is not None:
            previous_image = previous["image"]
            shared_subject = str(image.get("sharedSubjectId") or "").strip()
            previous_shared_subject = str(previous_image.get("sharedSubjectId") or "").strip()
            previous_id = str(previous.get("id") or "")
            previous_links = set(previous.get("relatedIds") or [])
            current_links = set(record.get("relatedIds") or [])
            intentional_share = (
                bool(shared_subject)
                and shared_subject == previous_shared_subject
                and image.get("sourceUrl") == previous_image.get("sourceUrl")
                and image.get("licenseUrl") == previous_image.get("licenseUrl")
                and image.get("reusePermissionType") == previous_image.get("reusePermissionType")
                and previous_id in current_links
                and record_id in previous_links
            )
            if not intentional_share:
                raise ImageSyncError(f"ملف صورة مكرر بين سجلات غير مرتبطة أو دون توثيق مشاركة الموضوع: {filename}")
        else:
            seen_files[filename] = record
    # Process explicit shared-asset owners before their dependent records so the
    # downloader fetches a shared photo once and subsequent records reuse it.
    photos.sort(key=lambda item: (
        str(item["image"].get("sharedAssetOwnerId") or item.get("id") or ""),
        0 if str(item.get("id") or "") == str(item["image"].get("sharedAssetOwnerId") or item.get("id") or "") else 1,
        str(item.get("id") or ""),
    ))
    return photos


def validate_gallery_manifest(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Return verified CC0 contextual photographs that should be cached locally."""
    entries: list[dict[str, Any]] = []
    seen_files: set[str] = set()
    for record in records:
        for image in record.get("imageGallery", []) or []:
            if not isinstance(image, dict) or image.get("syncAsset") is not True:
                continue
            # Sync intent is not permission. Images withheld from public display
            # (for example, identifiable people without a documented release)
            # must never enter the public image download queue.
            if not is_publicly_cleared_cc0(image):
                continue
            image_id = str(image.get("id") or "").strip()
            if not image_id:
                raise ImageSyncError(f"صورة معرض بلا معرّف في السجل {record.get('id')}")
            entry = {
                "id": f"{record.get('id')}::gallery::{image_id}",
                "recordId": record.get("id"),
                "slot": "contextual-gallery",
                "image": image,
            }
            validate_record(entry)
            filename = image["filename"].casefold()
            if filename in seen_files:
                raise ImageSyncError(f"ملف صورة معرض مكرر: {filename}")
            seen_files.add(filename)
            entries.append(entry)
    return entries


def load_previous_status() -> tuple[dt.datetime | None, dict[str, dict[str, Any]]]:
    try:
        payload = json.loads(STATUS_FILE.read_text(encoding="utf-8"))
        verified_at = dt.datetime.fromisoformat(str(payload.get("generatedAt", "")).replace("Z", "+00:00"))
        items = {str(item.get("id")): item for item in payload.get("items", []) if isinstance(item, dict) and item.get("id")}
        return verified_at, items
    except (OSError, ValueError, json.JSONDecodeError, TypeError):
        return None, {}


def cached_file_is_verified(existing: dict[str, Any] | None, previous: dict[str, Any] | None,
                             expected_path: str, expected_source: str, expected_license: str) -> bool:
    if not existing or not previous:
        return False
    if previous.get("source") != expected_source or previous.get("license") != expected_license:
        return False
    if previous.get("path") != expected_path:
        return False
    return (
        previous.get("sha256") == existing.get("sha256")
        and previous.get("width") == existing.get("width")
        and previous.get("height") == existing.get("height")
        and previous.get("bytes") == existing.get("bytes")
    )


def run_sync(records: list[dict[str, Any]], force: bool = False) -> dict[str, Any]:
    photos = validate_manifest(records) + validate_gallery_manifest(records)
    downloaded_display = 0
    downloaded_cards = 0
    kept_display = 0
    kept_cards = 0
    failed: list[dict[str, str]] = []
    results: list[dict[str, Any]] = []
    shared_asset_cache: dict[tuple[str, str, str, str, str], dict[str, Any]] = {}
    shared_asset_reuses = 0
    previous_at, previous_items = load_previous_status()
    cache_fresh = False
    if previous_at:
        age = dt.datetime.now(dt.timezone.utc) - previous_at.astimezone(dt.timezone.utc)
        cache_fresh = dt.timedelta(0) <= age <= dt.timedelta(days=VERIFICATION_MAX_AGE_DAYS)

    for record in photos:
        image = record["image"]
        item_result: dict[str, Any] = {
            "id": record["id"],
            "recordId": record.get("recordId", record["id"]),
            "slot": record.get("slot", "primary"),
            "filename": image["filename"],
            "source": image["sourceUrl"],
            "license": image["license"],
        }
        try:
            shared_key = (
                str(image["filename"]).casefold(),
                str(image["sourceUrl"]),
                str(image["license"]),
                str(image["assetPath"]),
                str(image["cardAssetPath"]),
            )
            shared = shared_asset_cache.get(shared_key)
            if shared is not None:
                item_result.update({
                    "status": "shared-asset-reused",
                    "display": dict(shared["display"]),
                    "card": dict(shared["card"]),
                    "verification": "same-source-and-same-local-path-reused-within-run",
                    "sharedAssetOf": shared["id"],
                })
                shared_asset_reuses += 1
                print(f"REUSE {record['id']}: نفس ملف المصدر والمسارين المحليين المستخدمين في {shared['id']}")
                results.append(item_result)
                continue

            original_ratio = image["width"] / image["height"]
            display_path = safe_asset_path(image["assetPath"])
            card_path = safe_asset_path(image["cardAssetPath"])
            display_existing = None if force else read_existing(display_path, MIN_LONG_EDGE, MIN_PIXELS, original_ratio)
            card_existing = None if force else read_existing(card_path, 640, 300_000, original_ratio)
            previous = previous_items.get(record["id"], {})
            previous_display = previous.get("display", {})
            previous_card = previous.get("card", {})

            display_is_verified = cache_fresh and cached_file_is_verified(
                display_existing, previous_display, image["assetPath"], image["sourceUrl"], image["license"]
            )
            card_is_verified = cache_fresh and cached_file_is_verified(
                card_existing, previous_card, image["cardAssetPath"], image["sourceUrl"], image["license"]
            )

            display_info = None
            card_info = None
            if not display_is_verified:
                display_info = resolve_imageinfo(image, display_request_edge(image))
                time.sleep(0.25)
            if not card_is_verified:
                card_info = resolve_imageinfo(image, 1280)
                time.sleep(0.25)

            if display_is_verified and display_existing:
                display = display_existing
                kept_display += 1
            else:
                display_expected = {"width": display_info["width"], "height": display_info["height"]}
                display = download_to(display_info["thumbUrl"], display_path, display_expected, MAX_DISPLAY_BYTES, True)
                display["sourceResolution"] = f"{display_info['sourceWidth']}×{display_info['sourceHeight']}"
                downloaded_display += 1
            if card_is_verified and card_existing:
                card = card_existing
                kept_cards += 1
            else:
                card_expected = {"width": card_info["width"], "height": card_info["height"]}
                card = download_to(card_info["thumbUrl"], card_path, card_expected, MAX_CARD_BYTES, False)
                downloaded_cards += 1

            display_record = {
                "path": image["assetPath"],
                "width": display["width"],
                "height": display["height"],
                "bytes": display["bytes"],
                "sha256": display["sha256"],
                "source": image["sourceUrl"],
                "license": image["license"],
            }
            card_record = {
                "path": image["cardAssetPath"],
                "width": card["width"],
                "height": card["height"],
                "bytes": card["bytes"],
                "sha256": card["sha256"],
                "source": image["sourceUrl"],
                "license": image["license"],
            }
            item_result.update({
                "status": "downloaded" if (not display_is_verified or not card_is_verified) else "verified-existing",
                "display": display_record,
                "card": card_record,
                "verification": "source-and-license-checked" if (display_info or card_info) else "cached-source-verification",
            })
            shared_asset_cache[shared_key] = {
                "id": record["id"],
                "display": display_record,
                "card": card_record,
            }
            print(f"OK  {record['id']}: عرض {display['width']}×{display['height']} · بطاقة {card['width']}×{card['height']}")
        except Exception as exc:  # continue with other records; never claim a failed image was synchronized
            item_result.update({"status": "failed", "error": str(exc)})
            failed.append({"id": record.get("id", "unknown"), "error": str(exc)})
            print(f"FAIL {record.get('id')}: {exc}", file=sys.stderr)
        results.append(item_result)

    status = {
        "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source": "Wikimedia Commons Action API",
        "policy": {"license": "CC0 1.0", "minimumLongEdge": MIN_LONG_EDGE, "minimumPixels": MIN_PIXELS, "upscaling": False,
                   "sourceVerificationCacheDays": VERIFICATION_MAX_AGE_DAYS},
        "summary": {
            "records": len(photos),
            "displayDownloaded": downloaded_display,
            "cardsDownloaded": downloaded_cards,
            "displayVerifiedExisting": kept_display,
            "cardsVerifiedExisting": kept_cards,
            "sharedAssetReuses": shared_asset_reuses,
            "failedRecords": len(failed),
        },
        "failed": failed,
        "items": results,
    }
    STATUS_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATUS_FILE.write_text(json.dumps(status, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return status


def main() -> int:
    parser = argparse.ArgumentParser(description="Synchronize licensed 4K+ knowledge photographs from Wikimedia Commons.")
    parser.add_argument("--dry-run", action="store_true", help="Validate the local manifest only; do not access the network or write images.")
    parser.add_argument("--force", action="store_true", help="Re-download existing image assets after verification.")
    args = parser.parse_args()
    try:
        records = load_records()
        primary_photos = validate_manifest(records)
        gallery_photos = validate_gallery_manifest(records)
        photos = primary_photos + gallery_photos
        blocked_gallery = [
            image
            for record in records
            for image in (record.get("imageGallery", []) or [])
            if isinstance(image, dict)
            and (image.get("syncAsset") is True or bool(image.get("syncBlockReason")))
            and not is_publicly_cleared_cc0(image)
        ]
        unique_source_files = {item["image"]["filename"].casefold() for item in photos}
        print(
            f"تم التحقق من {len(primary_photos)} استخدامًا لصورة أساسية "
            f"و{len(gallery_photos)} صورة سياقية مصرح بها ({len(unique_source_files)} ملف مصدر فريد) "
            f"من أصل {len(records)} سجلًا معرفيًا."
        )
        if blocked_gallery:
            print(f"تم استبعاد {len(blocked_gallery)} صورة سياقية محجوبة من طابور المزامنة لعدم وجود تصريح عرض عام كامل.")
        print("قاعدة الجودة: ضلع أطول ≥ 3840 بكسل، ومساحة ≥ 8.29 ميجابكسل، دون تكبير اصطناعي.")
        if args.dry_run:
            for record in photos:
                image = record["image"]
                print(f"DRY {record['id']}: {image['filename']} · المصدر {image['width']}×{image['height']}")
                print(f"    عرض: {image['assetPath']} · بطاقة: {image['cardAssetPath']}")
            print(f"Dry-run ناجح: {len(photos)} سجلات صور جاهزة للمزامنة. لم يتم تنزيل أو تعديل أي ملف.")
            return 0
        status = run_sync(records, force=args.force)
        summary = status["summary"]
        print("\nملخص المزامنة:")
        print(f"ملفات العرض التي نُزّلت: {summary['displayDownloaded']}")
        print(f"صور البطاقات التي نُزّلت: {summary['cardsDownloaded']}")
        print(f"الملفات الموجودة التي تم التحقق منها: {summary['displayVerifiedExisting'] + summary['cardsVerifiedExisting']}")
        print(f"إعادة استخدام أصول مشتركة داخل التشغيل: {summary.get('sharedAssetReuses', 0)}")
        print(f"السجلات التي فشلت: {summary['failedRecords']}")
        if summary["failedRecords"]:
            print("راجع assets/knowledge-image-sync-status.json؛ لم تُسجّل الصور الفاشلة كصور محمّلة.", file=sys.stderr)
            return 1
        print("اكتملت مزامنة جميع الصور بنجاح.")
        return 0
    except (OSError, json.JSONDecodeError, ImageSyncError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
