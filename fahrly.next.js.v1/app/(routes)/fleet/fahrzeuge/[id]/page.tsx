import Link from "next/link";
import { mockVehicles } from "@/lib/mocks/fleet.mock";
import { VehicleTabs } from "./_components/VehicleTabs";

export function generateStaticParams() {
  return mockVehicles.map((vehicle) => ({
    id: vehicle.id,
  }));
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = mockVehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <div className="p-6">
        <Link
          href="/fleet/fahrzeuge"
          className="text-sm text-neutral-600 hover:underline"
        >
          ← Zurück zur Liste
        </Link>
        <div className="mt-6 rounded-2xl border bg-white p-6 text-neutral-500 shadow-sm">
          Fahrzeug nicht gefunden.
        </div>
      </div>
    );
  }

  // Use a stable date calculation to avoid RSC hydration issues
  // In production, this would come from server-side date/time
  const today = new Date().toISOString().slice(0, 10);
  const complianceWarning = vehicle.compliance.versicherung < today;

  return (
    <div className="p-6">
      <Link
        href="/fleet/fahrzeuge"
        className="text-sm text-neutral-600 hover:underline"
      >
        ← Zurück zur Liste
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{vehicle.name}</h1>
          <div className="mt-2">
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
              {vehicle.status}
            </span>
          </div>
        </div>
      </div>

      {/* Key facts */}
      <div className="mt-6 grid gap-4 rounded-2xl border bg-white p-6 shadow-sm md:grid-cols-3">
        <Fact label="Kennzeichen" value={vehicle.licensePlate} />
        <Fact label="Kategorie" value={vehicle.category} />
        <Fact label="Fahrer" value={vehicle.driver} />
        <Fact label="Kilometerstand" value={`${vehicle.km.toLocaleString()} km`} />
        <Fact label="Nächste Wartung" value={vehicle.nextService} />
        <Fact
          label="Versicherung"
          value={vehicle.compliance.versicherung}
          warning={complianceWarning}
        />
        <Fact label="TÜV" value={vehicle.compliance.tuev} />
      </div>

      {/* Telematics */}
      <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold">Telematik verbinden</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Verbinden Sie Ihr Fahrzeug mit einem Telematik-System für automatische Datenerfassung und Echtzeit-Tracking.
        </p>

        <ul className="mt-4 grid gap-2 text-sm text-neutral-800">
          <li>✓ Automatische KM – Keine manuelle Eingabe</li>
          <li>✓ Kraftstoff-Tracking – Echtzeit-Verbrauch</li>
          <li>✓ Gesundheitswarnungen – Proaktive Wartung</li>
        </ul>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-neutral-50 p-3">
          <div className="text-sm">
            <div className="text-neutral-500">Provider</div>
            <div className="font-semibold">
              {vehicle.telematicsProvider === "None"
                ? "—"
                : vehicle.telematicsProvider}
            </div>
          </div>
          <button className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800">
            Verbinden
          </button>
        </div>
      </div>

      {/* Tabs + Overview */}
      <VehicleTabs
        overview={
          <div className="grid gap-6">
            {/* Basis-Informationen */}
            <Section title="Basis-Informationen">
              <InfoRow label="VIN" value={vehicle.vin} />
              <InfoRow label="Baujahr" value={String(vehicle.year)} />
              <InfoRow label="Farbe" value={vehicle.color} />
              <InfoRow label="Kraftstoff" value={vehicle.fuel} />
              <InfoRow label="Fahrer" value={vehicle.driver} />
              <InfoRow label="Besitzart" value={vehicle.ownership} />
            </Section>

            {/* Compliance */}
            <Section title="Compliance">
              <InfoRow
                label="Versicherung Ablauf"
                value={vehicle.compliance.versicherung}
                warning={complianceWarning}
              />
              <InfoRow
                label="Versicherung Anbieter"
                value={vehicle.compliance.provider ?? "—"}
              />
              <InfoRow
                label="Versicherung Policenummer"
                value={vehicle.compliance.policyNumber ?? "—"}
              />
              <InfoRow label="TÜV Ablauf" value={vehicle.compliance.tuev} />
              <InfoRow label="Notizen" value={vehicle.compliance.notes ?? "—"} />
            </Section>
          </div>
        }
      />
    </div>
  );
}

function Fact({
  label,
  value,
  warning,
}: {
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <div>
      <div className="text-xs text-neutral-500">{label}</div>
      <div
        className={[
          "mt-1 font-semibold",
          warning ? "text-amber-600" : "",
        ].join(" ")}
      >
        {value} {warning ? "!" : ""}
      </div>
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

function InfoRow({
  label,
  value,
  warning,
}: {
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2 text-sm">
      <div className="text-neutral-600">{label}</div>
      <div
        className={[
          "font-semibold",
          warning ? "text-amber-600" : "",
        ].join(" ")}
      >
        {value} {warning ? "!" : ""}
      </div>
    </div>
  );
}

