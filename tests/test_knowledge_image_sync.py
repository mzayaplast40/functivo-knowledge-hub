import importlib.util
import json
import copy
import contextlib
import io
import sys
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "sync_knowledge_images.py"
spec = importlib.util.spec_from_file_location("functivo_image_sync", SCRIPT)
image_sync = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = image_sync
spec.loader.exec_module(image_sync)


def jpeg_frame(width: int, height: int) -> bytes:
    """Return the smallest JPEG marker stream containing a valid SOF frame."""
    return (
        b"\xff\xd8"
        + b"\xff\xc0\x00\x07\x08"
        + height.to_bytes(2, "big")
        + width.to_bytes(2, "big")
        + b"\xff\xd9"
    )


class KnowledgeImageSyncTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = image_sync.load_records()

    def test_manifest_has_eleven_verified_photos_and_skips_official_hp_hotlink(self):
        photos = image_sync.validate_manifest(self.records)
        self.assertGreaterEqual(len(self.records), 164)
        self.assertEqual(len(photos), 11)
        self.assertTrue(all(item["image"]["kind"] == "photograph" for item in photos))
        self.assertTrue(all(item["image"]["reusePermissionType"] == "cc0" for item in photos))
        hp_laserjet = next(item for item in self.records if item["id"] == "brand-hp-laserjet")
        self.assertEqual(hp_laserjet["image"]["kind"], "official-product-image")
        self.assertNotIn(hp_laserjet, photos, "official HP remote image must not be downloaded or cached by the Commons CC0 synchronizer")
        self.assertEqual(len([item for item in self.records if not item.get("image") and not item.get("userProvidedImage") and item.get("imageStatus") != "conceptual-no-photograph"]), 2)
        self.assertGreaterEqual(len([item for item in self.records if item.get("imageStatus") == "conceptual-no-photograph"]), 148)
        exact_4103 = next(item for item in self.records if item["id"] == "device-hp-laserjet-4103fdw")
        self.assertEqual(exact_4103["image"]["kind"], "official-product-image")
        self.assertTrue(exact_4103["image"]["remoteSourceOnly"])
        self.assertTrue(exact_4103["image"]["displayUrl"].startswith("https://hp.widen.net/"))
        self.assertNotIn("assetPath", exact_4103["image"], "official HP hotlink must not be treated as a locally licensed asset")
        hp_series = next(item for item in self.records if item["id"] == "product-hp-laserjet-pro-4000")
        self.assertEqual(hp_series["image"]["originalUrl"], hp_laserjet["image"]["originalUrl"])

    def test_primary_photo_is_shared_only_for_explicitly_related_same_subject_records(self):
        records = copy.deepcopy(self.records)
        photos = image_sync.validate_manifest(records)
        self.assertEqual(len(photos), 11)

        canon = next(item for item in records if item["id"] == "brand-canon")
        canon_company = next(item for item in records if item["id"] == "canon-inc")
        canon_device = next(item for item in records if item["id"] == "device-canon-eos-r5-mark-ii")
        self.assertEqual(canon["image"]["sharedSubjectId"], "canon-eos-r5-mark-ii")
        self.assertEqual(canon_company["image"]["sharedSubjectId"], "canon-eos-r5-mark-ii")
        self.assertEqual(canon_device["image"]["sharedSubjectId"], "canon-eos-r5-mark-ii")
        self.assertEqual(canon_company["image"]["sharedAssetOwnerId"], "brand-canon")
        self.assertEqual(canon_company["image"]["sourceUrl"], canon["image"]["sourceUrl"])

        canon_device["relatedIds"] = []
        with self.assertRaises(image_sync.ImageSyncError):
            image_sync.validate_manifest(records)

    def test_unrelated_records_cannot_reuse_same_photo_by_filename(self):
        records = copy.deepcopy(self.records)
        source = next(item for item in records if item["id"] == "device-canon-eos-r5-mark-ii")
        target = next(item for item in records if item["id"] == "apple-inc")
        target["image"] = copy.deepcopy(source["image"])
        target["image"]["sharedSubjectId"] = "canon-eos-r5-mark-ii"
        with self.assertRaises(image_sync.ImageSyncError):
            image_sync.validate_manifest(records)

    def test_contextual_gallery_manifest_only_contains_publicly_cleared_native_4k_photos(self):
        photos = image_sync.validate_gallery_manifest(self.records)
        self.assertEqual(len(photos), 1)
        by_id = {item["id"]: item for item in photos}
        self.assertNotIn("device-macbook-pro-14-m4::gallery::laptop-use-context-2024", by_id)
        self.assertIn("product-apple-m4-chip::gallery::semiconductor-wafer-context-2026", by_id)
        student_record = next(item for item in self.records if item["id"] == "device-macbook-pro-14-m4")
        student_photo = next(item for item in student_record["imageGallery"] if item["id"] == "laptop-use-context-2024")
        self.assertFalse(student_photo["publicDisplayAllowed"])
        self.assertFalse(student_photo["syncAsset"])
        self.assertEqual(student_photo["syncBlockReason"], "public-display-withheld-pending-participant-release-or-privacy-review")
        for item in photos:
            image = item["image"]
            self.assertEqual(item["slot"], "contextual-gallery")
            self.assertEqual(image["kind"], "photograph")
            self.assertIs(image["generated"], False)
            self.assertEqual(image["reusePermissionType"], "cc0")
            self.assertGreaterEqual(max(image["width"], image["height"]), 3840)
            self.assertGreaterEqual(image["width"] * image["height"], image_sync.MIN_PIXELS)
            self.assertIn("contextual", str(image.get("role", "")))
            self.assertTrue(image.get("displayUrl"))
            self.assertTrue(image.get("assetPath"))

    def test_gallery_sync_intent_cannot_override_public_display_withholding(self):
        records = copy.deepcopy(self.records)
        student_record = next(item for item in records if item["id"] == "device-macbook-pro-14-m4")
        student_photo = next(item for item in student_record["imageGallery"] if item["id"] == "laptop-use-context-2024")
        student_photo["syncAsset"] = True  # simulate stale or unsafe sync intent
        student_photo["publicDisplayAllowed"] = False
        photos = image_sync.validate_gallery_manifest(records)
        ids = {item["id"] for item in photos}
        self.assertNotIn("device-macbook-pro-14-m4::gallery::laptop-use-context-2024", ids)

    def test_primary_sync_rejects_images_without_explicit_public_clearance(self):
        records = copy.deepcopy(self.records)
        record = next(item for item in records if item["id"] == "brand-apple")
        record["image"]["publicDisplayAllowed"] = False
        with self.assertRaisesRegex(image_sync.ImageSyncError, "تصريح عرض عام"):
            image_sync.validate_manifest(records)

    def test_primary_sync_rejects_non_canonical_rights_status(self):
        records = copy.deepcopy(self.records)
        record = next(item for item in records if item["id"] == "brand-apple")
        record["image"]["rightsStatus"] = "license-verified-cc0; participant-release-not-verified"
        with self.assertRaisesRegex(image_sync.ImageSyncError, "تصريح عرض عام"):
            image_sync.validate_manifest(records)

    def test_dry_run_does_not_write_files_or_include_withheld_student_photo(self):
        status_before = image_sync.STATUS_FILE.read_bytes() if image_sync.STATUS_FILE.exists() else None
        expected_assets = [
            image_sync.ROOT / "assets/knowledge-images/contextual-macbook-laptop-use-4k.jpg",
            image_sync.ROOT / "assets/knowledge-image-thumbs/contextual-macbook-laptop-use-1280.jpg",
        ]
        self.assertTrue(all(not path.exists() for path in expected_assets))
        output = io.StringIO()
        with patch.object(sys, "argv", [str(SCRIPT), "--dry-run"]), contextlib.redirect_stdout(output):
            result = image_sync.main()
        rendered = output.getvalue()
        self.assertEqual(result, 0)
        self.assertIn("12 سجلات صور جاهزة للمزامنة", rendered)
        self.assertIn("تم استبعاد 1 صورة سياقية محجوبة", rendered)
        self.assertNotIn("Students using a computer laptop.jpg", rendered)
        self.assertTrue(all(not path.exists() for path in expected_assets))
        status_after = image_sync.STATUS_FILE.read_bytes() if image_sync.STATUS_FILE.exists() else None
        self.assertEqual(status_after, status_before)

    def test_all_download_paths_are_confined_to_the_project(self):
        for item in self.records:
            image = item.get("image")
            if image and image.get("assetPath"):
                image_sync.safe_asset_path(image["assetPath"])
                image_sync.safe_asset_path(image["cardAssetPath"])
            elif image and image.get("remoteSourceOnly"):
                self.assertTrue(image.get("displayUrl", "").startswith("https://"))
            elif image:
                self.fail(f"Image record {item.get('id')} has neither a confined local asset nor an explicit remote-only declaration")
        with self.assertRaises(image_sync.ImageSyncError):
            image_sync.safe_asset_path("../../outside.jpg")

    def test_jpeg_dimension_parser_reads_real_sof_frame(self):
        self.assertEqual(image_sync.jpeg_dimensions(jpeg_frame(3840, 2160)), (3840, 2160))

    def test_jpeg_dimension_parser_rejects_non_jpeg(self):
        with self.assertRaises(image_sync.ImageSyncError):
            image_sync.jpeg_dimensions(b"not a jpeg")

    def test_commons_api_query_uses_exact_file_title_and_requested_derivative_size(self):
        record = next(item for item in self.records if item["id"] == "brand-apple")
        request_edge = image_sync.display_request_edge(record["image"])
        self.assertEqual(request_edge, 3840)
        url = image_sync.commons_api_url(record["image"]["filename"], request_edge)
        query = parse_qs(urlparse(url).query)
        self.assertEqual(query["titles"], [f"File:{record['image']['filename']}"])
        self.assertEqual(query["iiurlwidth"], ["3840"])
        self.assertEqual(query["iiurlheight"], ["3840"])
        self.assertIn("extmetadata", query["iiprop"][0])

    def test_resolver_accepts_exact_cc0_source_and_valid_4k_derivative(self):
        record = next(item for item in self.records if item["id"] == "brand-apple")
        filename = record["image"]["filename"]
        payload = {
            "query": {
                "pages": [{
                    "title": f"File:{filename}",
                    "imageinfo": [{
                        "url": "https://upload.wikimedia.org/wikipedia/commons/1/11/original.jpg",
                        "mime": "image/jpeg",
                        "width": 8064,
                        "height": 6048,
                        "thumburl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/original.jpg/3840px-original.jpg",
                        "thumbwidth": 3840,
                        "thumbheight": 2880,
                        "thumbmime": "image/jpeg",
                        "extmetadata": {
                            "LicenseShortName": {"value": "CC0 1.0 Universal"},
                            "LicenseUrl": {"value": "https://creativecommons.org/publicdomain/zero/1.0/"},
                        },
                    }],
                }]
            }
        }
        with patch.object(image_sync, "http_get", return_value=(json.dumps(payload).encode(), "application/json", image_sync.API_URL)) as mocked:
            resolved = image_sync.resolve_imageinfo(record["image"], 3840)
        self.assertEqual(resolved["width"], 3840)
        self.assertEqual(resolved["height"], 2880)
        self.assertIn("creativecommons.org/publicdomain/zero/1.0", resolved["licenseUrl"])
        mocked.assert_called_once()

    def test_resolver_rejects_license_change(self):
        record = next(item for item in self.records if item["id"] == "brand-apple")
        filename = record["image"]["filename"]
        payload = {
            "query": {"pages": [{"title": f"File:{filename}", "imageinfo": [{
                "url": "https://upload.wikimedia.org/original.jpg",
                "mime": "image/jpeg", "width": 8064, "height": 6048,
                "thumburl": "https://upload.wikimedia.org/thumb.jpg",
                "thumbwidth": 2560, "thumbheight": 1920, "thumbmime": "image/jpeg",
                "extmetadata": {
                    "LicenseShortName": {"value": "CC BY-SA 4.0"},
                    "LicenseUrl": {"value": "https://creativecommons.org/licenses/by-sa/4.0/"},
                },
            }]}]}}
        with patch.object(image_sync, "http_get", return_value=(json.dumps(payload).encode(), "application/json", image_sync.API_URL)):
            with self.assertRaisesRegex(image_sync.ImageSyncError, "غير مطابق لـ CC0"):
                image_sync.resolve_imageinfo(record["image"], 3840)

    def test_resolver_rejects_wrong_source_dimensions(self):
        record = next(item for item in self.records if item["id"] == "brand-apple")
        filename = record["image"]["filename"]
        payload = {
            "query": {"pages": [{"title": f"File:{filename}", "imageinfo": [{
                "url": "https://upload.wikimedia.org/original.jpg",
                "mime": "image/jpeg", "width": 2400, "height": 3600,
                "thumburl": "https://upload.wikimedia.org/thumb.jpg",
                "thumbwidth": 2400, "thumbheight": 3600, "thumbmime": "image/jpeg",
                "extmetadata": {
                    "LicenseShortName": {"value": "CC0 1.0 Universal"},
                    "LicenseUrl": {"value": "https://creativecommons.org/publicdomain/zero/1.0/"},
                },
            }]}]}}
        with patch.object(image_sync, "http_get", return_value=(json.dumps(payload).encode(), "application/json", image_sync.API_URL)):
            with self.assertRaisesRegex(image_sync.ImageSyncError, "أبعاد الملف على Commons تغيرت"):
                image_sync.resolve_imageinfo(record["image"], 3840)

    def test_download_to_writes_verified_jpeg_atomically(self):
        import tempfile
        source = jpeg_frame(3840, 2160) + (b"\x00" * 12_000)
        with tempfile.TemporaryDirectory() as temp:
            destination = Path(temp) / "verified.jpg"
            expected = {"width": 3840, "height": 2160}
            with patch.object(image_sync, "http_get", return_value=(source, "image/jpeg", "https://upload.wikimedia.org/test.jpg")):
                result = image_sync.download_to("https://upload.wikimedia.org/test.jpg", destination, expected, 1_000_000, True)
            self.assertEqual(result["width"], 3840)
            self.assertEqual(result["height"], 2160)
            self.assertEqual(destination.read_bytes(), source)
            self.assertFalse(destination.with_name(destination.name + ".part").exists())

    def test_download_to_rejects_wrong_dimensions_and_leaves_no_asset(self):
        import tempfile
        source = jpeg_frame(1280, 720) + (b"\x00" * 12_000)
        with tempfile.TemporaryDirectory() as temp:
            destination = Path(temp) / "must-not-exist.jpg"
            with patch.object(image_sync, "http_get", return_value=(source, "image/jpeg", "https://upload.wikimedia.org/test.jpg")):
                with self.assertRaisesRegex(image_sync.ImageSyncError, "اختلاف دقة الملف الفعلية"):
                    image_sync.download_to("https://upload.wikimedia.org/test.jpg", destination, {"width": 3840, "height": 2160}, 1_000_000, True)
            self.assertFalse(destination.exists())

    def test_resolver_rejects_derivative_below_4k(self):
        record = next(item for item in self.records if item["id"] == "brand-apple")
        filename = record["image"]["filename"]
        payload = {
            "query": {"pages": [{"title": f"File:{filename}", "imageinfo": [{
                "url": "https://upload.wikimedia.org/original.jpg",
                "mime": "image/jpeg", "width": 8064, "height": 6048,
                "thumburl": "https://upload.wikimedia.org/thumb.jpg",
                "thumbwidth": 1600, "thumbheight": 1200, "thumbmime": "image/jpeg",
                "extmetadata": {
                    "LicenseShortName": {"value": "CC0 1.0 Universal"},
                    "LicenseUrl": {"value": "https://creativecommons.org/publicdomain/zero/1.0/"},
                },
            }]}]}}
        with patch.object(image_sync, "http_get", return_value=(json.dumps(payload).encode(), "application/json", image_sync.API_URL)):
            with self.assertRaisesRegex(image_sync.ImageSyncError, "لا تحقق 4K"):
                image_sync.resolve_imageinfo(record["image"], 3840)

    def test_cached_asset_requires_matching_hash_dimensions_source_and_license(self):
        existing = {"width": 3840, "height": 2160, "bytes": 123456, "sha256": "abc123"}
        previous = {"path": "assets/knowledge-images/example.jpg", "source": "https://commons.wikimedia.org/wiki/File:Example.jpg", "license": "CC0 1.0", "width": 3840, "height": 2160, "bytes": 123456, "sha256": "abc123"}
        self.assertTrue(image_sync.cached_file_is_verified(existing, previous, "assets/knowledge-images/example.jpg", "https://commons.wikimedia.org/wiki/File:Example.jpg", "CC0 1.0"))
        self.assertFalse(image_sync.cached_file_is_verified(existing, previous, "assets/knowledge-images/other.jpg", "https://commons.wikimedia.org/wiki/File:Example.jpg", "CC0 1.0"))
        self.assertFalse(image_sync.cached_file_is_verified(existing, previous, "assets/knowledge-images/example.jpg", "https://commons.wikimedia.org/wiki/File:Changed.jpg", "CC0 1.0"))
        self.assertFalse(image_sync.cached_file_is_verified(existing, previous, "assets/knowledge-images/example.jpg", "https://commons.wikimedia.org/wiki/File:Example.jpg", "CC BY-SA 4.0"))
        self.assertFalse(image_sync.cached_file_is_verified({**existing, "sha256": "different"}, previous, "assets/knowledge-images/example.jpg", "https://commons.wikimedia.org/wiki/File:Example.jpg", "CC0 1.0"))

    def test_run_sync_reuses_recent_assets_only_when_status_hashes_match(self):
        import copy
        import tempfile
        import datetime as dt

        source_record = copy.deepcopy(next(item for item in self.records if item["id"] == "central-processing-unit"))
        source_record["image"]["width"] = 3840
        source_record["image"]["height"] = 2160
        source_record["image"]["displayWidth"] = 3840
        source_record["image"]["displayHeight"] = 2160
        source_record["image"]["assetPath"] = "assets/knowledge-images/cache-test-4k.jpg"
        source_record["image"]["cardAssetPath"] = "assets/knowledge-image-thumbs/cache-test-1280.jpg"
        display_bytes = jpeg_frame(3840, 2160) + (b"\x00" * 10_000)
        card_bytes = jpeg_frame(1280, 720) + (b"\x00" * 10_000)
        with tempfile.TemporaryDirectory() as temp:
            temp_root = Path(temp)
            display_path = temp_root / source_record["image"]["assetPath"]
            card_path = temp_root / source_record["image"]["cardAssetPath"]
            display_path.parent.mkdir(parents=True)
            card_path.parent.mkdir(parents=True)
            display_path.write_bytes(display_bytes)
            card_path.write_bytes(card_bytes)
            display_meta = {
                "path": source_record["image"]["assetPath"],
                "width": 3840, "height": 2160, "bytes": len(display_bytes),
                "sha256": image_sync.file_sha256(display_bytes),
                "source": source_record["image"]["sourceUrl"],
                "license": source_record["image"]["license"],
            }
            card_meta = {
                "path": source_record["image"]["cardAssetPath"],
                "width": 1280, "height": 720, "bytes": len(card_bytes),
                "sha256": image_sync.file_sha256(card_bytes),
                "source": source_record["image"]["sourceUrl"],
                "license": source_record["image"]["license"],
            }
            previous_status = {
                "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
                "items": [{"id": source_record["id"], "display": display_meta, "card": card_meta}],
            }
            status_file = temp_root / "assets" / "knowledge-image-sync-status.json"
            status_file.parent.mkdir(parents=True, exist_ok=True)
            status_file.write_text(json.dumps(previous_status), encoding="utf-8")
            with patch.object(image_sync, "ROOT", temp_root), patch.object(image_sync, "STATUS_FILE", status_file), patch.object(image_sync, "resolve_imageinfo", side_effect=AssertionError("fresh verified cache must not call Commons")):
                result = image_sync.run_sync([source_record])
            self.assertEqual(result["summary"]["displayVerifiedExisting"], 1)
            self.assertEqual(result["summary"]["cardsVerifiedExisting"], 1)
            self.assertEqual(result["items"][0]["verification"], "cached-source-verification")

    def test_run_sync_downloads_shared_subject_assets_once_per_unique_local_path(self):
        import copy
        import tempfile

        brand = copy.deepcopy(next(item for item in self.records if item["id"] == "brand-canon"))
        device = copy.deepcopy(next(item for item in self.records if item["id"] == "device-canon-eos-r5-mark-ii"))
        display_info = {
            "width": 3840, "height": 2880, "sourceWidth": 5496, "sourceHeight": 4121,
            "thumbUrl": "https://upload.wikimedia.org/display.jpg",
        }
        card_info = {
            "width": 1280, "height": 960, "sourceWidth": 5496, "sourceHeight": 4121,
            "thumbUrl": "https://upload.wikimedia.org/card.jpg",
        }
        display_download = {"width": 3840, "height": 2880, "bytes": 200_000, "sha256": "a" * 64, "existing": False}
        card_download = {"width": 1280, "height": 960, "bytes": 40_000, "sha256": "b" * 64, "existing": False}
        with tempfile.TemporaryDirectory() as temp:
            temp_root = Path(temp)
            status_file = temp_root / "assets" / "knowledge-image-sync-status.json"
            with patch.object(image_sync, "ROOT", temp_root), \
                 patch.object(image_sync, "STATUS_FILE", status_file), \
                 patch.object(image_sync, "resolve_imageinfo", side_effect=[display_info, card_info]) as resolve, \
                 patch.object(image_sync, "download_to", side_effect=[display_download, card_download]) as download, \
                 patch.object(image_sync.time, "sleep", return_value=None):
                result = image_sync.run_sync([brand, device])

            self.assertEqual(resolve.call_count, 2)
            self.assertEqual(download.call_count, 2)
            self.assertEqual(result["summary"]["records"], 2)
            self.assertEqual(result["summary"]["sharedAssetReuses"], 1)
            self.assertEqual(result["items"][0]["status"], "downloaded")
            self.assertEqual(result["items"][1]["status"], "shared-asset-reused")
            self.assertEqual(result["items"][1]["sharedAssetOf"], "brand-canon")


    def test_apple_brand_reuses_the_verified_apple_inc_campus_photo_once(self):
        import copy
        import tempfile

        ids = {"apple-inc", "brand-apple"}
        records = [copy.deepcopy(item) for item in self.records if item["id"] in ids]
        display_info = {"width": 3840, "height": 2880, "sourceWidth": 8064, "sourceHeight": 6048,
                        "thumbUrl": "https://upload.wikimedia.org/apple-park-display.jpg"}
        card_info = {"width": 1280, "height": 960, "sourceWidth": 8064, "sourceHeight": 6048,
                     "thumbUrl": "https://upload.wikimedia.org/apple-park-card.jpg"}
        display_download = {"width": 3840, "height": 2880, "bytes": 200_000, "sha256": "e" * 64, "existing": False}
        card_download = {"width": 1280, "height": 960, "bytes": 40_000, "sha256": "f" * 64, "existing": False}
        with tempfile.TemporaryDirectory() as temp:
            temp_root = Path(temp)
            status_file = temp_root / "assets" / "knowledge-image-sync-status.json"
            with patch.object(image_sync, "ROOT", temp_root), \
                 patch.object(image_sync, "STATUS_FILE", status_file), \
                 patch.object(image_sync, "resolve_imageinfo", side_effect=[display_info, card_info]) as resolve, \
                 patch.object(image_sync, "download_to", side_effect=[display_download, card_download]) as download, \
                 patch.object(image_sync.time, "sleep", return_value=None):
                result = image_sync.run_sync(records)
        self.assertEqual(resolve.call_count, 2)
        self.assertEqual(download.call_count, 2)
        self.assertEqual(result["summary"]["records"], 2)
        self.assertEqual(result["summary"]["sharedAssetReuses"], 1)
        by_id = {item["id"]: item for item in result["items"]}
        self.assertEqual(by_id["brand-apple"]["status"], "shared-asset-reused")
        self.assertEqual(by_id["brand-apple"]["sharedAssetOf"], "apple-inc")
        self.assertEqual(by_id["brand-apple"]["display"]["path"], by_id["apple-inc"]["display"]["path"])
        self.assertEqual(by_id["brand-apple"]["card"]["path"], by_id["apple-inc"]["card"]["path"])

    def test_canon_company_brand_and_device_reuse_the_same_verified_photo_once(self):
        import copy
        import tempfile

        ids = {"canon-inc", "brand-canon", "device-canon-eos-r5-mark-ii"}
        records = [copy.deepcopy(item) for item in self.records if item["id"] in ids]
        display_info = {"width": 3840, "height": 2879, "sourceWidth": 5496, "sourceHeight": 4121,
                        "thumbUrl": "https://upload.wikimedia.org/canon-display.jpg"}
        card_info = {"width": 1280, "height": 960, "sourceWidth": 5496, "sourceHeight": 4121,
                     "thumbUrl": "https://upload.wikimedia.org/canon-card.jpg"}
        display_download = {"width": 3840, "height": 2879, "bytes": 200_000, "sha256": "c" * 64, "existing": False}
        card_download = {"width": 1280, "height": 960, "bytes": 40_000, "sha256": "d" * 64, "existing": False}
        with tempfile.TemporaryDirectory() as temp:
            temp_root = Path(temp)
            status_file = temp_root / "assets" / "knowledge-image-sync-status.json"
            with patch.object(image_sync, "ROOT", temp_root), \
                 patch.object(image_sync, "STATUS_FILE", status_file), \
                 patch.object(image_sync, "resolve_imageinfo", side_effect=[display_info, card_info]) as resolve, \
                 patch.object(image_sync, "download_to", side_effect=[display_download, card_download]) as download, \
                 patch.object(image_sync.time, "sleep", return_value=None):
                result = image_sync.run_sync(records)
        self.assertEqual(resolve.call_count, 2)
        self.assertEqual(download.call_count, 2)
        self.assertEqual(result["summary"]["records"], 3)
        self.assertEqual(result["summary"]["sharedAssetReuses"], 2)
        by_id = {item["id"]: item for item in result["items"]}
        self.assertEqual(by_id["canon-inc"]["status"], "shared-asset-reused")
        self.assertEqual(by_id["canon-inc"]["sharedAssetOf"], "brand-canon")
        self.assertEqual(by_id["device-canon-eos-r5-mark-ii"]["status"], "shared-asset-reused")

    def test_http_client_rejects_untrusted_hosts_before_network_access(self):
        with self.assertRaisesRegex(image_sync.ImageSyncError, "مضيف غير موثوق"):
            image_sync.http_get("https://example.invalid/image.jpg", "image/jpeg", 1000)


if __name__ == "__main__":
    unittest.main(verbosity=2)
