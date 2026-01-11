"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useAuditStore } from "@/state/audit.store";
import type { AuditEventRow } from "@/contracts/audit";

export function AuditLogView() {
  const { events } = useAuditStore();
  const [entityFilter, setEntityFilter] = useState<AuditEventRow["entityType"] | "ALL">("ALL");

  const filteredEvents = useMemo(() => {
    if (entityFilter === "ALL") {
      return events;
    }
    return events.filter((e) => e.entityType === entityFilter);
  }, [events, entityFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const columns: TableColumn<AuditEventRow>[] = [
    {
      key: "timestamp",
      header: "Timestamp",
      render: (row) => (
        <span className="text-[var(--text-secondary)] text-sm">{formatDate(row.timestamp)}</span>
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium">{row.action}</span>
      ),
    },
    {
      key: "entityType",
      header: "Entity Type",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.entityType}</span>
      ),
    },
    {
      key: "entityId",
      header: "Entity ID",
      render: (row) => (
        <span className="text-[var(--text-secondary)] font-mono text-sm">{row.entityId}</span>
      ),
    },
    {
      key: "summary",
      header: "Summary",
      render: (row) => (
        <span className="text-[var(--text-primary)]">{row.summary}</span>
      ),
    },
    {
      key: "actor",
      header: "Actor",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.actor}</span>
      ),
    },
  ];

  const entityOptions: Array<{ label: string; value: AuditEventRow["entityType"] | "ALL" }> = [
    { label: "All Entities", value: "ALL" },
    { label: "Vehicle", value: "VEHICLE" },
    { label: "Rental", value: "RENTAL" },
    { label: "Invoice", value: "INVOICE" },
    { label: "Damage Report", value: "DAMAGE_REPORT" },
    { label: "Customer", value: "CUSTOMER" },
    { label: "User", value: "USER" },
  ];

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Audit Log"
        subtitle="System activity and change history"
        secondaryActions={
          <DropdownMenu
            trigger={
              <button
                type="button"
                className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
              >
                Filter: {entityFilter === "ALL" ? "All Entities" : entityFilter}
              </button>
            }
            items={entityOptions.map((opt) => ({
              label: opt.label,
              onClick: () => setEntityFilter(opt.value),
            }))}
          />
        }
      />
      <div className="overflow-x-auto">
        <Table
          columns={columns}
          rows={filteredEvents}
          getRowKey={(row) => row.id}
          emptyLabel="No audit events found"
        />
      </div>
    </div>
  );
}

