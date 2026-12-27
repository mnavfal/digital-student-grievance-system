@echo off
echo ========================================
echo Backend Configuration Setup
echo ========================================
echo.

if not exist server.js (
    echo [1/3] Creating server.js from template...
    copy server.template.js server.js >nul
    echo       Done!
) else (
    echo [1/3] server.js already exists, skipping...
)

if not exist config\database.js (
    echo [2/3] Creating database.js from template...
    copy config\database.template.js config\database.js >nul
    echo       Done!
) else (
    echo [2/3] database.js already exists, skipping...
)

if not exist .env (
    echo [3/3] Creating .env from example...
    copy .env.example .env >nul
    echo       Done!
    echo.
    echo ========================================
    echo IMPORTANT: Edit .env file with your settings!
    echo ========================================
) else (
    echo [3/3] .env already exists, skipping...
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo   1. Edit .env with your MongoDB URI and credentials
echo   2. Run: npm install
echo   3. Run: npm run dev
echo.
pause
