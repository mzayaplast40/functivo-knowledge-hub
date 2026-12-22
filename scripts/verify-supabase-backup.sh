#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <functivo-supabase-backup.tar.gz>" >&2
  exit 2
fi

ARCHIVE="$1"
if [[ ! -f "$ARCHIVE" ]]; then
  echo "Backup archive was not found: $ARCHIVE" >&2
  exit 2
fi
if ! tar -tzf "$ARCHIVE" >/dev/null; then
  echo "Backup archive is not a valid gzip tar file." >&2
  exit 2
fi

ENTRIES="$(tar -tzf "$ARCHIVE")"
if ! grep -Fxq 'schema.sql' <<< "$ENTRIES"; then
  echo "Backup is incomplete: schema.sql is missing." >&2
  exit 2
fi
if ! grep -Fxq 'public-data.sql' <<< "$ENTRIES"; then
  echo "Backup is incomplete: public-data.sql is missing." >&2
  exit 2
fi

SCHEMA_BYTES="$(tar -xOzf "$ARCHIVE" schema.sql | wc -c | tr -d ' ')"
DATA_BYTES="$(tar -xOzf "$ARCHIVE" public-data.sql | wc -c | tr -d ' ')"
if [[ "$SCHEMA_BYTES" -lt 1 || "$DATA_BYTES" -lt 1 ]]; then
  echo "Backup contains an empty required SQL dump." >&2
  exit 2
fi

CHECKSUM_FILE="${ARCHIVE}.sha256"
if [[ -f "$CHECKSUM_FILE" ]]; then
  ARCHIVE_NAME="$(basename "$ARCHIVE")"
  CHECKSUM_DIR="$(cd "$(dirname "$CHECKSUM_FILE")" && pwd)"
  (cd "$CHECKSUM_DIR" && sha256sum --check "$(basename "$CHECKSUM_FILE")")
else
  echo "WARNING: no SHA-256 sidecar found; archive structure was checked but integrity against a saved digest was not verified." >&2
fi

echo "Backup structure verified. schema.sql=${SCHEMA_BYTES} bytes; public-data.sql=${DATA_BYTES} bytes."
echo "This validates archive integrity only; it does not prove that the SQL can be restored to a live database."
