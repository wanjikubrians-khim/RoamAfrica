"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { submitBookingAction, type ActionResult } from "@/app/actions/public";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Destination, TourPackage } from "@/types/database";

interface BookingFormProps {
  packages: TourPackage[];
  destinations: Destination[];
  initialPackageSlug?: string;
  initialDestinationSlug?: string;
  whatsappNumber: string;
}

export function BookingForm({
  packages,
  destinations,
  initialPackageSlug,
  initialDestinationSlug,
  whatsappNumber,
}: BookingFormProps) {
  const { currency } = useCurrency();
  const initialPkg = packages.find((p) => p.slug === initialPackageSlug);
  const initialDest = destinations.find(
    (d) => d.slug === initialDestinationSlug
  );

  const [bookingType, setBookingType] = useState<
    "package" | "destination" | "custom"
  >(initialPkg ? "package" : initialDest ? "destination" : "package");

  const [state, formAction, pending] = useActionState<
    ActionResult | null,
    FormData
  >(submitBookingAction, null);

  if (state?.success) {
    const waHref = buildWhatsAppUrl(
      `Hello RoamAfrica, I just submitted booking request ${state.referenceCode || ""}. I would like to follow up on my trip details.`,
      whatsappNumber
    );

    return (
      <div className="rounded-2xl border border-border-light bg-alabaster p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-savannah" />
        <h2 className="mt-4 font-display text-3xl font-semibold text-savannah">
          Booking Request Received
        </h2>
        {state.referenceCode && (
          <p className="mt-2 inline-block rounded-full bg-sand px-4 py-1.5 text-xs font-semibold tracking-wider text-savannah">
            Reference: {state.referenceCode}
          </p>
        )}
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-warm">
          {state.message}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1fb858]"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" name="booking_type" value={bookingType} />
      <input type="hidden" name="preferred_currency" value={currency} />

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Booking Type
        </label>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { id: "package", label: "Tour Package" },
            { id: "destination", label: "Destination Trip" },
            { id: "custom", label: "Customised / Private" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setBookingType(tab.id as "package" | "destination" | "custom")
              }
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                bookingType === tab.id
                  ? "border-savannah bg-savannah text-ivory"
                  : "border-border-light bg-ivory text-savannah hover:bg-sand"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {bookingType === "package" && (
        <div>
          <label
            htmlFor="package_id"
            className="block text-sm font-medium text-ink"
          >
            Select Package
          </label>
          <select
            id="package_id"
            name="package_id"
            defaultValue={initialPkg?.id || ""}
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          >
            <option value="">Choose a tour package...</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.title} ({pkg.duration_days} Days)
              </option>
            ))}
          </select>
        </div>
      )}

      {(bookingType === "destination" || bookingType === "custom") && (
        <div>
          <label
            htmlFor="destination_id"
            className="block text-sm font-medium text-ink"
          >
            Preferred Destination
          </label>
          <select
            id="destination_id"
            name="destination_id"
            defaultValue={initialDest?.id || ""}
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          >
            <option value="">Select a destination (optional)...</option>
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {dest.name} ({dest.country})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="preferred_start_date"
            className="block text-sm font-medium text-ink"
          >
            Preferred Start Date
          </label>
          <input
            id="preferred_start_date"
            name="preferred_start_date"
            type="date"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="preferred_end_date"
            className="block text-sm font-medium text-ink"
          >
            Preferred End Date
          </label>
          <input
            id="preferred_end_date"
            name="preferred_end_date"
            type="date"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="adults" className="block text-sm font-medium text-ink">
            Adults *
          </label>
          <input
            id="adults"
            name="adults"
            type="number"
            min={1}
            max={100}
            defaultValue={2}
            required
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="children"
            className="block text-sm font-medium text-ink"
          >
            Children
          </label>
          <input
            id="children"
            name="children"
            type="number"
            min={0}
            max={50}
            defaultValue={0}
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="budget_range"
            className="block text-sm font-medium text-ink"
          >
            Estimated Budget ({currency})
          </label>
          <input
            id="budget_range"
            name="budget_range"
            type="text"
            placeholder={currency === "KES" ? "e.g. KES 80,000" : "e.g. $1,200"}
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="client_name"
            className="block text-sm font-medium text-ink"
          >
            Full Name *
          </label>
          <input
            id="client_name"
            name="client_name"
            type="text"
            required
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
          {state?.fieldErrors?.client_name && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.client_name[0]}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="client_email"
            className="block text-sm font-medium text-ink"
          >
            Email Address *
          </label>
          <input
            id="client_email"
            name="client_email"
            type="email"
            required
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
          {state?.fieldErrors?.client_email && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.client_email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="client_phone"
            className="block text-sm font-medium text-ink"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="client_phone"
            name="client_phone"
            type="tel"
            required
            placeholder="+254 7XX XXX XXX"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
          {state?.fieldErrors?.client_phone && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.client_phone[0]}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="client_country"
            className="block text-sm font-medium text-ink"
          >
            Country of Residence
          </label>
          <input
            id="client_country"
            name="client_country"
            type="text"
            placeholder="e.g. Kenya, United Kingdom, USA"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="special_requests"
          className="block text-sm font-medium text-ink"
        >
          Special Requests or Custom Itinerary Notes
        </label>
        <textarea
          id="special_requests"
          name="special_requests"
          rows={4}
          placeholder="Tell us about your preferred hotels, dietary needs, flights, honeymoon touches, or places you would like to combine..."
          className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
        />
      </div>

      {state && !state.success && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-savannah px-6 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-canopy disabled:opacity-60"
      >
        {pending ? "Submitting Request..." : "Submit Booking Request"}
      </button>
    </form>
  );
}
