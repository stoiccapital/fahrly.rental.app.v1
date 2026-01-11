"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import type { VehicleRow } from "@/contracts/fleet";
import { VEHICLES_FIXTURE } from "@/data/vehicles.fixture";

type Listener = () => void;

class FleetStore {
  private vehicles: VehicleRow[] = [...VEHICLES_FIXTURE];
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
    return this.vehicles;
  }

  getServerSnapshot() {
    return VEHICLES_FIXTURE;
  }

  list(): VehicleRow[] {
    return this.vehicles;
  }

  create(input: Omit<VehicleRow, "id" | "createdAt" | "updatedAt">): VehicleRow {
    const id = `v${Date.now()}` as VehicleRow["id"];
    const now = new Date().toISOString();
    const vehicle: VehicleRow = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.vehicles.push(vehicle);
    this.notify();
    return vehicle;
  }
}

const fleetStore = new FleetStore();

export function useFleetStore() {
  const vehicles = useSyncExternalStore(
    (listener) => fleetStore.subscribe(listener),
    () => fleetStore.getSnapshot(),
    () => fleetStore.getServerSnapshot()
  );

  const create = useCallback(
    (input: Omit<VehicleRow, "id" | "createdAt" | "updatedAt">) => {
      return fleetStore.create(input);
    },
    []
  );

  return { vehicles, create };
}

