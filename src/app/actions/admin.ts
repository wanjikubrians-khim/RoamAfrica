"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function adminSignInAction(
  _prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  const supabase = await createClient();
  if (!supabase) {
    return {
      error:
        "Supabase environment variables are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: error.message };
  }

  redirect("/admin");
}

export async function adminSignOutAction() {
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function createDestinationAction(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return;

  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  const activitiesRaw = String(formData.get("activities") || "");
  const activities = activitiesRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  await supabase.from("destinations").insert({
    name,
    slug: slugify(String(formData.get("slug") || name)),
    region: String(formData.get("region") || "kenya"),
    country: String(formData.get("country") || "Kenya").trim(),
    short_description: String(formData.get("short_description") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    cover_image_url: String(formData.get("cover_image_url") || "").trim() || null,
    best_time_to_visit: String(formData.get("best_time_to_visit") || "").trim() || null,
    estimated_cost_kes: formData.get("estimated_cost_kes")
      ? Number(formData.get("estimated_cost_kes"))
      : null,
    estimated_cost_usd: formData.get("estimated_cost_usd")
      ? Number(formData.get("estimated_cost_usd"))
      : null,
    activities,
    is_featured: formData.get("is_featured") === "on",
    is_published: true,
  });

  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  revalidatePath("/");
}

export async function deleteDestinationAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!supabase || !id) return;

  await supabase.from("destinations").delete().eq("id", id);
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  revalidatePath("/");
}

export async function createPackageAction(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return;

  const title = String(formData.get("title") || "").trim();
  if (!title) return;

  const inclusions = String(formData.get("inclusions") || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const exclusions = String(formData.get("exclusions") || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const destinationId = String(formData.get("destination_id") || "").trim() || null;

  await supabase.from("packages").insert({
    title,
    slug: slugify(String(formData.get("slug") || title)),
    destination_id: destinationId,
    category: String(formData.get("category") || "safari"),
    summary: String(formData.get("summary") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    duration_days: Number(formData.get("duration_days") || 3),
    duration_nights: Number(formData.get("duration_nights") || 2),
    price_kes: formData.get("price_kes") ? Number(formData.get("price_kes")) : null,
    price_usd: formData.get("price_usd") ? Number(formData.get("price_usd")) : null,
    cover_image_url: String(formData.get("cover_image_url") || "").trim() || null,
    inclusions,
    exclusions,
    is_featured: formData.get("is_featured") === "on",
    is_special_offer: formData.get("is_special_offer") === "on",
    is_published: true,
  });

  revalidatePath("/admin/packages");
  revalidatePath("/packages");
  revalidatePath("/");
}

export async function deletePackageAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!supabase || !id) return;

  await supabase.from("packages").delete().eq("id", id);
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
  revalidatePath("/");
}

export async function updateBookingStatusAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!supabase || !id || !status) return;

  await supabase.from("bookings").update({ status }).eq("id", id);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function updateEnquiryStatusAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!supabase || !id || !status) return;

  await supabase.from("service_enquiries").update({ status }).eq("id", id);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

export async function createGalleryItemAction(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return;

  const title = String(formData.get("title") || "").trim();
  const mediaUrl = String(formData.get("media_url") || "").trim();
  if (!title || !mediaUrl) return;

  await supabase.from("gallery_items").insert({
    title,
    caption: String(formData.get("caption") || "").trim() || null,
    media_type: String(formData.get("media_type") || "image"),
    media_url: mediaUrl,
    category: String(formData.get("category") || "safari"),
    is_published: true,
  });

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}

export async function deleteGalleryItemAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!supabase || !id) return;

  await supabase.from("gallery_items").delete().eq("id", id);
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}

export async function updateTestimonialStatusAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!supabase || !id || !status) return;

  await supabase.from("testimonials").update({ status }).eq("id", id);
  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
  revalidatePath("/");
}

export async function createBlogPostAction(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return;

  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  if (!title || !content) return;

  const isPublished = formData.get("is_published") === "on";

  await supabase.from("blog_posts").insert({
    title,
    slug: slugify(String(formData.get("slug") || title)),
    excerpt: String(formData.get("excerpt") || "").trim(),
    content,
    cover_image_url: String(formData.get("cover_image_url") || "").trim() || null,
    category: String(formData.get("category") || "travel_tips"),
    read_time_minutes: Number(formData.get("read_time_minutes") || 4),
    is_published: isPublished,
    published_at: isPublished ? new Date().toISOString() : null,
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function deleteBlogPostAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!supabase || !id) return;

  await supabase.from("blog_posts").delete().eq("id", id);
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function updateSiteSettingsAction(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!supabase || !id) return;

  await supabase
    .from("site_settings")
    .update({
      company_name: String(formData.get("company_name") || "RoamAfrica").trim(),
      tagline: String(formData.get("tagline") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      whatsapp_number: String(formData.get("whatsapp_number") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      hero_config: {
        headline: String(formData.get("hero_headline") || "").trim(),
        subheadline: String(formData.get("hero_subheadline") || "").trim(),
        media_url: String(formData.get("hero_media_url") || "").trim(),
        media_type: "image",
      },
      announcement_bar: {
        enabled: formData.get("announcement_enabled") === "on",
        text: String(formData.get("announcement_text") || "").trim(),
        link_url: String(formData.get("announcement_link") || "").trim(),
      },
    })
    .eq("id", id);

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}
