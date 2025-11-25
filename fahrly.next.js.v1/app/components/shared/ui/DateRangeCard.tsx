'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface DateRangeCardProps {
  startDate: string;
  endDate: string;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
}

export function DateRangeCard({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
}: DateRangeCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between p-4 sm:hidden"
      >
        <h3 className="truncate text-lg font-semibold text-gray-900">Zeitraum</h3>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-gray-500" />
        )}
      </button>
      <div className={`${isExpanded ? 'block' : 'hidden'} sm:block`}>
        <div className="p-4 sm:p-5">
          <h2 className="mb-4 hidden truncate text-lg font-semibold text-gray-900 sm:block">Zeitraum</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Von</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => onStartChange(e.target.value)}
                className="h-10 w-full min-h-[40px] rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Bis</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => onEndChange(e.target.value)}
                className="h-10 w-full min-h-[40px] rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
