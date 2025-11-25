"use client";

import type { TimeEntry } from "@/app/(routes)/hr/_types";

type Props = {
  items: TimeEntry[];
  onEdit?: (id: string) => void;
};

export function TimeEntriesTable({ items, onEdit }: Props) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border bg-white p-6 text-center text-neutral-500 shadow-sm">
        Keine Zeiteinträge vorhanden.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <table className="w-full table-auto text-left text-sm">
        <thead>
          <tr className="border-b text-neutral-600">
            <th className="pb-3">Mitarbeiter</th>
            <th className="pb-3">Datum</th>
            <th className="pb-3">Startzeit</th>
            <th className="pb-3">Endzeit</th>
            <th className="pb-3">Notizen</th>
            <th className="pb-3 text-right">Aktionen</th>
          </tr>
        </thead>

        <tbody>
          {items.map((t) => (
            <tr
              key={t.id}
              className="border-b last:border-none hover:bg-neutral-50"
            >
              <td className="py-3 font-medium">{t.employeeName}</td>
              <td className="py-3">{t.date}</td>
              <td className="py-3">{t.startTime}</td>
              <td className="py-3">{t.endTime}</td>
              <td className="py-3 text-xs text-neutral-700">
                {t.notes || "—"}
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => onEdit?.(t.id)}
                  className="rounded-xl bg-neutral-100 px-3 py-1 text-xs font-semibold hover:bg-neutral-200"
                >
                  Bearbeiten
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

