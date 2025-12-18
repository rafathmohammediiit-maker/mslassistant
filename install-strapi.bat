@echo off
REM Strapi Installation Script for MSL Assistant
REM This script automates the Strapi installation process

echo.
echo ========================================
echo   Strapi Installation - MSL Assistant
echo ========================================
echo.

REM Check if Documents folder exists
if not exist "%USERPROFILE%\Documents" (
    echo Error: Documents folder not found
    pause
    exit /b 1
)

cd /d "%USERPROFILE%\Documents"

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Create strapi-msl directory
if exist "strapi-msl" (
    echo strapi-msl directory already exists
    echo Skipping creation...
) else (
    echo Creating strapi-msl directory...
    mkdir strapi-msl
    echo Created strapi-msl directory
)

echo.
echo ========================================
echo   Installing Strapi...
echo ========================================
echo.

cd /d "%USERPROFILE%\Documents\strapi-msl"

REM Install Strapi with SQLite (quickstart)
echo Running: npm create strapi-app@latest . -- --quickstart
echo This may take a few minutes...
echo.

call npm create strapi-app@latest . -- --quickstart

if errorlevel 1 (
    echo.
    echo Error: Strapi installation failed
    echo Please check the error message above
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Strapi Installation Complete!
echo ========================================
echo.
echo Your Strapi project is ready in:
echo %USERPROFILE%\Documents\strapi-msl
echo.
echo To start Strapi:
echo   cd "%USERPROFILE%\Documents\strapi-msl"
echo   npm run develop
echo.
echo Then:
echo 1. Open http://localhost:1337/admin
echo 2. Create your admin account
echo 3. Follow the setup guide in:
echo    %USERPROFILE%\Documents\mslassistant\STRAPI_MANUAL_SETUP.md
echo.
echo Open another terminal for your Next.js app:
echo   cd "%USERPROFILE%\Documents\mslassistant"
echo   npm run dev
echo.
pause
