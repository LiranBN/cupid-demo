@echo off
echo Starting Chrome with camera permissions for local network...
echo.
echo This will open Chrome with special flags to allow camera access over HTTP
echo Now using port 8080 for better browser compatibility!
echo Close this Chrome window when done testing.
echo.
pause

start chrome.exe --unsafely-treat-insecure-origin-as-secure=http://10.100.102.223:8080 --user-data-dir=%TEMP%\chrome-dev-profile --allow-running-insecure-content --disable-web-security --allow-insecure-localhost --disable-features=VizDisplayCompositor --ignore-certificate-errors --ignore-ssl-errors --ignore-certificate-errors-spki-list http://10.100.102.223:8080/demo

echo Chrome started with camera permissions enabled on port 8080.
echo Navigate to the demo page and test video functionality.
pause
