"use client";

import React, { useMemo, useState } from "react";
import type {
  OrgSettings,
  RolesConfig,
  RoleKey,
  RolePermissions,
  UserRecord,
  Invitation,
  IntegrationStatus,
  NotificationSettings,
  PaymentSettings,
  InvoiceRecord,
  Currency,
  TeamType,
} from "../_types";
import {
  mockOrgSettings,
  mockRolesConfig,
  mockUsers,
  mockInvitations,
  mockIntegrations,
  mockNotifications,
  mockPaymentSettings,
  mockInvoices,
} from "@/lib/mocks/settings";

const ROLE_KEYS: RoleKey[] = [
  "Admin",
  "HR",
  "Fleet Manager",
  "Dispatcher",
  "Driver",
  "Accountant",
  "Geschäftsführer",
];

const TEAM_KEYS: TeamType[] = ["HR", "Fleet", "Ops"];

const CURRENCIES: Currency[] = ["EUR", "CHF"];

export function SettingsClient() {
  // Section 1
  const [org, setOrg] = useState<OrgSettings>(mockOrgSettings);
  // Section 3
  const [roles, setRoles] = useState<RolesConfig>(mockRolesConfig);
  // Section 4
  const [users, setUsers] = useState<UserRecord[]>(mockUsers);
  const [invitations, setInvitations] =
    useState<Invitation[]>(mockInvitations);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<RoleKey>("Driver");
  // Section 5
  const [integrations, setIntegrations] =
    useState<IntegrationStatus[]>(mockIntegrations);
  // Section 6
  const [notifications, setNotifications] =
    useState<NotificationSettings>(mockNotifications);
  // Section 7
  const [payment, setPayment] =
    useState<PaymentSettings>(mockPaymentSettings);
  const [invoices] = useState<InvoiceRecord[]>(mockInvoices);

  const seatsPct = useMemo(() => {
    return Math.min(
      100,
      Math.round((payment.seatsUsed / payment.seatsLimit) * 100)
    );
  }, [payment.seatsUsed, payment.seatsLimit]);

  function updateOrg<K extends keyof OrgSettings>(key: K, value: OrgSettings[K]) {
    setOrg((o) => ({ ...o, [key]: value }));
  }

  function updatePayment<K extends keyof PaymentSettings>(
    key: K,
    value: PaymentSettings[K]
  ) {
    setPayment((p) => ({ ...p, [key]: value }));
  }

  function toggleRolePerm(role: RoleKey, perm: keyof RolePermissions) {
    setRoles((r) => ({
      ...r,
      [role]: { ...r[role], [perm]: !r[role][perm] },
    }));
  }

  function toggleIntegration(key: IntegrationStatus["key"]) {
    setIntegrations((ints) =>
      ints.map((i) =>
        i.key === key
          ? {
              ...i,
              connected: !i.connected,
              accountName: !i.connected ? "Samsara DACH" : undefined,
              lastSyncAt: !i.connected ? new Date().toISOString() : undefined,
            }
          : i
      )
    );
  }

  function toggleNotification<K extends keyof NotificationSettings>(key: K) {
    setNotifications((n) => ({ ...n, [key]: !n[key] }));
  }

  function inviteUser() {
    if (!inviteEmail.trim()) return;
    const newInvite: Invitation = {
      id: `i${Date.now()}`,
      email: inviteEmail.trim(),
      role: inviteRole,
      invitedAt: new Date().toISOString().slice(0, 10),
      status: "Pending",
    };
    setInvitations((inv) => [newInvite, ...inv]);
    setInviteEmail("");
    setInviteRole("Driver");
  }

  function toggleUserStatus(userId: string) {
    setUsers((us) =>
      us.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "Aktiv" ? "Inaktiv" : "Aktiv" }
          : u
      )
    );
  }

  return (
    <div className="space-y-8">
      {/* 1) COMPANY / ORG SETTINGS */}
      <Section title="Company / Organisation">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Unternehmensname">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.companyName}
              onChange={(e) => updateOrg("companyName", e.target.value)}
            />
          </Field>
          <Field label="Rechtsform">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.legalForm}
              onChange={(e) => updateOrg("legalForm", e.target.value)}
            />
          </Field>
          <Field label="Adresse">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.addressLine1}
              onChange={(e) => updateOrg("addressLine1", e.target.value)}
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="PLZ">
              <input
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={org.postalCode}
                onChange={(e) => updateOrg("postalCode", e.target.value)}
              />
            </Field>
            <Field label="Stadt">
              <input
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={org.city}
                onChange={(e) => updateOrg("city", e.target.value)}
              />
            </Field>
          </div>
          <Field label="Land">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.country}
              onChange={(e) => updateOrg("country", e.target.value)}
            />
          </Field>
          <Field label="Standard-Standort / Depot">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.defaultLocation}
              onChange={(e) => updateOrg("defaultLocation", e.target.value)}
            />
          </Field>
          <Field label="Zeitzone">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.timezone}
              onChange={(e) => updateOrg("timezone", e.target.value)}
            />
          </Field>
          <Field label="Währung">
            <select
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.currency}
              onChange={(e) => updateOrg("currency", e.target.value as Currency)}
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Toggle
            label="MwSt standardmäßig aktiv"
            checked={org.vatEnabledByDefault}
            onChange={() =>
              updateOrg("vatEnabledByDefault", !org.vatEnabledByDefault)
            }
          />
          <Field label="MwSt-Satz (%)">
            <input
              type="number"
              min={0}
              max={30}
              step={0.1}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={org.vatRatePct}
              onChange={(e) => updateOrg("vatRatePct", Number(e.target.value))}
            />
          </Field>
        </div>
      </Section>

      {/* 3) ROLES & PERMISSIONS */}
      <Section title="Rollen & Berechtigungen">
        <div className="overflow-x-auto rounded-xl border">
          <table className="min-w-full text-sm">
            <thead className="bg-neutral-50 text-neutral-600">
              <tr>
                <th className="px-3 py-2 text-left">Rolle</th>
                {PERM_LABELS.map((p) => (
                  <th key={p.key} className="px-3 py-2 text-left">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROLE_KEYS.map((role) => (
                <tr key={role} className="border-t">
                  <td className="px-3 py-2 font-medium">{role}</td>
                  {PERM_LABELS.map((p) => (
                    <td key={p.key} className="px-3 py-2">
                      <input
                        type="checkbox"
                        checked={roles[role][p.key]}
                        onChange={() => toggleRolePerm(role, p.key)}
                        className="h-4 w-4 rounded border-neutral-300"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-neutral-500">
          MVP-RBAC: einfache Rechte-Matrix pro Rolle.
        </p>
      </Section>

      {/* 4) USERS & INVITATIONS */}
      <Section title="Benutzer & Einladungen">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="E-Mail einladen">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              placeholder="user@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
          </Field>
          <Field label="Rolle">
            <select
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as RoleKey)}
            >
              {ROLE_KEYS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>
          <div className="flex items-end">
            <button
              onClick={inviteUser}
              className="w-full rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-neutral-800"
            >
              Einladen
            </button>
          </div>
        </div>
        <div className="mt-5 rounded-xl border overflow-hidden">
          <div className="border-b bg-neutral-50 px-4 py-2 text-sm font-medium">
            Benutzer
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-white text-neutral-600">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">E-Mail</th>
                  <th className="px-4 py-2 text-left">Rolle</th>
                  <th className="px-4 py-2 text-left">Team</th>
                  <th className="px-4 py-2 text-left">Standort</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Aktion</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t">
                    <td className="px-4 py-2">{u.name}</td>
                    <td className="px-4 py-2">{u.email}</td>
                    <td className="px-4 py-2">{u.role}</td>
                    <td className="px-4 py-2">{u.team}</td>
                    <td className="px-4 py-2">{u.location}</td>
                    <td className="px-4 py-2">
                      <Badge status={u.status} />
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        className="rounded-lg border px-2 py-1 text-xs hover:bg-neutral-50"
                      >
                        {u.status === "Aktiv" ? "Deaktivieren" : "Aktivieren"}
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-neutral-500">
                      Keine Benutzer.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-5 rounded-xl border overflow-hidden">
          <div className="border-b bg-neutral-50 px-4 py-2 text-sm font-medium">
            Einladungen
          </div>
          <table className="min-w-full text-sm">
            <thead className="text-neutral-600">
              <tr>
                <th className="px-4 py-2 text-left">E-Mail</th>
                <th className="px-4 py-2 text-left">Rolle</th>
                <th className="px-4 py-2 text-left">Datum</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {invitations.map((i) => (
                <tr key={i.id} className="border-t">
                  <td className="px-4 py-2">{i.email}</td>
                  <td className="px-4 py-2">{i.role}</td>
                  <td className="px-4 py-2">{i.invitedAt}</td>
                  <td className="px-4 py-2">{i.status}</td>
                </tr>
              ))}
              {invitations.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-neutral-500">
                    Keine Einladungen.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 5) INTEGRATIONS */}
      <Section title="Integrationen">
        <div className="grid gap-4 md:grid-cols-2">
          {integrations.map((i) => (
            <div key={i.key} className="rounded-xl border p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{i.key}</div>
                <div className="text-xs text-neutral-500">
                  Status: {i.connected ? "Connected" : "Not connected"}
                </div>
                {i.connected && (
                  <div className="text-xs text-neutral-500">
                    Konto: {i.accountName} · Letzter Sync: {i.lastSyncAt?.slice(0, 19).replace("T", " ")}
                  </div>
                )}
              </div>
              <button
                onClick={() => toggleIntegration(i.key)}
                className="rounded-xl border bg-white px-3 py-2 text-sm shadow-sm hover:bg-neutral-50"
              >
                {i.connected ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* 6) NOTIFICATIONS */}
      <Section title="Benachrichtigungen (Org-weit)">
        <div className="grid gap-3 md:grid-cols-2">
          <Toggle
            label="Wartung fällig"
            checked={notifications.maintenanceDue}
            onChange={() => toggleNotification("maintenanceDue")}
          />
          <Toggle
            label="TÜV/Versicherung fällig"
            checked={notifications.tuvInsuranceDue}
            onChange={() => toggleNotification("tuvInsuranceDue")}
          />
          <Toggle
            label="Fehlende Stundenzettel"
            checked={notifications.missingTimesheets}
            onChange={() => toggleNotification("missingTimesheets")}
          />
          <Toggle
            label="Payroll ready"
            checked={notifications.payrollReady}
            onChange={() => toggleNotification("payrollReady")}
          />
          <Toggle
            label="Channel: Email"
            checked={notifications.channelEmail}
            onChange={() => toggleNotification("channelEmail")}
          />
        </div>
      </Section>

      {/* 7) PAYMENTS / BILLING */}
      <Section title="Payments / Billing">
        <div className="grid gap-4 md:grid-cols-3">
          <CardStat label="Plan" value={payment.plan} />
          <CardStat label="Seats genutzt" value={`${payment.seatsUsed}/${payment.seatsLimit}`} />
          <CardStat label="Nächste Zahlung" value={`${payment.nextPaymentDate} · ${payment.nextPaymentAmount.toFixed(2)} €`} />
        </div>
        <div className="mt-4 rounded-xl border p-4 space-y-3">
          <div className="text-sm font-medium">Seats</div>
          <div className="h-2 w-full rounded-full bg-neutral-100">
            <div
              className="h-2 rounded-full bg-neutral-900"
              style={{ width: `${seatsPct}%` }}
            />
          </div>
          <div className="text-xs text-neutral-600">{seatsPct}% genutzt</div>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <Field label="Abrechnungsrhythmus">
              <select
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={payment.billingCycle}
                onChange={(e) =>
                  updatePayment("billingCycle", e.target.value as "monthly" | "yearly")
                }
              >
                <option value="monthly">Monatlich</option>
                <option value="yearly">Jährlich</option>
              </select>
            </Field>
            <Field label="Zahlungsmethode">
              <select
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={payment.paymentMethod}
                onChange={(e) =>
                  updatePayment(
                    "paymentMethod",
                    e.target.value as PaymentSettings["paymentMethod"]
                  )
                }
              >
                <option value="Kreditkarte">Kreditkarte</option>
                <option value="SEPA">SEPA</option>
                <option value="Rechnung">Rechnung</option>
              </select>
            </Field>
            <Field label="Billing E-Mail">
              <input
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={payment.billingEmail}
                onChange={(e) => updatePayment("billingEmail", e.target.value)}
              />
            </Field>
            <Field label="USt-ID / MwSt-Nr.">
              <input
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                value={payment.vatId ?? ""}
                onChange={(e) => updatePayment("vatId", e.target.value)}
              />
            </Field>
          </div>
          <div className="grid gap-3 md:grid-cols-2 mt-2">
            <Toggle
              label="Reverse Charge (EU B2B)"
              checked={payment.reverseCharge}
              onChange={() => updatePayment("reverseCharge", !payment.reverseCharge)}
            />
            <Toggle
              label="Rechnungsadresse = Firmenadresse"
              checked={payment.billingAddressSameAsCompany}
              onChange={() =>
                updatePayment("billingAddressSameAsCompany", !payment.billingAddressSameAsCompany)
              }
            />
          </div>
          {!payment.billingAddressSameAsCompany && (
            <div className="grid gap-4 md:grid-cols-2 mt-2">
              <Field label="Rechnungsadresse">
                <input
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                  value={payment.billingAddressLine1}
                  onChange={(e) => updatePayment("billingAddressLine1", e.target.value)}
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="PLZ">
                  <input
                    className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                    value={payment.billingPostalCode}
                    onChange={(e) => updatePayment("billingPostalCode", e.target.value)}
                  />
                </Field>
                <Field label="Stadt">
                  <input
                    className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                    value={payment.billingCity}
                    onChange={(e) => updatePayment("billingCity", e.target.value)}
                  />
                </Field>
              </div>
              <Field label="Land">
                <input
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                  value={payment.billingCountry}
                  onChange={(e) => updatePayment("billingCountry", e.target.value)}
                />
              </Field>
            </div>
          )}
          <div className="mt-3 flex gap-2">
            <button className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-neutral-800">
              Plan upgraden
            </button>
            <button className="rounded-xl border bg-white px-4 py-2 text-sm shadow-sm hover:bg-neutral-50">
              Seats hinzufügen
            </button>
          </div>
        </div>
        <div className="mt-4 rounded-xl border overflow-hidden">
          <div className="border-b bg-neutral-50 px-4 py-2 text-sm font-medium">
            Rechnungen
          </div>
          <table className="min-w-full text-sm">
            <thead className="text-neutral-600">
              <tr>
                <th className="px-4 py-2 text-left">Zeitraum</th>
                <th className="px-4 py-2 text-left">Betrag</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Datum</th>
                <th className="px-4 py-2 text-left">Download</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-t">
                  <td className="px-4 py-2">{inv.periodLabel}</td>
                  <td className="px-4 py-2">{inv.amount.toFixed(2)} €</td>
                  <td className="px-4 py-2">{inv.status}</td>
                  <td className="px-4 py-2">{inv.issuedAt}</td>
                  <td className="px-4 py-2">
                    <button className="rounded-lg border px-2 py-1 text-xs hover:bg-neutral-50">
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-neutral-500">
                    Keine Rechnungen.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

/* ---------- small local UI helpers ---------- */

const PERM_LABELS: { key: keyof RolePermissions; label: string }[] = [
  { key: "viewFleet", label: "Fleet view" },
  { key: "editFleet", label: "Fleet edit" },
  { key: "viewHR", label: "HR view" },
  { key: "editHR", label: "HR edit" },
  { key: "viewPayroll", label: "Payroll view" },
  { key: "approveTimesheets", label: "Approve Stundenzettel" },
  { key: "manageUsers", label: "Users manage" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="space-y-1 text-sm">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between rounded-xl border bg-white px-4 py-3 text-sm shadow-sm">
      <span>{label}</span>
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-neutral-300"
        checked={checked}
        onChange={onChange}
      />
    </label>
  );
}

function Badge({ status }: { status: "Aktiv" | "Inaktiv" }) {
  const cls =
    status === "Aktiv"
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-neutral-100 text-neutral-600 border-neutral-200";
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>
      {status}
    </span>
  );
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="text-xs text-neutral-500">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}


