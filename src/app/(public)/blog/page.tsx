import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Travel Guide & Blog",
  description:
    "Read African travel tips, Kenya safari guides, visa information, packing checklists, and company announcements.",
};

const BLOG_CATEGORIES = [
  { label: "All Articles" },
  { value: "destination_guide", label: "Destination Guides" },
  { value: "travel_tips", label: "Travel Tips" },
  { value: "visa_info", label: "Visa Information" },
  { value: "wildlife", label: "Wildlife" },
  { value: "announcements", label: "Announcements" },
];

const CATEGORY_LABEL_MAP: Record<string, string> = {
  destination_guide: "Destination Guide",
  travel_tips: "Travel Tips",
  visa_info: "Visa Info",
  wildlife: "Wildlife",
  announcements: "Announcement",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const posts = await getBlogPosts(category);

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Journal &amp; Resources
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Travel Guide &amp; Tips
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Practical destination guides, seasonal wildlife insights, visa
            checklists, and trip planning advice for Kenya and Africa.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((item) => {
            const active = (!category && !item.value) || category === item.value;
            return (
              <Link
                key={item.label}
                href={item.value ? `/blog?category=${item.value}` : "/blog"}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-savannah text-ivory"
                    : "border border-border-light bg-alabaster text-savannah hover:bg-sand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-light bg-alabaster shadow-sm transition-shadow hover:shadow-md"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-sand"
              >
                {post.cover_image_url && (
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-savannah">
                  {CATEGORY_LABEL_MAP[post.category] || post.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-slate-warm">
                  <Clock className="h-3.5 w-3.5 text-terracotta" />
                  <span>{post.read_time_minutes} min read</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold text-savannah">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-terracotta"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-warm">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wider text-savannah hover:text-terracotta"
                >
                  Read Article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
