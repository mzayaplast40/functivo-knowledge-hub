-- Functivo Knowledge Hub — Phase 01 canonical knowledge core (SQLite reference only)
-- DESIGN / VALIDATION ONLY. This is NOT a production migration and MUST NOT be
-- applied to Supabase or another live database without a separately approved plan.
-- It is additive and namespaced (fkh_core_*); existing schemas and app datasets stay untouched.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS fkh_core_entities (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL CHECK (entity_type IN (
    'definition','company','brand','organization','device','product','device_model',
    'driver_package','firmware','software','software_release','operating_system',
    'operating_system_release','os_update','standard','article','country','location',
    'person','team','competition'
  )),
  canonical_slug TEXT NOT NULL UNIQUE CHECK (length(trim(canonical_slug)) BETWEEN 2 AND 160),
  category_key TEXT,
  lifecycle_status TEXT NOT NULL DEFAULT 'draft' CHECK (lifecycle_status IN ('draft','in_review','approved','published','needs_update','archived','rejected')),
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('confirmed_official','independently_supported','needs_review','historical','unverified')),
  primary_locale TEXT NOT NULL DEFAULT 'en' CHECK (primary_locale GLOB '[a-z][a-z]' OR primary_locale GLOB '[a-z][a-z]-[A-Z][A-Z]'),
  revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  verified_at TEXT,
  published_at TEXT,
  legacy_source TEXT,
  legacy_id TEXT,
  CHECK ((lifecycle_status = 'published' AND published_at IS NOT NULL) OR lifecycle_status <> 'published'),
  UNIQUE(legacy_source, legacy_id)
);

CREATE TABLE IF NOT EXISTS fkh_core_translations (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  locale TEXT NOT NULL CHECK (locale GLOB '[a-z][a-z]' OR locale GLOB '[a-z][a-z]-[A-Z][A-Z]'),
  slug TEXT NOT NULL CHECK (length(trim(slug)) BETWEEN 2 AND 160),
  title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 2 AND 180),
  summary TEXT NOT NULL CHECK (length(trim(summary)) BETWEEN 10 AND 700),
  body TEXT NOT NULL DEFAULT '',
  coverage_state TEXT NOT NULL CHECK (coverage_state IN ('complete','partial','unavailable')),
  workflow_status TEXT NOT NULL DEFAULT 'draft' CHECK (workflow_status IN ('draft','machine_draft','in_review','approved','rejected')),
  direction TEXT NOT NULL CHECK (direction IN ('ltr','rtl')),
  reviewer_role TEXT,
  reviewed_at TEXT,
  updated_at TEXT NOT NULL,
  UNIQUE(entity_id, locale),
  UNIQUE(locale, slug)
);

CREATE TABLE IF NOT EXISTS fkh_core_sources (
  id TEXT PRIMARY KEY,
  source_name TEXT NOT NULL CHECK (length(trim(source_name)) BETWEEN 2 AND 220),
  source_url TEXT NOT NULL CHECK (source_url GLOB 'https://*' AND instr(source_url,' ') = 0),
  source_type TEXT NOT NULL CHECK (source_type IN ('official_primary','official_support','government','standards_body','academic','independent_reliable','publisher','user_supplied','other')),
  publisher TEXT,
  published_at TEXT,
  source_updated_at TEXT,
  verified_at TEXT,
  accessed_at TEXT NOT NULL,
  license_text TEXT,
  reuse_permission TEXT NOT NULL DEFAULT 'unknown' CHECK (reuse_permission IN ('cc0','public_domain','explicit_permission','licensed','editorial_reference_only','unknown','not_applicable')),
  reuse_evidence_url TEXT CHECK (reuse_evidence_url IS NULL OR (reuse_evidence_url GLOB 'https://*' AND instr(reuse_evidence_url,' ') = 0)),
  availability_status TEXT NOT NULL DEFAULT 'not_checked' CHECK (availability_status IN ('reachable','not_checked','inaccessible','broken','retired','needs_recheck')),
  editor_notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fkh_core_entity_sources (
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES fkh_core_sources(id) ON DELETE RESTRICT,
  usage_note TEXT NOT NULL DEFAULT '',
  PRIMARY KEY(entity_id, source_id)
);

CREATE TABLE IF NOT EXISTS fkh_core_claims (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  field_path TEXT NOT NULL CHECK (length(trim(field_path)) > 0),
  value_json TEXT NOT NULL CHECK (json_valid(value_json)),
  verification_status TEXT NOT NULL CHECK (verification_status IN ('confirmed_official','independently_supported','needs_review','historical','unverified')),
  temporal_meaning TEXT NOT NULL DEFAULT 'other' CHECK (temporal_meaning IN ('announced','launched','published','released','updated','support_ends','effective_from','effective_to','verified','other')),
  valid_from TEXT,
  valid_to TEXT,
  recorded_at TEXT NOT NULL,
  CHECK (valid_from IS NULL OR valid_to IS NULL OR valid_from <= valid_to)
);

CREATE TABLE IF NOT EXISTS fkh_core_claim_sources (
  claim_id TEXT NOT NULL REFERENCES fkh_core_claims(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES fkh_core_sources(id) ON DELETE RESTRICT,
  support_type TEXT NOT NULL CHECK (support_type IN ('supports','contradicts','context_only')),
  accessed_at TEXT NOT NULL,
  note TEXT,
  PRIMARY KEY(claim_id, source_id, support_type)
);

CREATE TABLE IF NOT EXISTS fkh_core_media_assets (
  id TEXT PRIMARY KEY,
  media_kind TEXT NOT NULL CHECK (media_kind IN ('photograph','logo','illustration','diagram','screenshot','ai_generated','other')),
  asset_path TEXT,
  original_url TEXT CHECK (original_url IS NULL OR (original_url GLOB 'https://*' AND instr(original_url,' ') = 0)),
  source_id TEXT REFERENCES fkh_core_sources(id) ON DELETE RESTRICT,
  subject_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  subject_match TEXT NOT NULL CHECK (subject_match IN ('exact_model','exact_product','family_context','general_context','illustrative','not_applicable')),
  generated INTEGER NOT NULL DEFAULT 0 CHECK (generated IN (0,1)),
  public_display_allowed INTEGER NOT NULL DEFAULT 0 CHECK (public_display_allowed IN (0,1)),
  reuse_permission TEXT NOT NULL DEFAULT 'unknown' CHECK (reuse_permission IN ('cc0','public_domain','explicit_permission','owned','licensed','editorial_reference_only','unknown','no_reuse')),
  license_name TEXT,
  generated_disclosure TEXT,
  license_evidence_url TEXT CHECK (license_evidence_url IS NULL OR (license_evidence_url GLOB 'https://*' AND instr(license_evidence_url,' ') = 0)),
  attribution TEXT,
  width INTEGER CHECK (width IS NULL OR width > 0),
  height INTEGER CHECK (height IS NULL OR height > 0),
  mime_type TEXT,
  sha256 TEXT CHECK (sha256 IS NULL OR (length(sha256)=64 AND sha256 NOT GLOB '*[^a-f0-9]*')),
  verified_at TEXT,
  CHECK (public_display_allowed = 0 OR (reuse_permission IN ('cc0','public_domain','explicit_permission','owned','licensed') AND (license_evidence_url IS NOT NULL OR (reuse_permission='owned' AND source_id IS NOT NULL)))),
  CHECK (generated = 0 OR (media_kind = 'ai_generated' AND length(trim(coalesce(generated_disclosure,''))) >= 3))
);

CREATE TABLE IF NOT EXISTS fkh_core_entity_media (
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  media_id TEXT NOT NULL REFERENCES fkh_core_media_assets(id) ON DELETE RESTRICT,
  display_role TEXT NOT NULL DEFAULT 'illustration' CHECK (display_role IN ('cover','gallery','illustration','logo','diagram')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(entity_id, media_id)
);

CREATE TABLE IF NOT EXISTS fkh_core_relationships (
  id TEXT PRIMARY KEY,
  source_entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  target_entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN ('synonym_of','part_of','depends_on','alternative_to','compatible_with','manufactured_by','owned_by','parent_of','subsidiary_of','successor_to','supported_on','related_to','member_of','published_by','located_in','participates_in','other')),
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('confirmed_official','independently_supported','needs_review','historical','unverified')),
  note TEXT,
  created_at TEXT NOT NULL,
  CHECK (source_entity_id <> target_entity_id),
  UNIQUE(source_entity_id, target_entity_id, relationship_type)
);

CREATE TABLE IF NOT EXISTS fkh_core_relationship_sources (
  relationship_id TEXT NOT NULL REFERENCES fkh_core_relationships(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES fkh_core_sources(id) ON DELETE RESTRICT,
  PRIMARY KEY(relationship_id, source_id)
);

CREATE TABLE IF NOT EXISTS fkh_core_related_content (
  id TEXT PRIMARY KEY,
  relationship_id TEXT NOT NULL REFERENCES fkh_core_relationships(id) ON DELETE CASCADE,
  locale TEXT NOT NULL CHECK (locale GLOB '[a-z][a-z]' OR locale GLOB '[a-z][a-z]-[A-Z][A-Z]'),
  display_label TEXT CHECK (display_label IS NULL OR length(trim(display_label)) BETWEEN 2 AND 180),
  display_note TEXT CHECK (display_note IS NULL OR length(trim(display_note)) BETWEEN 1 AND 700),
  display_order INTEGER NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  visibility_status TEXT NOT NULL DEFAULT 'draft' CHECK (visibility_status IN ('draft','published','hidden')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(relationship_id, locale)
);

CREATE TABLE IF NOT EXISTS fkh_core_compatibility (
  id TEXT PRIMARY KEY,
  device_model_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  package_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  package_kind TEXT NOT NULL CHECK (package_kind IN ('driver','firmware','utility')),
  operating_system_release_id TEXT REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  architecture TEXT NOT NULL,
  compatibility_status TEXT NOT NULL CHECK (compatibility_status IN ('confirmed_vendor','conditional','unsupported','unverified')),
  conditions_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(conditions_json) AND json_type(conditions_json)='array'),
  verified_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS fkh_core_compatibility_sources (
  compatibility_id TEXT NOT NULL REFERENCES fkh_core_compatibility(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES fkh_core_sources(id) ON DELETE RESTRICT,
  PRIMARY KEY(compatibility_id, source_id)
);

-- Evidence must exist before a claim or edge is promoted to a verified state.
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_claim_confirmed_insert BEFORE INSERT ON fkh_core_claims
WHEN NEW.verification_status IN ('confirmed_official','independently_supported')
BEGIN SELECT RAISE(ABORT, 'verified_claim_requires_source_evidence'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_claim_confirmed_update BEFORE UPDATE OF verification_status ON fkh_core_claims
WHEN NEW.verification_status IN ('confirmed_official','independently_supported')
 AND NOT EXISTS (SELECT 1 FROM fkh_core_claim_sources WHERE claim_id=NEW.id AND support_type='supports')
BEGIN SELECT RAISE(ABORT, 'verified_claim_requires_source_evidence'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_relationship_verified_insert BEFORE INSERT ON fkh_core_relationships
WHEN NEW.verification_status IN ('confirmed_official','independently_supported')
BEGIN SELECT RAISE(ABORT, 'verified_relationship_requires_source_evidence'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_relationship_verified_update BEFORE UPDATE OF verification_status ON fkh_core_relationships
WHEN NEW.verification_status IN ('confirmed_official','independently_supported')
 AND NOT EXISTS (SELECT 1 FROM fkh_core_relationship_sources WHERE relationship_id=NEW.id)
BEGIN SELECT RAISE(ABORT, 'verified_relationship_requires_source_evidence'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_compatibility_types BEFORE INSERT ON fkh_core_compatibility
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.device_model_id) <> 'device_model'
 OR (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.package_id) <> CASE WHEN NEW.package_kind='firmware' THEN 'firmware' ELSE 'driver_package' END
 OR (NEW.operating_system_release_id IS NOT NULL AND (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.operating_system_release_id) <> 'operating_system_release')
BEGIN SELECT RAISE(ABORT, 'compatibility_entity_type_mismatch'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_compatibility_verified_insert BEFORE INSERT ON fkh_core_compatibility
WHEN NEW.compatibility_status IN ('confirmed_vendor','conditional','unsupported')
BEGIN SELECT RAISE(ABORT, 'verified_compatibility_requires_source_evidence'); END;
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_compatibility_verified_update BEFORE UPDATE OF compatibility_status ON fkh_core_compatibility
WHEN NEW.compatibility_status IN ('confirmed_vendor','conditional','unsupported')
 AND NOT EXISTS (SELECT 1 FROM fkh_core_compatibility_sources WHERE compatibility_id=NEW.id)
BEGIN SELECT RAISE(ABORT, 'verified_compatibility_requires_source_evidence'); END;

-- Type-specific extension tables. The parent entity remains the identity anchor.
CREATE TABLE IF NOT EXISTS fkh_core_definition_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  original_term TEXT NOT NULL,
  domain TEXT NOT NULL,
  context TEXT,
  abbreviations_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(abbreviations_json)),
  synonyms_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(synonyms_json)),
  long_definition TEXT NOT NULL,
  formula TEXT,
  unit TEXT,
  jurisdiction TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_company_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  legal_name TEXT NOT NULL,
  trade_name TEXT,
  country_code TEXT CHECK (country_code IS NULL OR country_code GLOB '[A-Z][A-Z]'),
  headquarters TEXT,
  official_website TEXT CHECK (official_website IS NULL OR official_website GLOB 'https://*'),
  parent_company_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  date_milestones_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(date_milestones_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_brand_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  official_name TEXT NOT NULL,
  owner_company_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  origin_country_code TEXT CHECK (origin_country_code IS NULL OR origin_country_code GLOB '[A-Z][A-Z]'),
  official_website TEXT CHECK (official_website IS NULL OR official_website GLOB 'https://*'),
  brand_scope TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_organization_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  official_name TEXT NOT NULL,
  organization_type TEXT NOT NULL,
  country_code TEXT,
  parent_organization_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS fkh_core_device_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  device_category TEXT NOT NULL,
  manufacturer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  product_family TEXT,
  region TEXT,
  announced_on TEXT,
  released_on TEXT,
  discontinued_on TEXT,
  specifications_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(specifications_json)),
  official_support_url TEXT CHECK (official_support_url IS NULL OR official_support_url GLOB 'https://*')
);
CREATE TABLE IF NOT EXISTS fkh_core_product_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  product_category TEXT NOT NULL,
  manufacturer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  brand_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  product_family_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  mpn TEXT, sku TEXT, region TEXT,
  specifications_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(specifications_json)),
  official_product_url TEXT CHECK (official_product_url IS NULL OR official_product_url GLOB 'https://*')
);
CREATE TABLE IF NOT EXISTS fkh_core_device_model_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  model_name TEXT NOT NULL,
  model_number TEXT, mpn TEXT, sku TEXT,
  device_category TEXT NOT NULL,
  manufacturer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  parent_device_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  region_variant TEXT,
  specifications_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(specifications_json)),
  official_support_url TEXT CHECK (official_support_url IS NULL OR official_support_url GLOB 'https://*')
);
CREATE TABLE IF NOT EXISTS fkh_core_driver_package_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  package_name TEXT NOT NULL,
  manufacturer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  version TEXT, release_date TEXT, file_name TEXT, size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes >= 0),
  publisher TEXT,
  signature_status TEXT NOT NULL DEFAULT 'not_stated' CHECK (signature_status IN ('signed','unsigned','not_stated','not_checked')),
  whql_status TEXT NOT NULL DEFAULT 'not_stated' CHECK (whql_status IN ('certified','not_certified','not_stated','not_applicable')),
  package_kind TEXT NOT NULL CHECK (package_kind IN ('driver','combo_package','generic_driver','utility')),
  official_support_url TEXT NOT NULL CHECK (official_support_url GLOB 'https://*')
);
CREATE TABLE IF NOT EXISTS fkh_core_firmware_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  firmware_kind TEXT NOT NULL CHECK (firmware_kind IN ('firmware','bios','uefi','embedded_controller','other')),
  manufacturer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  version TEXT, release_date TEXT, file_name TEXT, size_bytes INTEGER CHECK (size_bytes IS NULL OR size_bytes >= 0),
  official_support_url TEXT NOT NULL CHECK (official_support_url GLOB 'https://*'),
  vendor_warnings_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(vendor_warnings_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_software_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  software_category TEXT NOT NULL,
  developer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  official_website TEXT NOT NULL CHECK (official_website GLOB 'https://*'),
  license_type TEXT,
  platforms_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(platforms_json)),
  architectures_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(architectures_json)),
  languages_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(languages_json)),
  minimum_requirements_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(minimum_requirements_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_software_release_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  software_entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  version TEXT NOT NULL,
  release_channel TEXT NOT NULL CHECK (release_channel IN ('stable','beta','alpha','esr','lts','preview','nightly','other')),
  released_on TEXT, support_ends_on TEXT,
  release_notes_url TEXT CHECK (release_notes_url IS NULL OR release_notes_url GLOB 'https://*'),
  platforms_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(platforms_json)),
  architectures_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(architectures_json)),
  known_issues_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(known_issues_json)),
  security_advisory_ids_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(security_advisory_ids_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_operating_system_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  family TEXT NOT NULL,
  vendor_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  kernel_family TEXT,
  official_website TEXT CHECK (official_website IS NULL OR official_website GLOB 'https://*'),
  architectures_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(architectures_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_operating_system_release_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  operating_system_entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  version TEXT NOT NULL, build TEXT, edition TEXT, channel TEXT,
  architecture_json TEXT NOT NULL CHECK (json_valid(architecture_json) AND json_type(architecture_json)='array'),
  announced_on TEXT, released_on TEXT, support_ends_on TEXT,
  hardware_requirements_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(hardware_requirements_json)),
  known_issues_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(known_issues_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_os_update_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  operating_system_release_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE RESTRICT,
  update_id TEXT NOT NULL,
  published_on TEXT,
  classification TEXT NOT NULL CHECK (classification IN ('security','non_security','feature','servicing_stack','driver','other')),
  withdrawn INTEGER NOT NULL DEFAULT 0 CHECK (withdrawn IN (0,1)),
  supersedes_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(supersedes_json)),
  known_issues_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(known_issues_json)),
  affected_builds_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(affected_builds_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_standard_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  standard_kind TEXT NOT NULL CHECK (standard_kind IN ('standard','protocol','specification','technical_norm')),
  publisher_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  standard_number TEXT, version TEXT, published_on TEXT, withdrawn_on TEXT,
  scope TEXT NOT NULL,
  official_url TEXT CHECK (official_url IS NULL OR official_url GLOB 'https://*')
);
CREATE TABLE IF NOT EXISTS fkh_core_article_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  article_kind TEXT NOT NULL CHECK (article_kind IN ('article','guide','tutorial','comparison','reference')),
  topic_domain TEXT NOT NULL,
  author_names_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(author_names_json)),
  reviewer_role TEXT,
  reading_time_minutes INTEGER CHECK (reading_time_minutes IS NULL OR reading_time_minutes > 0),
  last_reviewed_on TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_country_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  iso2 TEXT NOT NULL UNIQUE CHECK (iso2 GLOB '[A-Z][A-Z]'),
  iso3 TEXT UNIQUE CHECK (iso3 IS NULL OR iso3 GLOB '[A-Z][A-Z][A-Z]'),
  official_name TEXT NOT NULL,
  capital_location_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  region TEXT, data_as_of TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_location_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  location_kind TEXT NOT NULL,
  country_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  parent_location_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  latitude REAL CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90),
  longitude REAL CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180),
  geographic_id TEXT, data_as_of TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_person_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  official_name TEXT NOT NULL,
  public_role TEXT,
  birth_date TEXT, death_date TEXT,
  alternate_names_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(alternate_names_json))
);
CREATE TABLE IF NOT EXISTS fkh_core_team_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  official_name TEXT NOT NULL,
  sport TEXT NOT NULL,
  country_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  founded_on TEXT
);
CREATE TABLE IF NOT EXISTS fkh_core_competition_details (
  entity_id TEXT PRIMARY KEY REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  official_name TEXT NOT NULL,
  sport TEXT NOT NULL,
  organizer_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL,
  season TEXT, start_on TEXT, end_on TEXT,
  rules_version TEXT,
  location_entity_id TEXT REFERENCES fkh_core_entities(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS fkh_core_revisions (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  revision_number INTEGER NOT NULL CHECK (revision_number >= 1),
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json) AND json_type(snapshot_json)='object'),
  change_note TEXT,
  changed_by TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(entity_id, revision_number)
);
CREATE TABLE IF NOT EXISTS fkh_core_review_tasks (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL REFERENCES fkh_core_entities(id) ON DELETE CASCADE,
  submitted_by TEXT,
  assigned_to TEXT,
  decision TEXT NOT NULL CHECK (decision IN ('pending','approved','changes_requested','rejected','cancelled')),
  decision_note TEXT,
  created_at TEXT NOT NULL,
  resolved_at TEXT
);

-- Type guards prevent a detail row being attached to a different entity kind.

CREATE TRIGGER IF NOT EXISTS trg_definition_details_type_guard BEFORE INSERT ON fkh_core_definition_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'definition'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_company_details_type_guard BEFORE INSERT ON fkh_core_company_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'company'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_brand_details_type_guard BEFORE INSERT ON fkh_core_brand_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'brand'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_organization_details_type_guard BEFORE INSERT ON fkh_core_organization_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'organization'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_device_details_type_guard BEFORE INSERT ON fkh_core_device_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'device'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_product_details_type_guard BEFORE INSERT ON fkh_core_product_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'product'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_device_model_details_type_guard BEFORE INSERT ON fkh_core_device_model_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'device_model'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_driver_package_details_type_guard BEFORE INSERT ON fkh_core_driver_package_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'driver_package'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_firmware_details_type_guard BEFORE INSERT ON fkh_core_firmware_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'firmware'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_software_details_type_guard BEFORE INSERT ON fkh_core_software_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'software'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_software_release_details_type_guard BEFORE INSERT ON fkh_core_software_release_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'software_release'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_operating_system_details_type_guard BEFORE INSERT ON fkh_core_operating_system_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'operating_system'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_operating_system_release_details_type_guard BEFORE INSERT ON fkh_core_operating_system_release_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'operating_system_release'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_os_update_details_type_guard BEFORE INSERT ON fkh_core_os_update_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'os_update'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_standard_details_type_guard BEFORE INSERT ON fkh_core_standard_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'standard'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_article_details_type_guard BEFORE INSERT ON fkh_core_article_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'article'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_country_details_type_guard BEFORE INSERT ON fkh_core_country_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'country'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_location_details_type_guard BEFORE INSERT ON fkh_core_location_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'location'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_person_details_type_guard BEFORE INSERT ON fkh_core_person_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'person'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_team_details_type_guard BEFORE INSERT ON fkh_core_team_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'team'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_competition_details_type_guard BEFORE INSERT ON fkh_core_competition_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'competition'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_definition_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_definition_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'definition'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_company_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_company_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'company'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_brand_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_brand_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'brand'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_organization_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_organization_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'organization'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_device_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_device_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'device'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_product_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_product_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'product'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_device_model_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_device_model_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'device_model'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_driver_package_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_driver_package_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'driver_package'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_firmware_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_firmware_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'firmware'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_software_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_software_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'software'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_software_release_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_software_release_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'software_release'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_operating_system_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_operating_system_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'operating_system'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_operating_system_release_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_operating_system_release_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'operating_system_release'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_os_update_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_os_update_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'os_update'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_standard_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_standard_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'standard'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_article_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_article_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'article'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_country_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_country_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'country'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_location_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_location_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'location'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_person_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_person_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'person'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_team_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_team_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'team'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_competition_details_type_guard_update BEFORE UPDATE OF entity_id ON fkh_core_competition_details
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.entity_id) <> 'competition'
BEGIN SELECT RAISE(ABORT, 'detail_entity_type_mismatch'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_compatibility_types_update
BEFORE UPDATE OF device_model_id,package_id,package_kind,operating_system_release_id ON fkh_core_compatibility
WHEN (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.device_model_id) <> 'device_model'
 OR (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.package_id) <> CASE WHEN NEW.package_kind='firmware' THEN 'firmware' ELSE 'driver_package' END
 OR (NEW.operating_system_release_id IS NOT NULL AND (SELECT entity_type FROM fkh_core_entities WHERE id=NEW.operating_system_release_id) <> 'operating_system_release')
BEGIN SELECT RAISE(ABORT, 'compatibility_entity_type_mismatch'); END;

-- Phase 01 hardening amendment: close direct-insert and stale-publication gaps.
-- New records must start as drafts so translation/source rows can be added before publication.
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_no_published_insert
BEFORE INSERT ON fkh_core_entities
WHEN NEW.lifecycle_status = 'published'
BEGIN SELECT RAISE(ABORT, 'create_as_draft_then_publish'); END;

-- Changing entity_type after specialized details exist would orphan the type contract.
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_entity_type_immutable_with_details
BEFORE UPDATE OF entity_type ON fkh_core_entities
WHEN NEW.entity_type <> OLD.entity_type AND (
  EXISTS (SELECT 1 FROM fkh_core_definition_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_company_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_brand_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_organization_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_device_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_product_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_device_model_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_driver_package_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_firmware_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_software_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_software_release_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_operating_system_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_operating_system_release_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_os_update_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_standard_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_article_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_country_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_location_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_person_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_team_details WHERE entity_id=OLD.id) OR
  EXISTS (SELECT 1 FROM fkh_core_competition_details WHERE entity_id=OLD.id)
)
BEGIN SELECT RAISE(ABORT, 'entity_type_change_requires_detail_migration'); END;

-- A published record must keep its primary approved translation and at least one evidence source.
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_primary_locale_guard
BEFORE UPDATE OF primary_locale ON fkh_core_entities
WHEN OLD.lifecycle_status = 'published' AND NEW.primary_locale <> OLD.primary_locale
 AND NOT EXISTS (
   SELECT 1 FROM fkh_core_translations t
   WHERE t.entity_id=OLD.id AND t.locale=NEW.primary_locale
     AND t.coverage_state='complete' AND t.workflow_status='approved'
 )
BEGIN SELECT RAISE(ABORT, 'published_primary_locale_requires_approved_translation'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_translation_update_guard
BEFORE UPDATE OF entity_id,locale,coverage_state,workflow_status ON fkh_core_translations
WHEN EXISTS (
  SELECT 1 FROM fkh_core_entities e
  WHERE e.id=OLD.entity_id AND e.lifecycle_status='published'
    AND OLD.locale=e.primary_locale
) AND NOT (
  NEW.entity_id=OLD.entity_id AND NEW.locale=OLD.locale
  AND NEW.coverage_state='complete' AND NEW.workflow_status='approved'
)
BEGIN SELECT RAISE(ABORT, 'published_primary_translation_must_remain_approved_complete'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_translation_delete_guard
BEFORE DELETE ON fkh_core_translations
WHEN EXISTS (
  SELECT 1 FROM fkh_core_entities e
  WHERE e.id=OLD.entity_id AND e.lifecycle_status='published'
    AND OLD.locale=e.primary_locale
)
BEGIN SELECT RAISE(ABORT, 'published_primary_translation_cannot_be_deleted'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_entity_source_delete_guard
BEFORE DELETE ON fkh_core_entity_sources
WHEN EXISTS (
  SELECT 1 FROM fkh_core_entities e
  WHERE e.id=OLD.entity_id AND e.lifecycle_status='published'
) AND NOT EXISTS (
  SELECT 1 FROM fkh_core_entity_sources es
  WHERE es.entity_id=OLD.entity_id AND es.source_id<>OLD.source_id
  UNION ALL
  SELECT 1 FROM fkh_core_claims c
  JOIN fkh_core_claim_sources cs ON cs.claim_id=c.id
  WHERE c.entity_id=OLD.entity_id AND cs.support_type='supports'
)
BEGIN SELECT RAISE(ABORT, 'published_record_requires_at_least_one_supporting_source'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_entity_source_update_guard
BEFORE UPDATE OF entity_id,source_id ON fkh_core_entity_sources
WHEN (NEW.entity_id<>OLD.entity_id OR NEW.source_id<>OLD.source_id)
 AND EXISTS (
   SELECT 1 FROM fkh_core_entities e
   WHERE e.id=OLD.entity_id AND e.lifecycle_status='published'
 ) AND NOT EXISTS (
   SELECT 1 FROM fkh_core_entity_sources es
   WHERE es.entity_id=OLD.entity_id
     AND NOT (es.entity_id=OLD.entity_id AND es.source_id=OLD.source_id)
   UNION ALL
   SELECT 1 FROM fkh_core_claims c
   JOIN fkh_core_claim_sources cs ON cs.claim_id=c.id
   WHERE c.entity_id=OLD.entity_id AND cs.support_type='supports'
 )
BEGIN SELECT RAISE(ABORT, 'published_record_requires_at_least_one_supporting_source'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_claim_source_delete_guard
BEFORE DELETE ON fkh_core_claim_sources
WHEN OLD.support_type='supports' AND EXISTS (
  SELECT 1 FROM fkh_core_claims c
  JOIN fkh_core_entities e ON e.id=c.entity_id
  WHERE c.id=OLD.claim_id AND e.lifecycle_status='published'
) AND NOT EXISTS (
  SELECT 1 FROM fkh_core_entity_sources es
  JOIN fkh_core_claims c ON c.entity_id=es.entity_id
  WHERE c.id=OLD.claim_id
  UNION ALL
  SELECT 1 FROM fkh_core_claim_sources cs
  JOIN fkh_core_claims c ON c.id=cs.claim_id
  WHERE c.id=OLD.claim_id AND NOT (cs.claim_id=OLD.claim_id AND cs.source_id=OLD.source_id AND cs.support_type=OLD.support_type)
    AND cs.support_type='supports'
)
BEGIN SELECT RAISE(ABORT, 'published_record_requires_at_least_one_supporting_source'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_published_claim_source_update_guard
BEFORE UPDATE OF claim_id,source_id,support_type ON fkh_core_claim_sources
WHEN OLD.support_type='supports' AND (
  NEW.claim_id<>OLD.claim_id OR NEW.source_id<>OLD.source_id OR NEW.support_type<>'supports'
) AND EXISTS (
  SELECT 1 FROM fkh_core_claims c
  JOIN fkh_core_entities e ON e.id=c.entity_id
  WHERE c.id=OLD.claim_id AND e.lifecycle_status='published'
) AND NOT EXISTS (
  SELECT 1 FROM fkh_core_entity_sources es
  JOIN fkh_core_claims c ON c.entity_id=es.entity_id
  WHERE c.id=OLD.claim_id
  UNION ALL
  SELECT 1 FROM fkh_core_claim_sources cs
  JOIN fkh_core_claims c ON c.id=cs.claim_id
  WHERE c.id=OLD.claim_id AND NOT (cs.claim_id=OLD.claim_id AND cs.source_id=OLD.source_id AND cs.support_type=OLD.support_type)
    AND cs.support_type='supports'
)
BEGIN SELECT RAISE(ABORT, 'published_record_requires_at_least_one_supporting_source'); END;

-- RelatedContent is a localized presentation overlay on a typed, evidence-backed relationship.
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_related_content_publish_insert
BEFORE INSERT ON fkh_core_related_content
WHEN NEW.visibility_status='published' AND NOT EXISTS (
  SELECT 1 FROM fkh_core_relationships r
  WHERE r.id=NEW.relationship_id
    AND r.verification_status IN ('confirmed_official','independently_supported')
)
BEGIN SELECT RAISE(ABORT, 'related_content_requires_verified_relationship'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_related_content_publish_update
BEFORE UPDATE OF relationship_id,visibility_status ON fkh_core_related_content
WHEN NEW.visibility_status='published' AND NOT EXISTS (
  SELECT 1 FROM fkh_core_relationships r
  WHERE r.id=NEW.relationship_id
    AND r.verification_status IN ('confirmed_official','independently_supported')
)
BEGIN SELECT RAISE(ABORT, 'related_content_requires_verified_relationship'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_related_content_relationship_guard
BEFORE UPDATE OF verification_status ON fkh_core_relationships
WHEN NEW.verification_status NOT IN ('confirmed_official','independently_supported')
 AND EXISTS (
   SELECT 1 FROM fkh_core_related_content rc
   WHERE rc.relationship_id=OLD.id AND rc.visibility_status='published'
 )
BEGIN SELECT RAISE(ABORT, 'published_related_content_requires_verified_relationship'); END;

CREATE TRIGGER IF NOT EXISTS trg_fkh_core_related_content_relationship_delete_guard
BEFORE DELETE ON fkh_core_relationships
WHEN EXISTS (
  SELECT 1 FROM fkh_core_related_content rc
  WHERE rc.relationship_id=OLD.id AND rc.visibility_status='published'
)
BEGIN SELECT RAISE(ABORT, 'hide_related_content_before_deleting_relationship'); END;

-- A record cannot be published until it has at least one complete, approved
-- translation and at least one linked source (record-level or claim-level).
CREATE TRIGGER IF NOT EXISTS trg_fkh_core_publish_gate BEFORE UPDATE OF lifecycle_status ON fkh_core_entities
WHEN NEW.lifecycle_status = 'published' AND (
  NOT EXISTS (SELECT 1 FROM fkh_core_translations t WHERE t.entity_id=NEW.id AND t.locale=NEW.primary_locale AND t.coverage_state='complete' AND t.workflow_status='approved')
  OR NOT EXISTS (
    SELECT 1 FROM fkh_core_entity_sources es WHERE es.entity_id=NEW.id
    UNION ALL
    SELECT 1 FROM fkh_core_claims c JOIN fkh_core_claim_sources cs ON cs.claim_id=c.id WHERE c.entity_id=NEW.id AND cs.support_type='supports'
  )
)
BEGIN SELECT RAISE(ABORT, 'publish_requires_approved_translation_and_source'); END;

CREATE INDEX IF NOT EXISTS idx_fkh_core_entities_type_status ON fkh_core_entities(entity_type,lifecycle_status);
CREATE INDEX IF NOT EXISTS idx_fkh_core_entities_verification ON fkh_core_entities(verification_status,verified_at);
CREATE INDEX IF NOT EXISTS idx_fkh_core_entities_updated ON fkh_core_entities(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_fkh_core_translations_locale_title ON fkh_core_translations(locale,title);
CREATE INDEX IF NOT EXISTS idx_fkh_core_claims_entity_field ON fkh_core_claims(entity_id,field_path);
CREATE INDEX IF NOT EXISTS idx_fkh_core_claims_temporal ON fkh_core_claims(temporal_meaning,valid_from,valid_to);
CREATE INDEX IF NOT EXISTS idx_fkh_core_sources_status ON fkh_core_sources(availability_status,verified_at);
CREATE INDEX IF NOT EXISTS idx_fkh_core_media_subject ON fkh_core_media_assets(subject_entity_id,subject_match,public_display_allowed);
CREATE INDEX IF NOT EXISTS idx_fkh_core_relationships_source ON fkh_core_relationships(source_entity_id,verification_status);
CREATE INDEX IF NOT EXISTS idx_fkh_core_relationships_target ON fkh_core_relationships(target_entity_id,verification_status);
CREATE INDEX IF NOT EXISTS idx_fkh_core_compatibility_device ON fkh_core_compatibility(device_model_id,compatibility_status);
CREATE INDEX IF NOT EXISTS idx_fkh_core_related_content_locale_visibility_order ON fkh_core_related_content(locale,visibility_status,display_order);
CREATE INDEX IF NOT EXISTS idx_fkh_core_compatibility_package ON fkh_core_compatibility(package_id,compatibility_status);
CREATE INDEX IF NOT EXISTS idx_fkh_core_revisions_entity ON fkh_core_revisions(entity_id,revision_number DESC);
CREATE INDEX IF NOT EXISTS idx_fkh_core_reviews_queue ON fkh_core_review_tasks(decision,created_at);
