from fastapi import APIRouter
from typing import List, Dict
from pydantic import BaseModel

router = APIRouter()

class Intervention(BaseModel):
    id: str
    type: str  # "biofilter", "vertical_garden", "scrubber", "solar_panel"
    location: Dict[str, float]
    capacity: float  # CO2 reduction capacity (kg/month)
    cost: float
    coverage_radius: float  # meters
    description: str

# In-memory storage for demo
interventions_db: Dict[str, Intervention] = {}

# Predefined intervention types with their characteristics
INTERVENTION_TYPES = {
    "biofilter": {
        "name": "Biofilter System",
        "capacity_per_unit": 50,  # kg CO2/month
        "cost_per_unit": 25000,   # ₹
        "coverage_radius": 100,   # meters
        "description": "Natural air filtration using plants and microorganisms"
    },
    "vertical_garden": {
        "name": "Vertical Garden",
        "capacity_per_unit": 30,
        "cost_per_unit": 15000,
        "coverage_radius": 50,
        "description": "Living wall system for air purification"
    },
    "scrubber": {
        "name": "CO₂ Scrubber Unit",
        "capacity_per_unit": 100,
        "cost_per_unit": 75000,
        "coverage_radius": 200,
        "description": "Mechanical CO₂ capture and storage system"
    },
    "solar_panel": {
        "name": "Solar Panel Array",
        "capacity_per_unit": 80,  # Reduces grid electricity emissions
        "cost_per_unit": 50000,
        "coverage_radius": 150,
        "description": "Clean energy generation to offset grid electricity"
    }
}

@router.get("/types")
async def get_intervention_types():
    """Get available intervention types"""
    return INTERVENTION_TYPES

@router.post("/", response_model=Intervention)
async def create_intervention(intervention: Intervention):
    """Add a new intervention"""
    interventions_db[intervention.id] = intervention
    return intervention

@router.get("/", response_model=List[Intervention])
async def get_interventions():
    """Get all interventions"""
    return list(interventions_db.values())

@router.delete("/{intervention_id}")
async def delete_intervention(intervention_id: str):
    """Delete an intervention"""
    if intervention_id in interventions_db:
        del interventions_db[intervention_id]
    return {"message": "Intervention deleted"}