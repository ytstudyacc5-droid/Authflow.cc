@echo off
setlocal EnableDelayedExpansion

cd /d "%~dp0"

echo ==========================================
echo   authflow.cc startup
echo ==========================================

where cloudflared >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] cloudflared is not installed or not in PATH.
  echo Install cloudflared first, then run this file again.
  pause
  exit /b 1
)

if not exist ".\node_modules" (
  echo [INFO] node_modules not found. Installing dependencies...
  call npm install
  if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

if not exist ".\.next\BUILD_ID" (
  echo [INFO] No production build found. Building Next.js app...
  call npm run build
  if %errorlevel% neq 0 (
    echo [ERROR] Build failed.
    pause
    exit /b 1
  )
) else (
  echo [INFO] Existing build found. Skipping rebuild.
)

echo [INFO] Starting Next.js app in new window...
start "authflow-app" cmd /k "cd /d %~dp0 && npm run start -- -p 5050"

echo [INFO] Waiting for app health on http://localhost:5050 ...
set /a attempts=0
:wait_for_app
set /a attempts+=1
powershell -NoProfile -Command "try { Invoke-WebRequest -Uri 'http://localhost:5050' -UseBasicParsing -TimeoutSec 2 ^| Out-Null; exit 0 } catch { exit 1 }" >nul 2>nul
if %errorlevel% equ 0 goto app_ready

if %attempts% geq 30 (
  echo [ERROR] App did not become ready on localhost:5050.
  echo Check the "authflow-app" window for startup errors.
  pause
  exit /b 1
)

timeout /t 2 /nobreak >nul
goto wait_for_app

:app_ready
echo [OK] App is responding on localhost:5050.

echo [INFO] Cleaning up old cloudflared instances...
taskkill /F /IM cloudflared.exe >nul 2>nul

echo [INFO] Selecting a free metrics port for cloudflared...
set METRICS_PORT=
for %%P in (18010 18011 18012 18013 18014 18015 18016 18017 18018 18019 18020 18021 18022 18023 18024 18025 18026 18027 18028 18029 18030) do (
  powershell -NoProfile -Command "if ((Get-NetTCPConnection -LocalPort %%P -State Listen -ErrorAction SilentlyContinue) -or (Get-NetUDPEndpoint -LocalPort %%P -ErrorAction SilentlyContinue)) { exit 1 } else { exit 0 }" >nul 2>nul
  if !errorlevel! equ 0 (
    set METRICS_PORT=%%P
    goto metrics_port_ready
  )
)

:metrics_port_ready
if "%METRICS_PORT%"=="" (
  echo [ERROR] Could not find a free metrics port for cloudflared.
  pause
  exit /b 1
)
echo [OK] Using cloudflared metrics port %METRICS_PORT%.

echo [INFO] Starting Cloudflare tunnel in new window...
start "authflow-tunnel" cmd /k "cloudflared tunnel run --metrics 127.0.0.1:%METRICS_PORT% authflow"

echo.
echo [OK] Startup commands launched.
echo Open: https://authflow.cc
echo.
pause

