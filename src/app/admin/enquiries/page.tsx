import { updateEnquiryStatusAction } from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";

const ENQUIRY_STATUSES = ["new", "in_progress", "resolved", "archived"];

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const enquiries = supabase
    ? (
        await supabase
          .from("service_enquiries")
          .select("*")
          .order("created_at", { ascending: false })
      ).data || []
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Service &amp; Contact Enquiries
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Track flight requests, hotel reservations, airport transfers, and
          general messages.
        </p>
      </div>

      <div className="space-y-4">
        {enquiries.length === 0 ? (
          <div className="rounded-2xl border border-border-light bg-alabaster p-10 text-center text-sm text-slate-warm">
            No enquiries received yet.
          </div>
        ) : (
          enquiries.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold capitalize text-savannah">
                    {String(item.enquiry_type).replace("_", " ")}
                  </span>
                  <h2 className="mt-2 text-base font-semibold text-ink">
                    {item.client_name} ({item.client_email})
                  </h2>
                  {item.client_phone && (
                    <p className="text-xs text-slate-warm">{item.client_phone}</p>
                  )}
                </div>

                <form
                  action={updateEnquiryStatusAction}
                  className="flex items-center gap-2"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <select
                    name="status"
                    defaultValue={item.status}
                    className="rounded-lg border border-border-light bg-ivory px-2.5 py-1.5 text-xs font-medium capitalize"
                  >
                    {ENQUIRY_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="rounded-lg bg-savannah px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-canopy"
                  >
                    Update
                  </button>
                </form>
              </div>

              {item.message && (
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {item.message}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
