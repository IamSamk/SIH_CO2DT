@echo off
echo 🌱 Setting up CO₂ Digital Twin Development Environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install it first.
    pause
    exit /b 1
) else (
    echo ✅ Node.js is available
)

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install it first.
    pause
    exit /b 1
) else (
    echo ✅ Python is available
)

REM Check environment file
if not exist .env (
    echo ⚠️  .env file not found. Please create one with your configuration
    echo 📝 Required variables: DATABASE_URL, REDIS_URL, MAPBOX_ACCESS_TOKEN
) else (
    echo ✅ Environment file exists
)

REM Setup client
echo 🌐 Setting up client...
cd client
if not exist node_modules (
    pnpm install
) else (
    echo ✅ Client dependencies already installed
)
cd ..

REM Setup server
echo 🔧 Setting up server...
cd server
if not exist venv (
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
) else (
    echo ✅ Server virtual environment exists
)
cd ..

echo 🎉 Setup complete!
echo.
echo To start development:
echo 1. Edit .env file with your configuration
echo 2. Start PostgreSQL and Redis servers
echo 3. Run 'docker-compose up' or start services manually:
echo    - Frontend: cd client ^&^& pnpm dev
echo    - Backend: cd server ^&^& uvicorn app.main:app --reload
echo.
echo Access the application at:
echo - Web App: http://localhost:3000
echo - API Docs: http://localhost:8000/docs
pause