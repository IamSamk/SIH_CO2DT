// Emission factor constants (kg CO2 per unit)
export const EMISSION_FACTORS = {
  ELECTRICITY_GRID: 0.82,  // kg CO2/kWh (India average)
  LPG: 2.98,              // kg CO2/kg
  NATURAL_GAS: 2.75,      // kg CO2/m³
  PETROL: 2.31,           // kg CO2/liter
  DIESEL: 2.68,           // kg CO2/liter
  COAL: 2.42,             // kg CO2/kg
} as const

// Helper function to calculate household emissions
export const calculateHouseholdEmissions = (
  electricityUsage: number,
  lpgUsage: number,
  vehicleType: string,
  vehicleKmPerMonth: number
) => {
  const electricityCo2 = electricityUsage * EMISSION_FACTORS.ELECTRICITY_GRID
  const lpgCo2 = lpgUsage * EMISSION_FACTORS.LPG
  
  let vehicleCo2 = 0
  if (vehicleType === 'petrol' || vehicleType === 'diesel') {
    // Assume 15 km/liter average efficiency
    const fuelConsumption = vehicleKmPerMonth / 15
    const factor = vehicleType === 'petrol' ? EMISSION_FACTORS.PETROL : EMISSION_FACTORS.DIESEL
    vehicleCo2 = fuelConsumption * factor
  }
  
  return {
    electricity: electricityCo2,
    lpg: lpgCo2,
    vehicle: vehicleCo2,
    total: electricityCo2 + lpgCo2 + vehicleCo2
  }
}

// Helper function to format numbers
export const formatNumber = (num: number, decimals: number = 1): string => {
  return num.toFixed(decimals)
}

// Helper function to format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Helper function to generate unique IDs
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Helper function to calculate distance between two points (Haversine formula)
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371e3 // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δφ = ((lat2 - lat1) * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c // Distance in meters
}

// Color schemes for different emission levels
export const getEmissionColor = (co2Amount: number): string => {
  if (co2Amount < 100) return '#4caf50' // Green - Low
  if (co2Amount < 200) return '#ff9800' // Orange - Medium
  return '#f44336' // Red - High
}

// Default map center (adjust based on your area of interest)
export const DEFAULT_MAP_CENTER = {
  lat: 28.6139, // New Delhi coordinates as example
  lng: 77.2090,
  zoom: 12
}