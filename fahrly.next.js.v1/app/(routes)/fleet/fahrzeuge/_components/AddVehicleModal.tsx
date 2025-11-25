"use client";

import { useEffect, useMemo, useState } from "react";
import type { Vehicle, VehicleStatus } from "@/app/(routes)/fleet/_types";

type FormState = {
  name: string;
  category: string;
  driver: string;
  status: VehicleStatus;
  km: string; // keep as string for input
  versicherung: string;
  tuev: string;
  licensePlate: string;
  nextService: string;
  vin: string;
  year: string;
  color: string;
  fuel: string;
  ownership: "Firma" | "Leasing" | "Privat";
  telematicsProvider: "Samsara" | "None";
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (vehicle: Vehicle) => void;
};

const initialForm: FormState = {
  name: "",
  category: "",
  driver: "",
  status: "Aktiv",
  km: "",
  versicherung: "",
  tuev: "",
  licensePlate: "",
  nextService: "",
  vin: "",
  year: "",
  color: "",
  fuel: "",
  ownership: "Firma",
  telematicsProvider: "None",
};

export function AddVehicleModal({ open, onClose, onCreate }: Props) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [touched, setTouched] = useState(false);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Pflichtfeld";
    if (!form.category.trim()) e.category = "Pflichtfeld";
    if (!form.driver.trim()) e.driver = "Pflichtfeld";
    if (!form.km.trim() || Number.isNaN(Number(form.km))) e.km = "Zahl erforderlich";
    if (!form.versicherung) e.versicherung = "Pflichtfeld";
    if (!form.tuev) e.tuev = "Pflichtfeld";
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (hasErrors) return;

    const newVehicle: Vehicle = {
      id: `vehicle-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      name: form.name.trim(),
      category: form.category.trim(),
      driver: form.driver.trim(),
      status: form.status,
      km: Number(form.km),
      licensePlate: form.licensePlate.trim() || "—",
      nextService: form.nextService || new Date().toISOString().slice(0, 10),
      vin: form.vin.trim() || "—",
      year: Number(form.year) || new Date().getFullYear(),
      color: form.color.trim() || "—",
      fuel: form.fuel.trim() || "—",
      ownership: form.ownership,
      telematicsProvider: form.telematicsProvider,
      compliance: {
        versicherung: form.versicherung,
        tuev: form.tuev,
      },
    };

    onCreate(newVehicle);
    setForm(initialForm);
    setTouched(false);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* overlay */}
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/* modal */}
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Fahrzeug hinzufügen</h2>
          <button
            onClick={onClose}
            className="rounded-xl px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Schließen
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Fahrzeug" error={touched ? errors.name : undefined}>
              <input
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. VW Caddy"
              />
            </Field>

            <Field label="Kategorie" error={touched ? errors.category : undefined}>
              <input
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Kleinbus"
              />
            </Field>

            <Field label="Fahrer" error={touched ? errors.driver : undefined}>
              <input
                value={form.driver}
                onChange={(e) => update("driver", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Max Mustermann"
              />
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(e) => update("status", e.target.value as VehicleStatus)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Aktiv">Aktiv</option>
                <option value="Inaktiv">Inaktiv</option>
                <option value="Wartung">Wartung</option>
              </select>
            </Field>

            <Field label="KM" error={touched ? errors.km : undefined}>
              <input
                value={form.km}
                onChange={(e) => update("km", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. 145000"
                inputMode="numeric"
              />
            </Field>

            <div />

            <Field label="Versicherung" error={touched ? errors.versicherung : undefined}>
              <input
                type="date"
                value={form.versicherung}
                onChange={(e) => update("versicherung", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="TÜV" error={touched ? errors.tuev : undefined}>
              <input
                type="date"
                value={form.tuev}
                onChange={(e) => update("tuev", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Kennzeichen">
              <input
                value={form.licensePlate}
                onChange={(e) => update("licensePlate", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. B-AB 1234"
              />
            </Field>

            <Field label="Nächste Wartung">
              <input
                type="date"
                value={form.nextService}
                onChange={(e) => update("nextService", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="VIN">
              <input
                value={form.vin}
                onChange={(e) => update("vin", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. WV2ZZZ2KZCX123456"
              />
            </Field>

            <Field label="Baujahr">
              <input
                value={form.year}
                onChange={(e) => update("year", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. 2020"
                inputMode="numeric"
              />
            </Field>

            <Field label="Farbe">
              <input
                value={form.color}
                onChange={(e) => update("color", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Weiß"
              />
            </Field>

            <Field label="Kraftstoff">
              <input
                value={form.fuel}
                onChange={(e) => update("fuel", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Diesel"
              />
            </Field>

            <Field label="Besitzart">
              <select
                value={form.ownership}
                onChange={(e) => update("ownership", e.target.value as "Firma" | "Leasing" | "Privat")}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Firma">Firma</option>
                <option value="Leasing">Leasing</option>
                <option value="Privat">Privat</option>
              </select>
            </Field>

            <Field label="Telematik Provider">
              <select
                value={form.telematicsProvider}
                onChange={(e) => update("telematicsProvider", e.target.value as "Samsara" | "None")}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="None">None</option>
                <option value="Samsara">Samsara</option>
              </select>
            </Field>
          </div>

          <div className="mt-6 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              disabled={hasErrors && touched}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-60"
            >
              Speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

