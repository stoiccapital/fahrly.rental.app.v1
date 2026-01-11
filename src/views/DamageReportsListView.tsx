"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useDamageStore } from "@/state/damage.store";
import { CreateDamageReportModal } from "@/views/modals/CreateDamageReportModal";
import type { DamageReportRow } from "@/contracts/damage";

export function DamageReportsListView() {
  const { reports } = useDamageStore();
  const [typeFilter, setTypeFilter] = useState<DamageReportRow["type"] | "ALL">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredReports = useMemo(() => {
    if (typeFilter === "ALL") {
      return reports;
    }
    return reports.filter((d) => d.type === typeFilter);
  }, [reports, typeFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const columns: TableColumn<DamageReportRow>[] = [
    {
      key: "id",
      header: "Report ID",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium">{row.id}</span>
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
      key: "vehicleId",
      header: "Vehicle",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.vehicleId}</span>
      ),
    },
    {
      key: "rentalId",
      header: "Rental",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">
          {row.rentalId || "N/A"}
        </span>
      ),
    },
    {
      key: "checklist",
      header: "Damage Items",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">
          {row.checklist.length} item{row.checklist.length !== 1 ? "s" : ""}
        </span>
      ),
    },
    {
      key: "reportedAt",
      header: "Reported",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{formatDate(row.reportedAt)}</span>
      ),
    },
    {
      key: "reportedBy",
      header: "Reported By",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.reportedBy}</span>
      ),
    },
  ];

  const typeOptions: Array<{ label: string; value: DamageReportRow["type"] | "ALL" }> = [
    { label: "All Types", value: "ALL" },
    { label: "Handover", value: "HANDOVER" },
    { label: "Return", value: "RETURN" },
  ];

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Damage Reports"
        subtitle="Track vehicle damage and inspections"
        secondaryActions={
          <DropdownMenu
            trigger={
              <button
                type="button"
                className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
              >
                Filter: {typeFilter === "ALL" ? "All Types" : typeFilter}
              </button>
            }
            items={typeOptions.map((opt) => ({
              label: opt.label,
              onClick: () => setTypeFilter(opt.value),
            }))}
          />
        }
        primaryActions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
          >
            New Report
          </button>
        }
      />
      <div className="overflow-x-auto">
        <Table
          columns={columns}
          rows={filteredReports}
          getRowKey={(row) => row.id}
          emptyLabel="No damage reports found"
        />
      </div>
      <CreateDamageReportModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}

