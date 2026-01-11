"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useBillingStore } from "@/state/billing.store";
import { useRentalsStore } from "@/state/rentals.store";
import { useAuditStore } from "@/state/audit.store";
import type { InvoiceStatus, TaxJurisdiction } from "@/contracts/billing";
import type { RentalId } from "@/contracts/rentals";
import type { CustomerId, Money } from "@/contracts/fleet";

export interface CreateInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateInvoiceModal({ open, onOpenChange }: CreateInvoiceModalProps) {
  const { create } = useBillingStore();
  const { rentals } = useRentalsStore();
  const { append } = useAuditStore();

  const [rentalId, setRentalId] = useState<RentalId | "">("");
  const [customerId, setCustomerId] = useState("");
  const [jurisdiction, setJurisdiction] = useState<TaxJurisdiction>("DE");
  const [currency, setCurrency] = useState<Money["currency"]>("EUR");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unitPriceAmount, setUnitPriceAmount] = useState("");
  const [taxRate, setTaxRate] = useState("0.19");
  const [taxIncluded, setTaxIncluded] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!rentalId) newErrors.rentalId = "Rental is required";
    if (!customerId.trim()) newErrors.customerId = "Customer ID is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!quantity || parseFloat(quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than 0";
    }
    if (!unitPriceAmount || parseFloat(unitPriceAmount) <= 0) {
      newErrors.unitPrice = "Unit price must be greater than 0";
    }
    if (!taxRate || parseFloat(taxRate) < 0 || parseFloat(taxRate) > 1) {
      newErrors.taxRate = "Tax rate must be between 0 and 1";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const qty = parseFloat(quantity);
    const unitPrice: Money = {
      amount: parseFloat(unitPriceAmount),
      currency,
    };
    const subtotal: Money = {
      amount: unitPrice.amount * qty,
      currency,
    };
    const tax = parseFloat(taxRate);
    const taxAmount: Money = {
      amount: taxIncluded
        ? subtotal.amount - subtotal.amount / (1 + tax)
        : subtotal.amount * tax,
      currency,
    };
    const total: Money = {
      amount: taxIncluded ? subtotal.amount : subtotal.amount + taxAmount.amount,
      currency,
    };

    const lineItem = {
      description: description.trim(),
      quantity: qty,
      unitPrice,
      taxRate: tax,
      taxIncluded,
      subtotal,
      taxAmount,
      total,
    };

    const now = new Date();
    const dueDate = new Date(now);
    dueDate.setDate(dueDate.getDate() + 30);

    const invoice = create({
      rentalId: rentalId as RentalId,
      customerId: customerId.trim() as CustomerId,
      status: "DRAFT" as InvoiceStatus,
      issueDate: now.toISOString(),
      dueDate: dueDate.toISOString(),
      jurisdiction,
      lineItems: [lineItem],
      subtotal,
      totalTax: taxAmount,
      total,
      currency,
    });

    append({
      action: "CREATE",
      entityType: "INVOICE",
      entityId: invoice.id,
      summary: `Created invoice ${invoice.invoiceNumber} for rental ${rentalId}`,
      actor: "local",
      diff: {
        after: {
          invoiceNumber: invoice.invoiceNumber,
          rentalId: invoice.rentalId,
          status: invoice.status,
        },
      },
    });

    // Reset form
    setRentalId("");
    setCustomerId("");
    setJurisdiction("DE");
    setCurrency("EUR");
    setDescription("");
    setQuantity("1");
    setUnitPriceAmount("");
    setTaxRate("0.19");
    setTaxIncluded(false);
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Create Invoice"
      description="Create a new invoice"
      footer={
        <>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="create-invoice-form"
            className="px-4 py-2 text-sm font-medium bg-[var(--surface-default)] border border-[var(--border-default)] rounded text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            Create
          </button>
        </>
      }
    >
      <form id="create-invoice-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Rental *
          </label>
          <select
            value={rentalId}
            onChange={(e) => setRentalId(e.target.value as RentalId)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <option value="">Select a rental</option>
            {rentals.map((r) => (
              <option key={r.id} value={r.id}>
                {r.id} - {r.customerId}
              </option>
            ))}
          </select>
          {errors.rentalId && (
            <p className="mt-1 text-sm text-red-600">{errors.rentalId}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Customer ID *
          </label>
          <input
            type="text"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            placeholder="c1"
          />
          {errors.customerId && (
            <p className="mt-1 text-sm text-red-600">{errors.customerId}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Jurisdiction
            </label>
            <select
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as TaxJurisdiction)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="DE">DE</option>
              <option value="AT">AT</option>
              <option value="CH">CH</option>
              <option value="US">US</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Currency
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Money["currency"])}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
              <option value="CHF">CHF</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Description *
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            placeholder="Rental - 5 days"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Quantity *
            </label>
            <input
              type="number"
              step="0.01"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.quantity && (
              <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Unit Price *
            </label>
            <input
              type="number"
              step="0.01"
              value={unitPriceAmount}
              onChange={(e) => setUnitPriceAmount(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.unitPrice && (
              <p className="mt-1 text-sm text-red-600">{errors.unitPrice}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Tax Rate *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="1"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
              placeholder="0.19"
            />
            {errors.taxRate && (
              <p className="mt-1 text-sm text-red-600">{errors.taxRate}</p>
            )}
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={taxIncluded}
                onChange={(e) => setTaxIncluded(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-[var(--text-primary)]">Tax Included</span>
            </label>
          </div>
        </div>
      </form>
    </Modal>
  );
}

