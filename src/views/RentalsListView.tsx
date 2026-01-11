"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";
import { MoneyCell } from "@/components/ui/MoneyCell";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useRentalsStore } from "@/state/rentals.store";
import { CreateRentalModal } from "@/views/modals/CreateRentalModal";
import type { RentalRow } from "@/contracts/rentals";

export function RentalsListView() {
  const { rentals } = useRentalsStore();
  const [statusFilter, setStatusFilter] = useState<RentalRow["status"] | "ALL">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredRentals = useMemo(() => {
    if (statusFilter === "ALL") {
      return rentals;
    }
    return rentals.filter((r) => r.status === statusFilter);
  }, [rentals, statusFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const columns: TableColumn<RentalRow>[] = [
    {
      key: "id",
      header: "Rental ID",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium">{row.id}</span>
      ),
    },
    {
      key: "vehicleId",
      header: "Vehicle",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.vehicleId}</span>
      ),
    },
    {
      key: "customerId",
      header: "Customer",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.customerId}</span>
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
      key: "dates",
      header: "Rental Period",
      render: (row) => (
        <span className="text-[var(--text-secondary)] text-sm">
          {formatDate(row.startDate)} - {formatDate(row.endDate)}
        </span>
      ),
    },
    {
      key: "totalAmount",
      header: "Total Amount",
      render: (row) => (
        <MoneyCell amount={row.totalAmount.amount} currency={row.totalAmount.currency} />
      ),
      align: "right",
    },
    {
      key: "pickupLocation",
      header: "Pickup",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.pickupLocation}</span>
      ),
    },
  ];

  const statusOptions: Array<{ label: string; value: RentalRow["status"] | "ALL" }> = [
    { label: "All Statuses", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Active", value: "ACTIVE" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Cancelled", value: "CANCELLED" },
  ];

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Rentals"
        subtitle="Manage rental bookings"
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
            New Rental
          </button>
        }
      />
      <div className="overflow-x-auto">
        <Table
          columns={columns}
          rows={filteredRentals}
          getRowKey={(row) => row.id}
          emptyLabel="No rentals found"
        />
      </div>
      <CreateRentalModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}

