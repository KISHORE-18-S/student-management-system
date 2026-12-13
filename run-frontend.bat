@echo off
cd /d "%~dp0frontend"
echo Running from: %cd%
if not exist .env copy .env.example .env
call npm install
call npm run dev
pause
