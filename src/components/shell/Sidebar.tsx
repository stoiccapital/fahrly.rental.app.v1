"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { IconButton } from "../ui/IconButton";
import { NavItem } from "./NavItem";

export interface SidebarItem {
  key: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface SidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  items: SidebarItem[];
}

export function Sidebar({ collapsed, onToggleCollapsed, items }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className="fixed left-0 top-0 h-full bg-[var(--surface-alt)] border-r border-[var(--border-default)] flex flex-col transition-all duration-200"
      style={{ width: collapsed ? "var(--sidebar-w-collapsed)" : "var(--sidebar-w)" }}
    >
      <div className="flex items-center justify-between p-4 border-b border-[var(--border-default)]">
        {!collapsed && (
          <div className="text-lg font-semibold text-[var(--text-primary)]">
            Fahrly Rental
          </div>
        )}
        <IconButton
          ariaLabel={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggleCollapsed}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {collapsed ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            )}
          </svg>
        </IconButton>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {items.map((item) => (
          <NavItem
            key={item.key}
            href={item.href}
            label={item.label}
            icon={item.icon}
            active={pathname === item.href}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </aside>
  );
}

