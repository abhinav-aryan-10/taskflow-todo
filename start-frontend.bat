@echo off
cd /d "%~dp0frontend"
cmd /k "npm install && echo. && echo Starting dev server - browser will open automatically... && npm run dev"
