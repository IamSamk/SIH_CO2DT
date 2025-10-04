export interface Household {
  id: string
  location: {
    lat: number
    lng: number
  }
  residents: number
  electricityUsage: number  // kWh/month
  lpgUsage: number         // kg/month
  vehicleType: 'petrol' | 'diesel' | 'electric' | 'none'
  vehicleKmPerMonth: number
  estimatedCo2: number     // kg CO2/month
}

export interface Intervention {
  id: string
  type: 'biofilter' | 'vertical_garden' | 'scrubber' | 'solar_panel'
  location: {
    lat: number
    lng: number
  }
  capacity: number         // CO2 reduction capacity (kg/month)
  cost: number            // Cost in ₹
  coverageRadius: number  // meters
  description: string
}

export interface Scenario {
  id: string
  name: string
  description: string
  createdAt: string
  households: Household[]
  interventions: Intervention[]
  totalBaselineCo2: number
  totalReducedCo2: number
  reductionPercentage: number
}

export interface EmissionResult {
  totalCo2: number
  breakdown: {
    electricity: number
    lpg: number
    vehicle: number
  }
  location: {
    lat: number
    lng: number
  }
}

export interface InterventionType {
  name: string
  capacityPerUnit: number
  costPerUnit: number
  coverageRadius: number
  description: string
}