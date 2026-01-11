import React from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Table, TableColumn } from "@/components/ui/Table";

type ItemRow = {
  id: string;
  name: string;
  status: string;
  updated: string;
};

const PLACEHOLDER_ITEMS: ItemRow[] = [
  { id: "1", name: "Item 1", status: "Active", updated: "Today" },
  { id: "2", name: "Item 2", status: "Active", updated: "Yesterday" },
  { id: "3", name: "Item 3", status: "Inactive", updated: "2 days ago" },
];

export function ItemsListView() {
  const viewState = "ready" as "ready" | "loading" | "empty" | "error";

  const columns: TableColumn<ItemRow>[] = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <span className="text-[var(--text-primary)]">{row.name}</span>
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
      key: "updated",
      header: "Updated",
      render: (row) => (
        <span className="text-[var(--text-secondary)]">{row.updated}</span>
      ),
    },
  ];

  const renderContent = () => {
    if (viewState === "loading") {
      return (
        <div className="space-y-[var(--block-y-sm)]">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-[var(--block-y-md)] bg-[var(--surface-alt)] rounded-[var(--radius-md)]"
            />
          ))}
        </div>
      );
    }

    if (viewState === "error") {
      return (
        <div className="border border-[var(--border-default)] rounded-[var(--radius-md)] p-[var(--block-y-md)] bg-[var(--surface-alt)]">
          <p className="text-sm text-[var(--text-primary)] mb-[var(--block-y-sm)]">
            Error loading items
          </p>
          <button
            type="button"
            className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2"
          >
            Retry
          </button>
        </div>
      );
    }

    if (viewState === "empty") {
      return (
        <Table
          columns={columns}
          rows={[]}
          getRowKey={(row) => row.id}
          emptyLabel="No items yet"
        />
      );
    }

    return (
      <Table
        columns={columns}
        rows={PLACEHOLDER_ITEMS}
        getRowKey={(row) => row.id}
      />
    );
  };

  return (
    <div className="p-[var(--container-px)]">
      <PageHeader
        title="Items"
        subtitle="Manage your items"
        primaryActions={
          <button
            type="button"
            className="px-[var(--block-y-md)] py-[var(--block-y-sm)] bg-[var(--surface-default)] border border-[var(--border-default)] rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 transition-colors"
          >
            New item
          </button>
        }
      />
      {renderContent()}
    </div>
  );
}
