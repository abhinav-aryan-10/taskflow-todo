@echo off
cd /d "%~dp0backend"

if not exist "venv\Scripts\activate.bat" (
    echo Creating virtual environment...
    python -m venv venv
)

cmd /k "call "%~dp0backend\venv\Scripts\activate.bat" && pip install -r "%~dp0backend\requirements.txt" && echo. && echo Backend running at http://localhost:8000 && echo. && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"
