import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/types/database";

export function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-savannah text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-display text-3xl font-semibold text-ivory">
              {settings.company_name}
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-ivory-muted">
            {settings.tagline} Memorable, affordable, and well-organized travel
            experiences across Kenya, East Africa, and international
            destinations.
          </p>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/destinations" className="hover:text-gold">
                Destinations
              </Link>
            </li>
            <li>
              <Link href="/packages" className="hover:text-gold">
                Tour Packages
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold">
                Flights &amp; Accommodation
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-gold">
                Photo &amp; Video Gallery
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-gold">
                Travel Guide
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-gold">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-gold">
                Client Reviews
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-gold">
                Custom Trip Request
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ivory-muted">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{settings.phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{settings.email}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{settings.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-ivory-subtle sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {year} {settings.company_name}. All rights reserved.
          </p>
          <Link href="/admin" className="hover:text-gold">
            Staff Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
