"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { RentalRow } from "@/contracts/rentals";
import { RENTALS_FIXTURE } from "@/data/rentals.fixture";

type Listener = () => void;

class RentalsStore {
  private rentals: RentalRow[] = [...RENTALS_FIXTURE];
  private listeners = new Set<Listener>();

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshot() {
    return this.rentals;
  }

  getServerSnapshot() {
    return RENTALS_FIXTURE;
  }

  list(): RentalRow[] {
    return this.rentals;
  }

  create(input: Omit<RentalRow, "id" | "createdAt" | "updatedAt">): RentalRow {
    const id = `r${Date.now()}` as RentalRow["id"];
    const now = new Date().toISOString();
    const rental: RentalRow = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.rentals.push(rental);
    this.notify();
    return rental;
  }

  updateStatus(id: RentalRow["id"], status: RentalRow["status"]): void {
    const rental = this.rentals.find((r) => r.id === id);
    if (rental) {
      rental.status = status;
      rental.updatedAt = new Date().toISOString();
      this.notify();
    }
  }
}

const rentalsStore = new RentalsStore();

export function useRentalsStore() {
  const rentals = useSyncExternalStore(
    (listener) => rentalsStore.subscribe(listener),
    () => rentalsStore.getSnapshot(),
    () => rentalsStore.getServerSnapshot()
  );

  const create = useCallback(
    (input: Omit<RentalRow, "id" | "createdAt" | "updatedAt">) => {
      return rentalsStore.create(input);
    },
    []
  );

  const updateStatus = useCallback(
    (id: RentalRow["id"], status: RentalRow["status"]) => {
      rentalsStore.updateStatus(id, status);
    },
    []
  );

  return { rentals, create, updateStatus };
}

