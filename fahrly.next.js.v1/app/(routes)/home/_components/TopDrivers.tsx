'use client';

import { useState } from 'react';

interface TopDriver {
  name: string;
  trips: number;
  revenue: number;
}

interface TopDriversProps {
  drivers: TopDriver[];
  maxRevenue: number;
}

const COMPACT_HEIGHT = 'lg:h-[420px]';

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function TopDrivers({ drivers, maxRevenue }: TopDriversProps) {
  const [expandedDrivers, setExpandedDrivers] = useState(false);

  const driversToShow = expandedDrivers 
    ? drivers.slice(0, 25) 
    : drivers.slice(0, 5);

  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col min-w-0 w-full ${COMPACT_HEIGHT} ${
        expandedDrivers ? 'lg:h-auto' : 'overflow-hidden'
      }`}
    >
      <div className="p-4 sm:p-6 shrink-0">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Top Fahrer (Umsatz)</h2>
      </div>
      <div className={`flex-1 min-h-0 ${expandedDrivers ? '' : 'overflow-hidden'} px-4 sm:px-6`}>
        <div className={`transition-[max-height] duration-300 ease-out ${
          expandedDrivers ? 'max-h-[2000px]' : 'max-h-full'
        }`}>
          <div className="space-y-3 sm:space-y-4 pb-2">
            {driversToShow.length === 0 ? (
              <div className="py-4 text-sm text-gray-500">Keine Fahrer gefunden.</div>
            ) : (
              driversToShow.map((driver, idx) => (
                <div key={idx} className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
                    {getInitials(driver.name)}
                  </div>
                  <div className="min-w-0 flex-1 sm:hidden">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{driver.name}</p>
                        <p className="text-xs text-gray-500">{driver.trips} Fahrten</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">€{driver.revenue.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="hidden min-w-0 flex-1 sm:block">
                    <p className="text-sm font-medium text-gray-900">{driver.name}</p>
                    <p className="text-xs text-gray-500">
                      {driver.trips} Fahrten • €{driver.revenue.toFixed(2)}
                    </p>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full bg-blue-500 transition-all"
                        style={{ width: `${(driver.revenue / maxRevenue) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <div className="mt-auto border-t border-gray-100 p-3 shrink-0">
        <button
          onClick={() => setExpandedDrivers((v) => !v)}
          className="w-full h-10 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          {expandedDrivers ? 'Weniger anzeigen' : `Alle anzeigen (${Math.min(25, drivers.length)})`}
        </button>
      </div>
    </div>
  );
}

