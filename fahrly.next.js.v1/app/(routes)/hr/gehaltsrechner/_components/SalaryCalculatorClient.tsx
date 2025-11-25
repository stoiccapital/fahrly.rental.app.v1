"use client";

import React, { useMemo, useRef, useState } from "react";
import type { ParsedRow, SalaryCalcOptions, SalaryResultRow } from "../_types";

function parseCSV(text: string): ParsedRow[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const firstLine = trimmed.split(/\r?\n/)[0] ?? "";
  const delimiter = firstLine.includes(";") ? ";" : ",";
  const lines = trimmed.split(/\r?\n/).filter(Boolean);

  if (lines.length === 0) return [];

  const headers = lines[0]
    .split(delimiter)
    .map((h) => h.trim().replace(/^"|"$/g, ""));

  return lines.slice(1).map((line) => {
    const values = line
      .split(delimiter)
      .map((v) => v.trim().replace(/^"|"$/g, ""));

    const row: ParsedRow = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? "";
    });

    return row;
  });
}

function findUmsatzKey(headers: string[]): string | null {
  const normalized = headers.map((h) => h.toLowerCase());
  const candidates = ["umsatz", "revenue", "total", "gesamt", "betrag", "fare"];

  for (const c of candidates) {
    const idx = normalized.findIndex((h) => h.includes(c));
    if (idx >= 0) return headers[idx];
  }

  return null;
}

function toNumber(val: string | undefined): number | undefined {
  if (!val) return undefined;
  const cleaned = val.replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : undefined;
}

export function SalaryCalculatorClient() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("No file chosen");
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [options, setOptions] = useState<SalaryCalcOptions>({
    umsatzanteilPct: 50,
    fahrerBehaeltBargeld: false,
    mitMwSt: false,
  });

  function handleFile(file: File) {
    setFileName(file.name);
    setParseError(null);

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result ?? "");
        const parsed = parseCSV(text);
        setRows(parsed);
      } catch (e) {
        setParseError("CSV konnte nicht gelesen werden.");
        setRows([]);
      }
    };
    reader.onerror = () => {
      setParseError("Datei konnte nicht gelesen werden.");
      setRows([]);
    };
    reader.readAsText(file);
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  const headers = useMemo(() => {
    return rows[0] ? Object.keys(rows[0]) : [];
  }, [rows]);

  const umsatzKey = useMemo(() => findUmsatzKey(headers), [headers]);

  const results: SalaryResultRow[] = useMemo(() => {
    return rows.map((r, idx) => {
      const warnings: string[] = [];

      const umsatzRaw = umsatzKey ? r[umsatzKey] : undefined;
      const umsatzNetto = toNumber(umsatzRaw);

      if (!umsatzKey) warnings.push("Keine Umsatz-Spalte gefunden.");
      if (umsatzKey && umsatzNetto == null)
        warnings.push("Umsatz nicht lesbar.");

      const umsatzBrutto =
        umsatzNetto != null && options.mitMwSt
          ? umsatzNetto * 1.19
          : umsatzNetto;

      const fahrerAnteil =
        umsatzBrutto != null
          ? umsatzBrutto * (options.umsatzanteilPct / 100)
          : undefined;

      return {
        index: idx + 1,
        raw: r,
        umsatzNetto: umsatzNetto ?? undefined,
        umsatzBrutto: umsatzBrutto ?? undefined,
        fahrerAnteil,
        warnings: warnings.length ? warnings : undefined,
      };
    });
  }, [rows, umsatzKey, options]);

  const totalUmsatz = useMemo(
    () => results.reduce((sum, r) => sum + (r.umsatzBrutto ?? 0), 0),
    [results]
  );

  const totalFahrer = useMemo(
    () => results.reduce((sum, r) => sum + (r.fahrerAnteil ?? 0), 0),
    [results]
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <div
            onDrop={onDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileRef.current?.click()}
            className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 p-8 text-center transition hover:border-neutral-300 hover:bg-neutral-100"
          >
            <div className="text-base font-semibold">CSV-Datei hier ablegen</div>
            <div className="text-sm text-neutral-600">oder klicken zum Auswählen</div>
            <div className="mt-4 w-full rounded-xl bg-white px-3 py-2 text-sm text-neutral-700 shadow-sm">
              {fileName}
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              Wählen Sie die CSV-Datei mit den Fahrerdaten aus
            </p>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={onPickFile}
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Umsatzanteil (%)</label>
              <p className="text-xs text-neutral-500">
                Geben Sie den Prozentsatz des Umsatzes an
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={options.umsatzanteilPct}
                  onChange={(e) =>
                    setOptions((o) => ({
                      ...o,
                      umsatzanteilPct: Number(e.target.value),
                    }))
                  }
                  className="w-28 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                />
                <span className="text-sm text-neutral-700">%</span>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={options.fahrerBehaeltBargeld}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    fahrerBehaeltBargeld: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-neutral-300"
              />
              Fahrer behält Bargeld
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={options.mitMwSt}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    mitMwSt: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-neutral-300"
              />
              Mit 19% Mehrwertsteuer berechnen
            </label>

            {options.fahrerBehaeltBargeld && (
              <div className="rounded-xl border bg-neutral-50 p-3 text-xs text-neutral-700">
                Hinweis: „Fahrer behält Bargeld" wird aktuell nur als Markierung
                angezeigt. Falls die CSV eine Bargeld-Spalte hat, sag mir den
                Header und ich integriere echte Berechnung.
              </div>
            )}
          </div>
        </div>

        {parseError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {typeof parseError === "string" ? parseError : "Unbekannter Fehler"}
          </div>
        )}
      </div>

      {!rows.length && !parseError && (
        <div className="rounded-2xl border bg-white p-8 text-center text-sm text-neutral-600 shadow-sm">
          Keine CSV geladen.
        </div>
      )}

      {rows.length > 0 && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-xs text-neutral-500">Datensätze</div>
              <div className="text-xl font-semibold">{rows.length}</div>
            </div>
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-xs text-neutral-500">
                Gesamtumsatz {options.mitMwSt ? "(brutto)" : "(netto)"}
              </div>
              <div className="text-xl font-semibold">
                {totalUmsatz.toFixed(2)} €
              </div>
            </div>
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-xs text-neutral-500">Fahreranteile gesamt</div>
              <div className="text-xl font-semibold">
                {totalFahrer.toFixed(2)} €
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="border-b px-4 py-3 text-sm font-medium">
              Vorschau & Berechnung
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-neutral-50 text-neutral-600">
                  <tr>
                    <th className="px-4 py-2 text-left">#</th>
                    {headers.slice(0, 4).map((h) => (
                      <th key={h} className="px-4 py-2 text-left">
                        {h}
                      </th>
                    ))}
                    <th className="px-4 py-2 text-left">
                      Umsatz {options.mitMwSt ? "brutto" : "netto"}
                    </th>
                    <th className="px-4 py-2 text-left">Fahreranteil</th>
                    <th className="px-4 py-2 text-left">Warnungen</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r.index} className="border-t">
                      <td className="px-4 py-2">{r.index}</td>
                      {headers.slice(0, 4).map((h) => (
                        <td key={h} className="px-4 py-2">
                          {r.raw[h] || "—"}
                        </td>
                      ))}
                      <td className="px-4 py-2">
                        {r.umsatzBrutto != null
                          ? `${r.umsatzBrutto.toFixed(2)} €`
                          : "—"}
                      </td>
                      <td className="px-4 py-2 font-medium">
                        {r.fahrerAnteil != null
                          ? `${r.fahrerAnteil.toFixed(2)} €`
                          : "—"}
                      </td>
                      <td className="px-4 py-2 text-xs text-neutral-500">
                        {r.warnings?.join(" ") ?? ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {umsatzKey && (
              <div className="border-t bg-neutral-50 px-4 py-2 text-xs text-neutral-600">
                Umsatz-Spalte erkannt:{" "}
                <span className="font-medium">{umsatzKey}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

