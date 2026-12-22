#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_REF="${SUPABASE_PROJECT_REF:-}"
BACKUP_DIR="${BACKUP_DIR:-$ROOT_DIR/.backups}"

if [[ -z "$PROJECT_REF" ]]; then
  echo "SUPABASE_PROJECT_REF is required. Set it to the target project's reference ID." >&2
  exit 2
fi
if ! command -v supabase >/dev/null 2>&1; then
  echo "Supabase CLI is required. Install it and run 'supabase login' first." >&2
  exit 2
fi

umask 077
mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
WORK_DIR="$(mktemp -d "$BACKUP_DIR/.fkh-backup-${STAMP}.XXXXXX")"
trap 'rm -rf "$WORK_DIR"' EXIT

SCHEMA_FILE="$WORK_DIR/schema.sql"
DATA_FILE="$WORK_DIR/public-data.sql"
ARCHIVE="$BACKUP_DIR/functivo-supabase-${STAMP}.tar.gz"

echo "Dumping user-managed schema (Supabase-managed auth/storage schemas are excluded by the CLI)..."
supabase db dump --remote="$PROJECT_REF" --file "$SCHEMA_FILE"
echo "Dumping public-schema data..."
supabase db dump --remote="$PROJECT_REF" --schema=public --data-only --file "$DATA_FILE"
tar -czf "$ARCHIVE" -C "$WORK_DIR" schema.sql public-data.sql
chmod 600 "$ARCHIVE"
ARCHIVE_NAME="$(basename "$ARCHIVE")"
(cd "$BACKUP_DIR" && sha256sum "$ARCHIVE_NAME" > "$ARCHIVE_NAME.sha256")
chmod 600 "$ARCHIVE.sha256"
echo "Backup created: $ARCHIVE"
echo "SHA-256: $ARCHIVE.sha256"
echo "Protect this file as sensitive data. Encrypt it before moving it off this machine."
echo "This logical dump does not replace Supabase-managed backups and does not include Storage objects."
