import type { DashboardModel } from "@/contracts/dashboard";
import { VEHICLES_FIXTURE } from "./vehicles.fixture";
import { RENTALS_FIXTURE } from "./rentals.fixture";
import { INVOICES_FIXTURE } from "./invoices.fixture";

export function buildDashboardModel(): DashboardModel {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

  // Calculate revenue
  const thisMonthInvoices = INVOICES_FIXTURE.filter((inv) => {
    const invDate = new Date(inv.issueDate);
    return invDate.getMonth() === thisMonth && invDate.getFullYear() === thisYear;
  });

  const lastMonthInvoices = INVOICES_FIXTURE.filter((inv) => {
    const invDate = new Date(inv.issueDate);
    return invDate.getMonth() === lastMonth && invDate.getFullYear() === lastMonthYear;
  });

  const thisMonthRevenue = thisMonthInvoices.reduce(
    (acc, inv) => {
      if (acc.currency === inv.currency) {
        return { ...acc, amount: acc.amount + inv.total.amount };
      }
      return acc;
    },
    { amount: 0, currency: "EUR" as const }
  );

  const lastMonthRevenue = lastMonthInvoices.reduce(
    (acc, inv) => {
      if (acc.currency === inv.currency) {
        return { ...acc, amount: acc.amount + inv.total.amount };
      }
      return acc;
    },
    { amount: 0, currency: "EUR" as const }
  );

  const totalRevenue = INVOICES_FIXTURE.filter((inv) => inv.status === "PAID").reduce(
    (acc, inv) => {
      if (acc.currency === inv.currency) {
        return { ...acc, amount: acc.amount + inv.total.amount };
      }
      return acc;
    },
    { amount: 0, currency: "EUR" as const }
  );

  // Calculate vehicles by status
  const vehiclesByStatus = VEHICLES_FIXTURE.reduce(
    (acc, vehicle) => {
      const existing = acc.find((item) => item.status === vehicle.status);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ status: vehicle.status, count: 1 });
      }
      return acc;
    },
    [] as Array<{ status: typeof VEHICLES_FIXTURE[0]["status"]; count: number }>
  );

  // Get recent rentals (last 5)
  const recentRentals = [...RENTALS_FIXTURE]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Get recent invoices (last 5)
  const recentInvoices = [...INVOICES_FIXTURE]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Calculate KPIs
  const activeRentals = RENTALS_FIXTURE.filter((r) => r.status === "ACTIVE").length;
  const availableVehicles = VEHICLES_FIXTURE.filter((v) => v.status === "AVAILABLE").length;
  const totalRentals = RENTALS_FIXTURE.length;
  const completedRentals = RENTALS_FIXTURE.filter((r) => r.status === "COMPLETED").length;

  const revenueChange =
    lastMonthRevenue.amount > 0
      ? ((thisMonthRevenue.amount - lastMonthRevenue.amount) / lastMonthRevenue.amount) * 100
      : 0;

  return {
    kpis: [
      {
        label: "Total Revenue",
        value: totalRevenue.amount,
        format: "currency",
      },
      {
        label: "Active Rentals",
        value: activeRentals,
        format: "number",
      },
      {
        label: "Available Vehicles",
        value: availableVehicles,
        format: "number",
      },
      {
        label: "Completion Rate",
        value: totalRentals > 0 ? (completedRentals / totalRentals) * 100 : 0,
        format: "percentage",
        change: {
          value: Math.abs(revenueChange),
          trend: revenueChange >= 0 ? "up" : "down",
        },
      },
    ],
    recentRentals,
    recentInvoices,
    vehiclesByStatus,
    revenue: {
      total: totalRevenue,
      thisMonth: thisMonthRevenue,
      lastMonth: lastMonthRevenue,
    },
    activeRentals,
    availableVehicles,
  };
}

