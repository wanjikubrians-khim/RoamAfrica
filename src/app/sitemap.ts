import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/destinations",
    "/packages",
    "/services",
    "/gallery",
    "/reviews",
    "/blog",
    "/book",
    "/contact",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const supabase = await createClient();
  if (!supabase) {
    return staticRoutes;
  }

  const [destinationsRes, packagesRes, postsRes] = await Promise.all([
    supabase
      .from("destinations")
      .select("slug, updated_at")
      .eq("is_published", true),
    supabase
      .from("packages")
      .select("slug, updated_at")
      .eq("is_published", true),
    supabase
      .from("blog_posts")
      .select("slug, updated_at")
      .eq("is_published", true),
  ]);

  const dynamicRoutes: MetadataRoute.Sitemap = [
    ...(destinationsRes.data || []).map((d) => ({
      url: `${siteUrl}/destinations/${d.slug}`,
      lastModified: new Date(d.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...(packagesRes.data || []).map((p) => ({
      url: `${siteUrl}/packages/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...(postsRes.data || []).map((b) => ({
      url: `${siteUrl}/blog/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
