'use client';

import { type Trip } from '@/lib/mocks/mock';

interface TripsTableProps {
  trips: Trip[];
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

const StatusBadge = ({ status }: { status: string }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${getStatusBadgeClass(
      status
    )}`}
  >
    {status}
  </span>
);

export default function TripsTable({ trips }: TripsTableProps) {
  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden">
      <table className="w-full max-w-full table-auto">
        <thead className="sticky top-0 bg-gray-50">
          <tr>
            <th className="w-[120px] whitespace-nowrap px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Datum
            </th>
            <th className="w-[130px] whitespace-nowrap px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Fahrer
            </th>
            <th className="min-w-[160px] px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Start → Ziel
            </th>
            <th className="hidden xl:table-cell w-[120px] px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Fahrzeug
            </th>
            <th className="hidden xl:table-cell w-[80px] px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Dauer
            </th>
            <th className="w-[90px] text-right whitespace-nowrap px-2 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Umsatz
            </th>
            <th className="w-[130px] whitespace-nowrap px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-3">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {trips.map((trip, idx) => (
            <tr
              key={trip.id}
              className={`transition-colors hover:bg-gray-50 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
              }`}
            >
              <td className="align-middle whitespace-normal break-words px-2 py-4 text-sm text-gray-900 sm:px-3">
                {trip.startedAtFormatted}
              </td>
              <td className="align-middle whitespace-normal break-words px-2 py-4 text-sm text-gray-900 sm:px-3">
                {trip.driverName}
              </td>
              <td className="align-middle px-2 py-4 text-sm text-gray-900 sm:px-3">
                <span className="line-clamp-2 break-words">
                  {trip.from} → {trip.to}
                </span>
              </td>
              <td className="hidden xl:table-cell align-middle whitespace-normal break-words px-2 py-4 text-sm text-gray-900 sm:px-3">
                {trip.vehicleName}
              </td>
              <td className="hidden xl:table-cell align-middle whitespace-normal break-words px-2 py-4 text-sm text-gray-900 sm:px-3">
                {trip.durationMin} Min
              </td>
              <td className="align-middle whitespace-normal break-words px-2 py-4 text-right text-sm font-medium tabular-nums text-gray-900 sm:px-3">
                €{trip.revenueEur.toFixed(2)}
              </td>
              <td className="align-middle whitespace-normal break-words px-2 py-4 text-sm sm:px-3">
                <StatusBadge status={trip.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
