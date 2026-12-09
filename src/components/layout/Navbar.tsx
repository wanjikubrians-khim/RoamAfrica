"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import type { SiteSettings } from "@/types/database";

const NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/services", label: "Flights & Hotels" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Travel Guide" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currency, toggleCurrency } = useCurrency();

  return (
    <header className="sticky top-0 z-40 border-b border-border-light bg-ivory backdrop-blur-md">
      {settings.announcement_bar?.enabled && settings.announcement_bar?.text && (
        <div className="bg-savannah px-4 py-2 text-center text-xs font-medium text-ivory">
          {settings.announcement_bar.link_url ? (
            <Link
              href={settings.announcement_bar.link_url}
              className="underline underline-offset-4 hover:text-gold"
            >
              {settings.announcement_bar.text}
            </Link>
          ) : (
            <span>{settings.announcement_bar.text}</span>
          )}
        </div>
      )}

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="font-display text-2xl font-semibold tracking-wide text-savannah">
            {settings.company_name}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-warm">
            Tours &amp; Travel
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-savannah"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleCurrency}
            className="rounded-full border border-border-light px-3 py-1.5 text-xs font-semibold tracking-wider text-savannah transition-colors hover:border-savannah hover:bg-sand"
            aria-label="Switch currency"
          >
            {currency}
          </button>
          <Link
            href="/book"
            className="rounded-full bg-savannah px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-canopy"
          >
            Book a Trip
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleCurrency}
            className="rounded-full border border-border-light px-2.5 py-1 text-xs font-semibold text-savannah"
          >
            {currency}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-savannah hover:bg-sand"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border-light bg-ivory px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-base font-medium text-ink hover:bg-sand hover:text-savannah"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-savannah px-5 py-3 text-center text-sm font-medium text-ivory"
            >
              Book a Trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
