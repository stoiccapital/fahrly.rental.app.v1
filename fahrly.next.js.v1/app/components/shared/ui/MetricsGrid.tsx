'use client';

interface MetricsGridProps {
  metrics: {
    totalRevenue: number;
    totalTrips: number;
    activeDrivers: number;
    avgPerHour: number;
  };
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
        <p className="mb-2 text-sm text-gray-500">Gesamteinnahmen</p>
        <p className="mb-1 text-xl font-semibold text-gray-900 sm:text-2xl">
          €{metrics.totalRevenue.toFixed(2)}
        </p>
        <p className="text-xs text-gray-500 sm:text-sm">+0.0%</p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
        <p className="mb-2 text-sm text-gray-500">Gesamte Fahrten</p>
        <p className="mb-1 text-xl font-semibold text-gray-900 sm:text-2xl">{metrics.totalTrips}</p>
        <p className="text-xs text-gray-500 sm:text-sm">+0.0%</p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
        <p className="mb-2 text-sm text-gray-500">Aktive Fahrer</p>
        <div className="mb-1 flex items-center gap-2">
          <p className="text-xl font-semibold text-gray-900 sm:text-2xl">{metrics.activeDrivers}</p>
          <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-xs font-medium text-green-800 sm:px-2">
            jetzt online
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
        <p className="mb-2 text-sm text-gray-500">Ø €/Stunde</p>
        <div className="mb-1 flex items-center gap-2">
          <p className="text-xl font-semibold text-gray-900 sm:text-2xl">
            €{metrics.avgPerHour.toFixed(2)}
          </p>
          <span className="text-xs font-medium text-green-600 sm:text-sm">+5.3%</span>
        </div>
      </div>
    </div>
  );
}

