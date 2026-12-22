@echo off
setlocal
cd /d "%~dp0"
set "PORT=8080"
echo ==========================================================
echo Functivo Knowledge Hub - secure local startup
echo ==========================================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required for the secure local web server.
  echo Do not use Python's generic http.server: it may expose private editorial files.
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
echo Step 1/3: generating the visitor-facing Published-only records file...
node scripts\build-public-records.mjs
if errorlevel 1 (
  echo ERROR: public records projection could not be generated. Startup stopped.
  pause
  exit /b 1
)
echo.
echo Step 2/3: running the Phase 14-A rights-gated image and responsive WebP pipeline (optional)...
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
  if not errorlevel 1 (
    py -3 scripts\phase14a_image_pipeline.py
    if errorlevel 1 echo WARNING: image pipeline is incomplete or network preflight is blocked; review docs\phase14\phase14a-image-pipeline-last-run.json.
  ) else (
    echo Python 3.10 or newer not found; image sync skipped.
  )
) else (
  where python >nul 2>nul
  if not errorlevel 1 (
    python -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
    if not errorlevel 1 (
      python scripts\phase14a_image_pipeline.py
      if errorlevel 1 echo WARNING: image pipeline is incomplete or network preflight is blocked; review docs\phase14\phase14a-image-pipeline-last-run.json.
    ) else (
      echo Python 3.10 or newer not found; image sync skipped.
    )
  ) else (
    echo Python not found; image sync skipped.
  )
)
echo.
echo Step 3/3: starting the secure local server at http://127.0.0.1:%PORT%
start "Functivo Knowledge Hub" http://127.0.0.1:%PORT%
node server\server.mjs
pause
endlocal
