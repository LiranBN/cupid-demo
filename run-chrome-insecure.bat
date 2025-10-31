@echo off
REM Chrome with insecure origins allowed for network demo
REM Replace YOUR_IP with your actual IP address (10.100.102.223)

set IP=10.100.102.223
set CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
set PROFILE="%TEMP%\chrome-insecure-demo"

echo.
echo ================================================
echo   Starting Chrome for Network Demo
echo ================================================
echo.
echo Server IP: %IP%
echo Profile: %PROFILE%
echo.
echo Camera will work on: http://%IP%:3000
echo.
echo ================================================
echo.

%CHROME% --unsafely-treat-insecure-origin-as-secure="http://%IP%:3000" --user-data-dir=%PROFILE% "http://%IP%:3000/demo"

pause
