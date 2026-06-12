@echo off
echo ===================================================
echo Nexus Forge - Setup ^& Start Automation
echo ===================================================
echo.

echo [1/4] Setting up Backend Virtual Environment...
cd Gen_Media\backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo [2/4] Installing Backend Dependencies...
call venv\Scripts\activate
pip install -r requirements.txt

echo [3/4] Launching FastAPI Backend...
start "Nexus Forge - Backend Server" cmd /c "call venv\Scripts\activate && uvicorn app.main:app --reload"
cd ..\..

echo [4/4] Installing Frontend Dependencies and Launching Vite...
cd frontend
call npm install
start "Nexus Forge - Frontend Server" cmd /c "npm run dev"
cd ..

echo.
echo ===================================================
echo Automation Complete!
echo Two new terminal windows have been opened.
echo You can close this window now.
echo ===================================================
pause
