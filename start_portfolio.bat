@echo off
title KARAL MAKS T - Portfolio Local Server
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)

echo Starting portfolio at http://127.0.0.1:5173/ ...
start "" "http://127.0.0.1:5173/"
call npm run dev -- --host 127.0.0.1 --port 5173
pause
