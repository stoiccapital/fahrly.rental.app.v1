'use client';

import { useState } from 'react';
import { type Trip } from '@/lib/mocks/mock';
import TripsCards from './TripsCards';

interface TripsSectionProps {
  trips: Trip[];
}

type FilterType = 'all' | 'abgeschlossen' | 'storniert';

const COMPACT_HEIGHT = 'lg:h-[420px]';

export default function TripsSection({ trips }: TripsSectionProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedTrips, setExpandedTrips] = useState(false);

  const filteredTrips = trips.filter((trip) => {
    if (filter === 'all') return true;
    return trip.status === filter;
  });

  const tripsToShow = expandedTrips 
    ? filteredTrips.slice(0, 25) 
    : filteredTrips.slice(0, 7);

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Alle' },
    { value: 'abgeschlossen', label: 'Abgeschlossen' },
    { value: 'storniert', label: 'Storniert' },
  ];

  return (
    <section
      className={`min-w-0 w-full rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col ${COMPACT_HEIGHT} ${
        expandedTrips ? 'lg:h-auto' : 'overflow-hidden'
      }`}
    >
      <header className="flex items-center justify-between border-b border-gray-100 p-4 sm:p-5 shrink-0">
        <h3 className="text-base font-semibold text-gray-900">Letzte Fahrten</h3>
        <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`min-h-[40px] rounded-md px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-0 sm:px-4 ${
                filter === option.value
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </header>

      <div className={`flex-1 min-h-0 ${expandedTrips ? 'overflow-visible' : 'overflow-y-auto'}`}>
        <div className={`transition-[max-height] duration-300 ease-out ${
          expandedTrips ? 'max-h-[2000px]' : 'max-h-full'
        }`}>
          {tripsToShow.length === 0 ? (
            <div className="p-6 text-sm text-gray-500">Keine Fahrten im Zeitraum.</div>
          ) : (
            <>
              <div className="hidden md:block p-3 sm:p-4 space-y-3">
                <TripsCards trips={tripsToShow} variant="desktop" />
              </div>
              <div className="md:hidden p-3 sm:p-4 space-y-3">
                <TripsCards trips={tripsToShow} variant="mobile" />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-auto border-t border-gray-100 p-3 shrink-0">
        <button
          onClick={() => setExpandedTrips((v) => !v)}
          className="w-full h-10 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          {expandedTrips ? 'Weniger anzeigen' : `Alle anzeigen (${Math.min(25, filteredTrips.length)})`}
        </button>
      </div>
    </section>
  );
}
