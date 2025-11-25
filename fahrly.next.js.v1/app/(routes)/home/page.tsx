'use client';

import { useState, useMemo, useEffect } from 'react';
import { MOCK_TRIPS, type Trip } from '@/lib/mocks/mock';
import LiveMap from './_components/LiveMap';
import { MetricsGrid, DateRangeCard } from '@/app/components/shared/ui';
import TripsSection from './_components/TripsSection';
import TopDrivers from './_components/TopDrivers';

const DEFAULT_START_DATE = '2024-11-13';
const DEFAULT_END_DATE = '2024-11-20';

export default function HomePage() {
  const [dateRange, setDateRange] = useState(() => ({
    start: DEFAULT_START_DATE,
    end: DEFAULT_END_DATE,
  }));

  const filteredTrips = useMemo(() => {
    return MOCK_TRIPS.filter(trip => {
      const tripDate = trip.startedAt.split('T')[0];
      return tripDate >= dateRange.start && tripDate <= dateRange.end;
    });
  }, [dateRange]);

  const activeTripIds = useMemo(() => {
    return new Set(filteredTrips.filter(t => t.status === 'in bearbeitung').map(t => t.id));
  }, [filteredTrips]);

  const metrics = useMemo(() => {
    const completedTrips = filteredTrips.filter(t => t.status === 'abgeschlossen');
    const totalRevenue = completedTrips.reduce((sum, t) => sum + t.revenueEur, 0);
    const totalTrips = completedTrips.length;
    const activeDriverIds = new Set(filteredTrips.filter(t => t.status === 'abgeschlossen').map(t => t.driverId));
    const activeDrivers = activeDriverIds.size;
    const totalHours = completedTrips.reduce((sum, t) => sum + t.durationMin / 60, 0);
    const avgPerHour = totalHours > 0 ? totalRevenue / totalHours : 0;

    return {
      totalRevenue,
      totalTrips,
      activeDrivers,
      avgPerHour,
    };
  }, [filteredTrips]);

  const topDrivers = useMemo(() => {
    const driverRevenue: Record<string, { name: string; trips: number; revenue: number }> = {};
    
    filteredTrips
      .filter(t => t.status === 'abgeschlossen')
      .forEach(trip => {
        if (!driverRevenue[trip.driverId]) {
          driverRevenue[trip.driverId] = {
            name: trip.driverName,
            trips: 0,
            revenue: 0,
          };
        }
        driverRevenue[trip.driverId].trips += 1;
        driverRevenue[trip.driverId].revenue += trip.revenueEur;
      });

    return Object.values(driverRevenue)
      .sort((a, b) => b.revenue - a.revenue);
  }, [filteredTrips]);

  const maxDriverRevenue = topDrivers[0]?.revenue || 1;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const offenders: HTMLElement[] = [];
      document.querySelectorAll<HTMLElement>("*").forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) offenders.push(el);
      });
      console.log("OVERFLOW OFFENDERS:", offenders);
    }
  }, []);

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-6">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Left Column */}
          <main className="min-w-0 flex flex-col gap-6">
            {/* Calendar on top for tablet/mobile */}
            <div className="lg:hidden">
              <DateRangeCard
                startDate={dateRange.start}
                endDate={dateRange.end}
                onStartChange={(value) => setDateRange(prev => ({ ...prev, start: value }))}
                onEndChange={(value) => setDateRange(prev => ({ ...prev, end: value }))}
              />
            </div>

            {/* Live Map */}
            <LiveMap trips={filteredTrips} activeTripIds={activeTripIds} />

            {/* Metrics Grid */}
            <MetricsGrid metrics={metrics} />

            {/* Trips Section and Top Drivers - Side by side on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start w-full max-w-full">
              <section className="min-w-0 max-w-full overflow-hidden">
                <TripsSection trips={filteredTrips} />
              </section>
              <section className="min-w-0 max-w-full overflow-hidden">
                <TopDrivers drivers={topDrivers} maxRevenue={maxDriverRevenue} />
              </section>
            </div>
          </main>

          {/* Right Column - Calendar/Date Range (Desktop) */}
          <aside className="min-w-0 w-full lg:w-[320px]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <DateRangeCard
                startDate={dateRange.start}
                endDate={dateRange.end}
                onStartChange={(value) => setDateRange(prev => ({ ...prev, start: value }))}
                onEndChange={(value) => setDateRange(prev => ({ ...prev, end: value }))}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
