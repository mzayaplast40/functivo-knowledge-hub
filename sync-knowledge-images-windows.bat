@echo off
setlocal
cd /d "%~dp0"
echo ==========================================================
echo Functivo Knowledge Hub - Phase 14-A verified image pipeline
echo ==========================================================
echo.
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
  if errorlevel 1 goto :python_missing
  py -3 scripts\phase14a_image_pipeline.py
  set "PIPELINE_RESULT=%errorlevel%"
  goto :result
)
where python >nul 2>nul
if not errorlevel 1 (
  python -c "import sys; raise SystemExit(0 if sys.version_info >= (3,10) else 1)" >nul 2>nul
  if errorlevel 1 goto :python_missing
  python scripts\phase14a_image_pipeline.py
  set "PIPELINE_RESULT=%errorlevel%"
  goto :result
)
:python_missing
echo Python 3.10 or newer was not found. Install from https://www.python.org/downloads/
echo Then install image requirements: python -m pip install -r requirements-images.txt
set "PIPELINE_RESULT=1"
goto :finish
:result
if "%PIPELINE_RESULT%"=="0" (
  echo.
  echo Image synchronization and responsive WebP validation completed.
) else if "%PIPELINE_RESULT%"=="2" (
  echo.
  echo Network preflight was blocked. No image download was started.
  echo Connect to the Internet and run this file again.
) else (
  echo.
  echo Image pipeline did not complete. Read docs\phase14\phase14a-image-pipeline-last-run.json.
)
:finish
echo.
pause
exit /b %PIPELINE_RESULT%
