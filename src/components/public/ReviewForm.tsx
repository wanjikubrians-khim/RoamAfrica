"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import {
  submitTestimonialAction,
  type ActionResult,
} from "@/app/actions/public";

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [state, formAction, pending] = useActionState<
    ActionResult | null,
    FormData
  >(submitTestimonialAction, null);

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-border-light bg-alabaster p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-savannah" />
        <h3 className="mt-3 font-display text-2xl font-semibold text-savannah">
          Thank You for Your Review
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
      <input type="hidden" name="rating" value={rating} />

      <div>
        <label className="block text-sm font-medium text-ink">
          Your Rating
        </label>
        <div className="mt-2 flex gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} out of 5`}
              className="p-1"
            >
              <Star
                className={`h-6 w-6 ${
                  star <= rating
                    ? "fill-gold text-gold"
                    : "text-savannah-muted"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-ink">
            Your Name *
          </label>
          <input
            name="client_name"
            type="text"
            required
            placeholder="e.g. Amina Hassan"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink">
            City / Country
          </label>
          <input
            name="client_location"
            type="text"
            placeholder="e.g. Nairobi, Kenya"
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink">
          Trip or Destination Taken *
        </label>
        <input
          name="trip_title"
          type="text"
          required
          placeholder="e.g. 3-Day Maasai Mara Safari"
          className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink">
          Your Experience *
        </label>
        <textarea
          name="review_text"
          rows={4}
          required
          placeholder="Tell future travelers about your guides, accommodation, and favorite moments..."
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
        {pending ? "Submitting Review..." : "Submit Review"}
      </button>
    </form>
  );
}
