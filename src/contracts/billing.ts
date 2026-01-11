// Billing domain contract
// Branded ID types, money, VAT/tax model, and invoice numbering

import type { RentalId } from "./rentals";
import type { CustomerId, Money } from "./fleet";

export type InvoiceId = string & { readonly __brand: "InvoiceId" };

export type TaxJurisdiction = "DE" | "AT" | "CH" | "US";

export type InvoiceStatus = "DRAFT" | "SENT" | "PAID" | "OVERDUE" | "CANCELLED";

export type InvoiceLineItem = {
  description: string;
  quantity: number;
  unitPrice: Money;
  taxRate: number; // e.g., 0.19 for 19%
  taxIncluded: boolean;
  subtotal: Money;
  taxAmount: Money;
  total: Money;
};

export type Invoice = {
  id: InvoiceId;
  invoiceNumber: string;
  rentalId: RentalId | null;
  customerId: CustomerId;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  jurisdiction: TaxJurisdiction;
  lineItems: InvoiceLineItem[];
  subtotal: Money;
  totalTax: Money;
  total: Money;
  currency: Money["currency"];
  createdAt: string;
  updatedAt: string;
};

export type InvoiceRow = Invoice;

// Invoice numbering function placeholder
export function formatInvoiceNumber(
  sequence: number,
  prefix: string = "INV",
  year: number = new Date().getFullYear()
): string {
  return `${prefix}-${year}-${String(sequence).padStart(6, "0")}`;
}

