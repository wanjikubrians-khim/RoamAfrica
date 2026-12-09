"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Hotel, Luggage, Plane, Car } from "lucide-react";
import {
  submitServiceEnquiryAction,
  type ActionResult,
} from "@/app/actions/public";

type ServiceType = "flight" | "accommodation" | "transfer" | "holiday_bundle";

const SERVICE_TABS: {
  id: ServiceType;
  label: string;
  icon: typeof Plane;
}[] = [
  { id: "flight", label: "Flight Bookings", icon: Plane },
  { id: "accommodation", label: "Hotels & Lodges", icon: Hotel },
  { id: "transfer", label: "Airport Transfers", icon: Car },
  { id: "holiday_bundle", label: "Complete Holiday", icon: Luggage },
];

export function ServiceEnquiryForm() {
  const [serviceType, setServiceType] = useState<ServiceType>("flight");
  const [state, formAction, pending] = useActionState<
    ActionResult | null,
    FormData
  >(submitServiceEnquiryAction, null);

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-border-light bg-alabaster p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-savannah" />
        <h2 className="mt-4 font-display text-3xl font-semibold text-savannah">
          Enquiry Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-warm">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" name="enquiry_type" value={serviceType} />

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = serviceType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setServiceType(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
                active
                  ? "border-savannah bg-savannah text-ivory"
                  : "border-border-light bg-ivory text-savannah hover:bg-sand"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {serviceType === "flight" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Departure City / Airport
            </label>
            <input
              name="detail_origin"
              type="text"
              placeholder="e.g. Nairobi (NBO)"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Destination City / Airport
            </label>
            <input
              name="detail_destination"
              type="text"
              placeholder="e.g. Zanzibar (ZNZ) or Mombasa (MBA)"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Departure Date
            </label>
            <input
              name="detail_departure_date"
              type="date"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Return Date (optional)
            </label>
            <input
              name="detail_return_date"
              type="date"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
        </div>
      )}

      {serviceType === "accommodation" && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-ink">
              Destination / City
            </label>
            <input
              name="detail_location"
              type="text"
              placeholder="e.g. Diani Beach, Maasai Mara"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Check-in Date
            </label>
            <input
              name="detail_check_in"
              type="date"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Check-out Date
            </label>
            <input
              name="detail_check_out"
              type="date"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
        </div>
      )}

      {serviceType === "transfer" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Pickup Airport / Location
            </label>
            <input
              name="detail_pickup"
              type="text"
              placeholder="e.g. JKIA Nairobi"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Drop-off Hotel / Destination
            </label>
            <input
              name="detail_dropoff"
              type="text"
              placeholder="e.g. Westlands / Karen"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
        </div>
      )}

      {serviceType === "holiday_bundle" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Preferred Destinations
            </label>
            <input
              name="detail_bundle_destinations"
              type="text"
              placeholder="e.g. Maasai Mara + Diani Beach"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Number of Travelers
            </label>
            <input
              name="detail_travelers"
              type="text"
              placeholder="e.g. 2 Adults, 1 Child"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-ink">
            Full Name *
          </label>
          <input
            name="client_name"
            type="text"
            required
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink">
            Email Address *
          </label>
          <input
            name="client_email"
            type="email"
            required
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink">
            Phone / WhatsApp
          </label>
          <input
            name="client_phone"
            type="tel"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink">
          Additional Details *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Share preferred airlines, hotel star rating, room types, flight arrival times, or budget notes..."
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
        {pending ? "Sending Enquiry..." : "Submit Service Enquiry"}
      </button>
    </form>
  );
}
