"use client";

import React from "react";
import { IconButton } from "../ui/IconButton";
import { DropdownMenu } from "../ui/DropdownMenu";

export interface NavbarProps {
  title: string;
  onToggleTheme: () => void;
  theme: "light" | "dark";
}

export function Navbar({ title, onToggleTheme, theme }: NavbarProps) {
  const handleNotificationsClick = () => {
    // Placeholder - no real functionality
  };

  const userMenuItems = [
    { label: "Profile", onClick: () => {} },
    { label: "Settings", onClick: () => {} },
    { label: "Sign out", onClick: () => {} },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-[var(--surface-default)] border-b border-[var(--border-default)] flex items-center justify-between h-[var(--navbar-h)] px-[var(--gutter-md)]">
      {title && (
        <div className="text-xl font-semibold text-[var(--text-primary)]">
          {title}
        </div>
      )}
      <div className="flex items-center gap-[var(--gutter-sm)] ml-auto">
        <IconButton ariaLabel="Notifications" onClick={handleNotificationsClick}>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </IconButton>
        <IconButton
          ariaLabel={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          onClick={onToggleTheme}
        >
          {theme === "light" ? (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          )}
        </IconButton>
        <DropdownMenu
          trigger={
            <div>
              <IconButton ariaLabel="User menu" onClick={() => {}}>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </IconButton>
            </div>
          }
          items={userMenuItems}
        />
      </div>
    </nav>
  );
}

