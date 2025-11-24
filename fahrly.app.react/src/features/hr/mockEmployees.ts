import { Employee } from './types'

export const mockEmployees: Employee[] = [
  {
    id: '1',
    firstName: 'Max',
    lastName: 'Mustermann',
    role: 'Fahrer',
    department: 'Logistik',
    status: 'Aktiv',
    phone: '+49 151 12345678',
    email: 'max.mustermann@fahrly.de',
    startDate: '2020-01-15',
    salaryType: 'Stundenlohn',
    hourlyRate: 18.5,
    assignedVehicle: 'VW Caddy (B-AB 1234)',
    licenseExpiry: '2026-12-31',
    idExpiry: '2027-05-20',
  },
  {
    id: '2',
    firstName: 'Anna',
    lastName: 'Schmidt',
    role: 'Fahrer',
    department: 'Logistik',
    status: 'Aktiv',
    phone: '+49 151 87654321',
    email: 'anna.schmidt@fahrly.de',
    startDate: '2021-03-01',
    salaryType: 'Gehalt',
    monthlySalary: 3200,
    assignedVehicle: 'Mercedes Sprinter (M-XY 5678)',
    documentsMissing: ['Führerschein', 'Arbeitsvertrag'],
    licenseExpiry: '2025-02-15',
    idExpiry: '2026-08-10',
  },
  {
    id: '3',
    firstName: 'Thomas',
    lastName: 'Weber',
    role: 'Admin',
    department: 'Verwaltung',
    status: 'Inaktiv',
    phone: '+49 151 11223344',
    email: 'thomas.weber@fahrly.de',
    startDate: '2019-06-10',
    salaryType: 'Gehalt',
    monthlySalary: 4500,
    licenseExpiry: '2025-11-30',
    notes: 'Ehemaliger Dispatcher, jetzt inaktiv',
  },
]

let employeesStore: Employee[] = [...mockEmployees]

export function getEmployees(): Employee[] {
  return employeesStore
}

export function getEmployeeById(id: string): Employee | undefined {
  return employeesStore.find((e) => e.id === id)
}

export function addEmployee(employee: Employee): void {
  employeesStore.push(employee)
}

export function deleteEmployee(id: string): void {
  employeesStore = employeesStore.filter((e) => e.id !== id)
}

export function updateEmployee(employee: Employee): void {
  employeesStore = employeesStore.map((e) => (e.id === employee.id ? employee : e))
}

export function setEmployees(employees: Employee[]): void {
  employeesStore = employees
}

