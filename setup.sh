#!/bin/bash

# CO₂ Digital Twin - Development Setup Script

echo "🌱 Setting up CO₂ Digital Twin Development Environment..."

# Check if required tools are installed
check_dependency() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 is not installed. Please install it first."
        exit 1
    else
        echo "✅ $1 is available"
    fi
}

echo "📋 Checking dependencies..."
check_dependency "node"
check_dependency "python3"
check_dependency "pip"

# Setup environment file
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration"
else
    echo "✅ Environment file exists"
fi

# Setup client
echo "🌐 Setting up client..."
cd client
if [ ! -d node_modules ]; then
    npm install
else
    echo "✅ Client dependencies already installed"
fi
cd ..

# Setup server
echo "🔧 Setting up server..."
cd server
if [ ! -d venv ]; then
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    echo "✅ Server virtual environment exists"
fi
cd ..

echo "🎉 Setup complete!"
echo ""
echo "To start development:"
echo "1. Edit .env file with your configuration"
echo "2. Start PostgreSQL and Redis servers"
echo "3. Run 'docker-compose up' or start services manually:"
echo "   - Frontend: cd client && npm run dev"
echo "   - Backend: cd server && uvicorn app.main:app --reload"
echo ""
echo "Access the application at:"
echo "- Web App: http://localhost:3000"
echo "- API Docs: http://localhost:8000/docs"