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

