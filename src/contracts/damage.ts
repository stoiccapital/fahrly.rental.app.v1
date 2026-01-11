// Damage domain contract
// Branded ID types for damage reports

import type { VehicleId } from "./fleet";
import type { RentalId } from "./rentals";

export type DamageReportId = string & { readonly __brand: "DamageReportId" };

export type DamageReportType = "HANDOVER" | "RETURN";

export type DamageSeverity = "MINOR" | "MODERATE" | "MAJOR" | "TOTAL";

export type DamageZone =
  | "FRONT_BUMPER"
  | "REAR_BUMPER"
  | "FRONT_LEFT"
  | "FRONT_RIGHT"
  | "REAR_LEFT"
  | "REAR_RIGHT"
  | "ROOF"
  | "WINDSHIELD"
  | "INTERIOR"
  | "TIRES"
  | "OTHER";

export type DamageChecklistItem = {
  zone: DamageZone;
  description: string;
  severity: DamageSeverity;
  notes?: string;
};

export type DamageReport = {
  id: DamageReportId;
  type: DamageReportType;
  vehicleId: VehicleId;
  rentalId: RentalId | null;
  checklist: DamageChecklistItem[];
  notes?: string;
  attachments: string[]; // Attachment refs (URLs or file paths)
  reportedBy: string;
  reportedAt: string;
  // Optional delta fields for tracking changes
  previousReportId?: DamageReportId;
  damageDelta?: {
    new: DamageChecklistItem[];
    resolved: DamageChecklistItem[];
  };
  createdAt: string;
  updatedAt: string;
};

export type DamageReportRow = DamageReport;

