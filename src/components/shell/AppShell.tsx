"use client";

import React, { useState, useEffect } from "react";
import { Sidebar, SidebarItem } from "./Sidebar";
import { Navbar } from "./Navbar";

export interface AppShellProps {
  children: React.ReactNode;
  initialSidebarCollapsed?: boolean;
}

const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"></path>
  </svg>
);

const VehiclesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"></path>
  </svg>
);

const RentalsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5-7H18V1h-2v3H8V1H6v3H4.5C3.67 4 3 4.67 3 5.5v15C3 21.33 3.67 22 4.5 22h15c.83 0 1.5-.67 1.5-1.5v-15C21 4.67 20.33 4 19.5 4zM19 19H5V9h14v10z"></path>
  </svg>
);

const InvoicesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"></path>
  </svg>
);

const DamageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
  </svg>
);

const AuditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"></path>
  </svg>
);

const SIDEBAR_ITEMS: SidebarItem[] = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: <DashboardIcon /> },
  { key: "vehicles", label: "Vehicles", href: "/vehicles", icon: <VehiclesIcon /> },
  { key: "rentals", label: "Rentals", href: "/rentals", icon: <RentalsIcon /> },
  { key: "invoices", label: "Invoices", href: "/invoices", icon: <InvoicesIcon /> },
  { key: "damage-reports", label: "Damage Reports", href: "/damage-reports", icon: <DamageIcon /> },
  { key: "audit-log", label: "Audit Log", href: "/audit-log", icon: <AuditIcon /> },
];

export function AppShell({
  children,
  initialSidebarCollapsed = false,
}: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    initialSidebarCollapsed
  );
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else if (prefersDark) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleToggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-default)]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={handleToggleSidebar}
        items={SIDEBAR_ITEMS}
      />
      <div
        className="transition-all duration-200"
        style={{ marginLeft: sidebarCollapsed ? "var(--sidebar-w-collapsed)" : "var(--sidebar-w)" }}
      >
        <Navbar
          title=""
          onToggleTheme={handleToggleTheme}
          theme={theme}
        />
        <main style={{ minHeight: "calc(100vh - var(--navbar-h))" }}>{children}</main>
      </div>
    </div>
  );
}

