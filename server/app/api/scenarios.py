from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class Scenario(BaseModel):
    id: str
    name: str
    description: str
    created_at: datetime
    households: List[Dict[str, Any]]
    interventions: List[Dict[str, Any]]
    total_baseline_co2: float
    total_reduced_co2: float
    reduction_percentage: float

# In-memory storage for demo (replace with database in production)
scenarios_db: Dict[str, Scenario] = {}

@router.post("/", response_model=Scenario)
async def create_scenario(scenario_data: Dict[str, Any]):
    """Create a new scenario"""
    scenario_id = f"scenario_{len(scenarios_db) + 1}"
    
    scenario = Scenario(
        id=scenario_id,
        name=scenario_data.get("name", "New Scenario"),
        description=scenario_data.get("description", ""),
        created_at=datetime.now(),
        households=scenario_data.get("households", []),
        interventions=scenario_data.get("interventions", []),
        total_baseline_co2=scenario_data.get("total_baseline_co2", 0),
        total_reduced_co2=scenario_data.get("total_reduced_co2", 0),
        reduction_percentage=scenario_data.get("reduction_percentage", 0)
    )
    
    scenarios_db[scenario_id] = scenario
    return scenario

@router.get("/", response_model=List[Scenario])
async def get_scenarios():
    """Get all scenarios"""
    return list(scenarios_db.values())

@router.get("/{scenario_id}", response_model=Scenario)
async def get_scenario(scenario_id: str):
    """Get a specific scenario"""
    if scenario_id not in scenarios_db:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return scenarios_db[scenario_id]

@router.delete("/{scenario_id}")
async def delete_scenario(scenario_id: str):
    """Delete a scenario"""
    if scenario_id not in scenarios_db:
        raise HTTPException(status_code=404, detail="Scenario not found")
    del scenarios_db[scenario_id]
    return {"message": "Scenario deleted successfully"}