from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import emissions, scenarios, households, interventions
from app.core.config import settings

app = FastAPI(
    title="CO₂ Digital Twin API",
    description="API for CO₂ emissions modeling and carbon capture planning",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_HOSTS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(emissions.router, prefix="/api/emissions", tags=["emissions"])
app.include_router(scenarios.router, prefix="/api/scenarios", tags=["scenarios"])
app.include_router(households.router, prefix="/api/households", tags=["households"])
app.include_router(interventions.router, prefix="/api/interventions", tags=["interventions"])

@app.get("/")
async def root():
    return {"message": "CO₂ Digital Twin API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}