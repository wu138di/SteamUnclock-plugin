@echo off
setlocal
chcp 65001 >nul
python -I -B -X utf8 "%~dp0update.py" install
set "ret=%errorlevel%"
if /i not "%~1"=="--batch" pause
exit /b %ret%
