import React from "react";
import type { Money } from "@/contracts/fleet";

export interface MoneyCellProps {
  amount: number;
  currency: Money["currency"];
}

export function MoneyCell({ amount, currency }: MoneyCellProps) {
  const currencyLabel = currency === "EUR" ? "€" : currency === "USD" ? "$" : "CHF";
  const formattedAmount = amount.toFixed(2);

  return (
    <div className="flex items-center justify-between w-full">
      <span className="text-[var(--text-secondary)] font-medium w-12 flex-shrink-0">
        {currencyLabel}
      </span>
      <span className="text-[var(--text-primary)] font-medium tabular-nums text-right flex-1">
        {formattedAmount}
      </span>
    </div>
  );
}

