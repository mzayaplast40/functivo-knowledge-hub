-- One-time compatibility upgrade for databases created with the original Phase 04 schema
-- BEFORE Phase 07 harmonized source_references with the Phase 06 admin model.
-- Run this file only against that legacy schema, once, before PHASE-06-ADMIN-SCHEMA.sql.
-- Do not run against a fresh database or after the updated Phase 04 schema.
ALTER TABLE source_references
  ADD COLUMN status TEXT NOT NULL DEFAULT 'needs-review'
  CHECK (status IN ('verified','needs-review','broken','retired'));

ALTER TABLE source_references
  ADD COLUMN created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP;
