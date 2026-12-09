import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  let stats = {
    bookings: 0,
    enquiries: 0,
    destinations: 0,
    packages: 0,
    pendingReviews: 0,
    blogPosts: 0,
  };

  if (supabase) {
    const [b, e, d, p, r, blog] = await Promise.all([
      supabase.from("bookings").select("id", { count: "exact", head: true }),
      supabase
        .from("service_enquiries")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("destinations")
        .select("id", { count: "exact", head: true }),
      supabase.from("packages").select("id", { count: "exact", head: true }),
      supabase
        .from("testimonials")
        .select("id", { count: "exact", head: true })
        .eq("status", "pending"),
      supabase.from("blog_posts").select("id", { count: "exact", head: true }),
    ]);

    stats = {
      bookings: b.count || 0,
      enquiries: e.count || 0,
      destinations: d.count || 0,
      packages: p.count || 0,
      pendingReviews: r.count || 0,
      blogPosts: blog.count || 0,
    };
  }

  const cards = [
    { label: "Total Bookings", value: stats.bookings, href: "/admin/bookings" },
    { label: "Service Enquiries", value: stats.enquiries, href: "/admin/enquiries" },
    { label: "Destinations", value: stats.destinations, href: "/admin/destinations" },
    { label: "Tour Packages", value: stats.packages, href: "/admin/packages" },
    { label: "Pending Reviews", value: stats.pendingReviews, href: "/admin/reviews" },
    { label: "Travel Articles", value: stats.blogPosts, href: "/admin/blog" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Manage your destinations, packages, travel dates, bookings, and
          website content.
        </p>
      </div>

      {!supabase && (
        <div className="rounded-2xl border border-terracotta bg-terracotta-soft p-5 text-sm text-ink">
          Supabase is not connected yet. Add your Supabase keys to{" "}
          <code className="font-mono text-xs">.env.local</code> and push the CLI
          migrations to enable live dashboard operations.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-warm">
              {card.label}
            </p>
            <p className="mt-3 font-display text-4xl font-semibold text-savannah">
              {card.value}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
