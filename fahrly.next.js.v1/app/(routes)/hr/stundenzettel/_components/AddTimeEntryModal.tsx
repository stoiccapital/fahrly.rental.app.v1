"use client";

import { useEffect, useMemo, useState } from "react";
import type { Employee, TimeEntry } from "@/app/(routes)/hr/_types";

type FormState = {
  employeeId: string;
  date: string;
  startTime: string;
  endTime: string;
  notes: string;
};

type Props = {
  open: boolean;
  employees: Employee[];
  onClose: () => void;
  onCreate: (entry: TimeEntry) => void;
};

const initialForm: FormState = {
  employeeId: "",
  date: "",
  startTime: "",
  endTime: "",
  notes: "",
};

export function AddTimeEntryModal({
  open,
  employees,
  onClose,
  onCreate,
}: Props) {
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
    if (!form.employeeId) e.employeeId = "Pflichtfeld";
    if (!form.date) e.date = "Pflichtfeld";
    if (!form.startTime) e.startTime = "Pflichtfeld";
    if (!form.endTime) e.endTime = "Pflichtfeld";
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      e.endTime = "Endzeit muss nach Startzeit liegen";
    }
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function calcMinutes(start: string, end: string) {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    const startMin = sh * 60 + sm;
    const endMin = eh * 60 + em;
    return Math.max(0, endMin - startMin);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (hasErrors) return;

    const emp = employees.find((x) => x.id === form.employeeId)!;

    const entry: TimeEntry = {
      id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      employeeId: emp.id,
      employeeName: emp.name,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      totalMinutes: calcMinutes(form.startTime, form.endTime),
      notes: form.notes.trim() || null,
      status: "Offen",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onCreate(entry);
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
          <h2 className="text-lg font-semibold">Manueller Eintrag hinzufügen</h2>
          <button
            onClick={onClose}
            className="rounded-xl px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Schließen
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Mitarbeiter" error={touched ? errors.employeeId : undefined}>
              <select
                value={form.employeeId}
                onChange={(e) => update("employeeId", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              >
                <option value="">Bitte wählen</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Datum" error={touched ? errors.date : undefined}>
              <input
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Startzeit" error={touched ? errors.startTime : undefined}>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => update("startTime", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Endzeit" error={touched ? errors.endTime : undefined}>
              <input
                type="time"
                value={form.endTime}
                onChange={(e) => update("endTime", e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </Field>

            <Field label="Notizen (optional)">
              <textarea
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                rows={3}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10 md:col-span-2"
                placeholder="z.B. Frühschicht, Ersatzfahrer, etc."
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

