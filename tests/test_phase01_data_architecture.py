from __future__ import annotations
import json
import sqlite3
from pathlib import Path
import pytest
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_DIR = ROOT / "docs" / "architecture" / "schemas"
FIXTURES_DIR = ROOT / "docs" / "architecture" / "fixtures"
RECORD_SCHEMA = json.loads((SCHEMA_DIR / "knowledge-record.schema.json").read_text(encoding="utf-8"))
VALIDATOR = Draft202012Validator(RECORD_SCHEMA, format_checker=FormatChecker())
SQL_SCHEMA = ROOT / "docs" / "database" / "PHASE-01-KNOWLEDGE-CORE-SCHEMA.sql"


def test_all_21_entity_type_fixtures_validate():
    fixtures = sorted(FIXTURES_DIR.glob("*.json"))
    assert len(fixtures) == 21
    for fixture_path in fixtures:
        item = json.loads(fixture_path.read_text(encoding="utf-8"))
        errors = sorted(VALIDATOR.iter_errors(item), key=lambda e: list(e.path))
        assert not errors, f"{fixture_path.name}: {[e.message for e in errors]}"


def test_rejects_record_without_stable_id_or_type_details():
    fixture = json.loads((FIXTURES_DIR / "definition.json").read_text(encoding="utf-8"))
    fixture.pop("id")
    assert list(VALIDATOR.iter_errors(fixture))
    fixture = json.loads((FIXTURES_DIR / "definition.json").read_text(encoding="utf-8"))
    fixture["details"] = {"modelName": "not a definition"}
    assert list(VALIDATOR.iter_errors(fixture))


def test_claims_require_evidence_when_marked_confirmed():
    fixture = json.loads((FIXTURES_DIR / "definition.json").read_text(encoding="utf-8"))
    fixture["claims"] = [{"id":"c1","fieldPath":"details.originalTerm","value":"CPU","verificationStatus":"confirmed_official","recordedAt":"2026-12-15T00:00:00Z","evidence":[]}]
    assert list(VALIDATOR.iter_errors(fixture))


def test_media_rights_gate_rejects_public_display_without_reuse_rights():
    media_schema = json.loads((SCHEMA_DIR / "media-asset.schema.json").read_text(encoding="utf-8"))
    from jsonschema import Draft202012Validator as Validator
    media = {"id":"m1","mediaKind":"photograph","subjectMatch":"exact_model","generated":False,"publicDisplayAllowed":True,"reusePermission":"unknown"}
    assert list(Validator(media_schema).iter_errors(media))


def test_generated_visual_must_be_marked_as_ai_generated():
    media_schema = json.loads((SCHEMA_DIR / "media-asset.schema.json").read_text(encoding="utf-8"))
    from jsonschema import Draft202012Validator as Validator
    media = {"id":"m1","mediaKind":"photograph","subjectMatch":"exact_model","generated":True,"publicDisplayAllowed":False,"reusePermission":"unknown"}
    assert list(Validator(media_schema).iter_errors(media))



def test_all_standalone_support_schemas_are_self_contained_and_valid():
    for schema_path in SCHEMA_DIR.glob("*.schema.json"):
        document = json.loads(schema_path.read_text(encoding="utf-8"))
        Draft202012Validator.check_schema(document)
        assert document.get("$ref", "#").startswith("#"), f"external dependency not expected: {schema_path.name}"




def test_published_json_record_requires_approved_complete_translation_and_supporting_evidence():
    fixture = json.loads((FIXTURES_DIR / "definition.json").read_text(encoding="utf-8"))
    fixture["lifecycleStatus"] = "published"
    assert list(VALIDATOR.iter_errors(fixture))

    fixture["translations"][0]["coverage"] = "complete"
    fixture["translations"][0]["workflowStatus"] = "approved"
    fixture["sourceIds"] = ["source-1"]
    assert not list(VALIDATOR.iter_errors(fixture))

    fixture["sourceIds"] = []
    fixture["claims"] = [{
        "id": "claim-1",
        "fieldPath": "details.originalTerm",
        "value": "Sample",
        "verificationStatus": "unverified",
        "recordedAt": "2026-12-15T00:00:00Z",
        "evidence": [{"sourceId": "source-2", "supportType": "contradicts", "accessedAt": "2026-12-15"}]
    }]
    assert list(VALIDATOR.iter_errors(fixture))
    fixture["claims"][0]["evidence"][0]["supportType"] = "supports"
    assert not list(VALIDATOR.iter_errors(fixture))

def test_related_content_schema_accepts_localized_relationship_overlay_and_rejects_bad_values():
    related_schema = json.loads((SCHEMA_DIR / "related-content.schema.json").read_text(encoding="utf-8"))
    validator = Draft202012Validator(related_schema, format_checker=FormatChecker())
    valid_item = {
        "id": "rc-1",
        "relationshipId": "rel-1",
        "locale": "ar",
        "displayLabel": "تعريفات مرتبطة",
        "displayNote": "محتوى مرتبط بعلاقة موثقة بين السجلين.",
        "displayOrder": 0,
        "visibilityStatus": "published",
        "createdAt": "2026-12-15T10:00:00Z",
        "updatedAt": "2026-12-15T10:00:00Z"
    }
    assert not list(validator.iter_errors(valid_item))
    invalid_item = {**valid_item, "displayOrder": -1}
    assert list(validator.iter_errors(invalid_item))
    invalid_item = {**valid_item, "locale": "AR"}
    assert list(validator.iter_errors(invalid_item))
    invalid_item = {**valid_item, "unexpected": True}
    assert list(validator.iter_errors(invalid_item))

def test_public_media_with_cc0_and_evidence_is_allowed_by_schema():
    media_schema = json.loads((SCHEMA_DIR / "media-asset.schema.json").read_text(encoding="utf-8"))
    from jsonschema import Draft202012Validator as Validator
    media = {"id":"m-ok","mediaKind":"photograph","subjectMatch":"exact_model","generated":False,"publicDisplayAllowed":True,"reusePermission":"cc0","licenseEvidenceUrl":"https://example.com/license"}
    assert not list(Validator(media_schema, format_checker=FormatChecker()).iter_errors(media))


def test_source_schema_requires_https_and_access_date():
    source_schema = json.loads((SCHEMA_DIR / "source.schema.json").read_text(encoding="utf-8"))
    from jsonschema import Draft202012Validator as Validator
    source = {"id":"s1","name":"Official Source","url":"http://example.test","sourceType":"official_primary","accessedAt":"2026-12-15","reusePermission":"unknown","availabilityStatus":"not_checked"}
    assert list(Validator(source_schema, format_checker=FormatChecker()).iter_errors(source))


def build_sqlite():
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript(SQL_SCHEMA.read_text(encoding="utf-8"))
    return con


def must_fail(con, sql, params=()):
    with pytest.raises(sqlite3.IntegrityError):
        con.execute(sql, params)


def insert_entity(con, entity_id="def:cpu", entity_type="definition", slug="cpu", status="draft", published_at=None):
    con.execute("""INSERT INTO fkh_core_entities
      (id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at,published_at)
      VALUES(?,?,?,?,?,?,?,?)""", (entity_id,entity_type,slug,status,"unverified","2026-12-15T00:00:00Z","2026-12-15T00:00:00Z",published_at))


def test_sqlite_schema_creates_expected_tables_and_indexes():
    con = build_sqlite()
    tables = {r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    required = {"fkh_core_entities","fkh_core_translations","fkh_core_sources","fkh_core_claims","fkh_core_claim_sources","fkh_core_media_assets","fkh_core_relationships","fkh_core_related_content","fkh_core_compatibility","fkh_core_device_model_details","fkh_core_driver_package_details","fkh_core_firmware_details","fkh_core_operating_system_release_details","fkh_core_revisions","fkh_core_review_tasks"}
    assert required <= tables
    indexes = {r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='index'")}
    assert "idx_fkh_core_entities_type_status" in indexes
    assert "idx_fkh_core_compatibility_device" in indexes
    assert "idx_fkh_core_related_content_locale_visibility_order" in indexes



def test_sqlite_blocks_published_insert_and_entity_type_change_after_details_exist():
    con = build_sqlite()
    must_fail(con, """INSERT INTO fkh_core_entities
      (id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at,published_at)
      VALUES('direct-published','definition','direct-published-record','published','unverified','now','now','now')""")

    insert_entity(con, "typed-definition", "definition", "typed-definition")
    con.execute("INSERT INTO fkh_core_definition_details(entity_id,original_term,domain,long_definition) VALUES('typed-definition','CPU','computing','Definition fixture with enough content for schema validation.')")
    must_fail(con, "UPDATE fkh_core_entities SET entity_type='brand' WHERE id='typed-definition'")

    insert_entity(con, "empty-entity", "definition", "empty-entity")
    con.execute("UPDATE fkh_core_entities SET entity_type='brand' WHERE id='empty-entity'")
    assert con.execute("SELECT entity_type FROM fkh_core_entities WHERE id='empty-entity'").fetchone()[0] == 'brand'

def test_sqlite_accepts_typed_entity_claim_source_translation_and_revisions():
    con = build_sqlite()
    insert_entity(con)
    con.execute("INSERT INTO fkh_core_definition_details(entity_id,original_term,domain,long_definition) VALUES('def:cpu','CPU','computing','Central processing unit definition used in schema tests.')")
    con.execute("INSERT INTO fkh_core_translations(id,entity_id,locale,slug,title,summary,coverage_state,workflow_status,direction,updated_at) VALUES('tr1','def:cpu','ar','cpu-ar','وحدة المعالجة المركزية','تعريف اختباري لوحدة المعالجة المركزية يشرح الغرض الأساسي.','complete','approved','rtl','2026-12-15T00:00:00Z')")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('s1','Official Reference','https://example.com/reference','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_claims(id,entity_id,field_path,value_json,verification_status,recorded_at) VALUES('c1','def:cpu','details.originalTerm','\"CPU\"','unverified','2026-12-15T00:00:00Z')")
    con.execute("INSERT INTO fkh_core_claim_sources(claim_id,source_id,support_type,accessed_at) VALUES('c1','s1','supports','2026-12-15')")
    con.execute("UPDATE fkh_core_claims SET verification_status='confirmed_official' WHERE id='c1'")
    con.execute("INSERT INTO fkh_core_revisions(id,entity_id,revision_number,snapshot_json,created_at) VALUES('rev1','def:cpu',1,'{}','2026-12-15T00:00:00Z')")
    assert con.execute("SELECT COUNT(*) FROM fkh_core_claim_sources").fetchone()[0] == 1


def test_sqlite_rejects_invalid_lifecycle_https_and_orphan_references():
    con = build_sqlite()
    must_fail(con, "INSERT INTO fkh_core_entities(id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at) VALUES('x','definition','bad','visible','unverified','now','now')")
    must_fail(con, "INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at) VALUES('s','Bad','http://bad.test','other','2026-12-15')")
    must_fail(con, "INSERT INTO fkh_core_entity_sources(entity_id,source_id) VALUES('missing','missing')")


def test_sqlite_blocks_unlicensed_public_media_and_wrong_detail_type():
    con = build_sqlite()
    insert_entity(con)
    insert_entity(con,"brand:example","brand","brand-example")
    must_fail(con, "INSERT INTO fkh_core_definition_details(entity_id,original_term,domain,long_definition) VALUES('brand:example','X','x','Long text')")
    must_fail(con, "INSERT INTO fkh_core_media_assets(id,media_kind,subject_match,generated,public_display_allowed,reuse_permission) VALUES('m1','photograph','exact_model',0,1,'unknown')")
    must_fail(con, "INSERT INTO fkh_core_media_assets(id,media_kind,subject_match,generated,public_display_allowed,reuse_permission) VALUES('m2','photograph','exact_model',1,0,'unknown')")
    must_fail(con, "INSERT INTO fkh_core_media_assets(id,media_kind,subject_match,generated,public_display_allowed,reuse_permission,generated_disclosure) VALUES('m3','ai_generated','exact_model',1,0,'unknown','')")


def test_sqlite_prevents_self_relationship_and_invalid_compatibility_enum():
    con = build_sqlite()
    insert_entity(con)
    con.execute("INSERT INTO fkh_core_entities(id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at) VALUES('device:model','device_model','model-x','draft','unverified','now','now')")
    must_fail(con, "INSERT INTO fkh_core_relationships(id,source_entity_id,target_entity_id,relationship_type,created_at) VALUES('r1','def:cpu','def:cpu','related_to','now')")
    must_fail(con, "INSERT INTO fkh_core_compatibility(id,device_model_id,package_id,package_kind,architecture,compatibility_status,created_at) VALUES('c1','device:model','def:cpu','nonsense','x64','yes','now')")


def test_sqlite_requires_source_evidence_before_verified_claims_relationships_and_compatibility():
    con = build_sqlite()
    insert_entity(con)
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('s1','Official','https://example.com','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_claims(id,entity_id,field_path,value_json,verification_status,recorded_at) VALUES('c1','def:cpu','details.originalTerm','\"CPU\"','unverified','2026-12-15T00:00:00Z')")
    must_fail(con, "UPDATE fkh_core_claims SET verification_status='confirmed_official' WHERE id='c1'")
    con.execute("INSERT INTO fkh_core_claim_sources(claim_id,source_id,support_type,accessed_at) VALUES('c1','s1','supports','2026-12-15')")
    con.execute("UPDATE fkh_core_claims SET verification_status='confirmed_official' WHERE id='c1'")

    con.execute("INSERT INTO fkh_core_entities(id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at) VALUES('device:model','device_model','model-x','draft','unverified','now','now')")
    con.execute("INSERT INTO fkh_core_entities(id,entity_type,canonical_slug,lifecycle_status,verification_status,created_at,updated_at) VALUES('driver:pkg','driver_package','driver-pkg','draft','unverified','now','now')")
    con.execute("INSERT INTO fkh_core_relationships(id,source_entity_id,target_entity_id,relationship_type,verification_status,created_at) VALUES('rel1','def:cpu','device:model','related_to','unverified','now')")
    must_fail(con, "UPDATE fkh_core_relationships SET verification_status='independently_supported' WHERE id='rel1'")
    con.execute("INSERT INTO fkh_core_relationship_sources(relationship_id,source_id) VALUES('rel1','s1')")
    con.execute("UPDATE fkh_core_relationships SET verification_status='independently_supported' WHERE id='rel1'")

    con.execute("INSERT INTO fkh_core_compatibility(id,device_model_id,package_id,package_kind,architecture,compatibility_status,created_at) VALUES('compat1','device:model','driver:pkg','driver','x64','unverified','now')")
    must_fail(con, "UPDATE fkh_core_compatibility SET compatibility_status='confirmed_vendor' WHERE id='compat1'")
    con.execute("INSERT INTO fkh_core_compatibility_sources(compatibility_id,source_id) VALUES('compat1','s1')")
    con.execute("UPDATE fkh_core_compatibility SET compatibility_status='confirmed_vendor' WHERE id='compat1'")
    must_fail(con, "INSERT INTO fkh_core_compatibility(id,device_model_id,package_id,package_kind,architecture,compatibility_status,created_at) VALUES('compat2','def:cpu','driver:pkg','driver','x64','unverified','now')")



def test_published_record_cannot_lose_primary_translation_or_last_source_evidence():
    con = build_sqlite()
    insert_entity(con, "published-record", "definition", "published-record")
    con.execute("UPDATE fkh_core_entities SET primary_locale='ar' WHERE id='published-record'")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('pub-source','Official','https://example.com/reference','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('pub-source-2','Second Official','https://example.com/second','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_entity_sources(entity_id,source_id) VALUES('published-record','pub-source')")
    con.execute("INSERT INTO fkh_core_translations(id,entity_id,locale,slug,title,summary,coverage_state,workflow_status,direction,updated_at) VALUES('pub-tr','published-record','ar','published-record-ar','سجل منشور','ملخص اختباري طويل بما يكفي لاجتياز شرط الحد الأدنى.','complete','approved','rtl','now')")
    con.execute("UPDATE fkh_core_entities SET lifecycle_status='published',published_at='now' WHERE id='published-record'")

    must_fail(con, "UPDATE fkh_core_translations SET workflow_status='draft' WHERE id='pub-tr'")
    must_fail(con, "DELETE FROM fkh_core_translations WHERE id='pub-tr'")
    must_fail(con, "DELETE FROM fkh_core_entity_sources WHERE entity_id='published-record' AND source_id='pub-source'")
    must_fail(con, "UPDATE fkh_core_entity_sources SET source_id='pub-source-2' WHERE entity_id='published-record' AND source_id='pub-source'")
    must_fail(con, "UPDATE fkh_core_entities SET primary_locale='en' WHERE id='published-record'")

    con.execute("UPDATE fkh_core_entities SET lifecycle_status='needs_update' WHERE id='published-record'")
    con.execute("UPDATE fkh_core_translations SET workflow_status='draft' WHERE id='pub-tr'")
    con.execute("UPDATE fkh_core_entity_sources SET source_id='pub-source-2' WHERE entity_id='published-record' AND source_id='pub-source'")
    con.execute("DELETE FROM fkh_core_entity_sources WHERE entity_id='published-record' AND source_id='pub-source-2'")
    assert con.execute("SELECT lifecycle_status FROM fkh_core_entities WHERE id='published-record'").fetchone()[0] == 'needs_update'


def test_related_content_can_publish_only_over_verified_relationship():
    con = build_sqlite()
    insert_entity(con, "related-source", "definition", "related-source")
    insert_entity(con, "related-target", "device_model", "related-target")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('rel-source','Official','https://example.com/relationship','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_relationships(id,source_entity_id,target_entity_id,relationship_type,verification_status,created_at) VALUES('rel-verified','related-source','related-target','related_to','unverified','now')")
    must_fail(con, """INSERT INTO fkh_core_related_content
      (id,relationship_id,locale,display_label,display_order,visibility_status,created_at,updated_at)
      VALUES('rc-bad','rel-verified','ar','محتوى مرتبط',0,'published','now','now')""")
    con.execute("INSERT INTO fkh_core_relationship_sources(relationship_id,source_id) VALUES('rel-verified','rel-source')")
    con.execute("UPDATE fkh_core_relationships SET verification_status='independently_supported' WHERE id='rel-verified'")
    con.execute("""INSERT INTO fkh_core_related_content
      (id,relationship_id,locale,display_label,display_order,visibility_status,created_at,updated_at)
      VALUES('rc-good','rel-verified','ar','محتوى مرتبط',0,'published','now','now')""")
    must_fail(con, "UPDATE fkh_core_relationships SET verification_status='needs_review' WHERE id='rel-verified'")
    must_fail(con, "DELETE FROM fkh_core_relationships WHERE id='rel-verified'")
    con.execute("UPDATE fkh_core_related_content SET visibility_status='hidden' WHERE id='rc-good'")
    con.execute("UPDATE fkh_core_relationships SET verification_status='needs_review' WHERE id='rel-verified'")
    assert con.execute("SELECT visibility_status FROM fkh_core_related_content WHERE id='rc-good'").fetchone()[0] == 'hidden'
    con.execute("DELETE FROM fkh_core_relationships WHERE id='rel-verified'")
    assert con.execute("SELECT COUNT(*) FROM fkh_core_related_content WHERE id='rc-good'").fetchone()[0] == 0


def test_publish_requires_supporting_claim_evidence_and_protects_last_supporting_claim_source():
    con = build_sqlite()
    insert_entity(con, "claim-only-record", "definition", "claim-only-record")
    con.execute("UPDATE fkh_core_entities SET primary_locale='ar' WHERE id='claim-only-record'")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('claim-source','Official','https://example.com/claim','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_claims(id,entity_id,field_path,value_json,verification_status,recorded_at) VALUES(?,?,?,?,?,?)", ("claim-only", "claim-only-record", "details.originalTerm", json.dumps("Term"), "unverified", "now"))
    con.execute("INSERT INTO fkh_core_claim_sources(claim_id,source_id,support_type,accessed_at) VALUES('claim-only','claim-source','contradicts','2026-12-15')")
    con.execute("INSERT INTO fkh_core_translations(id,entity_id,locale,slug,title,summary,coverage_state,workflow_status,direction,updated_at) VALUES('claim-only-tr','claim-only-record','ar','claim-only-record-ar','سجل الدليل','ملخص اختباري طويل بما يكفي لاجتياز شرط الحد الأدنى.','complete','approved','rtl','now')")
    must_fail(con, "UPDATE fkh_core_entities SET lifecycle_status='published',published_at='now' WHERE id='claim-only-record'")
    con.execute("UPDATE fkh_core_claim_sources SET support_type='supports' WHERE claim_id='claim-only' AND source_id='claim-source'")
    con.execute("UPDATE fkh_core_entities SET lifecycle_status='published',published_at='now' WHERE id='claim-only-record'")
    must_fail(con, "DELETE FROM fkh_core_claim_sources WHERE claim_id='claim-only' AND source_id='claim-source' AND support_type='supports'")
    must_fail(con, "UPDATE fkh_core_claim_sources SET support_type='contradicts' WHERE claim_id='claim-only' AND source_id='claim-source' AND support_type='supports'")

def test_publish_requires_complete_approved_translation_and_linked_source():
    con = build_sqlite()
    insert_entity(con)
    con.execute("UPDATE fkh_core_entities SET primary_locale='ar' WHERE id='def:cpu'")
    con.execute("INSERT INTO fkh_core_sources(id,source_name,source_url,source_type,accessed_at,reuse_permission) VALUES('s1','Official','https://example.com','official_primary','2026-12-15','not_applicable')")
    con.execute("INSERT INTO fkh_core_entity_sources(entity_id,source_id) VALUES('def:cpu','s1')")
    must_fail(con, "UPDATE fkh_core_entities SET lifecycle_status='published',published_at='2026-12-15T00:00:00Z' WHERE id='def:cpu'")
    con.execute("INSERT INTO fkh_core_translations(id,entity_id,locale,slug,title,summary,coverage_state,workflow_status,direction,updated_at) VALUES('tr1','def:cpu','ar','cpu-ar','وحدة المعالجة المركزية','تعريف اختباري لوحدة المعالجة المركزية يشرح الغرض الأساسي.','complete','approved','rtl','2026-12-15T00:00:00Z')")
    con.execute("UPDATE fkh_core_entities SET lifecycle_status='published',published_at='2026-12-15T00:00:00Z' WHERE id='def:cpu'")
    assert con.execute("SELECT lifecycle_status FROM fkh_core_entities WHERE id='def:cpu'").fetchone()[0] == 'published'
