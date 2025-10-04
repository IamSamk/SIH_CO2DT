from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from pydantic import BaseModel
import numpy as np
from app.core.config import settings

router = APIRouter()

class HouseholdData(BaseModel):
    location: Dict[str, float]  # {"lat": float, "lng": float}
    residents: int
    electricity_usage: float  # kWh/month
    lpg_usage: float         # kg/month
    vehicle_type: str        # "petrol", "diesel", "electric", "none"
    vehicle_km_per_month: float

class EmissionResult(BaseModel):
    total_co2: float
    breakdown: Dict[str, float]
    location: Dict[str, float]

@router.post("/calculate/household", response_model=EmissionResult)
async def calculate_household_emissions(data: HouseholdData):
    """Calculate CO₂ emissions for a household"""
    try:
        factors = settings.EMISSION_FACTORS
        
        # Calculate emissions by source
        electricity_co2 = data.electricity_usage * factors["electricity_grid"]
        lpg_co2 = data.lpg_usage * factors["lpg"]
        
        # Vehicle emissions (assuming average fuel efficiency)
        vehicle_co2 = 0
        if data.vehicle_type in ["petrol", "diesel"]:
            # Assume 15 km/liter average efficiency
            fuel_consumption = data.vehicle_km_per_month / 15
            vehicle_co2 = fuel_consumption * factors[data.vehicle_type]
        
        breakdown = {
            "electricity": electricity_co2,
            "lpg": lpg_co2,
            "vehicle": vehicle_co2,
        }
        
        total_co2 = sum(breakdown.values())
        
        return EmissionResult(
            total_co2=total_co2,
            breakdown=breakdown,
            location=data.location
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/factors")
async def get_emission_factors():
    """Get current emission factors"""
    return settings.EMISSION_FACTORS