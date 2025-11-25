import type { TimeEntry } from "@/app/(routes)/hr/_types";

export const mockTimeEntries: TimeEntry[] = [
  {
    id: "t1",
    employeeId: "e1",
    employeeName: "Max Mustermann",
    date: "2025-11-25",
    startTime: "08:00",
    endTime: "16:30",
    totalMinutes: 510,
    notes: "Frühschicht",
    status: "Offen",
    createdAt: "2025-11-25",
  },
  {
    id: "t2",
    employeeId: "e2",
    employeeName: "Anna Schulz",
    date: "2025-11-25",
    startTime: "09:00",
    endTime: "17:00",
    totalMinutes: 480,
    notes: null,
    status: "Genehmigt",
    createdAt: "2025-11-25",
  },
];

