"use client";

import { useState } from "react";
import type { Maintenance } from "@/app/(routes)/fleet/_types";
import { WartungenTable } from "./WartungenTable";
import { AddMaintenanceModal } from "./AddMaintenanceModal";

type Props = {
  initial: Maintenance[];
};

export function WartungenClient({ initial }: Props) {
  const [items, setItems] = useState<Maintenance[]>(initial);
  const [open, setOpen] = useState(false);

  function handleCreate(item: Maintenance) {
    setItems((prev) => [item, ...prev]);
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Wartungen</h1>

        <button
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + Wartung hinzufügen
        </button>
      </div>

      <WartungenTable items={items} />

      <AddMaintenanceModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
}

