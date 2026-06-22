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
set "PYTHON_CMD="

:: Try to find a compatible Python version (3.8 to 3.12)
py -3.12 -V >nul 2>nul
if !errorlevel! equ 0 (
    set "PYTHON_CMD=py -3.12"
    goto python_found
)

py -3.11 -V >nul 2>nul
if !errorlevel! equ 0 (
    set "PYTHON_CMD=py -3.11"
    goto python_found
)

py -3.10 -V >nul 2>nul
if !errorlevel! equ 0 (
    set "PYTHON_CMD=py -3.10"
    goto python_found
)

python -V >nul 2>nul
if !errorlevel! equ 0 (
    python -c "import sys; sys.exit(0 if (3, 8) <= sys.version_info < (3, 13) else 1)" >nul 2>nul
    if !errorlevel! equ 0 (
        set "PYTHON_CMD=python"
        goto python_found
    )
)

:: If we reached here, no compatible version was found
echo [ERROR] No compatible Python version (3.8 - 3.12) was found on your system!
echo PyTorch and torch-directml do not support Python 3.13+ or 3.7- yet.
echo.
echo Please install Python 3.11 or 3.12 (64-bit) from:
echo https://www.python.org/downloads/
echo (Make sure to check "Add Python to PATH" during setup)
echo.
pause
exit /b 1

:python_found
for /f "delims=" %%i in ('!PYTHON_CMD! -V') do set "PY_VER=%%i"
echo [OK] Found compatible Python: !PY_VER! [using cmd: !PYTHON_CMD!]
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
set "RECREATE_VENV=0"
if exist .venv (
    echo [INFO] Existing virtual environment [.venv] found. Checking compatibility...
    .venv\Scripts\python.exe -c "import sys; sys.exit(0 if (3, 8) <= sys.version_info < (3, 13) else 1)" >nul 2>nul
    if !errorlevel! neq 0 (
        echo [WARN] The existing virtual environment is using an incompatible Python version.
        echo [INFO] Recreating the virtual environment with compatible Python...
        rmdir /s /q .venv >nul 2>nul
        if exist .venv (
            echo [ERROR] Could not delete the existing incompatible .venv directory.
            echo Please close any programs or terminals using it, then run this script again.
            pause
            exit /b 1
        )
        set "RECREATE_VENV=1"
    )
) else (
    set "RECREATE_VENV=1"
)

if "!RECREATE_VENV!"=="1" (
    echo [INFO] Creating Python virtual environment [.venv]...
    !PYTHON_CMD! -m venv .venv
    if !errorlevel! neq 0 (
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
.venv\Scripts\python.exe -m pip install -r requirements.txt --pre
if !errorlevel! neq 0 (
    echo [WARN] Standard installation failed. Attempting reinstall with --no-cache-dir...
    .venv\Scripts\python.exe -m pip install -r requirements.txt --pre --no-cache-dir
    if !errorlevel! neq 0 (
        echo [ERROR] Failed to install Python dependencies!
        pause
        exit /b 1
    )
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
