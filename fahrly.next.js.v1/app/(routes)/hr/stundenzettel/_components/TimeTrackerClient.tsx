"use client";

import { useState } from "react";
import type { Employee, TimeEntry } from "@/app/(routes)/hr/_types";
import { TimeEntriesTable } from "./TimeEntriesTable";
import { AddTimeEntryModal } from "./AddTimeEntryModal";
import { UploadLogModal } from "./UploadLogModal";

type Props = {
  initialEntries: TimeEntry[];
  employees: Employee[];
};

export function TimeTrackerClient({ initialEntries, employees }: Props) {
  const [entries, setEntries] = useState<TimeEntry[]>(initialEntries);
  const [open, setOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  function handleCreate(entry: TimeEntry) {
    setEntries((prev) => [entry, ...prev]);
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Stundenzettel</h1>

        <div className="flex gap-2">
          <button
            onClick={() => setOpen(true)}
            className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            + Manueller Eintrag
          </button>
          <button
            onClick={() => setUploadOpen(true)}
            className="rounded-2xl border px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
          >
            Fahrtenbuch hochladen
          </button>
        </div>
      </div>

      <TimeEntriesTable items={entries} />

      <AddTimeEntryModal
        open={open}
        employees={employees}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />

      <UploadLogModal
        open={uploadOpen}
        employees={employees}
        onClose={() => setUploadOpen(false)}
        onImport={(items) => setEntries((prev) => [...items, ...prev])}
      />
    </>
  );
}

