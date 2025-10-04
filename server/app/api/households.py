from fastapi import APIRouter
from typing import List, Dict
from pydantic import BaseModel

router = APIRouter()

class Household(BaseModel):
    id: str
    location: Dict[str, float]
    residents: int
    electricity_usage: float
    lpg_usage: float
    vehicle_type: str
    vehicle_km_per_month: float
    estimated_co2: float

# In-memory storage for demo
households_db: Dict[str, Household] = {}

@router.post("/", response_model=Household)
async def create_household(household: Household):
    """Add a new household"""
    households_db[household.id] = household
    return household

@router.get("/", response_model=List[Household])
async def get_households():
    """Get all households"""
    return list(households_db.values())

@router.put("/{household_id}", response_model=Household)
async def update_household(household_id: str, household: Household):
    """Update a household"""
    households_db[household_id] = household
    return household

@router.delete("/{household_id}")
async def delete_household(household_id: str):
    """Delete a household"""
    if household_id in households_db:
        del households_db[household_id]
    return {"message": "Household deleted"}