"use client";

import { type Trip } from '@/lib/mocks/mock';

interface TripsCardsProps {
  trips: Trip[];
  variant?: 'desktop' | 'mobile';
}

function getStatusBadgeClass(status: string) {
  switch (status) {
    case 'abgeschlossen':
      return 'bg-green-100 text-green-800';
    case 'storniert':
      return 'bg-red-100 text-red-800';
    case 'in bearbeitung':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

const StatusBadge = ({ status }: { status: string }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${getStatusBadgeClass(
      status
    )}`}
  >
    {status}
  </span>
);

export default function TripsCards({ trips, variant = 'mobile' }: TripsCardsProps) {
  if (variant === 'desktop') {
    return (
      <>
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="rounded-xl border border-gray-100 bg-white shadow-sm p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-sm text-gray-900 truncate">
                  {trip.driverName}
                </div>
                <div className="text-xs text-gray-500 truncate mt-0.5">
                  {formatDate(trip.startedAt)} • {trip.vehicleName}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-semibold tabular-nums text-sm text-gray-900">
                  €{trip.revenueEur.toFixed(2)}
                </div>
                <div className="mt-1">
                  <StatusBadge status={trip.status} />
                </div>
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-700 line-clamp-2 break-words">
              {trip.from} → {trip.to}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
              <span>{trip.durationMin} min</span>
              <span className="truncate">Trip #{trip.id.slice(-6)}</span>
            </div>
          </div>
        ))}
      </>
    );
  }

  return (
    <>
      {trips.map((trip) => (
        <div
          key={trip.id}
          className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm sm:p-4"
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1 truncate font-medium text-gray-900">
              {trip.driverName}
            </div>
            <div className="ml-2 shrink-0 font-semibold tabular-nums text-gray-900">
              €{trip.revenueEur.toFixed(2)}
            </div>
          </div>
          <div className="mt-1 line-clamp-2 text-sm text-gray-600">
            {trip.from} → {trip.to}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-gray-500">
            <div className="min-w-0 truncate">{trip.startedAtFormatted}</div>
            <div className="flex shrink-0 items-center gap-2">
              <span>{trip.durationMin} min</span>
              <StatusBadge status={trip.status} />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
