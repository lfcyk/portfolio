@echo off
cd /d "d:\code\portfolio"
call npm install --no-audit --no-fund > reinstall.log 2>&1
echo %ERRORLEVEL% > reinstall.done
