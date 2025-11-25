"use client";

import { useState } from "react";
import type { Vehicle } from "@/app/(routes)/fleet/_types";
import { FahrzeugeTable } from "./FahrzeugeTable";
import { AddVehicleModal } from "./AddVehicleModal";

type Props = {
  initialVehicles: Vehicle[];
};

export function FahrzeugeClient({ initialVehicles }: Props) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [open, setOpen] = useState(false);

  function handleCreate(v: Vehicle) {
    setVehicles((prev) => [v, ...prev]);
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Fahrzeuge</h1>
        <button
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + Fahrzeug hinzufügen
        </button>
      </div>

      <FahrzeugeTable items={vehicles} />

      <AddVehicleModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
}

