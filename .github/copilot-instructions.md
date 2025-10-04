# Digital Twin CO₂ Capture Project Instructions

This project is a comprehensive web-based digital twin application for modeling, simulating, and visualizing CO₂ emissions and carbon capture interventions in urban neighborhoods.

## Architecture
- **Frontend**: React.js with TypeScript, Mapbox GL JS, Plotly.js, Material-UI
- **Backend**: FastAPI (Python), NumPy, Pandas, PostgreSQL + PostGIS
- **Infrastructure**: Docker, Redis, Celery for background tasks
- **External**: OpenStreetMap, emission factor datasets, optional sensor APIs

## Key Features
- Household/street/industry-level emission entry and simulation
- Multi-layer interactive map visualization
- "What-if" scenario planning with drag-and-drop interventions
- Data-driven dashboards and reporting
- Real-time calculations and visualizations

## Development Guidelines
- Use TypeScript for type safety throughout the frontend
- Implement modular architecture with clear separation of concerns
- Follow REST API best practices with FastAPI
- Use proper Docker containerization for all services
- Implement comprehensive error handling and validation
- Focus on performance optimization for real-time calculations

## Progress Checklist
- [x] Project structure created
- [x] Core directories and files scaffolded
- [ ] Dependencies installed and configured
- [ ] Database setup with PostGIS
- [ ] API endpoints implemented
- [ ] Frontend components developed
- [ ] Map integration with Mapbox
- [ ] Dashboard and visualization components
- [ ] Docker configuration
- [ ] Testing and documentation