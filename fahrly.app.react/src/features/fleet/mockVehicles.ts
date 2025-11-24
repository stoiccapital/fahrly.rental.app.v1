import { Vehicle } from './types'

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    name: 'VW Caddy',
    plate: 'B-AB 1234',
    category: 'Kleinbus',
    driver: 'Max Mustermann',
    status: 'Aktiv',
    km: 145000,
    nextMaintenance: '2025-03-15',
    insuranceExpiry: '2025-12-23',
    tuvExpiry: '2026-06-30',
    vin: 'WV2ZZZ2KZCX123456',
    year: 2020,
    color: 'Weiß',
    fuel: 'Diesel',
    ownership: 'Firma',
    insuranceProvider: 'Allianz',
    insurancePolicy: 'POL-2024-001',
    telematicsProvider: 'None',
  },
  {
    id: '2',
    name: 'Mercedes Sprinter',
    plate: 'M-XY 5678',
    category: 'Transporter',
    driver: 'Anna Schmidt',
    status: 'Aktiv',
    km: 89000,
    nextMaintenance: '2025-02-10',
    insuranceExpiry: '2025-01-15',
    tuvExpiry: '2025-08-20',
    vin: 'WDB9066331N123456',
    year: 2021,
    color: 'Silber',
    fuel: 'Diesel',
    ownership: 'Leasing',
    insuranceProvider: 'HUK-Coburg',
    insurancePolicy: 'POL-2024-002',
    telematicsProvider: 'None',
  },
]

let vehiclesStore: Vehicle[] = [...mockVehicles]

export function getVehicles(): Vehicle[] {
  return vehiclesStore
}

export function getVehicleById(id: string): Vehicle | undefined {
  return vehiclesStore.find((v) => v.id === id)
}

export function addVehicle(vehicle: Vehicle): void {
  vehiclesStore.push(vehicle)
}

export function deleteVehicle(id: string): void {
  vehiclesStore = vehiclesStore.filter((v) => v.id !== id)
}

export function updateVehicle(vehicle: Vehicle): void {
  vehiclesStore = vehiclesStore.map((v) => (v.id === vehicle.id ? vehicle : v))
}

export function setVehicles(vehicles: Vehicle[]): void {
  vehiclesStore = vehicles
}

