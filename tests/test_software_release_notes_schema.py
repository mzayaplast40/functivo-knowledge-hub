import json
import re
import unittest
from pathlib import Path

from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]


class SoftwareReleaseNoteSchemaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        raw = (ROOT / "src/software-release-notes-data.js").read_text(encoding="utf-8")
        match = re.search(r"window\.FUNCTIVO_SOFTWARE_RELEASE_NOTES\s*=\s*(\{.*\})\s*;\s*$", raw, re.S)
        if not match:
            raise AssertionError("Release-note data wrapper was not found")
        cls.dataset = json.loads(match.group(1))
        cls.schema = json.loads((ROOT / "docs/architecture/schemas/software-release-note.schema.json").read_text(encoding="utf-8"))
        cls.validator = Draft202012Validator(cls.schema, format_checker=FormatChecker())

    def test_every_curated_release_conforms_to_json_schema(self):
        failures = []
        for program_id, program in self.dataset["programs"].items():
            for release in program.get("releases", []):
                errors = sorted(self.validator.iter_errors(release), key=lambda error: list(error.path))
                failures.extend(f"{program_id}/{release.get('version')}: {error.message}" for error in errors)
        self.assertEqual(failures, [])

    def test_all_release_notes_have_unique_ids_and_verified_https_sources(self):
        for program_id, program in self.dataset["programs"].items():
            ids = [release["id"] for release in program.get("releases", [])]
            self.assertEqual(len(ids), len(set(ids)), program_id)
            for release in program.get("releases", []):
                self.assertTrue(release["sourceUrl"].startswith("https://"), release["id"])
                self.assertRegex(release["verifiedAt"], r"^\d{4}-\d{2}-\d{2}$")


if __name__ == "__main__":
    unittest.main()
