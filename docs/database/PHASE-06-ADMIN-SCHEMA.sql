-- Functivo Knowledge Hub — Phase 06 administration data model (SQLite reference migration)
-- DESIGN ONLY: the delivered admin workspace uses browser-local IndexedDB.
-- This schema is NOT connected to a production database and does not create user accounts.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner','admin','editor','reviewer','viewer')),
  status TEXT NOT NULL DEFAULT 'invited' CHECK (status IN ('invited','active','suspended')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at TEXT
);

CREATE TABLE IF NOT EXISTS knowledge_records (
  id TEXT PRIMARY KEY,
  record_type TEXT NOT NULL CHECK (record_type IN ('definition','company','brand','device','product','software','driver','os')),
  category_id TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','in_review','approved','published','archived')),
  payload_json TEXT NOT NULL DEFAULT '{}',
  created_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  updated_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  published_at TEXT,
  last_verified_at TEXT
);

CREATE TABLE IF NOT EXISTS record_translations (
  record_id TEXT NOT NULL REFERENCES knowledge_records(id) ON DELETE CASCADE,
  locale TEXT NOT NULL,
  title TEXT NOT NULL,
  slug TEXT,
  summary TEXT,
  body_json TEXT NOT NULL DEFAULT '{}',
  translation_status TEXT NOT NULL DEFAULT 'draft' CHECK (translation_status IN ('draft','machine_draft','human_review','approved')),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (record_id, locale)
);

CREATE TABLE IF NOT EXISTS source_references (
  id TEXT PRIMARY KEY,
  publisher TEXT NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL CHECK (substr(url, 1, 8) = 'https://'),
  used_for TEXT NOT NULL DEFAULT '',
  source_type TEXT NOT NULL DEFAULT 'official',
  license_or_terms TEXT,
  verified_at TEXT,
  status TEXT NOT NULL DEFAULT 'needs-review' CHECK (status IN ('verified','needs-review','broken','retired')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS record_sources (
  record_id TEXT NOT NULL REFERENCES knowledge_records(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES source_references(id) ON DELETE CASCADE,
  usage_note TEXT,
  PRIMARY KEY (record_id, source_id)
);

CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY,
  record_id TEXT REFERENCES knowledge_records(id) ON DELETE SET NULL,
  asset_url TEXT NOT NULL,
  source_url TEXT,
  alt_ar TEXT,
  alt_en TEXT,
  license TEXT,
  license_evidence_url TEXT,
  width INTEGER,
  height INTEGER,
  media_status TEXT NOT NULL DEFAULT 'needs-review' CHECK (media_status IN ('verified','illustrative','needs-review','rejected')),
  verified_at TEXT
);

CREATE TABLE IF NOT EXISTS content_versions (
  id TEXT PRIMARY KEY,
  record_id TEXT NOT NULL REFERENCES knowledge_records(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  snapshot_json TEXT NOT NULL,
  change_note TEXT,
  changed_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(record_id, version_number)
);

CREATE TABLE IF NOT EXISTS editorial_reviews (
  id TEXT PRIMARY KEY,
  record_id TEXT NOT NULL REFERENCES knowledge_records(id) ON DELETE CASCADE,
  reviewer_id TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  decision TEXT NOT NULL CHECK (decision IN ('requested','approved','changes-requested','rejected')),
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_events (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS search_analytics (
  id TEXT PRIMARY KEY,
  query_hash TEXT NOT NULL,
  locale TEXT,
  result_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS outbound_click_events (
  id TEXT PRIMARY KEY,
  record_id TEXT REFERENCES knowledge_records(id) ON DELETE SET NULL,
  source_id TEXT REFERENCES source_references(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('official-download','official-website','reference')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_records_type_status ON knowledge_records(record_type, status);
CREATE INDEX IF NOT EXISTS idx_records_updated ON knowledge_records(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_translations_locale_status ON record_translations(locale, translation_status);
CREATE INDEX IF NOT EXISTS idx_sources_status_verified ON source_references(status, verified_at);
CREATE INDEX IF NOT EXISTS idx_reviews_record_created ON editorial_reviews(record_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_search_created ON search_analytics(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_outbound_created ON outbound_click_events(created_at DESC);

-- Phase 06 extended editorial operations: review records and release history.
-- These tables remain a reference model until a separately secured backend is deployed.
CREATE TABLE IF NOT EXISTS link_reviews (
  id TEXT PRIMARY KEY,
  source_url TEXT NOT NULL UNIQUE CHECK (substr(source_url, 1, 8) = 'https://'),
  review_status TEXT NOT NULL DEFAULT 'unreviewed' CHECK (review_status IN ('unreviewed','reachable','broken','needs-followup')),
  review_note TEXT,
  checked_at TEXT,
  checked_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS release_updates (
  id TEXT PRIMARY KEY,
  record_id TEXT NOT NULL REFERENCES knowledge_records(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  release_date TEXT,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  notes_ar TEXT,
  notes_en TEXT,
  source_url TEXT CHECK (source_url IS NULL OR substr(source_url, 1, 8) = 'https://'),
  verified_at TEXT,
  created_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_preferences (
  preference_key TEXT PRIMARY KEY,
  preference_json TEXT NOT NULL DEFAULT '{}',
  updated_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_versions_record_created ON content_versions(record_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_link_reviews_status ON link_reviews(review_status, checked_at);
CREATE INDEX IF NOT EXISTS idx_release_updates_record_date ON release_updates(record_id, release_date DESC);
