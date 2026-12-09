import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta hover:text-savannah"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Travel Guide
      </Link>

      <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-savannah sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-warm">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5 text-terracotta" />
          {post.read_time_minutes} min read
        </span>
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-sand px-2.5 py-1 font-medium text-savannah"
          >
            {tag}
          </span>
        ))}
      </div>

      {post.cover_image_url && (
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sand">
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-muted">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-savannah p-8 text-ivory">
        <h2 className="font-display text-3xl font-semibold">
          Inspired to Plan This Journey?
        </h2>
        <p className="mt-2 text-sm text-ivory-muted">
          Browse our curated packages or ask our team to build a custom
          itinerary around your dates.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/packages"
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-savannah hover:bg-ivory"
          >
            Explore Packages
          </Link>
          <Link
            href="/book"
            className="rounded-full border border-border-dark px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Plan a Custom Trip
          </Link>
        </div>
      </div>
    </article>
  );
}
