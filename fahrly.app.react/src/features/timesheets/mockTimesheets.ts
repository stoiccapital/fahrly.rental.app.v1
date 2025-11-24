import { TimesheetEntry } from './types'

export const mockTimesheets: TimesheetEntry[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-15',
    startTime: '08:00',
    endTime: '17:00',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: 'Reguläre Fahrt',
    status: 'Offen',
    createdAt: '2024-12-15T18:00:00Z',
    updatedAt: '2024-12-15T18:00:00Z',
  },
  {
    id: '2',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-14',
    startTime: '08:30',
    endTime: '17:30',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: '',
    status: 'Eingereicht',
    createdAt: '2024-12-14T18:00:00Z',
    updatedAt: '2024-12-14T18:30:00Z',
  },
  {
    id: '3',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-13',
    startTime: '09:00',
    endTime: '18:00',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: 'Überstunden',
    status: 'Genehmigt',
    createdAt: '2024-12-13T18:00:00Z',
    updatedAt: '2024-12-14T10:00:00Z',
  },
  {
    id: '4',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-12',
    startTime: '08:00',
    endTime: '16:00',
    breakMinutes: 30,
    hours: 7.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: '',
    status: 'Offen',
    createdAt: '2024-12-12T17:00:00Z',
    updatedAt: '2024-12-12T17:00:00Z',
  },
  {
    id: '5',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-11',
    startTime: '07:30',
    endTime: '15:30',
    breakMinutes: 30,
    hours: 7.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: 'Frühschicht',
    status: 'Eingereicht',
    createdAt: '2024-12-11T16:00:00Z',
    updatedAt: '2024-12-11T16:30:00Z',
  },
  {
    id: '6',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-15',
    startTime: '08:00',
    endTime: '17:00',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: '',
    status: 'Offen',
    createdAt: '2024-12-15T18:00:00Z',
    updatedAt: '2024-12-15T18:00:00Z',
  },
  {
    id: '7',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-14',
    startTime: '08:30',
    endTime: '17:30',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: 'Langstrecke',
    status: 'Eingereicht',
    createdAt: '2024-12-14T18:00:00Z',
    updatedAt: '2024-12-14T18:30:00Z',
  },
  {
    id: '8',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-13',
    startTime: '09:00',
    endTime: '18:00',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: '',
    status: 'Abgelehnt',
    createdAt: '2024-12-13T18:00:00Z',
    updatedAt: '2024-12-14T09:00:00Z',
  },
  {
    id: '9',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-12',
    startTime: '08:00',
    endTime: '16:00',
    breakMinutes: 30,
    hours: 7.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: 'Kurzschicht',
    status: 'Offen',
    createdAt: '2024-12-12T17:00:00Z',
    updatedAt: '2024-12-12T17:00:00Z',
  },
  {
    id: '10',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-11',
    startTime: '07:00',
    endTime: '15:00',
    breakMinutes: 30,
    hours: 7.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: '',
    status: 'Eingereicht',
    createdAt: '2024-12-11T16:00:00Z',
    updatedAt: '2024-12-11T16:30:00Z',
  },
  {
    id: '11',
    employeeId: '1',
    employeeName: 'Max Mustermann',
    date: '2024-12-10',
    startTime: '08:00',
    endTime: '17:00',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'VW Caddy (B-AB 1234)',
    notes: '',
    status: 'Eingereicht',
    createdAt: '2024-12-10T18:00:00Z',
    updatedAt: '2024-12-10T18:30:00Z',
  },
  {
    id: '12',
    employeeId: '2',
    employeeName: 'Anna Schmidt',
    date: '2024-12-10',
    startTime: '08:30',
    endTime: '17:30',
    breakMinutes: 30,
    hours: 8.5,
    vehicleId: 'Mercedes Sprinter (M-XY 5678)',
    notes: 'Reguläre Fahrt',
    status: 'Offen',
    createdAt: '2024-12-10T18:00:00Z',
    updatedAt: '2024-12-10T18:00:00Z',
  },
]

let timesheetsStore: TimesheetEntry[] = [...mockTimesheets]

export function getTimesheets(): TimesheetEntry[] {
  return timesheetsStore
}

export function getTimesheetById(id: string): TimesheetEntry | undefined {
  return timesheetsStore.find((t) => t.id === id)
}

export function getTimesheetsByEmployeeId(employeeId: string): TimesheetEntry[] {
  return timesheetsStore.filter((t) => t.employeeId === employeeId)
}

export function addTimesheet(timesheet: TimesheetEntry): void {
  timesheetsStore.push(timesheet)
}

export function deleteTimesheet(id: string): void {
  timesheetsStore = timesheetsStore.filter((t) => t.id !== id)
}

export function updateTimesheet(timesheet: TimesheetEntry): void {
  timesheetsStore = timesheetsStore.map((t) => (t.id === timesheet.id ? timesheet : t))
}

export function setTimesheets(timesheets: TimesheetEntry[]): void {
  timesheetsStore = timesheets
}

