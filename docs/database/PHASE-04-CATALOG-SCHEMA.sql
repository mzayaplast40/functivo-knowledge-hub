-- Functivo Knowledge Hub — Phase 04 catalog schema (SQLite reference migration)
-- This file documents the target relational model. The delivered frontend remains static;
-- this schema is NOT an active production database and must be run only after a backend is approved.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS source_references (
  id TEXT PRIMARY KEY,
  publisher TEXT NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL CHECK (substr(url, 1, 8) = 'https://'),
  used_for TEXT NOT NULL DEFAULT '',
  license_or_terms TEXT,
  verified_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'needs-review' CHECK (status IN ('verified','needs-review','broken','retired')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS software_products (
  id TEXT PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  publisher TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  license_ar TEXT,
  license_en TEXT,
  official_url TEXT NOT NULL CHECK (substr(official_url, 1, 8) = 'https://'),
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS software_releases (
  id TEXT PRIMARY KEY,
  software_id TEXT NOT NULL REFERENCES software_products(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  release_date TEXT,
  channel TEXT NOT NULL DEFAULT 'Stable' CHECK (channel IN ('Stable','Beta','ESR','LTS','Dev','Canary','Insiders','Nightly','Prerelease','Other')),
  platforms_json TEXT NOT NULL DEFAULT '[]',
  architectures_json TEXT NOT NULL DEFAULT '[]',
  requirements_ar TEXT,
  requirements_en TEXT,
  release_notes_url TEXT,
  official_url TEXT NOT NULL CHECK (substr(official_url, 1, 8) = 'https://'),
  status TEXT NOT NULL DEFAULT 'source-snapshot',
  last_verified TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS software_release_changes (
  id TEXT PRIMARY KEY,
  software_release_id TEXT NOT NULL REFERENCES software_releases(id) ON DELETE CASCADE,
  change_type TEXT NOT NULL CHECK (change_type IN ('features','improvements','fixes','security','compatibility','knownIssues','deprecations')),
  title_ar TEXT,
  title_en TEXT,
  summary_ar TEXT NOT NULL CHECK (length(trim(summary_ar)) > 0),
  summary_en TEXT NOT NULL CHECK (length(trim(summary_en)) > 0),
  display_order INTEGER NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  source_reference_id TEXT REFERENCES source_references(id) ON DELETE SET NULL,
  verified_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(software_release_id, display_order)
);

CREATE INDEX IF NOT EXISTS idx_software_release_changes_release_type
  ON software_release_changes(software_release_id, change_type, display_order);

CREATE TABLE IF NOT EXISTS device_models (
  id TEXT PRIMARY KEY,
  manufacturer TEXT NOT NULL,
  model_name TEXT NOT NULL,
  device_type TEXT NOT NULL,
  official_support_url TEXT NOT NULL CHECK (substr(official_support_url, 1, 8) = 'https://')
);

CREATE TABLE IF NOT EXISTS driver_packages (
  id TEXT PRIMARY KEY,
  device_id TEXT REFERENCES device_models(id) ON DELETE SET NULL,
  manufacturer TEXT NOT NULL,
  driver_name TEXT NOT NULL,
  version TEXT,
  release_date TEXT,
  file_size TEXT,
  file_name TEXT,
  operating_systems_json TEXT NOT NULL DEFAULT '[]',
  architectures_json TEXT NOT NULL DEFAULT '[]',
  official_url TEXT NOT NULL CHECK (substr(official_url, 1, 8) = 'https://'),
  compatibility_note TEXT,
  status TEXT NOT NULL CHECK (status IN ('versioned','selector','needs-review','withdrawn')),
  last_verified TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS operating_systems (
  id TEXT PRIMARY KEY,
  family TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  vendor TEXT NOT NULL,
  official_url TEXT NOT NULL CHECK (substr(official_url, 1, 8) = 'https://')
);

CREATE TABLE IF NOT EXISTS os_releases (
  id TEXT PRIMARY KEY,
  operating_system_id TEXT NOT NULL REFERENCES operating_systems(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  build TEXT,
  release_date TEXT,
  channel TEXT,
  architectures_json TEXT NOT NULL DEFAULT '[]',
  support_until TEXT,
  requirements_ar TEXT,
  requirements_en TEXT,
  information_url TEXT,
  status TEXT NOT NULL DEFAULT 'source-snapshot',
  last_verified TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS driver_compatibility (
  id TEXT PRIMARY KEY,
  driver_id TEXT NOT NULL REFERENCES driver_packages(id) ON DELETE CASCADE,
  os_release_id TEXT REFERENCES os_releases(id) ON DELETE SET NULL,
  architecture TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('listed-by-vendor','os-selector','not-confirmed','incompatible')),
  vendor_reference_id TEXT REFERENCES source_references(id) ON DELETE SET NULL,
  verified_at TEXT NOT NULL,
  note TEXT
);

CREATE TABLE IF NOT EXISTS os_updates (
  id TEXT PRIMARY KEY,
  update_id TEXT NOT NULL,
  family TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  published_on TEXT,
  classification TEXT NOT NULL CHECK (classification IN ('security','non_security','feature','servicing_stack','driver','other')),
  update_type TEXT,
  summary_ar TEXT NOT NULL CHECK (length(trim(summary_ar)) > 0),
  summary_en TEXT NOT NULL CHECK (length(trim(summary_en)) > 0),
  withdrawn INTEGER NOT NULL DEFAULT 0 CHECK (withdrawn IN (0,1)),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','superseded','withdrawn','source-snapshot','needs-review')),
  official_url TEXT NOT NULL CHECK (substr(official_url,1,8)='https://'),
  last_verified TEXT NOT NULL,
  UNIQUE(family, update_id, published_on)
);

CREATE TABLE IF NOT EXISTS os_update_releases (
  os_update_id TEXT NOT NULL REFERENCES os_updates(id) ON DELETE CASCADE,
  os_release_id TEXT NOT NULL REFERENCES os_releases(id) ON DELETE RESTRICT,
  affected_build TEXT,
  edition_scope TEXT,
  applicability_note TEXT,
  PRIMARY KEY(os_update_id, os_release_id)
);

CREATE TABLE IF NOT EXISTS os_update_changes (
  id TEXT PRIMARY KEY,
  os_update_id TEXT NOT NULL REFERENCES os_updates(id) ON DELETE CASCADE,
  change_type TEXT NOT NULL CHECK (change_type IN ('security','fix','feature','improvement','compatibility')),
  title_ar TEXT,
  title_en TEXT,
  summary_ar TEXT NOT NULL CHECK (length(trim(summary_ar)) > 0),
  summary_en TEXT NOT NULL CHECK (length(trim(summary_en)) > 0),
  display_order INTEGER NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  source_reference_id TEXT REFERENCES source_references(id) ON DELETE SET NULL,
  verified_at TEXT NOT NULL,
  UNIQUE(os_update_id, display_order)
);

CREATE TABLE IF NOT EXISTS os_update_known_issues (
  id TEXT PRIMARY KEY,
  os_update_id TEXT NOT NULL REFERENCES os_updates(id) ON DELETE CASCADE,
  issue_key TEXT,
  title_ar TEXT,
  title_en TEXT,
  description_ar TEXT NOT NULL CHECK (length(trim(description_ar)) > 0),
  description_en TEXT NOT NULL CHECK (length(trim(description_en)) > 0),
  severity TEXT CHECK (severity IN ('critical','high','medium','low','unknown')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','mitigated','resolved','unknown')),
  resolution_ar TEXT,
  resolution_en TEXT,
  source_reference_id TEXT REFERENCES source_references(id) ON DELETE SET NULL,
  verified_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS os_update_known_issue_releases (
  issue_id TEXT NOT NULL REFERENCES os_update_known_issues(id) ON DELETE CASCADE,
  os_release_id TEXT NOT NULL REFERENCES os_releases(id) ON DELETE RESTRICT,
  edition_scope TEXT,
  build_scope TEXT,
  PRIMARY KEY(issue_id, os_release_id)
);

CREATE TABLE IF NOT EXISTS os_update_source_links (
  os_update_id TEXT NOT NULL REFERENCES os_updates(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES source_references(id) ON DELETE RESTRICT,
  used_for TEXT NOT NULL DEFAULT '',
  PRIMARY KEY(os_update_id, source_id)
);

CREATE TABLE IF NOT EXISTS catalog_source_links (
  catalog_type TEXT NOT NULL CHECK (catalog_type IN ('software','software-release','driver','os-release','os-update')),
  catalog_id TEXT NOT NULL,
  source_id TEXT NOT NULL REFERENCES source_references(id) ON DELETE CASCADE,
  PRIMARY KEY (catalog_type, catalog_id, source_id)
);

CREATE INDEX IF NOT EXISTS idx_software_releases_product ON software_releases(software_id);
CREATE INDEX IF NOT EXISTS idx_driver_packages_model ON driver_packages(device_id);
CREATE INDEX IF NOT EXISTS idx_driver_packages_manufacturer ON driver_packages(manufacturer);
CREATE INDEX IF NOT EXISTS idx_os_releases_parent ON os_releases(operating_system_id);
CREATE INDEX IF NOT EXISTS idx_os_updates_family_date ON os_updates(family,published_on DESC);
CREATE INDEX IF NOT EXISTS idx_os_update_releases_target ON os_update_releases(os_release_id,os_update_id);
CREATE INDEX IF NOT EXISTS idx_os_update_changes_type ON os_update_changes(os_update_id,change_type,display_order);
CREATE INDEX IF NOT EXISTS idx_os_update_known_issues_status ON os_update_known_issues(os_update_id,status);
CREATE INDEX IF NOT EXISTS idx_os_update_issue_release_scope ON os_update_known_issue_releases(os_release_id,issue_id);
CREATE INDEX IF NOT EXISTS idx_driver_compatibility_driver ON driver_compatibility(driver_id);
CREATE INDEX IF NOT EXISTS idx_source_references_verified ON source_references(verified_at);
