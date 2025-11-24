export type VehicleStatus = "Aktiv" | "Außer Betrieb" | "In Wartung";

export type Vehicle = {
  id: string;
  name: string;              // e.g., "VW Caddy"
  plate: string;             // Kennzeichen
  category: string;          // e.g., "Kleinbus"
  driver: string;            // Zugewiesener Fahrer
  status: VehicleStatus;
  km: number;                // Kilometerstand numeric
  nextMaintenance?: string;  // date or "—"
  insuranceExpiry?: string;  // date string
  tuvExpiry?: string;        // date string
  vin?: string;
  year?: number;
  color?: string;
  fuel?: string;
  ownership?: "Firma" | "Leasing" | "Privat";
  insuranceProvider?: string;
  insurancePolicy?: string;
  notes?: string;
  telematicsProvider?: "Samsara" | "None";
};

