@echo off
setlocal
cd /d "%~dp0"
title Star Mahjong 3D

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20+ is required. Please install it from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\ws\package.json" (
  echo [1/2] Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo npm install failed. Please check your network and try again.
    pause
    exit /b 1
  )
)

if not exist "public\app.js" (
  echo [2/2] Building the 3D client...
  call npm run build
  if errorlevel 1 (
    echo Build failed. Run "npm run build" in a terminal for details.
    pause
    exit /b 1
  )
)

echo.
echo   Star Mahjong 3D is starting...
echo   Open http://localhost:8080 in Chrome, Edge or Firefox.
echo   Press Ctrl+C to stop the server.
echo.
node server.mjs
pause
