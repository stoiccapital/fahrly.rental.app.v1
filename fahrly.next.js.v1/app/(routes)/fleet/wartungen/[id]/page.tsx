import Link from "next/link";
import { mockMaintenance } from "@/lib/mocks/maintenance.mock";
import { MaintenanceTabs } from "./_components/MaintenanceTabs";

export function generateStaticParams() {
  return mockMaintenance.map((item) => ({
    id: item.id,
  }));
}

export default async function MaintenanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = mockMaintenance.find((m) => m.id === id);

  if (!item) {
    return (
      <div className="p-6">
        <Link
          href="/fleet/wartungen"
          className="text-sm text-neutral-600 hover:underline"
        >
          ← Zurück zur Wartungen Liste
        </Link>
        <div className="mt-6 rounded-2xl border bg-white p-6 text-neutral-500 shadow-sm">
          Wartung nicht gefunden.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Link
        href="/fleet/wartungen"
        className="text-sm text-neutral-600 hover:underline"
      >
        ← Zurück zur Wartungen Liste
      </Link>

      {/* Header */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{item.type}</h1>
          <div className="mt-2 flex items-center gap-2">
            <Badge kind="priority" value={item.priority} />
            <Badge kind="status" value={item.status} />
          </div>
        </div>
      </div>

      {/* Key facts */}
      <div className="mt-6 grid gap-4 rounded-2xl border bg-white p-6 shadow-sm md:grid-cols-3">
        <Fact label="Fahrzeug" value={item.vehicleName} />
        <Fact label="Fällig am" value={item.dueDate} />
        <Fact label="Erledigt am" value={item.completedAt ?? "—"} />
        <Fact
          label="Geschätzte Kosten"
          value={formatEUR(item.estimatedCost)}
        />
        <Fact
          label="Tatsächliche Kosten"
          value={item.actualCost != null ? formatEUR(item.actualCost) : "—"}
        />
      </div>

      <MaintenanceTabs
        overview={
          <div className="grid gap-6">
            <Section title="Basis-Informationen">
              <InfoRow label="Fahrzeug" value={item.vehicleName} />
              <InfoRow label="Art" value={item.type} />
              <InfoRow label="Status" value={item.status} />
              <InfoRow label="Priorität" value={item.priority} />
              <InfoRow label="Erstellungsdatum" value={item.createdAt} />
              <InfoRow label="Fälligkeitsdatum" value={item.dueDate} />
              <InfoRow label="Abschlussdatum" value={item.completedAt ?? "—"} />
              <InfoRow
                label="KM bei Wartung"
                value={
                  item.kmAtMaintenance != null
                    ? `${item.kmAtMaintenance.toLocaleString()} km`
                    : "—"
                }
              />
              <InfoRow label="Anbieter/Werkstatt" value={item.provider ?? "—"} />
              <InfoRow
                label="Rechnungsnummer"
                value={item.invoiceNumber ?? "—"}
              />
            </Section>

            <Section title="Kosten">
              <InfoRow
                label="Geschätzte Kosten"
                value={formatEUR(item.estimatedCost)}
              />
              <InfoRow
                label="Tatsächliche Kosten"
                value={item.actualCost != null ? formatEUR(item.actualCost) : "—"}
              />
            </Section>

            <Section title="Notizen">
              <div className="text-sm text-neutral-700">{item.notes ?? "—"}</div>
            </Section>
          </div>
        }
      />
    </div>
  );
}

function formatEUR(n: number) {
  return n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

function Badge({
  kind,
  value,
}: {
  kind: "priority" | "status";
  value: string;
}) {
  const cls =
    kind === "priority"
      ? value === "Hoch"
        ? "bg-red-100 text-red-700"
        : value === "Mittel"
        ? "bg-amber-100 text-amber-700"
        : "bg-neutral-100 text-neutral-700"
      : "bg-neutral-100 text-neutral-700";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>
      {value}
    </span>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-neutral-500">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">{children}</div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2 text-sm">
      <div className="text-neutral-600">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

