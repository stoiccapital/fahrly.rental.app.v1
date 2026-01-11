import React from "react";

export type TableColumn<Row> = {
  key: string;
  header: string;
  render: (row: Row) => React.ReactNode;
  align?: "left" | "right";
};

export interface TableProps<Row> {
  columns: Array<TableColumn<Row>>;
  rows: Array<Row>;
  getRowKey: (row: Row) => string;
  emptyLabel?: string;
  onRowClick?: (row: Row) => void;
}

export function Table<Row>({
  columns,
  rows,
  getRowKey,
  emptyLabel = "No results",
  onRowClick,
}: TableProps<Row>) {
  const handleRowKeyDown = (
    event: React.KeyboardEvent<HTMLTableRowElement>,
    row: Row
  ) => {
    if (onRowClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onRowClick(row);
    }
  };

  return (
    <div className="border border-[var(--border-default)] rounded-[var(--radius-md)] overflow-hidden">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[var(--surface-alt)]">
            {columns.map((column) => {
              const alignClass = column.align === "right" ? "text-right" : "text-left";
              return (
                <th
                  key={column.key}
                  scope="col"
                  className={`${alignClass} text-sm font-semibold text-[var(--text-primary)] px-[var(--block-y-md)] py-[var(--block-y-sm)] whitespace-nowrap`}
                >
                  {column.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center text-sm text-[var(--text-secondary)] px-[var(--block-y-md)] py-[var(--block-y-sm)]"
              >
                {emptyLabel}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const rowKey = getRowKey(row);
              const isInteractive = !!onRowClick;
              return (
                <tr
                  key={rowKey}
                  tabIndex={isInteractive ? 0 : undefined}
                  role={isInteractive ? "button" : undefined}
                  aria-label={isInteractive ? `Open row ${rowKey}` : undefined}
                  onClick={isInteractive ? () => onRowClick(row) : undefined}
                  onKeyDown={
                    isInteractive
                      ? (e) => handleRowKeyDown(e, row)
                      : undefined
                  }
                  className={`border-b border-[var(--border-default)] ${
                    isInteractive
                      ? "cursor-pointer hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-inset"
                      : ""
                  }`}
                >
                  {columns.map((column) => {
                    const alignClass = column.align === "right" ? "text-right tabular-nums" : "text-left";
                    return (
                      <td
                        key={column.key}
                        className={`${alignClass} text-sm text-[var(--text-primary)] px-[var(--block-y-md)] py-[var(--block-y-sm)]`}
                      >
                        {column.render(row)}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

