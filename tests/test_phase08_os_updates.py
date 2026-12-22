import json
import sqlite3
import subprocess
import unittest
from pathlib import Path

from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]


def load_catalog():
    script = r"""
const fs=require('node:fs'),vm=require('node:vm');
const c={window:{}};
vm.runInNewContext(fs.readFileSync('src/phase4-data.js','utf8'),c);
vm.runInNewContext(fs.readFileSync('src/os-updates-data.js','utf8'),c);
process.stdout.write(JSON.stringify(c.window.FUNCTIVO_PHASE4));
"""
    result = subprocess.run(['node', '-e', script], cwd=ROOT, text=True, capture_output=True, check=True)
    return json.loads(result.stdout)


class Phase08OperatingSystemTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = load_catalog()
        cls.schema = json.loads((ROOT / 'docs/architecture/schemas/os-update-record.schema.json').read_text(encoding='utf-8'))
        cls.validator = Draft202012Validator(cls.schema, format_checker=FormatChecker())

    def test_every_update_matches_os_update_json_schema(self):
        failures = []
        for item in self.catalog['osUpdates']:
            failures.extend((item['id'], list(err.path), err.message) for err in self.validator.iter_errors(item))
        self.assertEqual(failures, [])

    def test_update_and_release_identifiers_are_unique(self):
        updates = [item['id'] for item in self.catalog['osUpdates']]
        releases = [item['id'] for item in self.catalog['operatingSystems']]
        self.assertEqual(len(updates), len(set(updates)))
        self.assertEqual(len(releases), len(set(releases)))

    def test_all_update_release_links_and_issue_scopes_are_valid(self):
        releases = {item['id'] for item in self.catalog['operatingSystems']}
        for item in self.catalog['osUpdates']:
            self.assertTrue(item['osReleaseIds'])
            self.assertLessEqual(set(item['osReleaseIds']), releases)
            for issue in item['knownIssues']:
                self.assertTrue(issue['appliesTo'])
                self.assertLessEqual(set(issue['appliesTo']), set(item['osReleaseIds']))

    def test_current_microsoft_known_issue_does_not_reintroduce_withdrawn_note(self):
        all_source = (ROOT / 'src/os-updates-data.js').read_text(encoding='utf-8') + (ROOT / 'src/phase4-data.js').read_text(encoding='utf-8')
        self.assertNotIn('0x800f081f', all_source)
        kb = next(item for item in self.catalog['osUpdates'] if item['updateId'] == 'KB5143899')
        self.assertEqual(len(kb['knownIssues']), 1)
        self.assertIn('Autodesk', kb['knownIssues'][0]['text'])

    def test_phase04_sqlite_schema_creates_normalized_os_update_tables(self):
        sql = (ROOT / 'docs/database/PHASE-04-CATALOG-SCHEMA.sql').read_text(encoding='utf-8')
        con = sqlite3.connect(':memory:')
        try:
            con.execute('PRAGMA foreign_keys=ON')
            con.executescript(sql)
            tables = {row[0] for row in con.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            expected = {'os_updates','os_update_releases','os_update_changes','os_update_known_issues','os_update_known_issue_releases','os_update_source_links'}
            self.assertTrue(expected.issubset(tables))
            self.assertEqual(con.execute('PRAGMA integrity_check').fetchone()[0], 'ok')
            self.assertEqual(con.execute('PRAGMA foreign_key_check').fetchall(), [])
        finally:
            con.close()

    def test_sqlite_links_update_to_release_changes_issues_and_sources(self):
        sql = (ROOT / 'docs/database/PHASE-04-CATALOG-SCHEMA.sql').read_text(encoding='utf-8')
        con = sqlite3.connect(':memory:')
        con.execute('PRAGMA foreign_keys=ON')
        con.executescript(sql)
        con.execute("INSERT INTO source_references(id,publisher,title,url,used_for,verified_at) VALUES('s1','Microsoft','KB article','https://example.com/kb','Applicability and changes','2026-12-16')")
        con.execute("INSERT INTO operating_systems(id,family,name_ar,name_en,vendor,official_url) VALUES('win','Windows','ويندوز','Windows','Microsoft','https://microsoft.com/windows')")
        con.execute("INSERT INTO os_releases(id,operating_system_id,version,last_verified) VALUES('win-26h2','win','26H2','2026-12-16')")
        con.execute("INSERT INTO os_updates(id,update_id,family,title_ar,title_en,published_on,classification,summary_ar,summary_en,official_url,last_verified) VALUES('u1','KB5143899','Windows','تحديث ويندوز','Windows update','2026-12-11','non_security','ملخص عربي موثق للتحديث.','A sourced English summary of the update.','https://example.com/kb','2026-12-16')")
        con.execute("INSERT INTO os_update_releases(os_update_id,os_release_id,affected_build,edition_scope) VALUES('u1','win-26h2','26300.10253','All editions')")
        con.execute("INSERT INTO os_update_changes(id,os_update_id,change_type,summary_ar,summary_en,verified_at) VALUES('c1','u1','fix','إصلاح موثق.','A documented fix.','2026-12-16')")
        con.execute("INSERT INTO os_update_known_issues(id,os_update_id,description_ar,description_en,verified_at) VALUES('i1','u1','مشكلة محددة.','A scoped issue.','2026-12-16')")
        con.execute("INSERT INTO os_update_known_issue_releases(issue_id,os_release_id,edition_scope) VALUES('i1','win-26h2','All editions')")
        con.execute("INSERT INTO os_update_source_links(os_update_id,source_id,used_for) VALUES('u1','s1','KB and scope')")
        con.execute("INSERT INTO catalog_source_links(catalog_type,catalog_id,source_id) VALUES('os-update','u1','s1')")
        self.assertEqual(con.execute('SELECT COUNT(*) FROM os_update_releases').fetchone()[0], 1)
        self.assertEqual(con.execute('SELECT COUNT(*) FROM os_update_changes').fetchone()[0], 1)
        self.assertEqual(con.execute('SELECT COUNT(*) FROM os_update_known_issue_releases').fetchone()[0], 1)
        self.assertEqual(con.execute('PRAGMA foreign_key_check').fetchall(), [])
        con.close()

    def test_sqlite_rejects_unknown_release_link_and_invalid_classification(self):
        sql = (ROOT / 'docs/database/PHASE-04-CATALOG-SCHEMA.sql').read_text(encoding='utf-8')
        con = sqlite3.connect(':memory:')
        con.execute('PRAGMA foreign_keys=ON')
        con.executescript(sql)
        con.execute("INSERT INTO os_updates(id,update_id,family,title_ar,title_en,classification,summary_ar,summary_en,official_url,last_verified) VALUES('u1','U-1','Windows','تحديث','Update','security','ملخص كافٍ.','A summary is present.','https://example.com','2026-12-16')")
        with self.assertRaises(sqlite3.IntegrityError):
            con.execute("INSERT INTO os_update_releases(os_update_id,os_release_id) VALUES('u1','missing-release')")
        with self.assertRaises(sqlite3.IntegrityError):
            con.execute("INSERT INTO os_updates(id,update_id,family,title_ar,title_en,classification,summary_ar,summary_en,official_url,last_verified) VALUES('u2','U-2','Windows','تحديث','Update','unlisted','ملخص كافٍ.','A summary is present.','https://example.com','2026-12-16')")
        con.close()


if __name__ == '__main__':
    unittest.main()
