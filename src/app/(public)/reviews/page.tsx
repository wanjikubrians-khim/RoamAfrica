import type { Metadata } from "next";
import { Star } from "lucide-react";
import { ReviewForm } from "@/components/public/ReviewForm";
import { getApprovedTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testimonials & Reviews",
  description:
    "Read real reviews and travel stories from RoamAfrica clients and share your own experience.",
};

export default async function ReviewsPage() {
  const reviews = await getApprovedTestimonials();

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Traveler Stories
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Client Testimonials &amp; Reviews
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Hear from local and international travelers who have explored Kenya,
            East Africa, and beyond with RoamAfrica.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-border-light bg-alabaster p-7 shadow-sm"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                &ldquo;{review.review_text}&rdquo;
              </p>
              <div className="mt-6 border-t border-border-light pt-4">
                <p className="text-sm font-semibold text-savannah">
                  {review.client_name}
                </p>
                <p className="text-xs text-slate-warm">
                  {[review.client_location, review.trip_title]
                    .filter(Boolean)
                    .join(" | ")}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-2xl">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Travelled With Us?
            </p>
            <h2 className="mt-1 font-display text-4xl font-semibold text-savannah">
              Share Your Experience
            </h2>
          </div>
          <ReviewForm />
        </div>
      </section>
    </div>
  );
}
