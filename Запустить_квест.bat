@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   КВЕСТ «КРОКОДИЛ В ТРИКОТАЖНОМ ЦЕХУ» — БЕЗ ИНТЕРНЕТА И VPN
echo ============================================================
echo.
echo Откроется в браузере: http://localhost:8080
echo Для телефонов в одной сети Wi-Fi используйте IP этого ПК:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R "IPv4.*:"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do echo   http://%%b:8080
)
echo.
echo Не закрывайте это окно, пока идёт квест!
start "" "http://localhost:8080"

where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8080 --bind 0.0.0.0
  goto :eof
)

where npx >nul 2>nul
if %errorlevel%==0 (
  npx --yes serve -l 8080 .
  goto :eof
)

echo Ошибка: не найден Python или Node.js для запуска локального сервера.
pause
