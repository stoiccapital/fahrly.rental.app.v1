export type VehicleStatus = "Aktiv" | "Inaktiv" | "Wartung";

export type Vehicle = {
  id: string;
  name: string;
  category: string;
  driver: string;
  status: VehicleStatus;
  km: number;
  compliance: {
    versicherung: string; // YYYY-MM-DD
    tuev: string; // YYYY-MM-DD
    provider?: string;
    policyNumber?: string;
    insuranceCompany?: string;
    notes?: string;
  };
  // Detail fields
  licensePlate: string;
  nextService: string; // YYYY-MM-DD
  vin: string;
  year: number;
  color: string;
  fuel: string;
  ownership: "Firma" | "Leasing" | "Privat";
  telematicsProvider: "Samsara" | "None";
};

export type MaintenanceStatus = "Geplant" | "In Bearbeitung" | "Abgeschlossen" | "Offen";

export type MaintenancePriority = "Niedrig" | "Mittel" | "Hoch";

export type Maintenance = {
  id: string;
  vehicleId?: string;
  vehicleName: string;

  type: string; // e.g., TÜV, Ölwechsel
  status: MaintenanceStatus;
  priority: MaintenancePriority;

  createdAt: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  completedAt?: string | null; // YYYY-MM-DD or null

  estimatedCost: number;
  actualCost?: number | null;

  kmAtMaintenance?: number | null;

  provider?: string; // Werkstatt/Anbieter
  invoiceNumber?: string | null;

  notes?: string | null;
};

