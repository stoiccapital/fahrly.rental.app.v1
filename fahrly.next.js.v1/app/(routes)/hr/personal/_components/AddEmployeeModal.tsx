"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  Employee,
  EmployeeStatus,
  SalaryType,
} from "@/app/(routes)/hr/_types";

type FormState = {
  name: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  phone: string;
  email: string;
  assignedVehicle: string;
  startDate: string;
  salaryType: SalaryType;
  salaryAmount: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (employee: Employee) => void;
};

const initialForm: FormState = {
  name: "",
  role: "",
  department: "",
  status: "Aktiv",
  phone: "",
  email: "",
  assignedVehicle: "",
  startDate: "",
  salaryType: "Stundenlohn",
  salaryAmount: "",
};

export function AddEmployeeModal({ open, onClose, onCreate }: Props) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Pflichtfeld";
    if (!form.role.trim()) e.role = "Pflichtfeld";
    if (!form.department.trim()) e.department = "Pflichtfeld";
    if (!form.phone.trim()) e.phone = "Pflichtfeld";
    if (!form.email.trim()) e.email = "Pflichtfeld";
    if (!form.startDate) e.startDate = "Pflichtfeld";
    if (!form.salaryAmount.trim() || Number.isNaN(Number(form.salaryAmount)))
      e.salaryAmount = "Zahl erforderlich";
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

    const employee: Employee = {
      id: `employee-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      name: form.name.trim(),
      role: form.role.trim(),
      department: form.department.trim(),
      status: form.status,
      contact: {
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      assignedVehicle: form.assignedVehicle.trim() || null,
      startDate: form.startDate,
      salary: {
        type: form.salaryType,
        amount: Number(form.salaryAmount),
        currency: "EUR",
      },
      compliance: { notes: "—" },
    };

    onCreate(employee);
    setForm(initialForm);
    setTouched(false);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Mitarbeiter hinzufügen</h2>
          <button
            onClick={onClose}
            className="rounded-xl px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Schließen
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Name" error={touched ? errors.name : undefined}>
              <input
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Max Mustermann"
              />
            </Field>

            <Field label="Rolle" error={touched ? errors.role : undefined}>
              <input
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Fahrer"
              />
            </Field>

            <Field label="Abteilung" error={touched ? errors.department : undefined}>
              <input
                value={form.department}
                onChange={(e) => update("department", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. Logistik"
              />
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(e) => update("status", e.target.value as EmployeeStatus)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Aktiv">Aktiv</option>
                <option value="Inaktiv">Inaktiv</option>
              </select>
            </Field>

            <Field label="Telefon" error={touched ? errors.phone : undefined}>
              <input
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="+49 ..."
              />
            </Field>

            <Field label="E-Mail" error={touched ? errors.email : undefined}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="name@fahrly.de"
              />
            </Field>

            <Field label="Zugewiesenes Fahrzeug">
              <input
                value={form.assignedVehicle}
                onChange={(e) => update("assignedVehicle", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. VW Caddy (B-AB 1234)"
              />
            </Field>

            <Field label="Eintrittsdatum" error={touched ? errors.startDate : undefined}>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => update("startDate", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Gehaltstyp">
              <select
                value={form.salaryType}
                onChange={(e) =>
                  update("salaryType", e.target.value as SalaryType)
                }
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="Stundenlohn">Stundenlohn</option>
                <option value="Monatsgehalt">Monatsgehalt</option>
              </select>
            </Field>

            <Field label="Gehalt" error={touched ? errors.salaryAmount : undefined}>
              <input
                value={form.salaryAmount}
                onChange={(e) => update("salaryAmount", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                placeholder="z.B. 18.5"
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

