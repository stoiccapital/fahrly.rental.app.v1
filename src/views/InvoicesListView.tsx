"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";
import { MoneyCell } from "@/components/ui/MoneyCell";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useBillingStore } from "@/state/billing.store";
import { CreateInvoiceModal } from "@/views/modals/CreateInvoiceModal";
import type { InvoiceRow } from "@/contracts/billing";

export function InvoicesListView() {
  const { invoices } = useBillingStore();
  const [currencyFilter, setCurrencyFilter] = useState<InvoiceRow["currency"] | "ALL">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredInvoices = useMemo(() => {
    if (currencyFilter === "ALL") {
      return invoices;
    }
    return invoices.filter((inv) => inv.currency === currencyFilter);
  }, [invoices, currencyFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const columns: TableColumn<InvoiceRow>[] = [
    {
      key: "invoiceNumber",
      header: "Invoice #",
      render: (row) => (
        <span className="text-[var(--text-primary)] font-medium">{row.invoiceNumber}</span>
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
      key: "issueDate",
      header: "Issue Date",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{formatDate(row.issueDate)}</span>
      ),
    },
    {
      key: "dueDate",
      header: "Due Date",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{formatDate(row.dueDate)}</span>
      ),
    },
    {
      key: "jurisdiction",
      header: "Jurisdiction",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.jurisdiction}</span>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (row) => (
        <MoneyCell amount={row.total.amount} currency={row.total.currency} />
      ),
      align: "right",
    },
  ];

  const currencyOptions: Array<{ label: string; value: InvoiceRow["currency"] | "ALL" }> = [
    { label: "All Currencies", value: "ALL" },
    { label: "EUR (€)", value: "EUR" },
    { label: "USD ($)", value: "USD" },
    { label: "CHF", value: "CHF" },
  ];

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Invoices"
        subtitle="Manage billing and invoices"
        secondaryActions={
          <DropdownMenu
            trigger={
              <button
                type="button"
                className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
              >
                Filter: {currencyFilter === "ALL" ? "All Currencies" : currencyFilter}
              </button>
            }
            items={currencyOptions.map((opt) => ({
              label: opt.label,
              onClick: () => setCurrencyFilter(opt.value),
            }))}
          />
        }
        primaryActions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
          >
            Create Invoice
          </button>
        }
      />
      <div className="overflow-x-auto">
        <Table
          columns={columns}
          rows={filteredInvoices}
          getRowKey={(row) => row.id}
          emptyLabel="No invoices found"
        />
      </div>
      <CreateInvoiceModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}

