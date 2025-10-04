from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "CO₂ Digital Twin"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    # Database
    DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/co2_twin"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379"
    
    # CORS
    ALLOWED_HOSTS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    
    # Mapbox
    MAPBOX_ACCESS_TOKEN: str = ""
    
    # Emission factors (kg CO2 per unit)
    EMISSION_FACTORS: dict = {
        "electricity_grid": 0.82,  # kg CO2/kWh (India average)
        "lpg": 2.98,              # kg CO2/kg
        "natural_gas": 2.75,      # kg CO2/m³
        "petrol": 2.31,           # kg CO2/liter
        "diesel": 2.68,           # kg CO2/liter
        "coal": 2.42,             # kg CO2/kg
    }
    
    class Config:
        env_file = ".env"

settings = Settings()