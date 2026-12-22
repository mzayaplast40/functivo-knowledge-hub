-- Functivo Knowledge Hub — Phase 11 Community schema proposal
-- DESIGN-ONLY / NOT CONNECTED / NOT APPLIED TO PRODUCTION.
-- SQLite reference schema. Review, adapt and migrate only after selecting and
-- integrating a real authentication provider and persistent production database.
-- Public identities must originate from the authentication provider. Store only
-- provider subject identifiers and hashed session tokens; never plaintext tokens.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS community_users (
  id TEXT PRIMARY KEY,
  auth_provider TEXT NOT NULL CHECK (length(auth_provider) BETWEEN 2 AND 80),
  auth_subject TEXT NOT NULL CHECK (length(auth_subject) BETWEEN 1 AND 255),
  email_normalized TEXT,
  email_verified_at TEXT,
  account_status TEXT NOT NULL DEFAULT 'pending' CHECK (account_status IN ('pending','active','suspended','deleted')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TEXT,
  UNIQUE (auth_provider, auth_subject),
  CHECK (email_normalized IS NULL OR (length(email_normalized) BETWEEN 3 AND 254 AND email_normalized = lower(email_normalized)))
);

CREATE TABLE IF NOT EXISTS community_user_profiles (
  user_id TEXT PRIMARY KEY REFERENCES community_users(id) ON DELETE CASCADE,
  public_name TEXT NOT NULL CHECK (length(trim(public_name)) BETWEEN 2 AND 60),
  username_normalized TEXT UNIQUE,
  bio TEXT NOT NULL DEFAULT '' CHECK (length(bio) <= 280),
  avatar_asset_id TEXT,
  profile_visibility TEXT NOT NULL DEFAULT 'public' CHECK (profile_visibility IN ('public','members','private')),
  allow_mentions INTEGER NOT NULL DEFAULT 0 CHECK (allow_mentions IN (0,1)),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (username_normalized IS NULL OR (length(username_normalized) BETWEEN 3 AND 30 AND username_normalized = lower(username_normalized)))
);

CREATE TABLE IF NOT EXISTS community_user_roles (
  user_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('member','moderator','community_admin')),
  granted_by TEXT REFERENCES community_users(id) ON DELETE SET NULL,
  granted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, role)
);

CREATE TABLE IF NOT EXISTS community_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
  session_token_hash TEXT NOT NULL UNIQUE CHECK (length(session_token_hash) >= 40),
  csrf_token_hash TEXT NOT NULL CHECK (length(csrf_token_hash) >= 40),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  last_used_at TEXT,
  user_agent_hash TEXT,
  CHECK (expires_at > created_at)
);

CREATE TABLE IF NOT EXISTS community_comments (
  id TEXT PRIMARY KEY,
  content_kind TEXT NOT NULL CHECK (content_kind IN ('category','topic','record','phase4')),
  content_id TEXT NOT NULL CHECK (length(content_id) BETWEEN 1 AND 180),
  parent_comment_id TEXT REFERENCES community_comments(id) ON DELETE RESTRICT,
  author_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE RESTRICT,
  body TEXT NOT NULL CHECK (length(trim(body)) BETWEEN 2 AND 4000),
  locale TEXT NOT NULL CHECK (locale IN ('ar','en')),
  status TEXT NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','published','hidden','rejected','removed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  edited_at TEXT,
  published_at TEXT,
  removed_at TEXT,
  CHECK ((status = 'published' AND published_at IS NOT NULL) OR status <> 'published')
);

CREATE TABLE IF NOT EXISTS community_comment_revisions (
  id TEXT PRIMARY KEY,
  comment_id TEXT NOT NULL REFERENCES community_comments(id) ON DELETE CASCADE,
  editor_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE RESTRICT,
  previous_body TEXT NOT NULL,
  change_reason TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_reactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
  target_kind TEXT NOT NULL CHECK (target_kind IN ('content','comment')),
  target_id TEXT NOT NULL,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like','helpful')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, target_kind, target_id, reaction_type)
);

CREATE TABLE IF NOT EXISTS community_ratings (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
  content_kind TEXT NOT NULL CHECK (content_kind IN ('category','topic','record','phase4')),
  content_id TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, content_kind, content_id)
);

CREATE TABLE IF NOT EXISTS community_reports (
  id TEXT PRIMARY KEY,
  reporter_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE RESTRICT,
  target_kind TEXT NOT NULL CHECK (target_kind IN ('content','comment','profile')),
  target_id TEXT NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('spam','harassment','hate','misinformation','privacy','copyright','other')),
  details TEXT NOT NULL DEFAULT '' CHECK (length(details) <= 1200),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewing','actioned','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TEXT,
  resolved_by TEXT REFERENCES community_users(id) ON DELETE SET NULL,
  UNIQUE (reporter_id, target_kind, target_id, reason)
);

CREATE TABLE IF NOT EXISTS community_badges (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  award_criteria TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_user_badges (
  user_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL REFERENCES community_badges(id) ON DELETE RESTRICT,
  awarded_by TEXT REFERENCES community_users(id) ON DELETE SET NULL,
  awarded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  evidence_note TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (user_id, badge_id)
);

CREATE TABLE IF NOT EXISTS community_moderation_actions (
  id TEXT PRIMARY KEY,
  moderator_id TEXT NOT NULL REFERENCES community_users(id) ON DELETE RESTRICT,
  target_kind TEXT NOT NULL CHECK (target_kind IN ('comment','user','report','rating','reaction')),
  target_id TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('approve','hide','remove','reject','warn','suspend','reinstate','resolve_report','dismiss_report','restore')),
  reason TEXT NOT NULL CHECK (length(trim(reason)) BETWEEN 4 AND 1000),
  related_report_id TEXT REFERENCES community_reports(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_rate_limits (
  subject_hash TEXT NOT NULL,
  action_key TEXT NOT NULL,
  window_started_at TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  PRIMARY KEY (subject_hash, action_key, window_started_at)
);

CREATE TABLE IF NOT EXISTS community_audit_events (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES community_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_kind TEXT NOT NULL,
  entity_id TEXT,
  metadata_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_community_users_status ON community_users(account_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_roles_role ON community_user_roles(role, granted_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_sessions_user_expiry ON community_sessions(user_id, expires_at);
CREATE INDEX IF NOT EXISTS idx_community_comments_public ON community_comments(content_kind, content_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_comments_parent ON community_comments(parent_comment_id, created_at);
CREATE INDEX IF NOT EXISTS idx_community_reactions_target ON community_reactions(target_kind, target_id, reaction_type);
CREATE INDEX IF NOT EXISTS idx_community_ratings_content ON community_ratings(content_kind, content_id, rating);
CREATE INDEX IF NOT EXISTS idx_community_reports_queue ON community_reports(status, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_community_moderation_target ON community_moderation_actions(target_kind, target_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_community_audit_created ON community_audit_events(created_at DESC);

CREATE TRIGGER IF NOT EXISTS trg_community_comment_parent_same_content_insert
BEFORE INSERT ON community_comments
WHEN NEW.parent_comment_id IS NOT NULL
BEGIN
  SELECT CASE WHEN NOT EXISTS (
    SELECT 1 FROM community_comments parent
    WHERE parent.id = NEW.parent_comment_id
      AND parent.content_kind = NEW.content_kind
      AND parent.content_id = NEW.content_id
      AND parent.status NOT IN ('removed','rejected')
  ) THEN RAISE(ABORT, 'Reply must reference an available comment on the same content item.') END;
END;

CREATE TRIGGER IF NOT EXISTS trg_community_comment_parent_same_content_update
BEFORE UPDATE OF parent_comment_id, content_kind, content_id ON community_comments
WHEN NEW.parent_comment_id IS NOT NULL
BEGIN
  SELECT CASE WHEN NOT EXISTS (
    SELECT 1 FROM community_comments parent
    WHERE parent.id = NEW.parent_comment_id
      AND parent.content_kind = NEW.content_kind
      AND parent.content_id = NEW.content_id
      AND parent.status NOT IN ('removed','rejected')
  ) THEN RAISE(ABORT, 'Reply must reference an available comment on the same content item.') END;
END;
