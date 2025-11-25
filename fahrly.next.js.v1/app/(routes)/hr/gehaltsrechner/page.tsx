import { SalaryCalculatorClient } from "./_components/SalaryCalculatorClient";

export default function GehaltsrechnerPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Gehaltsrechner</h1>
        <p className="text-sm text-neutral-600">
          CSV hochladen, Umsatzanteil setzen und Fahrerlöhne berechnen.
        </p>
      </div>
      <SalaryCalculatorClient />
    </div>
  );
}

