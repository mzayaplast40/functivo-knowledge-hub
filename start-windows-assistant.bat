@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required for the Phase 10 assistant server.
  echo Install Node.js from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)
for /f "tokens=1" %%v in ('node -p "process.versions.node.split('.')[0]"') do set NODE_MAJOR=%%v
if %NODE_MAJOR% LSS 20 (
  echo Node.js 20 or newer is required. Current version:
  node --version
  pause
  exit /b 1
)
echo Generating the visitor-facing Published-only records file...
node scripts\build-public-records.mjs
if errorlevel 1 (
  echo ERROR: public records projection could not be generated. Startup stopped.
  pause
  exit /b 1
)
echo Running the Phase 14-A rights-gated image and responsive WebP pipeline before the site starts...
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
  if errorlevel 1 (
    echo WARNING: Python 3.10 or newer is required for image synchronization.
    set "IMAGE_SYNC_RESULT=1"
    goto :image_sync_done
  )
  py -3 scripts\phase14a_image_pipeline.py
  set "IMAGE_SYNC_RESULT=%errorlevel%"
  goto :image_sync_done
)
where python >nul 2>nul
if not errorlevel 1 (
  python -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
  if errorlevel 1 (
    echo WARNING: Python 3.10 or newer is required for image synchronization.
    set "IMAGE_SYNC_RESULT=1"
    goto :image_sync_done
  )
  python scripts\phase14a_image_pipeline.py
  set "IMAGE_SYNC_RESULT=%errorlevel%"
  goto :image_sync_done
)
echo WARNING: Python 3.10 or newer not found; image sync was skipped.
set "IMAGE_SYNC_RESULT=1"
:image_sync_done
if not "%IMAGE_SYNC_RESULT%"=="0" (
  echo WARNING: Image pipeline incomplete or network preflight blocked. The assistant server will still start; review docs\phase14\phase14a-image-pipeline-last-run.json.
)
if not exist ".env" (
  echo .env was not found. The assistant will start in local source-only mode.
  copy /y ".env.example" ".env" >nul
)
echo Starting Functivo Knowledge Hub with the Phase 10 assistant...
node server\server.mjs
pause
