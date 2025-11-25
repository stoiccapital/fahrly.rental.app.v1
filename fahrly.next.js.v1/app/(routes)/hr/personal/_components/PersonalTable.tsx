"use client";

import Link from "next/link";
import type { Employee } from "@/app/(routes)/hr/_types";

type Props = {
  items: Employee[];
  onEdit?: (id: string) => void;
};

export function PersonalTable({ items, onEdit }: Props) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border bg-white p-6 text-center text-neutral-500 shadow-sm">
        Keine Mitarbeiter vorhanden.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <table className="w-full table-auto text-left text-sm">
        <thead>
          <tr className="border-b text-neutral-600">
            <th className="pb-3">Name</th>
            <th className="pb-3">Rolle</th>
            <th className="pb-3">Abteilung</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Kontakt</th>
            <th className="pb-3">Compliance</th>
            <th className="pb-3 text-right">Aktionen</th>
          </tr>
        </thead>

        <tbody>
          {items.map((e) => (
            <tr
              key={e.id}
              className="border-b last:border-none hover:bg-neutral-50"
            >
              <td className="py-3 font-medium">
                <Link href={`/hr/personal/${e.id}`} className="hover:underline">
                  {e.name}
                </Link>
              </td>
              <td className="py-3">{e.role}</td>
              <td className="py-3">{e.department}</td>
              <td className="py-3">
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
                  {e.status}
                </span>
              </td>
              <td className="py-3 text-xs">
                <div>{e.contact.phone}</div>
                <div className="text-neutral-500">{e.contact.email}</div>
              </td>
              <td className="py-3 text-xs text-neutral-700">
                {e.compliance?.notes ?? "—"}
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => onEdit?.(e.id)}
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

