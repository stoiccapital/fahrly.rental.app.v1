export type MaintenanceType =
  | "Inspektion"
  | "Ölwechsel"
  | "Reparatur"
  | "Reifenwechsel"
  | "TÜV"
  | "Sonstiges";

export type MaintenanceStatus =
  | "Offen"
  | "In Arbeit"
  | "Abgeschlossen"
  | "Kritisch";

export type MaintenancePriority =
  | "Niedrig"
  | "Mittel"
  | "Hoch"
  | "Kritisch";

export type MaintenanceJob = {
  id: string;
  vehicleId: string;
  vehicleName: string;        // e.g., "VW Caddy"
  type: MaintenanceType;
  status: MaintenanceStatus;
  priority: MaintenancePriority;
  dueDate?: string;           // Fälligkeitsdatum (YYYY-MM-DD)
  createdAt: string;          // Erstellungsdatum
  completedAt?: string;       // Abschlussdatum
  kmAtService?: number;       // KM zum Zeitpunkt der Wartung
  estimatedCost?: number;     // EUR
  actualCost?: number;        // EUR
  provider?: string;          // Werkstatt/Anbieter
  invoiceNumber?: string;
  notes?: string;

  attachments?: { id: string; name: string; url?: string }[]; // placeholder only
};

