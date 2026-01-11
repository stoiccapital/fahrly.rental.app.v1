// Dashboard domain contract
// Read model for dashboard KPIs and recent activity

import type { VehicleRow } from "./fleet";
import type { RentalRow } from "./rentals";
import type { InvoiceRow } from "./billing";
import type { Money } from "./fleet";

export type DashboardKPI = {
  label: string;
  value: string | number;
  change?: {
    value: number;
    trend: "up" | "down" | "neutral";
  };
  format?: "currency" | "number" | "percentage";
};

export type DashboardModel = {
  kpis: DashboardKPI[];
  recentRentals: RentalRow[];
  recentInvoices: InvoiceRow[];
  vehiclesByStatus: {
    status: VehicleRow["status"];
    count: number;
  }[];
  revenue: {
    total: Money;
    thisMonth: Money;
    lastMonth: Money;
  };
  activeRentals: number;
  availableVehicles: number;
};

