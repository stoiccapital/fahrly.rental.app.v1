"use client";

import Link from "next/link";
import React from "react";

export interface NavItemProps {
  href: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  collapsed?: boolean;
}

export function NavItem({ href, label, icon, active = false, collapsed = false }: NavItemProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      aria-label={collapsed ? label : undefined}
      title={collapsed ? label : undefined}
      className={`flex items-center ${collapsed ? "justify-center" : "gap-3"} px-4 py-2 rounded-md text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 focus:ring-offset-[var(--surface-alt)] ${
        active
          ? "bg-[var(--surface-default)] text-[var(--text-primary)] font-medium"
          : "text-[var(--text-secondary)] hover:bg-[var(--surface-default)] hover:text-[var(--text-primary)]"
      }`}
    >
      {icon && <span className="w-5 h-5 flex-shrink-0">{icon}</span>}
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}

