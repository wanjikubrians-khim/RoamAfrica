import { createPackageAction, deletePackageAction } from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";
import { CATEGORY_LABELS } from "@/lib/utils";
import type { PackageCategory } from "@/types/database";

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [
  PackageCategory,
  string,
][];

export default async function AdminPackagesPage() {
  const supabase = await createClient();
  const [packagesRes, destinationsRes] = supabase
    ? await Promise.all([
        supabase
          .from("packages")
          .select("*")
          .order("sort_order", { ascending: true }),
        supabase
          .from("destinations")
          .select("id, name")
          .order("name", { ascending: true }),
      ])
    : [{ data: [] }, { data: [] }];

  const packages = packagesRes.data || [];
  const destinations = destinationsRes.data || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Tour Packages Manager
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Create new travel packages, update pricing, and toggle special offers.
        </p>
      </div>

      <form
        action={createPackageAction}
        className="space-y-4 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
      >
        <h2 className="font-display text-2xl font-semibold text-savannah">
          Add New Package
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="title"
            required
            placeholder="Package Title"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <select
            name="category"
            defaultValue="safari"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            {CATEGORIES.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <select
            name="destination_id"
            defaultValue=""
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            <option value="">Link Destination (optional)</option>
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {dest.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <input
            name="duration_days"
            type="number"
            min={1}
            defaultValue={3}
            placeholder="Days"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="duration_nights"
            type="number"
            min={0}
            defaultValue={2}
            placeholder="Nights"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="price_kes"
            type="number"
            placeholder="Price (KES)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="price_usd"
            type="number"
            placeholder="Price (USD)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <input
          name="cover_image_url"
          placeholder="Cover Image URL"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />
        <input
          name="summary"
          placeholder="Short summary for cards"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />
        <textarea
          name="description"
          rows={3}
          placeholder="Full package description..."
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <textarea
            name="inclusions"
            rows={3}
            placeholder="Inclusions (one per line)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <textarea
            name="exclusions"
            rows={3}
            placeholder="Exclusions (one per line)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-6 text-sm text-ink">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="is_featured" />
              <span>Featured</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="is_special_offer" />
              <span>Special Offer</span>
            </label>
          </div>
          <button
            type="submit"
            className="rounded-full bg-savannah px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Add Package
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-border-light bg-alabaster shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-light bg-sand-soft text-xs uppercase tracking-wider text-slate-warm">
            <tr>
              <th className="px-4 py-3">Package</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Pricing</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {packages.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-warm">
                  No packages in database yet.
                </td>
              </tr>
            ) : (
              packages.map((pkg) => (
                <tr key={pkg.id}>
                  <td className="px-4 py-3 font-semibold text-savannah">
                    {pkg.title}
                  </td>
                  <td className="px-4 py-3">
                    {CATEGORY_LABELS[pkg.category as PackageCategory] ||
                      pkg.category}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-warm">
                    {pkg.duration_days}D / {pkg.duration_nights}N
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-warm">
                    KES {pkg.price_kes || "-"} / USD {pkg.price_usd || "-"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <form action={deletePackageAction}>
                      <input type="hidden" name="id" value={pkg.id} />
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
