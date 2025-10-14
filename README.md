# Digital Twin CO₂ Capture Platform

A comprehensive web-based digital twin application for modeling, simulating, and visualizing CO₂ emissions and carbon capture interventions in urban neighborhoods.

## 🏗️ Architecture

Clean, centralized full-stack application structure:

```
├── client/           # React TypeScript frontend
│   └── src/
│       ├── components/  # UI components
│       ├── pages/      # Route pages
│       ├── services/   # API calls
│       ├── types/      # TypeScript types
│       └── utils/      # Helper functions
├── server/           # FastAPI Python backend
│   └── app/
│       ├── api/        # API endpoints
│       ├── core/       # Configuration & utilities
│       ├── models/     # Database models
│       └── services/   # Business logic
├── data/             # Sample data and emission factors
└── docs/             # Documentation and API specs
```

## 🚀 Tech Stack

**Web Application:**
- React 18 with TypeScript
- Mapbox GL JS for interactive mapping
- Plotly.js for data visualization
- Material-UI for component library
- Vite for build tooling

**API Service:**
- FastAPI (Python) for high-performance API
- PostgreSQL + PostGIS for spatial data
- NumPy & Pandas for calculations
- Celery + Redis for background tasks
- Pydantic for data validation

**Infrastructure:**
- Docker & Docker Compose
- GitHub Actions for CI/CD
- Environment-based configuration

## 🎯 Key Features

- **Multi-scale Emission Modeling**: Household, street, and industrial level
- **Interactive Mapping**: Multi-layer visualization with Mapbox
- **Scenario Planning**: Drag-and-drop intervention placement
- **Real-time Calculations**: Instant impact assessment
- **Data Dashboards**: Comprehensive analytics and reporting
- **Export Capabilities**: PDF reports and CSV data export

## 🔧 Development

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- PostgreSQL with PostGIS extension

### Quick Start

1. **Install Dependencies**
   ```bash
   # Frontend
   cd client && pnpm install
   
   # Backend
   cd server && pip install -r requirements.txt
   ```

2. **Environment Setup**
   ```bash
   # Edit .env file with your configuration (especially Mapbox token)
   ```

3. **Start Development Servers**
   ```bash
   # Frontend (Terminal 1)
   cd client && pnpm dev
   
   # Backend (Terminal 2)  
   cd server && uvicorn app.main:app --reload
   ```

4. **Access Applications**
   - Web App: http://localhost:3000
   - API Docs: http://localhost:8000/docs

### Development Commands

```bash
# Frontend
cd client
pnpm dev             # Start development server
pnpm build           # Build for production
pnpm lint            # Lint TypeScript/React code

# Backend  
cd server
uvicorn app.main:app --reload  # Start API server
pytest               # Run tests
```

## 📊 Data Sources

- **OpenStreetMap**: Base geographic data
- **IPCC Emission Factors**: Standard CO₂ calculation coefficients
- **EPA Guidelines**: Environmental protection standards
- **Local Sensor APIs**: Real-time air quality data (optional)

## 🤝 Contributing

1. Follow the established project structure
2. Use TypeScript for type safety
3. Write tests for new features
4. Follow conventional commit messages
5. Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎥 Demo

[Link to demo video will be added here]

---

**Built for Smart India Hackathon 2025**