import { updateTestimonialStatusAction } from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const reviews = supabase
    ? (
        await supabase
          .from("testimonials")
          .select("*")
          .order("created_at", { ascending: false })
      ).data || []
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Reviews Moderation
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Approve or reject client testimonials before they appear on the
          website.
        </p>
      </div>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-border-light bg-alabaster p-10 text-center text-sm text-slate-warm">
            No client reviews submitted yet.
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold capitalize text-savannah">
                    {review.status} | {review.rating}/5
                  </span>
                  <h2 className="mt-2 font-semibold text-ink">
                    {review.client_name}
                    {review.client_location ? ` (${review.client_location})` : ""}
                  </h2>
                  {review.trip_title && (
                    <p className="text-xs text-slate-warm">{review.trip_title}</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <form action={updateTestimonialStatusAction}>
                    <input type="hidden" name="id" value={review.id} />
                    <input type="hidden" name="status" value="approved" />
                    <button
                      type="submit"
                      className="rounded-lg bg-savannah px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-canopy"
                    >
                      Approve
                    </button>
                  </form>
                  <form action={updateTestimonialStatusAction}>
                    <input type="hidden" name="id" value={review.id} />
                    <input type="hidden" name="status" value="rejected" />
                    <button
                      type="submit"
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Reject
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {review.review_text}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
