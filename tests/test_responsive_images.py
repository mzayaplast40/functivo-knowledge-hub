import json
import unittest
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


class ResponsiveImageAssetsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.loads((ROOT / "assets/knowledge-image-responsive-manifest.json").read_text(encoding="utf-8"))

    def test_all_variant_files_are_real_webp_at_declared_size(self):
        for source, entry in self.manifest.items():
            source_path = ROOT / source
            self.assertTrue(source_path.is_file(), source)
            with Image.open(source_path) as source_image:
                self.assertEqual(source_image.size, (entry["sourceWidth"], entry["sourceHeight"]), source)
            for variant in entry["variants"]:
                variant_path = ROOT / variant["path"]
                self.assertTrue(variant_path.is_file(), variant["path"])
                with Image.open(variant_path) as image:
                    self.assertEqual(image.format, "WEBP", variant["path"])
                    self.assertEqual(image.width, variant["width"], variant["path"])
                    self.assertEqual(image.height, variant["height"], variant["path"])
                    self.assertLess(image.width, entry["sourceWidth"], variant["path"])
                    self.assertGreater(image.height, 0, variant["path"])

    def test_variants_preserve_source_aspect_ratio(self):
        for source, entry in self.manifest.items():
            source_ratio = entry["sourceWidth"] / entry["sourceHeight"]
            for variant in entry["variants"]:
                ratio = variant["width"] / variant["height"]
                self.assertLess(abs(source_ratio - ratio), 0.015, variant["path"])

    def test_generator_has_non_upscaling_targets_and_safe_paths(self):
        source = (ROOT / "scripts/build-responsive-images.py").read_text(encoding="utf-8")
        self.assertIn("if target >= source.width", source)
        self.assertIn("ImageOps.exif_transpose", source)
        self.assertIn("ROOT.resolve() not in path.parents", source)


if __name__ == "__main__":
    unittest.main()
