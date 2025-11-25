"use client";

import Link from "next/link";
import { Vehicle } from "@/app/(routes)/fleet/_types";

type Props = {
  items: Vehicle[];
  onEdit?: (id: string) => void;
};

export function FahrzeugeTable({ items, onEdit }: Props) {
  if (!items.length)
    return (
      <div className="rounded-2xl border bg-white p-6 text-center text-neutral-500 shadow-sm">
        Keine Fahrzeuge vorhanden.
      </div>
    );

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <table className="w-full table-auto text-left text-sm">
        <thead>
          <tr className="border-b text-neutral-600">
            <th className="pb-3">Fahrzeug</th>
            <th className="pb-3">Kategorie</th>
            <th className="pb-3">Fahrer</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">KM</th>
            <th className="pb-3">Compliance</th>
            <th className="pb-3 text-right">Aktionen</th>
          </tr>
        </thead>

        <tbody>
          {items.map((v) => (
            <tr
              key={v.id}
              className="border-b last:border-none hover:bg-neutral-50"
            >
              <td className="py-3 font-medium">
                <Link href={`/fleet/fahrzeuge/${v.id}`} className="hover:underline">
                  {v.name}
                </Link>
              </td>
              <td className="py-3">{v.category}</td>
              <td className="py-3">{v.driver}</td>
              <td className="py-3">
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
                  {v.status}
                </span>
              </td>
              <td className="py-3">{v.km.toLocaleString()} km</td>
              <td className="py-3 text-xs">
                <div>Versicherung: {v.compliance.versicherung}</div>
                <div>TÜV: {v.compliance.tuev}</div>
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => onEdit?.(v.id)}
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

