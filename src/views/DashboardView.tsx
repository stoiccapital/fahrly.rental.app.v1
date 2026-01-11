"use client";

import React, { useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Card } from "@/components/ui/Card";
import { Table, TableColumn } from "@/components/ui/Table";
import { MoneyCell } from "@/components/ui/MoneyCell";
import { useFleetStore } from "@/state/fleet.store";
import { useRentalsStore } from "@/state/rentals.store";
import { useBillingStore } from "@/state/billing.store";
import type { RentalRow } from "@/contracts/rentals";
import type { InvoiceRow } from "@/contracts/billing";

export function DashboardView() {
  const { vehicles } = useFleetStore();
  const { rentals } = useRentalsStore();
  const { invoices } = useBillingStore();

  const dashboard = useMemo(() => {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

    const thisMonthInvoices = invoices.filter((inv) => {
      const invDate = new Date(inv.issueDate);
      return invDate.getMonth() === thisMonth && invDate.getFullYear() === thisYear;
    });

    const lastMonthInvoices = invoices.filter((inv) => {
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

    const totalRevenue = invoices.filter((inv) => inv.status === "PAID").reduce(
      (acc, inv) => {
        if (acc.currency === inv.currency) {
          return { ...acc, amount: acc.amount + inv.total.amount };
        }
        return acc;
      },
      { amount: 0, currency: "EUR" as const }
    );

    const vehiclesByStatus = vehicles.reduce(
      (acc, vehicle) => {
        const existing = acc.find((item) => item.status === vehicle.status);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ status: vehicle.status, count: 1 });
        }
        return acc;
      },
      [] as Array<{ status: typeof vehicles[0]["status"]; count: number }>
    );

    const recentRentals = [...rentals]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const recentInvoices = [...invoices]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const activeRentals = rentals.filter((r) => r.status === "ACTIVE").length;
    const availableVehicles = vehicles.filter((v) => v.status === "AVAILABLE").length;
    const totalRentals = rentals.length;
    const completedRentals = rentals.filter((r) => r.status === "COMPLETED").length;

    const revenueChange =
      lastMonthRevenue.amount > 0
        ? ((thisMonthRevenue.amount - lastMonthRevenue.amount) / lastMonthRevenue.amount) * 100
        : 0;

    return {
      kpis: [
        {
          label: "Total Revenue",
          value: totalRevenue.amount,
          format: "currency" as const,
        },
        {
          label: "Active Rentals",
          value: activeRentals,
          format: "number" as const,
        },
        {
          label: "Available Vehicles",
          value: availableVehicles,
          format: "number" as const,
        },
        {
          label: "Completion Rate",
          value: totalRentals > 0 ? (completedRentals / totalRentals) * 100 : 0,
          format: "percentage" as const,
          change: {
            value: Math.abs(revenueChange),
            trend: revenueChange >= 0 ? ("up" as const) : ("down" as const),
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
  }, [vehicles, rentals, invoices]);

  const formatKPIValue = (kpi: typeof dashboard.kpis[0]) => {
    if (kpi.format === "currency") {
      // For KPI cards, we'll use a simple format since MoneyCell is for tables
      return `€${(kpi.value as number).toFixed(2)}`;
    }
    if (kpi.format === "percentage") {
      return `${(kpi.value as number).toFixed(1)}%`;
    }
    return kpi.value.toString();
  };

  const rentalColumns: TableColumn<RentalRow>[] = [
    {
      key: "id",
      header: "Rental ID",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium text-sm">{row.id}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <span className="text-[var(--text-secondary)] text-sm">{row.status}</span>
      ),
    },
    {
      key: "totalAmount",
      header: "Amount",
      render: (row) => (
        <MoneyCell amount={row.totalAmount.amount} currency={row.totalAmount.currency} />
      ),
      align: "right",
    },
  ];

  const invoiceColumns: TableColumn<InvoiceRow>[] = [
    {
      key: "invoiceNumber",
      header: "Invoice #",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium text-sm">{row.invoiceNumber}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <span className="text-[var(--text-secondary)] text-sm">{row.status}</span>
      ),
    },
    {
      key: "total",
      header: "Amount",
      render: (row) => (
        <MoneyCell amount={row.total.amount} currency={row.total.currency} />
      ),
      align: "right",
    },
  ];

  const DashboardIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-6 h-6 text-[var(--text-primary)]"
    >
      <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"></path>
    </svg>
  );

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your car rental operations"
        secondaryActions={<DashboardIcon />}
      />
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gutter-md)] mb-[var(--gutter-lg)]">
        {dashboard.kpis.map((kpi, index) => (
          <Card key={index} title={kpi.label}>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[var(--text-primary)]">
                {formatKPIValue(kpi)}
              </span>
              {kpi.change && (
                <span
                  className={`text-sm ${
                    kpi.change.trend === "up"
                      ? "text-green-600"
                      : kpi.change.trend === "down"
                      ? "text-red-600"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {kpi.change.trend === "up" ? "↑" : kpi.change.trend === "down" ? "↓" : "→"}{" "}
                  {kpi.change.value.toFixed(1)}%
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--gutter-md)]">
        <Card title="Recent Rentals">
          <div className="overflow-x-auto">
            <Table
              columns={rentalColumns}
              rows={dashboard.recentRentals}
              getRowKey={(row) => row.id}
              emptyLabel="No recent rentals"
            />
          </div>
        </Card>
        <Card title="Recent Invoices">
          <div className="overflow-x-auto">
            <Table
              columns={invoiceColumns}
              rows={dashboard.recentInvoices}
              getRowKey={(row) => row.id}
              emptyLabel="No recent invoices"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
