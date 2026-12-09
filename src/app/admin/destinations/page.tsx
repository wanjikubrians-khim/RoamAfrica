import {
  createDestinationAction,
  deleteDestinationAction,
} from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";
import { REGION_LABELS } from "@/lib/utils";
import type { Region } from "@/types/database";

export default async function AdminDestinationsPage() {
  const supabase = await createClient();
  const destinations = supabase
    ? (
        await supabase
          .from("destinations")
          .select("*")
          .order("sort_order", { ascending: true })
      ).data || []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Destinations Manager
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Add and manage destinations across Kenya, East Africa, Africa, and
          international routes.
        </p>
      </div>

      <form
        action={createDestinationAction}
        className="space-y-4 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
      >
        <h2 className="font-display text-2xl font-semibold text-savannah">
          Add New Destination
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="name"
            required
            placeholder="Destination Name (e.g. Amboseli)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="country"
            required
            placeholder="Country (e.g. Kenya)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <select
            name="region"
            defaultValue="kenya"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            <option value="kenya">Kenya</option>
            <option value="east_africa">East Africa</option>
            <option value="africa">Africa</option>
            <option value="international">International</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="estimated_cost_kes"
            type="number"
            placeholder="Est. Cost (KES)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="estimated_cost_usd"
            type="number"
            placeholder="Est. Cost (USD)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="best_time_to_visit"
            placeholder="Best Time (e.g. July to October)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="cover_image_url"
            placeholder="Cover Image URL"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="activities"
            placeholder="Activities (comma-separated, e.g. Game Drives, Balloon Safari)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <input
          name="short_description"
          placeholder="Short summary for destination cards"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />
        <textarea
          name="description"
          rows={3}
          placeholder="Full destination description..."
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" name="is_featured" />
            <span>Feature on Homepage</span>
          </label>
          <button
            type="submit"
            className="rounded-full bg-savannah px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Add Destination
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-border-light bg-alabaster shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-light bg-sand-soft text-xs uppercase tracking-wider text-slate-warm">
            <tr>
              <th className="px-4 py-3">Destination</th>
              <th className="px-4 py-3">Region</th>
              <th className="px-4 py-3">Est. Cost</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {destinations.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-warm">
                  No destinations in database yet.
                </td>
              </tr>
            ) : (
              destinations.map((dest) => (
                <tr key={dest.id}>
                  <td className="px-4 py-3 font-semibold text-savannah">
                    {dest.name}{" "}
                    <span className="font-normal text-slate-warm">
                      ({dest.country})
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {REGION_LABELS[dest.region as Region] || dest.region}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-warm">
                    KES {dest.estimated_cost_kes || "-"} / USD{" "}
                    {dest.estimated_cost_usd || "-"}
                  </td>
                  <td className="px-4 py-3">
                    {dest.is_featured ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteDestinationAction}>
                      <input type="hidden" name="id" value={dest.id} />
                      <button
                        type="submit"
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Delete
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
