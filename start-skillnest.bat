@echo off
title SkillNest Local Launcher
echo Starting SkillNest Backend (port 5000) and Frontend (port 5173)...
start "SkillNest Backend" cmd /k "cd /d "%~dp0server" && npm run dev"
start "SkillNest Frontend" cmd /k "cd /d "%~dp0client" && npm run dev"
timeout /t 4 /nobreak >nul
start "" "http://localhost:5173/"
echo SkillNest opened at http://localhost:5173/
