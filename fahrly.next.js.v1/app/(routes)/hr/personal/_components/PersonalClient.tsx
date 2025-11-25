"use client";

import { useState } from "react";
import type { Employee } from "@/app/(routes)/hr/_types";
import { PersonalTable } from "./PersonalTable";
import { AddEmployeeModal } from "./AddEmployeeModal";

type Props = {
  initialEmployees: Employee[];
};

export function PersonalClient({ initialEmployees }: Props) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [open, setOpen] = useState(false);

  function handleCreate(e: Employee) {
    setEmployees((prev) => [e, ...prev]);
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Personal</h1>

        <button
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + Mitarbeiter hinzufügen
        </button>
      </div>

      <PersonalTable items={employees} />

      <AddEmployeeModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
}

