"use client";

import Link from "next/link";
import type { Maintenance } from "@/app/(routes)/fleet/_types";

type Props = {
  items: Maintenance[];
  onEdit?: (id: string) => void;
};

export function WartungenTable({ items, onEdit }: Props) {
  if (!items.length)
    return (
      <div className="rounded-2xl border bg-white p-6 text-center text-neutral-500 shadow-sm">
        Keine Wartungen vorhanden.
      </div>
    );

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <table className="w-full table-auto text-left text-sm">
        <thead>
          <tr className="border-b text-neutral-600">
            <th className="pb-3">Fahrzeug</th>
            <th className="pb-3">Art</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Priorität</th>
            <th className="pb-3">Fälligkeitsdatum</th>
            <th className="pb-3">Kosten</th>
            <th className="pb-3 text-right">Aktionen</th>
          </tr>
        </thead>

        <tbody>
          {items.map((m) => (
            <tr
              key={m.id}
              className="border-b last:border-none hover:bg-neutral-50"
            >
              <td className="py-3 font-medium">
                <Link
                  href={`/fleet/wartungen/${m.id}`}
                  className="hover:underline"
                >
                  {m.vehicleName}
                </Link>
              </td>
              <td className="py-3">{m.type}</td>
              <td className="py-3">
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
                  {m.status}
                </span>
              </td>
              <td className="py-3">
                <span
                  className={[
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    m.priority === "Hoch"
                      ? "bg-red-100 text-red-700"
                      : m.priority === "Mittel"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-neutral-100 text-neutral-700",
                  ].join(" ")}
                >
                  {m.priority}
                </span>
              </td>
              <td className="py-3">{m.dueDate}</td>
              <td className="py-3">
                {m.estimatedCost.toLocaleString("de-DE", {
                  style: "currency",
                  currency: "EUR",
                })}
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => onEdit?.(m.id)}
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

