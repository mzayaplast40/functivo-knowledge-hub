import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "phase14a_image_pipeline.py"
spec = importlib.util.spec_from_file_location("functivo_phase14a_pipeline", SCRIPT)
pipeline = importlib.util.module_from_spec(spec)
import sys
sys.modules[spec.name] = pipeline
spec.loader.exec_module(pipeline)


class Phase14AImagePipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sync = pipeline.load_sync_module()
        cls.plan = pipeline.build_sync_plan(cls.sync)

    def test_plan_contains_only_public_cc0_assets_and_expected_shared_source_count(self):
        self.assertEqual(self.plan["primaryUses"], 11)
        self.assertEqual(self.plan["contextualUses"], 1)
        self.assertEqual(self.plan["syncUses"], 12)
        self.assertEqual(self.plan["uniqueSourceFiles"], 8)
        self.assertEqual(len(self.plan["blockedGallery"]), 1)
        blocked = self.plan["blockedGallery"][0]
        self.assertEqual(blocked["imageId"], "laptop-use-context-2024")
        self.assertFalse(any("Students_using_a_computer_laptop.jpg" in str(x) for x in self.plan["items"]))

    def test_offline_cached_gate_accepts_only_fresh_hash_matched_public_sources(self):
        import datetime as dt
        from types import SimpleNamespace

        now = dt.datetime.now(dt.timezone.utc)
        image = {
            "filename": "Verified.jpg",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Verified.jpg",
            "license": "CC0 1.0 Universal Public Domain Dedication",
            "assetPath": "assets/knowledge-images/verified-4k.jpg",
            "cardAssetPath": "assets/knowledge-image-thumbs/verified-1280.jpg",
            "width": 4000,
            "height": 3000,
        }
        previous = {
            "status": "verified-existing",
            "display": {"path": image["assetPath"], "source": image["sourceUrl"], "license": image["license"],
                        "width": 3840, "height": 2880, "bytes": 100_000, "sha256": "a" * 64},
            "card": {"path": image["cardAssetPath"], "source": image["sourceUrl"], "license": image["license"],
                     "width": 1280, "height": 960, "bytes": 20_000, "sha256": "b" * 64},
        }
        fake_sync = SimpleNamespace(
            VERIFICATION_MAX_AGE_DAYS=7,
            MIN_LONG_EDGE=3840,
            MIN_PIXELS=8_294_400,
            load_previous_status=lambda: (now, {"record-1": previous}),
            read_existing=lambda *args, **kwargs: {"width": 3840, "height": 2880, "bytes": 100_000, "sha256": "a" * 64}
            if args[0].name == "verified-4k.jpg" else
            {"width": 1280, "height": 960, "bytes": 20_000, "sha256": "b" * 64},
            cached_file_is_verified=lambda *args, **kwargs: True,
        )
        plan = {"items": [{"id": "record-1", "image": image}]}
        with patch.object(pipeline, "safe_project_path", side_effect=lambda value: Path("/tmp") / value), \
             patch.object(pipeline, "verify_jpeg", return_value={"format": "JPEG"}):
            result = pipeline.validate_offline_cached_sources(plan, fake_sync)
        self.assertEqual(result["uniqueSources"], 1)
        self.assertEqual(result["remoteRequests"], 0)

    def test_offline_cached_gate_rejects_stale_source_verification(self):
        import datetime as dt
        from types import SimpleNamespace

        stale = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=8)
        fake_sync = SimpleNamespace(
            VERIFICATION_MAX_AGE_DAYS=7,
            load_previous_status=lambda: (stale, {}),
        )
        with self.assertRaisesRegex(ValueError, "انتهت صلاحية تحقق المصدر"):
            pipeline.validate_offline_cached_sources({"items": []}, fake_sync)

    def test_project_path_guard_rejects_private_quarantine_and_path_traversal(self):
        with self.assertRaises(ValueError):
            pipeline.safe_project_path("server/private/image-rights-quarantine/photo.jpg")
        with self.assertRaises(ValueError):
            pipeline.safe_project_path("assets/../server/private/photo.jpg")
        with self.assertRaises(ValueError):
            pipeline.safe_project_path("../../outside.jpg")

    def test_network_preflight_reports_both_hosts_without_hiding_dns_failure(self):
        def fake_getaddrinfo(host, *args, **kwargs):
            if host == "commons.wikimedia.org":
                raise OSError("temporary DNS failure")
            return [(None, None, None, None, ("192.0.2.10", 443))]

        with patch.object(pipeline.socket, "getaddrinfo", side_effect=fake_getaddrinfo):
            result = pipeline.resolve_network()
        self.assertFalse(result["commons.wikimedia.org"]["resolved"])
        self.assertIn("temporary DNS failure", result["commons.wikimedia.org"]["error"])
        self.assertTrue(result["upload.wikimedia.org"]["resolved"])

    def test_dns_block_stops_before_downloader_and_preserves_historical_status(self):
        with tempfile.TemporaryDirectory() as temp:
            report_path = Path(temp) / "phase14a-report.json"
            historical_status = pipeline.STATUS_FILE.read_bytes()
            with patch.object(pipeline, "REPORT_FILE", report_path), \
                 patch.object(pipeline, "resolve_network", return_value={
                     "commons.wikimedia.org": {"resolved": False, "error": "gaierror: DNS unavailable"},
                     "upload.wikimedia.org": {"resolved": False, "error": "gaierror: DNS unavailable"},
                 }), \
                 patch.object(pipeline, "run_command", side_effect=AssertionError("downloader must not run")):
                result = pipeline.main(["--preflight-only"])
            self.assertEqual(result, 2)
            self.assertTrue(report_path.is_file())
            report = json.loads(report_path.read_text(encoding="utf-8"))
            self.assertEqual(report["status"], "blocked-network-preflight")
            self.assertFalse(report["writesBeforeNetworkPass"])
            self.assertEqual(pipeline.STATUS_FILE.read_bytes(), historical_status)

    def test_responsive_manifest_verifies_webp_dimensions_ratio_and_no_upscaling(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source_rel = "assets/knowledge-images/source.jpg"
            variant_rel = "assets/knowledge-images/source-r480.webp"
            source_path = root / source_rel
            variant_path = root / variant_rel
            source_path.parent.mkdir(parents=True)
            Image.new("RGB", (1200, 800), "white").save(source_path, "JPEG")
            Image.new("RGB", (480, 320), "white").save(variant_path, "WEBP")
            manifest = {source_rel: {
                "sourceWidth": 1200,
                "sourceHeight": 800,
                "variants": [{"path": variant_rel, "width": 480, "height": 320}],
            }}
            manifest_path = root / "responsive.json"
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
            result = pipeline.validate_responsive_manifest(manifest_path, root)
            self.assertEqual(result, {"sources": 1, "variants": 1})

    def test_responsive_manifest_rejects_upsized_variant(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source_rel = "assets/knowledge-images/source.jpg"
            variant_rel = "assets/knowledge-images/source-r1600.webp"
            source_path = root / source_rel
            variant_path = root / variant_rel
            source_path.parent.mkdir(parents=True)
            Image.new("RGB", (1200, 800), "white").save(source_path, "JPEG")
            Image.new("RGB", (1600, 1067), "white").save(variant_path, "WEBP")
            manifest = {source_rel: {
                "sourceWidth": 1200,
                "sourceHeight": 800,
                "variants": [{"path": variant_rel, "width": 1600, "height": 1067}],
            }}
            manifest_path = root / "responsive.json"
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "تكبير/مساواة"):
                pipeline.validate_responsive_manifest(manifest_path, root)

    def test_sync_status_verification_checks_actual_jpeg_hash_dimensions_and_plan(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            display_rel = "assets/knowledge-images/test-4k.jpg"
            card_rel = "assets/knowledge-image-thumbs/test-1280.jpg"
            display_path = root / display_rel
            card_path = root / card_rel
            display_path.parent.mkdir(parents=True)
            card_path.parent.mkdir(parents=True)
            Image.new("RGB", (3840, 2160), "white").save(display_path, "JPEG", quality=70)
            Image.new("RGB", (1280, 720), "white").save(card_path, "JPEG", quality=70)

            def info(path, rel):
                raw = path.read_bytes()
                with Image.open(path) as image:
                    width, height = image.size
                return {
                    "path": rel, "width": width, "height": height, "bytes": len(raw),
                    "sha256": __import__("hashlib").sha256(raw).hexdigest(),
                    "source": "https://commons.wikimedia.org/wiki/File:Example.jpg",
                    "license": "CC0 1.0 Universal Public Domain Dedication",
                }

            display = info(display_path, display_rel)
            card = info(card_path, card_rel)
            item_id = "example-record"
            plan = {
                "syncUses": 1,
                "items": [{"id": item_id, "image": {
                    "assetPath": display_rel, "cardAssetPath": card_rel,
                    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Example.jpg",
                    "filename": "Example.jpg", "license": display["license"],
                }}],
                "blockedGallery": [],
            }
            status = {
                "summary": {"records": 1, "failedRecords": 0, "displayDownloaded": 1, "cardsDownloaded": 1},
                "items": [{
                    "id": item_id, "filename": "Example.jpg", "source": "https://commons.wikimedia.org/wiki/File:Example.jpg",
                    "status": "downloaded", "display": display, "card": card,
                }],
            }
            status_path = root / "sync-status.json"
            status_path.write_text(json.dumps(status), encoding="utf-8")
            result = pipeline.validate_sync_status(plan, status_path, root)
            self.assertEqual(result["records"], 1)
            self.assertEqual(result["uniqueDisplayFiles"], 1)

    def test_sync_status_rejects_a_withheld_asset_even_if_it_appears_in_status(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            status_path = root / "status.json"
            status_path.write_text(json.dumps({"summary": {"records": 1, "failedRecords": 0}, "items": [{"id": "blocked::gallery::person"}]}), encoding="utf-8")
            plan = {
                "syncUses": 1,
                "items": [{"id": "allowed", "image": {"assetPath": "assets/a.jpg", "cardAssetPath": "assets/b.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:A.jpg", "filename": "A.jpg", "license": "CC0 1.0 Universal Public Domain Dedication"}}],
                "blockedGallery": [{"recordId": "blocked", "imageId": "person", "reason": "privacy"}],
            }
            with self.assertRaisesRegex(ValueError, "تسربت صورة محجوبة"):
                pipeline.validate_sync_status(plan, status_path, root)


if __name__ == "__main__":
    unittest.main(verbosity=2)
