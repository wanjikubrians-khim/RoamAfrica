import { updateBookingStatusAction } from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";

const BOOKING_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "confirmed",
  "completed",
  "cancelled",
];

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const bookings = supabase
    ? (
        await supabase
          .from("bookings")
          .select("*")
          .order("created_at", { ascending: false })
      ).data || []
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Bookings &amp; Reservations
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Review incoming package bookings, destination requests, and custom
          itineraries.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border-light bg-alabaster shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-light bg-sand-soft text-xs uppercase tracking-wider text-slate-warm">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Travelers</th>
              <th className="px-4 py-3">Dates</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {bookings.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-slate-warm"
                >
                  No bookings recorded yet.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="align-top">
                  <td className="px-4 py-4 font-mono text-xs font-semibold text-savannah">
                    {booking.reference_code}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-ink">
                      {booking.client_name}
                    </p>
                    <p className="text-xs text-slate-warm">
                      {booking.client_email}
                    </p>
                    <p className="text-xs text-slate-warm">
                      {booking.client_phone}
                    </p>
                  </td>
                  <td className="px-4 py-4 capitalize">{booking.booking_type}</td>
                  <td className="px-4 py-4">
                    {booking.adults} Adults
                    {booking.children > 0 ? `, ${booking.children} Children` : ""}
                  </td>
                  <td className="px-4 py-4 text-xs text-slate-warm">
                    {booking.preferred_start_date || "Flexible"}
                    {booking.preferred_end_date
                      ? ` to ${booking.preferred_end_date}`
                      : ""}
                  </td>
                  <td className="px-4 py-4">
                    <form
                      action={updateBookingStatusAction}
                      className="flex items-center gap-2"
                    >
                      <input type="hidden" name="id" value={booking.id} />
                      <select
                        name="status"
                        defaultValue={booking.status}
                        className="rounded-lg border border-border-light bg-ivory px-2.5 py-1.5 text-xs font-medium capitalize"
                      >
                        {BOOKING_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="rounded-lg bg-savannah px-2.5 py-1.5 text-xs font-semibold text-ivory hover:bg-canopy"
                      >
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
