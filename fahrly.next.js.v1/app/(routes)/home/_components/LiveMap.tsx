'use client';

import { type Trip } from '@/lib/mocks/mock';

interface LiveMapProps {
  trips: Trip[];
  activeTripIds: Set<string>;
}

export default function LiveMap({ trips, activeTripIds }: LiveMapProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5 md:p-6">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Live Map</h2>
      <div className="relative h-[240px] w-full overflow-hidden rounded-xl bg-gray-100 md:h-[320px] lg:h-[420px]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
          {trips.slice(0, 10).map((trip) => {
            const isActive = activeTripIds.has(trip.id);
            return (
              <div
                key={trip.id}
                className="absolute h-3 w-3 rounded-full border-2 border-white shadow-md"
                style={{
                  left: trip.mapLeft,
                  top: trip.mapTop,
                  backgroundColor: isActive ? '#10b981' : '#6b7280',
                }}
              />
            );
          })}
        </div>
        <div className="absolute bottom-2 left-2 flex gap-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-xs shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:gap-4 sm:px-3 sm:py-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-green-500 sm:h-3 sm:w-3"></div>
            <span className="text-gray-600">aktive Fahrt</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-gray-400 sm:h-3 sm:w-3"></div>
            <span className="text-gray-600">Leerlauf</span>
          </div>
        </div>
        <div className="absolute right-2 top-2 flex flex-col gap-1 rounded-lg bg-white/90 p-1.5 shadow-sm backdrop-blur-sm sm:right-4 sm:top-4">
          <button className="flex h-7 w-7 items-center justify-center rounded text-gray-600 hover:bg-gray-100 sm:h-8 sm:w-8">
            <span className="text-lg font-semibold">+</span>
          </button>
          <button className="flex h-7 w-7 items-center justify-center rounded text-gray-600 hover:bg-gray-100 sm:h-8 sm:w-8">
            <span className="text-lg font-semibold">−</span>
          </button>
        </div>
      </div>
    </div>
  );
}

