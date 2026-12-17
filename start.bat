@echo off
cd /d "%~dp0"
echo Fixing npm shell setting...
call npm config set script-shell "C:\Windows\System32\cmd.exe"
echo Installing packages (first time takes 1-2 minutes)...
call npm install
echo Starting site at http://localhost:3000
call npm run dev
pause
