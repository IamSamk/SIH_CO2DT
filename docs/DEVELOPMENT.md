# Development Setup

## Prerequisites

- Node.js 18+
- Python 3.11+
- PostgreSQL with PostGIS extension
- Redis server

## Local Development Setup

### 1. Environment Setup

Copy the environment file:
```bash
cp .env.example .env
```

Edit `.env` and set your configuration values, especially:
- Database connection string
- Mapbox access token (get from https://mapbox.com)

### 2. Database Setup

Install PostgreSQL with PostGIS:
```bash
# On Ubuntu/Debian
sudo apt-get install postgresql postgis

# On macOS with Homebrew
brew install postgresql postgis

# On Windows
# Download from https://www.postgresql.org/download/windows/
```

Create database:
```sql
CREATE DATABASE co2_twin;
CREATE EXTENSION postgis;
```

### 3. Backend Setup

```bash
cd server
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000

### 4. Frontend Setup

```bash
cd client
npm install
npm run dev
```

The web app will be available at http://localhost:3000

## Docker Development (Recommended)

Start all services with Docker Compose:
```bash
docker-compose up
```

This will start:
- PostgreSQL with PostGIS (port 5432)
- Redis (port 6379)
- API server (port 8000)
- Web app (port 3000)

## Production Deployment

### Build for Production

```bash
# Build frontend
cd client && npm run build

# Backend is ready for production with:
cd server && pip install -r requirements.txt
```

### Environment Variables for Production

Set these environment variables:
- `DATABASE_URL`: Production PostgreSQL connection
- `REDIS_URL`: Production Redis connection
- `MAPBOX_ACCESS_TOKEN`: Your Mapbox token
- `ALLOWED_HOSTS`: Your domain

## Architecture Notes

### Frontend Structure
- React 18 with TypeScript
- Material-UI for components
- Vite for build tooling
- Mapbox GL JS for maps
- Plotly.js for charts

### Backend Structure
- FastAPI for high-performance API
- PostgreSQL + PostGIS for spatial data
- Redis for caching and background tasks
- Pydantic for data validation
- NumPy/Pandas for calculations

### Key Features Implemented
1. ✅ Household emission calculation
2. ✅ Interactive dashboard
3. ✅ Scenario management
4. ✅ RESTful API with documentation
5. ✅ Docker containerization
6. 🚧 Map visualization (placeholder ready for Mapbox)
7. 🚧 Drag-and-drop interventions
8. 🚧 Real-time calculations