export type EmployeeStatus = "Aktiv" | "Inaktiv";

export type SalaryType = "Stundenlohn" | "Monatsgehalt";

export type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  contact: {
    phone: string;
    email: string;
  };
  assignedVehicle?: string | null; // e.g. "VW Caddy (B-AB 1234)"
  startDate: string; // YYYY-MM-DD
  salary: {
    type: SalaryType;
    amount: number; // hourly or monthly
    currency: "EUR";
  };
  compliance?: {
    notes?: string | null;
  };
};

export type TimeEntryStatus = "Offen" | "Genehmigt" | "Abgelehnt";

export type TimeEntry = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  totalMinutes: number;
  notes?: string | null;
  status: TimeEntryStatus;
  createdAt: string; // YYYY-MM-DD
};

