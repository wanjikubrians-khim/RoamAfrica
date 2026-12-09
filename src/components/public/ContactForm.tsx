"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  submitServiceEnquiryAction,
  type ActionResult,
} from "@/app/actions/public";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<
    ActionResult | null,
    FormData
  >(submitServiceEnquiryAction, null);

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-border-light bg-alabaster p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-savannah" />
        <h3 className="mt-3 font-display text-2xl font-semibold text-savannah">
          Message Sent
        </h3>
        <p className="mt-2 text-sm text-slate-warm">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" name="enquiry_type" value="general_contact" />

      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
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
        <div>
          <label className="block text-sm font-medium text-ink">Subject</label>
          <input
            name="subject"
            type="text"
            placeholder="e.g. Group trip enquiry"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink">Message *</label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="How can we help plan your next trip?"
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
        className="w-full rounded-full bg-savannah px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-canopy disabled:opacity-60"
      >
        {pending ? "Sending Message..." : "Send Message"}
      </button>
    </form>
  );
}
