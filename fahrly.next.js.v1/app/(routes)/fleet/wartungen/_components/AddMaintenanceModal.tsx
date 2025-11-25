"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  Maintenance,
  MaintenancePriority,
  MaintenanceStatus,
} from "@/app/(routes)/fleet/_types";

type FormState = {
  vehicleName: string;
  type: string;
  status: MaintenanceStatus;
  priority: MaintenancePriority;
  dueDate: string;
  estimatedCost: string; // keep string for input
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (item: Maintenance) => void;
};

const initialForm: FormState = {
  vehicleName: "",
  type: "",
  status: "Geplant",
  priority: "Mittel",
  dueDate: "",
  estimatedCost: "",
};

export function AddMaintenanceModal({ open, onClose, onCreate }: Props) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [touched, setTouched] = useState(false);

  // ESC close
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
    if (!form.vehicleName.trim()) e.vehicleName = "Pflichtfeld";
    if (!form.type.trim()) e.type = "Pflichtfeld";
    if (!form.dueDate) e.dueDate = "Pflichtfeld";
    if (!form.estimatedCost.trim() || Number.isNaN(Number(form.estimatedCost)))
      e.estimatedCost = "Zahl erforderlich";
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

    const newItem: Maintenance = {
      id: `maintenance-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      vehicleName: form.vehicleName.trim(),
      type: form.type.trim(),
      status: form.status,
      priority: form.priority,
      createdAt: new Date().toISOString().slice(0, 10),
      dueDate: form.dueDate,
      completedAt: null,
      estimatedCost: Number(form.estimatedCost),
      actualCost: null,
    };

    onCreate(newItem);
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
          <h2 className="text-lg font-semibold">Wartung hinzufügen</h2>
          <button
            onClick={onClose}
            className="rounded-xl px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Schließen
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Fahrzeug" error={touched ? errors.vehicleName : undefined}>
              <input
                value={form.vehicleName}
                onChange={(e) => update("vehicleName", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. VW Caddy"
              />
            </Field>

            <Field label="Art" error={touched ? errors.type : undefined}>
              <input
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Ölwechsel"
              />
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(e) =>
                  update("status", e.target.value as MaintenanceStatus)
                }
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Geplant">Geplant</option>
                <option value="In Bearbeitung">In Bearbeitung</option>
                <option value="Abgeschlossen">Abgeschlossen</option>
                <option value="Offen">Offen</option>
              </select>
            </Field>

            <Field label="Priorität">
              <select
                value={form.priority}
                onChange={(e) =>
                  update("priority", e.target.value as MaintenancePriority)
                }
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Niedrig">Niedrig</option>
                <option value="Mittel">Mittel</option>
                <option value="Hoch">Hoch</option>
              </select>
            </Field>

            <Field label="Fälligkeitsdatum" error={touched ? errors.dueDate : undefined}>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => update("dueDate", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Kosten (€)" error={touched ? errors.estimatedCost : undefined}>
              <input
                value={form.estimatedCost}
                onChange={(e) => update("estimatedCost", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. 120"
                inputMode="decimal"
              />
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

