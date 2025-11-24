export type TimesheetStatus = "Offen" | "Eingereicht" | "Genehmigt" | "Abgelehnt";

export type TimesheetEntry = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;             // YYYY-MM-DD
  startTime: string;        // "08:30"
  endTime: string;          // "17:00"
  breakMinutes?: number;    // default 0/30
  hours: number;            // computed (end-start-break)
  vehicleId?: string;       // optional for Fahrer
  notes?: string;
  status: TimesheetStatus;
  createdAt: string;
  updatedAt: string;
};

