@echo off
echo ============================================
echo  TechNova Digital Agency - Starting App
echo ============================================
echo.

echo [1/3] Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found!
echo.

echo [2/3] Starting Backend Server...
start "TechNova Backend" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul
echo Backend server started on http://localhost:5000
echo.

echo [3/3] Starting Frontend Application...
start "TechNova Frontend" cmd /k "cd frontend && npm start"
echo Frontend will open in your browser shortly...
echo.

echo ============================================
echo  TechNova Digital Agency is Starting!
echo ============================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo Dashboard: http://localhost:3000/dashboard
echo.
echo Two new terminal windows have opened:
echo   - Backend Server (must stay open)
echo   - Frontend Server (must stay open)
echo.
echo Press any key to close this window...
pause >nul
