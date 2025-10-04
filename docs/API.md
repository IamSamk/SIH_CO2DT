# API Documentation

## Base URL
```
http://localhost:8000/api
```

## Endpoints

### Emissions

#### Calculate Household Emissions
```http
POST /emissions/calculate/household
```

**Request Body:**
```json
{
  "location": {"lat": 28.6139, "lng": 77.2090},
  "residents": 4,
  "electricity_usage": 300,
  "lpg_usage": 15,
  "vehicle_type": "petrol",
  "vehicle_km_per_month": 500
}
```

**Response:**
```json
{
  "total_co2": 289.5,
  "breakdown": {
    "electricity": 246.0,
    "lpg": 44.7,
    "vehicle": 76.8
  },
  "location": {"lat": 28.6139, "lng": 77.2090}
}
```

#### Get Emission Factors
```http
GET /emissions/factors
```

### Households Management

#### Get All Households
```http
GET /households
```

#### Create Household
```http
POST /households
```

#### Update Household
```http
PUT /households/{id}
```

#### Delete Household
```http
DELETE /households/{id}
```

### Interventions Management

#### Get Intervention Types
```http
GET /interventions/types
```

#### Get All Interventions
```http
GET /interventions
```

#### Create Intervention
```http
POST /interventions
```

### Scenarios Management

#### Get All Scenarios
```http
GET /scenarios
```

#### Create Scenario
```http
POST /scenarios
```

#### Get Scenario by ID
```http
GET /scenarios/{id}
```

#### Delete Scenario
```http
DELETE /scenarios/{id}
```