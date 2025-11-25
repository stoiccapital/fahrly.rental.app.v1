"use client";

import React, { useMemo, useState } from "react";
import type { Profile, TeamType, UserRole } from "../_types";
import { mockManagers, mockProfile } from "@/lib/mocks/profile";

const ROLES: UserRole[] = [
  "Admin",
  "HR",
  "Fleet Manager",
  "Dispatcher",
  "Driver",
  "Accountant",
  "Geschäftsführer",
];

const TEAMS: TeamType[] = ["HR", "Fleet", "Ops"];

export function ProfileClient() {
  const [profile, setProfile] = useState<Profile>(mockProfile);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const selectedManager = useMemo(
    () => mockManagers.find((m) => m.id === profile.managerId),
    [profile.managerId]
  );

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaveMsg(null);
  }

  function onAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    update("avatarUrl", url);
  }

  async function onSave() {
    setIsSaving(true);
    setSaveMsg(null);
    // mock save delay
    await new Promise((r) => setTimeout(r, 500));
    setIsSaving(false);
    setSaveMsg("Profil gespeichert.");
  }

  function onChangePassword() {
    alert("Passwort ändern: Flow kommt später (Backend needed).");
  }

  function onLogout() {
    alert("Logout: Flow kommt später (Auth needed).");
  }

  return (
    <div className="space-y-6">
      {/* SECTION A — Persönliche Daten */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-semibold">Persönliche Daten</h2>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 overflow-hidden rounded-full border bg-neutral-100">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt="Profilbild"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-neutral-500">
                Kein Bild
              </div>
            )}
          </div>
          <div>
            <label className="inline-flex cursor-pointer items-center rounded-xl border bg-white px-3 py-2 text-sm shadow-sm hover:bg-neutral-50">
              Profilbild hochladen
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onAvatarChange}
              />
            </label>
            <p className="mt-1 text-xs text-neutral-500">
              Optional. JPG/PNG.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Vorname">
            <input
              className={inputClass}
              value={profile.firstName}
              onChange={(e) => update("firstName", e.target.value)}
            />
          </Field>
          <Field label="Nachname">
            <input
              className={inputClass}
              value={profile.lastName}
              onChange={(e) => update("lastName", e.target.value)}
            />
          </Field>
          <Field label="E-Mail">
            <input
              className={`${inputClass} bg-neutral-50 text-neutral-600`}
              value={profile.email}
              readOnly
            />
          </Field>
          <Field label="Telefonnummer">
            <input
              className={inputClass}
              value={profile.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </Field>
        </div>
      </section>

      {/* SECTION B — Rolle & Organisation */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-semibold">Rolle & Organisation</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Rolle">
            <select
              className={inputClass}
              value={profile.role}
              onChange={(e) => update("role", e.target.value as UserRole)}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Unternehmen">
            <input
              className={inputClass}
              value={profile.company}
              onChange={(e) => update("company", e.target.value)}
            />
          </Field>
          <Field label="Standort">
            <input
              className={inputClass}
              value={profile.location}
              onChange={(e) => update("location", e.target.value)}
            />
          </Field>
          <Field label="Team / Abteilung">
            <select
              className={inputClass}
              value={profile.team}
              onChange={(e) => update("team", e.target.value as TeamType)}
            >
              {TEAMS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Manager / Vorgesetzter">
            <select
              className={inputClass}
              value={profile.managerId ?? ""}
              onChange={(e) =>
                update("managerId", e.target.value || undefined)
              }
            >
              <option value="">Kein Manager</option>
              {mockManagers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.role})
                </option>
              ))}
            </select>
            {selectedManager && (
              <p className="mt-1 text-xs text-neutral-500">
                Aktuell: {selectedManager.name}
              </p>
            )}
          </Field>
        </div>
        {/* Save row */}
        <div className="flex items-center gap-3">
          <button
            onClick={onSave}
            disabled={isSaving}
            className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-neutral-800 disabled:opacity-60"
          >
            {isSaving ? "Speichern..." : "Speichern"}
          </button>
          {saveMsg && <p className="text-sm text-green-700">{saveMsg}</p>}
        </div>
      </section>

      {/* SECTION C — Sicherheit */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Sicherheit</h2>
        <div className="flex flex-col gap-2 md:flex-row">
          <button
            onClick={onChangePassword}
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-neutral-50"
          >
            Passwort ändern
          </button>
          <button
            onClick={onLogout}
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 shadow-sm hover:bg-red-100"
          >
            Log Out
          </button>
        </div>
        <p className="text-xs text-neutral-500">
          Passwort- und Logout-Flows werden an Auth/Backend gekoppelt, sobald verfügbar.
        </p>
      </section>
    </div>
  );
}

/** Small local Field wrapper */
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-1 text-sm">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}

/**
 * Tailwind utility class for inputs:
 * keep local to route (no shared component needed).
 */
const inputClass =
  "w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200";


