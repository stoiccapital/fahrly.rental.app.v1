"use client";

import React from "react";

export interface IconButtonProps {
  ariaLabel: string;
  onClick: () => void;
  pressed?: boolean;
  children: React.ReactNode;
}

export function IconButton({
  ariaLabel,
  onClick,
  pressed = false,
  children,
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={pressed}
      onClick={onClick}
      className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[var(--surface-alt)] text-[var(--text-primary)] hover:bg-[var(--border-default)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 focus:ring-offset-[var(--surface-default)] transition-colors"
    >
      {children}
    </button>
  );
}

