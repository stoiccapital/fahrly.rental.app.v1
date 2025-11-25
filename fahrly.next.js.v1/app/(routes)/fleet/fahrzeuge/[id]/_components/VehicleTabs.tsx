"use client";

import { useState } from "react";

type TabKey = "uebersicht" | "dokumente" | "wartung" | "schaeden" | "kosten";

const tabs: { key: TabKey; label: string }[] = [
  { key: "uebersicht", label: "Übersicht" },
  { key: "dokumente", label: "Dokumente" },
  { key: "wartung", label: "Wartung" },
  { key: "schaeden", label: "Schäden" },
  { key: "kosten", label: "Kosten" },
];

export function VehicleTabs({
  overview,
}: {
  overview: React.ReactNode;
}) {
  const [active, setActive] = useState<TabKey>("uebersicht");

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2 border-b pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={[
              "rounded-xl px-3 py-1 text-sm font-semibold",
              active === t.key
                ? "bg-black text-white"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
            ].join(" ")}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {active === "uebersicht" ? (
          overview
        ) : (
          <div className="rounded-2xl border bg-white p-6 text-sm text-neutral-500 shadow-sm">
            Coming soon
          </div>
        )}
      </div>
    </div>
  );
}

