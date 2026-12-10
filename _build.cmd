@echo off
cd /d "d:\code\portfolio"
call npm run build > build.log 2>&1
echo %ERRORLEVEL% > build.done
