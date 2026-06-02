@echo off
echo ============================================
echo  TechNova Digital Agency
echo  Installing Dependencies
echo ============================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js version:
node --version
echo npm version:
npm --version
echo.

echo [2/3] Installing Backend Dependencies...
echo Please wait, this may take a few minutes...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies!
    pause
    exit /b 1
)
cd ..
echo Backend dependencies installed successfully!
echo.

echo [3/3] Installing Frontend Dependencies...
echo Please wait, this may take several minutes...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies!
    pause
    exit /b 1
)
cd ..
echo Frontend dependencies installed successfully!
echo.

echo ============================================
echo  Installation Complete!
echo ============================================
echo.
echo Next Steps:
echo 1. Close this window
echo 2. Double-click "start-app.bat" to run the application
echo.
echo Or manually start:
echo   Terminal 1: cd backend ^&^& npm start
echo   Terminal 2: cd frontend ^&^& npm start
echo.
echo Press any key to exit...
pause >nul
