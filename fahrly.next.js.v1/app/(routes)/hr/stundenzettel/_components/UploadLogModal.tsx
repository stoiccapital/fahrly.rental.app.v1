"use client";

import { useEffect, useState } from "react";
import type { Employee, TimeEntry } from "@/app/(routes)/hr/_types";

type Props = {
  open: boolean;
  employees: Employee[];
  onClose: () => void;
  onImport: (items: TimeEntry[]) => void;
};

export function UploadLogModal({ open, employees, onClose, onImport }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setFile(null);
      setPreview([]);
      setError("");
    }
  }, [open]);

  function parseCSV(text: string) {
    const lines = text.trim().split("\n");
    if (lines.length < 2) return [];
    
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
    const rows = lines.slice(1).map((line) => {
      const cols = line.split(",").map((c) => c.trim());
      const obj: any = {};
      headers.forEach((h, i) => (obj[h] = cols[i] || ""));
      return obj;
    });

    return rows;
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;

    setFile(f);
    setError("");

    const ext = f.name.split(".").pop()?.toLowerCase();

    if (ext !== "csv") {
      setError("Achtung: Nur CSV wird aktuell unterstützt.");
      setPreview([]);
      return;
    }

    try {
      const text = await f.text();
      const rows = parseCSV(text);
      
      if (rows.length === 0) {
        setError("Keine Daten in der Datei gefunden.");
        setPreview([]);
        return;
      }

      setPreview(rows);
    } catch (err) {
      setError("Fehler beim Lesen der Datei.");
      setPreview([]);
    }
  }

  function calcMinutes(start: string, end: string) {
    if (!start || !end) return 0;
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) return 0;
    return Math.max(0, eh * 60 + em - (sh * 60 + sm));
  }

  function handleImport() {
    if (!preview.length) {
      setError("Keine importierbaren Daten gefunden.");
      return;
    }

    const items: TimeEntry[] = preview
      .map((row) => {
        const employeeName = row.employeename || row.employee || "";
        const emp = employees.find(
          (e) => e.name.toLowerCase() === employeeName.toLowerCase()
        );

        const date = row.date || "";
        const startTime = row.starttime || row.start_time || "";
        const endTime = row.endtime || row.end_time || "";

        if (!date || !startTime || !endTime) {
          return null; // Skip invalid rows
        }

        const entry: TimeEntry = {
          id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          employeeId: emp?.id ?? "unknown",
          employeeName: emp?.name ?? (employeeName || "Unbekannt"),
          date: date,
          startTime: startTime,
          endTime: endTime,
          totalMinutes: calcMinutes(startTime, endTime),
          notes: row.notes || null,
          status: "Offen",
          createdAt: new Date().toISOString().slice(0, 10),
        };

        return entry;
      })
      .filter((entry): entry is TimeEntry => entry !== null);

    if (items.length === 0) {
      setError("Keine gültigen Einträge zum Importieren gefunden.");
      return;
    }

    onImport(items);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Fahrtenbuch hochladen</h2>
          <button
            onClick={onClose}
            className="rounded-xl px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Schließen
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto p-6 text-sm">
          <div>
            <label className="block text-sm font-medium mb-2">
              Datei auswählen
            </label>
            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={handleFileChange}
              className="w-full rounded-xl border px-3 py-2 text-sm"
            />
          </div>

          {error && (
            <div className="mt-3 rounded-xl bg-red-100 p-3 text-sm text-red-700">
              {typeof error === "string" ? error : "Unbekannter Fehler"}
            </div>
          )}

          {preview.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 text-base font-semibold">
                Vorschau ({preview.length} Zeilen)
              </h3>
              <div className="rounded-2xl border bg-white shadow-sm overflow-x-auto">
                <table className="w-full table-auto text-left text-xs">
                  <thead>
                    <tr className="border-b text-neutral-600">
                      <th className="p-3">Mitarbeiter</th>
                      <th className="p-3">Datum</th>
                      <th className="p-3">Startzeit</th>
                      <th className="p-3">Endzeit</th>
                      <th className="p-3">Notizen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((r, i) => (
                      <tr key={i} className="border-b last:border-none hover:bg-neutral-50">
                        <td className="p-3">
                          {r.employeename || r.employee || "—"}
                        </td>
                        <td className="p-3">{r.date || "—"}</td>
                        <td className="p-3">{r.starttime || r.start_time || "—"}</td>
                        <td className="p-3">{r.endtime || r.end_time || "—"}</td>
                        <td className="p-3">{r.notes || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-end gap-2">
            <button
              onClick={onClose}
              className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
            >
              Abbrechen
            </button>
            <button
              onClick={handleImport}
              disabled={!preview.length}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-40"
            >
              Importieren
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

