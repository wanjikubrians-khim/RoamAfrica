import type { Metadata } from "next";
import { Car, Hotel, Luggage, Plane } from "lucide-react";
import { ServiceEnquiryForm } from "@/components/public/ServiceEnquiryForm";

export const metadata: Metadata = {
  title: "Flights & Accommodation Services",
  description:
    "Enquire about domestic and international flight bookings, hotel and safari lodge reservations, airport transfers, and complete holiday packages.",
};

const SERVICES = [
  {
    title: "Flight Bookings",
    description:
      "Domestic Kenya bush flights, regional East African routes, and international ticketing with competitive fares.",
    icon: Plane,
  },
  {
    title: "Hotels & Safari Lodges",
    description:
      "Vetted city hotels, beachfront resorts, and boutique tented camps tailored to your preferred comfort level.",
    icon: Hotel,
  },
  {
    title: "Airport Transfers",
    description:
      "Punctual, comfortable private and group pickups across JKIA, Wilson Airport, Moi International, and regional hubs.",
    icon: Car,
  },
  {
    title: "Complete Holiday Bundles",
    description:
      "Combine flights, accommodation, ground transport, and guided excursions into one coordinated itinerary.",
    icon: Luggage,
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Travel Logistics
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Flights, Accommodation &amp; Transfers
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Let our travel desk handle your flight reservations, hotel stays,
            airport transfers, or full end-to-end holiday bundles.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border-light bg-alabaster p-6"
              >
                <Icon className="h-7 w-7 text-terracotta" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-savannah">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-warm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Request a Quote
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-savannah">
              Send Your Travel Requirements
            </h2>
          </div>
          <ServiceEnquiryForm />
        </div>
      </section>
    </div>
  );
}
