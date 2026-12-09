import { createBlogPostAction, deleteBlogPostAction } from "@/app/actions/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const posts = supabase
    ? (
        await supabase
          .from("blog_posts")
          .select("*")
          .order("created_at", { ascending: false })
      ).data || []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Travel Guide &amp; Announcements
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Publish destination guides, visa updates, travel tips, and company
          announcements.
        </p>
      </div>

      <form
        action={createBlogPostAction}
        className="space-y-4 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
      >
        <h2 className="font-display text-2xl font-semibold text-savannah">
          Publish New Article
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="title"
            required
            placeholder="Article Headline"
            className="sm:col-span-2 rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <select
            name="category"
            defaultValue="travel_tips"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          >
            <option value="travel_tips">Travel Tips</option>
            <option value="destination_guide">Destination Guide</option>
            <option value="visa_info">Visa Information</option>
            <option value="wildlife">Wildlife</option>
            <option value="announcements">Announcements</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="cover_image_url"
            placeholder="Cover Image URL"
            className="sm:col-span-2 rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
          <input
            name="read_time_minutes"
            type="number"
            min={1}
            defaultValue={4}
            placeholder="Read time (mins)"
            className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <input
          name="excerpt"
          placeholder="Short summary / excerpt"
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />
        <textarea
          name="content"
          rows={6}
          required
          placeholder="Write article content (separate paragraphs with a blank line)..."
          className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" name="is_published" defaultChecked />
            <span>Publish immediately</span>
          </label>
          <button
            type="submit"
            className="rounded-full bg-savannah px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Save Article
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-border-light bg-alabaster shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-light bg-sand-soft text-xs uppercase tracking-wider text-slate-warm">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {posts.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-warm">
                  No articles published yet.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id}>
                  <td className="px-4 py-3 font-semibold text-savannah">
                    {post.title}
                  </td>
                  <td className="px-4 py-3 capitalize">
                    {String(post.category).replace("_", " ")}
                  </td>
                  <td className="px-4 py-3">
                    {post.is_published ? "Published" : "Draft"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteBlogPostAction}>
                      <input type="hidden" name="id" value={post.id} />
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
