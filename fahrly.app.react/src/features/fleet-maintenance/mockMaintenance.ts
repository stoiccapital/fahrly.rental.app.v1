import { MaintenanceJob } from './types'

const today = new Date()
const yesterday = new Date(today)
yesterday.setDate(yesterday.getDate() - 1)
const nextWeek = new Date(today)
nextWeek.setDate(nextWeek.getDate() + 7)
const twoWeeksAgo = new Date(today)
twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14)
const lastMonth = new Date(today)
lastMonth.setMonth(lastMonth.getMonth() - 1)

export const mockMaintenanceJobs: MaintenanceJob[] = [
  {
    id: '1',
    vehicleId: '1',
    vehicleName: 'VW Caddy',
    type: 'TÜV',
    status: 'Offen',
    priority: 'Hoch',
    dueDate: nextWeek.toISOString().split('T')[0],
    createdAt: twoWeeksAgo.toISOString().split('T')[0],
    estimatedCost: 120,
    provider: 'TÜV Nord',
    notes: 'TÜV-Prüfung steht an',
  },
  {
    id: '2',
    vehicleId: '2',
    vehicleName: 'Mercedes Sprinter',
    type: 'Ölwechsel',
    status: 'Kritisch',
    priority: 'Kritisch',
    dueDate: yesterday.toISOString().split('T')[0],
    createdAt: lastMonth.toISOString().split('T')[0],
    estimatedCost: 80,
    provider: 'Auto Service Berlin',
    notes: 'Überfällig - dringend durchführen',
  },
  {
    id: '3',
    vehicleId: '1',
    vehicleName: 'VW Caddy',
    type: 'Reparatur',
    status: 'In Arbeit',
    priority: 'Hoch',
    dueDate: today.toISOString().split('T')[0],
    createdAt: twoWeeksAgo.toISOString().split('T')[0],
    kmAtService: 145000,
    estimatedCost: 450,
    provider: 'Kfz-Werkstatt Müller',
    notes: 'Bremsen erneuern',
  },
  {
    id: '4',
    vehicleId: '2',
    vehicleName: 'Mercedes Sprinter',
    type: 'Inspektion',
    status: 'Abgeschlossen',
    priority: 'Mittel',
    dueDate: lastMonth.toISOString().split('T')[0],
    createdAt: lastMonth.toISOString().split('T')[0],
    completedAt: lastMonth.toISOString().split('T')[0],
    kmAtService: 89000,
    estimatedCost: 300,
    actualCost: 320,
    provider: 'Mercedes Service',
    invoiceNumber: 'INV-2024-001',
    notes: 'Jährliche Inspektion durchgeführt',
  },
]

let maintenanceStore: MaintenanceJob[] = [...mockMaintenanceJobs]

export function getMaintenanceJobs(): MaintenanceJob[] {
  return maintenanceStore
}

export function getMaintenanceJobById(id: string): MaintenanceJob | undefined {
  return maintenanceStore.find((j) => j.id === id)
}

export function addMaintenanceJob(job: MaintenanceJob): void {
  maintenanceStore.push(job)
}

export function deleteMaintenanceJob(id: string): void {
  maintenanceStore = maintenanceStore.filter((j) => j.id !== id)
}

export function updateMaintenanceJob(job: MaintenanceJob): void {
  maintenanceStore = maintenanceStore.map((j) => (j.id === job.id ? job : j))
}

export function setMaintenanceJobs(jobs: MaintenanceJob[]): void {
  maintenanceStore = jobs
}

