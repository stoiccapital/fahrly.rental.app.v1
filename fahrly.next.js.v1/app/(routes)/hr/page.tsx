'use client';

import Link from 'next/link';
import { IconCalculator, IconTimesheet, IconPeople, IconRecruiting } from '@/app/components/shared/icons';

const features = [
  { title: 'Gehaltsrechner', desc: 'Berechnen Sie Gehälter und Abzüge', href: '/hr/gehaltsrechner', Icon: IconCalculator },
  { title: 'Stundenzettel', desc: 'Erfassen und verwalten Sie Arbeitszeiten', href: '/hr/stundenzettel', Icon: IconTimesheet },
  { title: 'Personal', desc: 'Verwalten Sie Ihre Mitarbeiter', href: '/hr/personal', Icon: IconPeople },
  { title: 'Recruiting', desc: 'Verwalten Sie Bewerbungen und Stellenangebote', href: '/hr/recruiting', Icon: IconRecruiting },
];

export default function HRPage() {
  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-6">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">HR</h1>
          <p className="mt-2 text-base text-gray-600 sm:text-lg">Mitarbeiter & Prozesse</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {features.map((feature) => {
            const Icon = feature.Icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-gray-200 hover:shadow-md sm:p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 transition-colors group-hover:bg-gray-100 md:h-10 md:w-10">
                    <Icon className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                </div>
                <h2 className="mb-2 text-lg font-semibold text-gray-900 sm:text-xl">{feature.title}</h2>
                <p className="mb-4 flex-1 text-sm text-gray-600 sm:text-base">{feature.desc}</p>
                <div className="mt-auto flex items-center text-sm font-medium text-gray-700 transition-colors group-hover:text-gray-900 sm:text-base">
                  Öffnen
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

