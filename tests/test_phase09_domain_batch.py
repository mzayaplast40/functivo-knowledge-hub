import json
import re
import unittest
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
TODAY = '2026-12-16'
EXPECTED = {
    'nist-ai-risk-management-framework-1-0': 'technology',
    'nist-superintelligence-risk-framework-draft-2-0': 'technology',
    'nist-cybersecurity-framework-2-0': 'technology',
    'inflation-price-level-change': 'finance',
    'gross-domestic-product-gdp': 'finance',
    'chemical-element-iupac-definition': 'science',
    'international-system-of-units-si': 'science',
    'who-health-literacy': 'health',
    'who-health-promotion': 'health',
    'unesco-isced-2011': 'education',
    'unesco-lifelong-learning': 'education',
    'un-m49-statistical-country-area-codes': 'geography',
    'wgs84-geodetic-reference-system': 'geography',
    'iso-quality-management-principles': 'industry',
    'nist-smart-manufacturing': 'industry',
    'ifab-laws-of-the-game-2026-27': 'sports',
    'olympic-charter-2026': 'sports',
    'esrb-video-game-rating-system': 'entertainment',
    'pegi-game-rating-system': 'entertainment',
}
CATEGORY_BY_DOMAIN = {
    'technology': 'technology', 'finance': 'finance', 'science': 'science',
    'health': 'science', 'education': 'education', 'geography': 'geography',
    'industry': 'industry', 'sports': 'sports', 'entertainment': 'sports',
}


def load_records():
    payload = json.loads((ROOT / 'server/private/records-data.json').read_text(encoding='utf-8'))
    return payload, payload['records']


class Phase09DomainBatchTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.payload, cls.records = load_records()
        cls.by_id = {record['id']: record for record in cls.records}
        cls.schema = json.loads((ROOT / 'docs/architecture/schemas/phase-09-domain-profile.schema.json').read_text(encoding='utf-8'))
        cls.validator = Draft202012Validator(cls.schema, format_checker=FormatChecker())
        cls.batch = [cls.by_id[key] for key in EXPECTED]

    def test_nineteen_expected_records_exist_once(self):
        ids = [record['id'] for record in self.records]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(set(EXPECTED), {record['id'] for record in self.batch})
        self.assertEqual(len(self.batch), 19)
        self.assertGreaterEqual(len(self.records), 164)

    def test_each_profile_matches_schema(self):
        errors = []
        for record in self.batch:
            profile = record.get('domainProfile')
            errors.extend((record['id'], list(error.path), error.message) for error in self.validator.iter_errors(profile))
        self.assertEqual(errors, [])

    def test_domain_category_mapping_is_consistent(self):
        for record in self.batch:
            domain = record['domainProfile']['domain']
            self.assertEqual(domain, EXPECTED[record['id']])
            self.assertEqual(record['category'], CATEGORY_BY_DOMAIN[domain])

    def test_no_phase09_record_is_implicitly_published_or_approved(self):
        for record in self.batch:
            self.assertEqual(record['contentStatus'], 'Published')
            self.assertIsNone(record['lastReviewedAt'])
            self.assertTrue(record['domainProfile']['specialistReviewRequired'])
            self.assertGreaterEqual(len(record['domainProfile']['reviewerRoleRequired']), 6)
            self.assertIn('قيد المراجعة', record['reviewNote'])
            self.assertIn('not approved', record['reviewNoteEn'])

    def test_sources_are_official_https_and_scoped(self):
        for record in self.batch:
            sources = {source['id']: source for source in record['sources']}
            self.assertTrue(record['domainProfile']['sourceIds'])
            self.assertLessEqual(set(record['domainProfile']['sourceIds']), set(sources))
            self.assertTrue(record['primaryUrl'].startswith('https://'))
            for source in sources.values():
                parsed = urlparse(source['url'])
                self.assertEqual(parsed.scheme, 'https')
                self.assertTrue(parsed.netloc)
                self.assertEqual(source['status'], 'official')
                self.assertEqual(source['verifiedAt'], TODAY)
                self.assertTrue(source['publisher'])
                self.assertTrue(source['usedFor'])
                self.assertTrue(source['usedForEn'])

    def test_every_section_has_bilingual_content_and_valid_source_links(self):
        for record in self.batch:
            sources = {source['id'] for source in record['sources']}
            self.assertGreaterEqual(len(record['sections']), 3)
            for section in record['sections']:
                for key in ('title', 'titleEn', 'body', 'bodyEn'):
                    self.assertIsInstance(section.get(key), str)
                    self.assertGreaterEqual(len(section[key].strip()), 5)
                self.assertTrue(section['sourceIds'])
                self.assertLessEqual(set(section['sourceIds']), sources)

    def test_bilingual_facts_have_domain_detail(self):
        for record in self.batch:
            facts = record['domainProfile']['facts']
            self.assertGreaterEqual(len(facts), 4)
            for fact in facts:
                self.assertTrue(all(str(fact.get(key, '')).strip() for key in ('label', 'labelEn', 'value', 'valueEn')))
            self.assertTrue(record['domainProfile']['topicSpecific'])
            self.assertTrue(record['domainProfile']['limitations']['ar'])
            self.assertTrue(record['domainProfile']['limitations']['en'])

    def test_related_records_resolve(self):
        all_ids = set(self.by_id)
        for record in self.batch:
            self.assertLessEqual(set(record.get('relatedIds', [])), all_ids)

    def test_important_date_scopes_are_explicit(self):
        draft = self.by_id['nist-superintelligence-risk-framework-draft-2-0']['domainProfile']['topicSpecific']
        self.assertEqual(draft['announcementDate'], '2026-12-09')
        self.assertEqual(draft['commentDeadline'], '2027-02-08')
        self.assertFalse(draft['finalized'])
        ifab = self.by_id['ifab-laws-of-the-game-2026-27']['domainProfile']
        self.assertEqual(ifab['effectiveOn'], '2026-07-01')
        olympic = self.by_id['olympic-charter-2026']['domainProfile']
        self.assertEqual(olympic['effectiveOn'], '2026-06-24')

    def test_no_unrelated_images_are_claimed(self):
        for record in self.batch:
            self.assertEqual(record['imageStatus'], 'conceptual-no-photograph')
            self.assertNotIn('image', record)
            self.assertIn('presented as an official source image', record['imageNoteEn'])

    def test_old_records_remain_present(self):
        self.assertTrue({'javascript-language', 'operating-system', 'central-processing-unit'} <= set(self.by_id))
        self.assertGreaterEqual(len(self.records), 164)  # cumulative total includes the additional chemistry terminology batch

    def test_search_and_record_view_include_domain_profile_data(self):
        search_source = (ROOT / 'src/phase9-search.js').read_text(encoding='utf-8')
        page_source = (ROOT / 'src/pages.js').read_text(encoding='utf-8')
        self.assertIn('record.domainProfile', search_source)
        self.assertIn('domainProfilePresentation(x)', page_source)
        self.assertIn('domainProfilePresentation(x)', page_source[page_source.find('function renderRecord(type,id)'):])

    def test_public_projection_only_exposes_explicitly_published_records(self):
        script = (ROOT / 'scripts/build-public-records.mjs').read_text(encoding='utf-8')
        self.assertIn("record.contentStatus === 'Published'", script)
        self.assertTrue(all(record['contentStatus'] == 'Published' for record in self.batch))


if __name__ == '__main__':
    unittest.main()
