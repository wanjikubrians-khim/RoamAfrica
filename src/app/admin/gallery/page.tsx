import {
  createGalleryItemAction,
  deleteGalleryItemAction,
} from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const items = supabase
    ? (
        await supabase
          .from("gallery_items")
          .select("*")
          .order("created_at", { ascending: false })
      ).data || []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Gallery Manager
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Publish destination photos and travel video highlights.
        </p>
      </div>

      <form
        action={createGalleryItemAction}
        className="space-y-4 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
      >
        <h2 className="font-display text-2xl font-semibold text-savannah">
          Add Photo or Video
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="title"
            required
            placeholder="Title"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <select
            name="media_type"
            defaultValue="image"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
          <select
            name="category"
            defaultValue="safari"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            <option value="safari">Safari</option>
            <option value="beach">Beach</option>
            <option value="hiking">Hiking</option>
            <option value="group_trips">Group Trips</option>
            <option value="culture">Culture</option>
            <option value="accommodation">Accommodation</option>
          </select>
        </div>

        <input
          name="media_url"
          required
          placeholder="Media URL (Supabase Storage or HTTPS image/video link)"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />
        <input
          name="caption"
          placeholder="Caption (optional)"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-savannah px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Add to Gallery
          </button>
        </div>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 ? (
          <p className="col-span-full rounded-2xl border border-border-light bg-alabaster p-8 text-center text-sm text-slate-warm">
            No gallery items stored yet.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border-light bg-alabaster p-5 shadow-sm"
            >
              <div>
                <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-semibold uppercase text-savannah">
                  {item.media_type} | {item.category || "general"}
                </span>
                <h3 className="mt-2 font-semibold text-savannah">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="mt-1 text-xs text-slate-warm">{item.caption}</p>
                )}
              </div>
              <form action={deleteGalleryItemAction} className="mt-4">
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Remove
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
