"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";
import { MoneyCell } from "@/components/ui/MoneyCell";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useFleetStore } from "@/state/fleet.store";
import { CreateVehicleModal } from "@/views/modals/CreateVehicleModal";
import type { VehicleRow } from "@/contracts/fleet";

export function VehiclesListView() {
  const { vehicles } = useFleetStore();
  const [statusFilter, setStatusFilter] = useState<VehicleRow["status"] | "ALL">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredVehicles = useMemo(() => {
    if (statusFilter === "ALL") {
      return vehicles;
    }
    return vehicles.filter((v) => v.status === statusFilter);
  }, [vehicles, statusFilter]);

  const columns: TableColumn<VehicleRow>[] = [
    {
      key: "licensePlate",
      header: "License Plate",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium">{row.licensePlate}</span>
      ),
    },
    {
      key: "makeModel",
      header: "Make & Model",
      render: (row) => (
        <span className="text-[var(--text-primary)]">
          {row.make} {row.model}
        </span>
      ),
    },
    {
      key: "year",
      header: "Year",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.year}</span>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.type}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.status}</span>
      ),
    },
    {
      key: "dailyRate",
      header: "Daily Rate",
      render: (row) => (
        <MoneyCell amount={row.dailyRate.amount} currency={row.dailyRate.currency} />
      ),
      align: "right",
    },
    {
      key: "location",
      header: "Location",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.location}</span>
      ),
    },
  ];

  const statusOptions: Array<{ label: string; value: VehicleRow["status"] | "ALL" }> = [
    { label: "All Statuses", value: "ALL" },
    { label: "Available", value: "AVAILABLE" },
    { label: "Rented", value: "RENTED" },
    { label: "Maintenance", value: "MAINTENANCE" },
    { label: "Damaged", value: "DAMAGED" },
    { label: "Retired", value: "RETIRED" },
  ];

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Vehicles"
        subtitle="Manage your fleet"
        secondaryActions={
          <DropdownMenu
            trigger={
              <button
                type="button"
                className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
              >
                Filter: {statusFilter === "ALL" ? "All Statuses" : statusFilter}
              </button>
            }
            items={statusOptions.map((opt) => ({
              label: opt.label,
              onClick: () => setStatusFilter(opt.value),
            }))}
          />
        }
        primaryActions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
          >
            Add Vehicle
          </button>
        }
      />
      <div className="overflow-x-auto">
        <Table
          columns={columns}
          rows={filteredVehicles}
          getRowKey={(row) => row.id}
          emptyLabel="No vehicles found"
        />
      </div>
      <CreateVehicleModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}

