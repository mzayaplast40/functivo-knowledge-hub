#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 20 or newer is required." >&2
  exit 1
fi
node scripts/build-public-records.mjs
if command -v python3 >/dev/null 2>&1 && python3 -c 'import sys; raise SystemExit(0 if sys.version_info >= (3, 10) else 1)'; then
  echo "Running the Phase 14-A rights-gated image and responsive WebP pipeline before startup..."
  python3 scripts/phase14a_image_pipeline.py || echo "WARNING: Image pipeline incomplete or network preflight blocked; see docs/phase14/phase14a-image-pipeline-last-run.json."
else
  echo "WARNING: Python 3.10+ was not found; automatic image synchronization was skipped."
fi
if [ ! -f .env ]; then cp .env.example .env; fi
exec node server/server.mjs
