"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { InvoiceRow } from "@/contracts/billing";
import { formatInvoiceNumber } from "@/contracts/billing";
import { INVOICES_FIXTURE } from "@/data/invoices.fixture";

type Listener = () => void;

class BillingStore {
  private invoices: InvoiceRow[] = [...INVOICES_FIXTURE];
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
    return this.invoices;
  }

  getServerSnapshot() {
    return INVOICES_FIXTURE;
  }

  list(): InvoiceRow[] {
    return this.invoices;
  }

  create(input: Omit<InvoiceRow, "id" | "invoiceNumber" | "createdAt" | "updatedAt">): InvoiceRow {
    const id = `inv${Date.now()}` as InvoiceRow["id"];
    const sequence = this.invoices.length + 1;
    const invoiceNumber = formatInvoiceNumber(sequence);
    const now = new Date().toISOString();
    const invoice: InvoiceRow = {
      ...input,
      id,
      invoiceNumber,
      createdAt: now,
      updatedAt: now,
    };
    this.invoices.push(invoice);
    this.notify();
    return invoice;
  }

  updateStatus(id: InvoiceRow["id"], status: InvoiceRow["status"]): void {
    const invoice = this.invoices.find((inv) => inv.id === id);
    if (invoice) {
      invoice.status = status;
      invoice.updatedAt = new Date().toISOString();
      this.notify();
    }
  }
}

const billingStore = new BillingStore();

export function useBillingStore() {
  const invoices = useSyncExternalStore(
    (listener) => billingStore.subscribe(listener),
    () => billingStore.getSnapshot(),
    () => billingStore.getServerSnapshot()
  );

  const create = useCallback(
    (input: Omit<InvoiceRow, "id" | "invoiceNumber" | "createdAt" | "updatedAt">) => {
      return billingStore.create(input);
    },
    []
  );

  const updateStatus = useCallback(
    (id: InvoiceRow["id"], status: InvoiceRow["status"]) => {
      billingStore.updateStatus(id, status);
    },
    []
  );

  return { invoices, create, updateStatus };
}

