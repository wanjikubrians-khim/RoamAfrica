import { createClient } from "@/lib/supabase/server";
import type {
  Destination,
  SiteSettings,
  Testimonial,
  TourPackage,
} from "@/types/database";

const FALLBACK_SETTINGS: SiteSettings = {
  id: "default",
  company_name: "RoamAfrica",
  tagline: "Discover. Explore. Experience.",
  phone: "+254 700 000 000",
  email: "info@roamafrica.com",
  whatsapp_number: "254700000000",
  address: "Westlands, Nairobi, Kenya",
  map_embed_url: null,
  social_links: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
  hero_config: {
    headline: "Discover. Explore. Experience.",
    subheadline:
      "Curated African safaris, coastal escapes, and tailor-made journeys across Kenya, East Africa, and beyond.",
    media_url:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=80",
    media_type: "image",
  },
  announcement_bar: {
    enabled: false,
    text: "",
    link_url: "",
  },
  brand_config: {
    logo_url: "",
    primary_color: "#1B3B2B",
    accent_color: "#C86D3B",
  },
  updated_at: new Date().toISOString(),
};

const FALLBACK_DESTINATIONS: Destination[] = [
  {
    id: "dest-mara",
    name: "Maasai Mara",
    slug: "maasai-mara",
    region: "kenya",
    country: "Kenya",
    short_description:
      "Iconic savannah plains home to the Big Five and the annual Great Wildebeest Migration.",
    description:
      "The Maasai Mara National Reserve is Kenya's premier wildlife sanctuary with year-round game viewing and rich Maasai heritage.",
    cover_image_url:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    activities: ["Game Drives", "Hot Air Balloon Safari", "Maasai Village Visit"],
    best_time_to_visit: "July to October and January to March",
    estimated_cost_kes: 38500,
    estimated_cost_usd: 450,
    is_featured: true,
    is_published: true,
    sort_order: 1,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "dest-diani",
    name: "Diani Beach",
    slug: "diani-beach",
    region: "kenya",
    country: "Kenya",
    short_description:
      "Powdery white sands, turquoise Indian Ocean waters, and coral reef adventures.",
    description:
      "Located along Kenya's south coast, Diani Beach blends barefoot luxury with snorkeling, dhow cruises, and beachfront resorts.",
    cover_image_url:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    activities: ["Snorkeling & Diving", "Sunset Dhow Cruise", "Wasini Island"],
    best_time_to_visit: "December to March and July to October",
    estimated_cost_kes: 28000,
    estimated_cost_usd: 320,
    is_featured: true,
    is_published: true,
    sort_order: 2,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "dest-amboseli",
    name: "Amboseli",
    slug: "amboseli",
    region: "kenya",
    country: "Kenya",
    short_description:
      "Close encounters with free-ranging elephant herds beneath Mount Kilimanjaro.",
    description:
      "Amboseli National Park delivers unforgettable elephant viewing, wetlands, and views of snow-capped Mount Kilimanjaro.",
    cover_image_url:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    activities: ["Elephant Viewing", "Game Drives", "Observation Hill"],
    best_time_to_visit: "June to October and January to February",
    estimated_cost_kes: 32000,
    estimated_cost_usd: 380,
    is_featured: true,
    is_published: true,
    sort_order: 3,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "dest-zanzibar",
    name: "Zanzibar",
    slug: "zanzibar",
    region: "east_africa",
    country: "Tanzania",
    short_description:
      "Historic Stone Town alleyways, spice plantations, and coral-ringed Indian Ocean beaches.",
    description:
      "The Spice Island pairs centuries of Swahili and Omani heritage with idyllic northern and eastern beaches.",
    cover_image_url:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    activities: ["Stone Town Tour", "Spice Farm Tour", "Mnemba Snorkeling"],
    best_time_to_visit: "June to October and December to February",
    estimated_cost_kes: 85000,
    estimated_cost_usd: 780,
    is_featured: true,
    is_published: true,
    sort_order: 4,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const FALLBACK_PACKAGES: TourPackage[] = [
  {
    id: "pkg-mara",
    destination_id: "dest-mara",
    title: "3-Day Maasai Mara Classic Safari",
    slug: "3-day-maasai-mara-classic-safari",
    category: "safari",
    summary:
      "Thrilling Big Five game drives, golden savannah sunsets, and handpicked tented camps.",
    description:
      "Experience the heart of the Maasai Mara with expert guides, 4x4 Land Cruiser transport, and full-board lodge accommodation.",
    duration_days: 3,
    duration_nights: 2,
    price_kes: 42500,
    price_usd: 520,
    original_price_kes: 48000,
    original_price_usd: 590,
    price_note: "Per person sharing",
    cover_image_url:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    itinerary: [],
    inclusions: ["4x4 Land Cruiser transport", "2 nights full-board", "Safari guide"],
    exclusions: ["Park entry fees", "Travel insurance"],
    is_featured: true,
    is_special_offer: true,
    is_published: true,
    sort_order: 1,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    destination: {
      id: "dest-mara",
      name: "Maasai Mara",
      slug: "maasai-mara",
      country: "Kenya",
    },
  },
  {
    id: "pkg-diani",
    destination_id: "dest-diani",
    title: "4-Day Diani Beach Coastal Escape",
    slug: "4-day-diani-beach-coastal-escape",
    category: "beach",
    summary:
      "White sands, beachfront resort stay, and a Wasini Island traditional dhow excursion.",
    description:
      "A relaxing Indian Ocean getaway crafted for couples, families, and friends seeking warm turquoise waters and Swahili hospitality.",
    duration_days: 4,
    duration_nights: 3,
    price_kes: 36500,
    price_usd: 440,
    original_price_kes: null,
    original_price_usd: null,
    price_note: "Per person sharing",
    cover_image_url:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    itinerary: [],
    inclusions: ["3 nights half-board resort", "Local transfers", "Wasini dhow trip"],
    exclusions: ["Flights or SGR tickets", "Personal expenses"],
    is_featured: true,
    is_special_offer: false,
    is_published: true,
    sort_order: 2,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    destination: {
      id: "dest-diani",
      name: "Diani Beach",
      slug: "diani-beach",
      country: "Kenya",
    },
  },
  {
    id: "pkg-zanzibar",
    destination_id: "dest-zanzibar",
    title: "5-Day Zanzibar Honeymoon & Spice Retreat",
    slug: "5-day-zanzibar-honeymoon-retreat",
    category: "honeymoon",
    summary:
      "Romantic beachfront suites, Stone Town heritage walks, spice tours, and private sunset dhow sailing.",
    description:
      "Celebrate love on the Spice Island with boutique coastal relaxation in Nungwi and authentic cultural excursions in Stone Town.",
    duration_days: 5,
    duration_nights: 4,
    price_kes: 98000,
    price_usd: 890,
    original_price_kes: 112000,
    original_price_usd: 990,
    price_note: "Per person sharing",
    cover_image_url:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80",
    gallery_urls: [],
    itinerary: [],
    inclusions: ["4 nights boutique stay", "Private transfers", "Stone Town & Spice Tour"],
    exclusions: ["International flights", "Visa fees"],
    is_featured: true,
    is_special_offer: true,
    is_published: true,
    sort_order: 3,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    destination: {
      id: "dest-zanzibar",
      name: "Zanzibar",
      slug: "zanzibar",
      country: "Tanzania",
    },
  },
];

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    client_name: "Wanjiru Kamau",
    client_location: "Nairobi, Kenya",
    package_id: "pkg-mara",
    trip_title: "3-Day Maasai Mara Classic Safari",
    rating: 5,
    review_text:
      "Everything from pickup in Nairobi to our tented camp in the Mara was seamlessly organized. Our guide spotted a leopard within two hours and made the whole trip unforgettable for our family.",
    avatar_url: null,
    photo_urls: [],
    status: "approved",
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "rev-2",
    client_name: "David & Claire Miller",
    client_location: "London, United Kingdom",
    package_id: "pkg-zanzibar",
    trip_title: "5-Day Zanzibar Honeymoon & Spice Retreat",
    rating: 5,
    review_text:
      "RoamAfrica crafted the perfect combination of safari and Zanzibar beach relaxation. Communication over WhatsApp was prompt, transparent, and warm from day one.",
    avatar_url: null,
    photo_urls: [],
    status: "approved",
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "rev-3",
    client_name: "Brian Ochieng",
    client_location: "Mombasa, Kenya",
    package_id: null,
    trip_title: "2-Day Naivasha & Hell's Gate Weekend Getaway",
    rating: 5,
    review_text:
      "Booked a group weekend trip for ten friends and not a single detail was missed. Great value, comfortable transport, and genuinely attentive hosts.",
    avatar_url: null,
    photo_urls: [],
    status: "approved",
    is_featured: true,
    created_at: new Date().toISOString(),
  },
];

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error || !data) return FALLBACK_SETTINGS;
  return data as SiteSettings;
}

export async function getFeaturedDestinations(): Promise<Destination[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_DESTINATIONS;

  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(4);

  if (error || !data || data.length === 0) return FALLBACK_DESTINATIONS;
  return data as Destination[];
}

export async function getFeaturedPackages(): Promise<TourPackage[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_PACKAGES;

  const { data, error } = await supabase
    .from("packages")
    .select("*, destination:destinations(id, name, slug, country)")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(6);

  if (error || !data || data.length === 0) return FALLBACK_PACKAGES;
  return data as TourPackage[];
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_TESTIMONIALS;

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("status", "approved")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error || !data || data.length === 0) return FALLBACK_TESTIMONIALS;
  return data as Testimonial[];
}

export async function getDestinations(region?: string): Promise<Destination[]> {
  const supabase = await createClient();
  if (!supabase) {
    return region
      ? FALLBACK_DESTINATIONS.filter((d) => d.region === region)
      : FALLBACK_DESTINATIONS;
  }

  let query = supabase
    .from("destinations")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (region) {
    query = query.eq("region", region);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return region
      ? FALLBACK_DESTINATIONS.filter((d) => d.region === region)
      : FALLBACK_DESTINATIONS;
  }
  return data as Destination[];
}

export async function getDestinationBySlug(
  slug: string
): Promise<Destination | null> {
  const supabase = await createClient();
  if (!supabase) {
    return FALLBACK_DESTINATIONS.find((d) => d.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return FALLBACK_DESTINATIONS.find((d) => d.slug === slug) ?? null;
  }
  return data as Destination;
}

export async function getPackages(filters?: {
  category?: string;
  destinationId?: string;
  offerOnly?: boolean;
}): Promise<TourPackage[]> {
  const supabase = await createClient();
  if (!supabase) {
    return FALLBACK_PACKAGES.filter((pkg) => {
      if (filters?.category && pkg.category !== filters.category) return false;
      if (filters?.destinationId && pkg.destination_id !== filters.destinationId)
        return false;
      if (filters?.offerOnly && !pkg.is_special_offer) return false;
      return true;
    });
  }

  let query = supabase
    .from("packages")
    .select("*, destination:destinations(id, name, slug, country)")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (filters?.category) {
    query = query.eq("category", filters.category);
  }
  if (filters?.destinationId) {
    query = query.eq("destination_id", filters.destinationId);
  }
  if (filters?.offerOnly) {
    query = query.eq("is_special_offer", true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return FALLBACK_PACKAGES.filter((pkg) => {
      if (filters?.category && pkg.category !== filters.category) return false;
      if (filters?.destinationId && pkg.destination_id !== filters.destinationId)
        return false;
      if (filters?.offerOnly && !pkg.is_special_offer) return false;
      return true;
    });
  }
  return data as TourPackage[];
}

export async function getPackageBySlug(
  slug: string
): Promise<TourPackage | null> {
  const supabase = await createClient();
  if (!supabase) {
    return FALLBACK_PACKAGES.find((p) => p.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("packages")
    .select("*, destination:destinations(id, name, slug, country)")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return FALLBACK_PACKAGES.find((p) => p.slug === slug) ?? null;
  }
  return data as TourPackage;
}

const FALLBACK_GALLERY: import("@/types/database").GalleryItem[] = [
  {
    id: "gal-1",
    title: "Golden Hour in Maasai Mara",
    caption: "Acacia silhouettes and open plains during an evening game drive.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "safari",
    destination_id: "dest-mara",
    package_id: "pkg-mara",
    is_featured: true,
    is_published: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: "gal-2",
    title: "Diani Shoreline",
    caption: "Turquoise Indian Ocean waters along Kenya's south coast.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "beach",
    destination_id: "dest-diani",
    package_id: "pkg-diani",
    is_featured: true,
    is_published: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
  },
  {
    id: "gal-3",
    title: "Amboseli Elephants",
    caption: "Elephant herds crossing the plains with Kilimanjaro on the horizon.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "safari",
    destination_id: "dest-amboseli",
    package_id: null,
    is_featured: true,
    is_published: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
  },
  {
    id: "gal-4",
    title: "Zanzibar Sunset Dhow",
    caption: "Traditional wooden dhow sailing off Nungwi Beach.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "beach",
    destination_id: "dest-zanzibar",
    package_id: "pkg-zanzibar",
    is_featured: false,
    is_published: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
  },
  {
    id: "gal-5",
    title: "Mount Kenya Alpine Ridge",
    caption: "High-altitude trekking trails through Kenya's central highlands.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "hiking",
    destination_id: null,
    package_id: null,
    is_featured: false,
    is_published: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
  },
  {
    id: "gal-6",
    title: "Rift Valley Lake Retreat",
    caption: "Morning calm on Lake Naivasha before a boat safari.",
    media_type: "image",
    media_url:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=80",
    thumbnail_url: null,
    category: "group_trips",
    destination_id: null,
    package_id: null,
    is_featured: false,
    is_published: true,
    sort_order: 6,
    created_at: new Date().toISOString(),
  },
];

const FALLBACK_BLOG_POSTS: import("@/types/database").BlogPost[] = [
  {
    id: "post-1",
    title: "Best Time to Visit Maasai Mara for the Great Migration",
    slug: "best-time-to-visit-maasai-mara-great-migration",
    excerpt:
      "A practical month-by-month guide to planning your Maasai Mara safari, from dramatic Mara River crossings to quiet green-season value.",
    content:
      "The Maasai Mara delivers remarkable wildlife sightings all year, yet timing your journey can shape your entire experience.\n\nFrom July through October, over a million wildebeest and zebra move north from the Serengeti into Kenya's Mara plains. This is peak season for river crossings and predator action, so booking lodges and 4x4 vehicles early is essential.\n\nIf you prefer fewer crowds and lower lodge rates, January to March offers crisp dry weather, abundant resident wildlife, and wonderful photography light. Whatever month you choose, packing neutral layers, binoculars, and a warm jacket for early morning drives will keep you comfortable.",
    cover_image_url:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    category: "destination_guide",
    tags: ["Maasai Mara", "Safari", "Kenya"],
    author_id: null,
    read_time_minutes: 4,
    is_published: true,
    published_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "post-2",
    title: "Kenya Electronic Travel Authorisation (eTA) & East Africa Visa Guide",
    slug: "kenya-eta-and-east-africa-visa-guide",
    excerpt:
      "Everything international travelers need to know about entering Kenya, Tanzania, Uganda, and Rwanda smoothly.",
    content:
      "Traveling across East Africa is more straightforward than ever when you prepare your entry documents in advance.\n\nMost international visitors entering Kenya apply online for the Kenya Electronic Travel Authorisation (eTA) at least 72 hours before departure. You will need a passport valid for at least six months, return flight confirmation, and hotel or safari booking confirmation.\n\nIf your itinerary combines Kenya, Uganda, and Rwanda, ask our travel planners about the East Africa Tourist Visa so you can cross borders seamlessly without separate applications.",
    cover_image_url:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80",
    category: "visa_info",
    tags: ["Visa", "Kenya eTA", "Travel Tips"],
    author_id: null,
    read_time_minutes: 5,
    is_published: true,
    published_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "post-3",
    title: "What to Pack for a Kenya Safari and Coastal Holiday",
    slug: "what-to-pack-kenya-safari-and-beach",
    excerpt:
      "Smart packing tips for combining cool highland game drives with warm Indian Ocean beach days in Diani or Zanzibar.",
    content:
      "A bush-and-beach holiday in East Africa covers two distinct climates, so layering is the secret to packing light.\n\nFor safari days, choose breathable cotton or linen in khaki, olive, and sand tones, plus a light fleece for chilly 6:00 AM game drives. Soft-sided duffel bags are ideal if your itinerary includes light bush flights to Maasai Mara or Ukunda.\n\nFor the coast, add reef-safe sunscreen, light resort wear, sandals, and a waterproof pouch for dhow excursions.",
    cover_image_url:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80",
    category: "travel_tips",
    tags: ["Packing", "Diani Beach", "Safari Tips"],
    author_id: null,
    read_time_minutes: 4,
    is_published: true,
    published_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export async function getGalleryItems() {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_GALLERY;

  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_GALLERY;
  return data as import("@/types/database").GalleryItem[];
}

export async function getApprovedTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_TESTIMONIALS;

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return FALLBACK_TESTIMONIALS;
  return data as Testimonial[];
}

export async function getBlogPosts(category?: string) {
  const supabase = await createClient();
  if (!supabase) {
    return category
      ? FALLBACK_BLOG_POSTS.filter((p) => p.category === category)
      : FALLBACK_BLOG_POSTS;
  }

  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return category
      ? FALLBACK_BLOG_POSTS.filter((p) => p.category === category)
      : FALLBACK_BLOG_POSTS;
  }
  return data as import("@/types/database").BlogPost[];
}

export async function getBlogPostBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) {
    return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
  }
  return data as import("@/types/database").BlogPost;
}


