@echo off
setlocal enabledelayedexpansion

:: Cute Kawaii Installer for SyncKitten [ASCII Version]
echo ===================================================
echo   * SyncKitten Automatic Installer ^& Setup *
echo ===================================================
echo.

:: Ensure we are in the script's directory
cd /d "%~dp0"

:: 1. Check for Python
echo [INFO] Checking for Python...
python --version >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Python was not found!
    echo Please install Python 3.11/3.12 and make sure to check "Add Python to PATH" during setup.
    echo Download from: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)
echo [OK] Python found!
echo.

:: 2. Check for Git
echo [INFO] Checking for Git...
git --version >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git was not found!
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)
echo [OK] Git found!
echo.

:: 3. Check for Node.js / npm
echo [INFO] Checking for Node.js ^& npm...
node -v >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js was not found!
    echo Please install Node.js [LTS version recommended] from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo [OK] Node.js found!
echo.

:: 4. Check for FFmpeg
echo [INFO] Checking for FFmpeg [required for audio mapping]...
ffmpeg -version >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARN] FFmpeg was not found!
    echo SyncKitten needs FFmpeg to process audio files.
    set /p install_ffmpeg="Would you like to install FFmpeg automatically via winget? [y/n]: "
    if /i "!install_ffmpeg!"=="y" (
        echo [INFO] Running: winget install Gyan.FFmpeg...
        winget install Gyan.FFmpeg
        echo.
        echo [OK] FFmpeg installation triggered.
        echo Please restart your terminal/script after installation completes if it still doesn't find it.
    ) else (
        echo [ERROR] Skipping automatic installation. Please install FFmpeg manually!
        pause
        exit /b 1
    )
) else (
    echo [OK] FFmpeg found!
)
echo.

:: 5. Create Virtual Environment
if not exist .venv (
    echo [INFO] Creating Python virtual environment [.venv]...
    python -m venv .venv
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create virtual environment!
        pause
        exit /b 1
    )
)
echo [OK] Python virtual environment ready!
echo.

:: 6. Upgrade Pip and Install Requirements
echo [INFO] Installing/updating Python backend dependencies...
.venv\Scripts\python.exe -m ensurepip --default-pip >nul 2>nul
.venv\Scripts\python.exe -m pip install --upgrade pip --quiet
.venv\Scripts\python.exe -m pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install Python dependencies!
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed successfully!
echo.

:: 7. Install Frontend node_modules
echo [INFO] Installing frontend Node.js packages...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install npm dependencies!
    cd ..
    pause
    exit /b 1
)
cd ..
echo [OK] Frontend dependencies installed successfully!
echo.

echo ===================================================
echo   * SyncKitten Setup is Complete! Ready to Roll! *
echo ===================================================
echo.
echo Mimi, Kuma, and Usagi are excited to work with you!
echo Launching the SyncKitten web studio now...
echo.

:: Launch the app!
.venv\Scripts\python.exe run_app.py

pause
