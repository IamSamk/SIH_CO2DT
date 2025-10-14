import axios from 'axios'
import { Household, Intervention, Scenario, EmissionResult, InterventionType } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Emissions API
export const emissionsApi = {
  calculateHousehold: async (householdData: Omit<Household, 'id' | 'estimatedCo2'>): Promise<EmissionResult> => {
    const response = await api.post('/emissions/calculate/household', {
      location: householdData.location,
      residents: householdData.residents,
      electricity_usage: householdData.electricityUsage,
      lpg_usage: householdData.lpgUsage,
      vehicle_type: householdData.vehicleType,
      vehicle_km_per_month: householdData.vehicleKmPerMonth,
    })
    return response.data
  },

  getEmissionFactors: async (): Promise<Record<string, number>> => {
    const response = await api.get('/emissions/factors')
    return response.data
  },
}

// Households API
export const householdsApi = {
  getAll: async (): Promise<Household[]> => {
    const response = await api.get('/households')
    return response.data
  },

  create: async (household: Household): Promise<Household> => {
    const response = await api.post('/households', household)
    return response.data
  },

  update: async (id: string, household: Household): Promise<Household> => {
    const response = await api.put(`/households/${id}`, household)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/households/${id}`)
  },
}

// Interventions API
export const interventionsApi = {
  getAll: async (): Promise<Intervention[]> => {
    const response = await api.get('/interventions')
    return response.data
  },

  getTypes: async (): Promise<Record<string, InterventionType>> => {
    const response = await api.get('/interventions/types')
    return response.data
  },

  create: async (intervention: Intervention): Promise<Intervention> => {
    const response = await api.post('/interventions', intervention)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/interventions/${id}`)
  },
}

// Scenarios API
export const scenariosApi = {
  getAll: async (): Promise<Scenario[]> => {
    const response = await api.get('/scenarios')
    return response.data
  },

  getById: async (id: string): Promise<Scenario> => {
    const response = await api.get(`/scenarios/${id}`)
    return response.data
  },

  create: async (scenarioData: Partial<Scenario>): Promise<Scenario> => {
    const response = await api.post('/scenarios', scenarioData)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/scenarios/${id}`)
  },
}