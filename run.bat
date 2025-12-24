@echo off
echo Starting Weather Info Dashboard...
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    npm install
)

REM Start Vite and open browser
start "" http://localhost:5173
npm run dev

pause
