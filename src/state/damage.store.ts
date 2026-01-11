"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { DamageReportRow } from "@/contracts/damage";
import { DAMAGE_FIXTURE } from "@/data/damage.fixture";

type Listener = () => void;

class DamageStore {
  private reports: DamageReportRow[] = [...DAMAGE_FIXTURE];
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
    return this.reports;
  }

  getServerSnapshot() {
    return DAMAGE_FIXTURE;
  }

  list(): DamageReportRow[] {
    return this.reports;
  }

  create(input: Omit<DamageReportRow, "id" | "createdAt" | "updatedAt">): DamageReportRow {
    const id = `d${Date.now()}` as DamageReportRow["id"];
    const now = new Date().toISOString();
    const report: DamageReportRow = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.reports.push(report);
    this.notify();
    return report;
  }
}

const damageStore = new DamageStore();

export function useDamageStore() {
  const reports = useSyncExternalStore(
    (listener) => damageStore.subscribe(listener),
    () => damageStore.getSnapshot(),
    () => damageStore.getServerSnapshot()
  );

  const create = useCallback(
    (input: Omit<DamageReportRow, "id" | "createdAt" | "updatedAt">) => {
      return damageStore.create(input);
    },
    []
  );

  return { reports, create };
}

