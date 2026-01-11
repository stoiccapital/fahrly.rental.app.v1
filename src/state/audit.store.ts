"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { AuditEventRow, EntityType, AuditAction } from "@/contracts/audit";
import { AUDIT_FIXTURE } from "@/data/audit.fixture";

type Listener = () => void;

class AuditStore {
  private events: AuditEventRow[] = [...AUDIT_FIXTURE];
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
    return this.events;
  }

  getServerSnapshot() {
    return AUDIT_FIXTURE;
  }

  list(): AuditEventRow[] {
    return this.events;
  }

  append(input: {
    action: AuditAction;
    entityType: EntityType;
    entityId: string;
    summary: string;
    actor?: string;
    diff?: AuditEventRow["diff"];
    metadata?: Record<string, unknown>;
  }): AuditEventRow {
    const id = `audit${Date.now()}` as AuditEventRow["id"];
    const event: AuditEventRow = {
      id,
      action: input.action,
      actor: input.actor || "local",
      entityType: input.entityType,
      entityId: input.entityId,
      timestamp: new Date().toISOString(),
      summary: input.summary,
      diff: input.diff,
      metadata: input.metadata,
    };
    this.events.unshift(event); // Add to beginning for recent-first
    this.notify();
    return event;
  }
}

const auditStore = new AuditStore();

export function useAuditStore() {
  const events = useSyncExternalStore(
    (listener) => auditStore.subscribe(listener),
    () => auditStore.getSnapshot(),
    () => auditStore.getServerSnapshot()
  );

  const append = useCallback(
    (input: {
      action: AuditAction;
      entityType: EntityType;
      entityId: string;
      summary: string;
      actor?: string;
      diff?: AuditEventRow["diff"];
      metadata?: Record<string, unknown>;
    }) => {
      return auditStore.append(input);
    },
    []
  );

  return { events, append };
}

