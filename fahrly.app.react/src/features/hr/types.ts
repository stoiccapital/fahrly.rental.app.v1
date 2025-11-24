export type EmployeeStatus = "Aktiv" | "Inaktiv" | "Probezeit";

export type EmployeeRole = "Fahrer" | "Dispatcher" | "Admin" | "Backoffice";

export type Employee = {
  id: string;
  firstName: string;
  lastName: string;
  role: EmployeeRole;
  department?: string;            // optional
  status: EmployeeStatus;
  phone?: string;
  email?: string;

  startDate?: string;            // Eintrittsdatum
  salaryType?: "Stundenlohn" | "Gehalt";
  hourlyRate?: number;
  monthlySalary?: number;

  assignedVehicle?: string;      // e.g. "VW Caddy" or plate
  documentsMissing?: string[];   // e.g. ["Führerschein", "Arbeitsvertrag"]
  licenseExpiry?: string;        // Führerschein Ablauf
  idExpiry?: string;             // Aufenthaltstitel Ablauf

  notes?: string;
};

