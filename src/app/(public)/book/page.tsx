import type { Metadata } from "next";
import { Clock, ShieldCheck, Wallet } from "lucide-react";
import { BookingForm } from "@/components/public/BookingForm";
import { getDestinations, getPackages, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book a Trip",
  description:
    "Reserve a tour package, choose your preferred travel dates, or request a customized African itinerary with RoamAfrica.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; destination?: string }>;
}) {
  const { package: packageSlug, destination: destinationSlug } =
    await searchParams;

  const [packages, destinations, settings] = await Promise.all([
    getPackages(),
    getDestinations(),
    getSiteSettings(),
  ]);

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Reservations &amp; Custom Trips
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Plan &amp; Book Your Journey
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Select a curated package, pick a destination, or describe a
            tailor-made itinerary. Our travel specialists respond promptly with
            confirmation and payment options.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BookingForm
              packages={packages}
              destinations={destinations}
              initialPackageSlug={packageSlug}
              initialDestinationSlug={destinationSlug}
              whatsappNumber={settings.whatsapp_number}
            />
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border-light bg-alabaster p-6">
              <h2 className="font-display text-2xl font-semibold text-savannah">
                How Booking Works
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-warm">
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <span>
                    Submit your preferred dates and group size. You receive a
                    unique reference number immediately.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <span>
                    Our consultants verify lodge availability and send a clear
                    itinerary and quote via email or WhatsApp.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <span>
                    Flexible booking confirmation with M-Pesa and international
                    card support coming via Pesapal.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
