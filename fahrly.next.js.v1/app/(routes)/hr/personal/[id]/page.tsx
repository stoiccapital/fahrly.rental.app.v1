import Link from "next/link";
import { mockEmployees } from "@/lib/mocks/hr.mock";
import { EmployeeTabs } from "./_components/EmployeeTabs";

export function generateStaticParams() {
  return mockEmployees.map((employee) => ({
    id: employee.id,
  }));
}

export default async function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = mockEmployees.find((e) => e.id === id);

  if (!employee) {
    return (
      <div className="p-6">
        <Link
          href="/hr/personal"
          className="text-sm text-neutral-600 hover:underline"
        >
          ← Zurück zur Liste
        </Link>
        <div className="mt-6 rounded-2xl border bg-white p-6 text-neutral-500 shadow-sm">
          Mitarbeiter nicht gefunden.
        </div>
      </div>
    );
  }

  const salaryLabel =
    employee.salary.type === "Stundenlohn"
      ? `${employee.salary.amount} €/h`
      : `${employee.salary.amount.toLocaleString("de-DE")} € / Monat`;

  return (
    <div className="p-6">
      <Link
        href="/hr/personal"
        className="text-sm text-neutral-600 hover:underline"
      >
        ← Zurück zur Liste
      </Link>

      {/* Header */}
      <div className="mt-4">
        <h1 className="text-2xl font-semibold">{employee.name}</h1>
        <div className="mt-2">
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
            {employee.status}
          </span>
        </div>
      </div>

      {/* Key facts */}
      <div className="mt-6 grid gap-4 rounded-2xl border bg-white p-6 shadow-sm md:grid-cols-3">
        <Fact label="Rolle" value={employee.role} />
        <Fact label="Kontakt" value={employee.contact.phone} />
        <Fact
          label="Zugewiesenes Fahrzeug"
          value={employee.assignedVehicle ?? "—"}
        />
        <Fact label="Eintrittsdatum" value={employee.startDate} />
        <Fact label="Gehalt" value={salaryLabel} />
      </div>

      <EmployeeTabs
        overview={
          <div className="grid gap-6">
            <Section title="Basis-Informationen">
              <InfoRow label="Name" value={employee.name} />
              <InfoRow label="Rolle" value={employee.role} />
              <InfoRow label="Abteilung" value={employee.department} />
              <InfoRow label="Status" value={employee.status} />
              <InfoRow label="Eintrittsdatum" value={employee.startDate} />
              <InfoRow
                label="Zugewiesenes Fahrzeug"
                value={employee.assignedVehicle ?? "—"}
              />
            </Section>

            <Section title="Kontakt">
              <InfoRow label="Telefon" value={employee.contact.phone} />
              <InfoRow label="E-Mail" value={employee.contact.email} />
            </Section>

            <Section title="Gehalt">
              <InfoRow label="Gehaltstyp" value={employee.salary.type} />
              <InfoRow label={employee.salary.type} value={salaryLabel} />
            </Section>
          </div>
        }
      />
    </div>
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

