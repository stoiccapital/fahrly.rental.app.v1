'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IconHome, IconSettings, IconUser, IconHr, IconFleet } from '@/app/components/shared/icons';

const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/home', label: 'Home' },
    { href: '/hr', label: 'HR' },
    { href: '/fleet', label: 'Fleet' },
  ];

  const isActive = (href: string) => {
    if (href === '/home') {
      return pathname === '/home' || pathname === '/';
    }
    return pathname === href;
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 h-16 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <div className="flex items-center">
          <Link
            href="/home"
            className="text-xl font-semibold text-gray-900 transition-colors hover:text-gray-700"
            aria-label="Fahrly Home"
          >
            Fahrly
          </Link>
        </div>

        {/* Middle: Navigation Links (Desktop) */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            const isHome = link.href === '/home';
            const isHr = link.href === '/hr';
            const isFleet = link.href === '/fleet';
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-2 transition-colors duration-200 ${
                  active
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {isHome && <IconHome className="h-5 w-5" />}
                {isHr && <IconHr className="w-5 h-5 text-current shrink-0" />}
                {isFleet && <IconFleet className="w-5 h-5 text-current shrink-0" />}
                {link.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gray-900 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Icon Buttons + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          {/* Settings Icon */}
          <Link
            href="/settings"
            className="inline-flex items-center gap-2 px-2 py-1 rounded-lg text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition"
            aria-label="Settings"
          >
            <IconSettings className="w-5 h-5 text-current shrink-0" aria-hidden />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          {/* Profile Icon */}
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 px-2 py-1 rounded-lg text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition"
            aria-label="Profile"
          >
            <IconUser className="w-5 h-5 text-current shrink-0" aria-hidden />
            <span className="hidden sm:inline">Profile</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-center rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-16 border-b border-gray-200/80 bg-white/95 backdrop-blur-md md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                const isHome = link.href === '/home';
                const isHr = link.href === '/hr';
                const isFleet = link.href === '/fleet';
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 text-base transition-colors ${
                      active
                        ? 'bg-gray-100 text-gray-900 font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {isHome && <IconHome className="h-5 w-5" />}
                    {isHr && <IconHr className="w-5 h-5 text-current shrink-0" />}
                    {isFleet && <IconFleet className="w-5 h-5 text-current shrink-0" />}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </nav>
  );
};

export { Navbar };

