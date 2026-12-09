export type Region = "kenya" | "east_africa" | "africa" | "international";

export type PackageCategory =
  | "safari"
  | "beach"
  | "weekend_getaway"
  | "camping_hiking"
  | "group_trip"
  | "honeymoon"
  | "family"
  | "cultural"
  | "custom";

export type Currency = "KES" | "USD";

export interface MediaAsset {
  url: string;
  type: "image" | "video";
  caption?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  accommodation?: string;
}

export interface SiteSettings {
  id: string;
  company_name: string;
  tagline: string;
  phone: string;
  email: string;
  whatsapp_number: string;
  address: string;
  map_embed_url: string | null;
  social_links: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    twitter?: string;
    youtube?: string;
  };
  hero_config: {
    headline: string;
    subheadline: string;
    media_url: string;
    media_type: "image" | "video";
  };
  announcement_bar: {
    enabled: boolean;
    text: string;
    link_url: string;
  };
  brand_config: {
    logo_url: string;
    primary_color: string;
    accent_color: string;
  };
  updated_at: string;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  region: Region;
  country: string;
  short_description: string;
  description: string;
  cover_image_url: string | null;
  gallery_urls: MediaAsset[];
  activities: string[];
  best_time_to_visit: string | null;
  estimated_cost_kes: number | null;
  estimated_cost_usd: number | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface TourPackage {
  id: string;
  destination_id: string | null;
  title: string;
  slug: string;
  category: PackageCategory;
  summary: string;
  description: string;
  duration_days: number;
  duration_nights: number;
  price_kes: number | null;
  price_usd: number | null;
  original_price_kes: number | null;
  original_price_usd: number | null;
  price_note: string;
  cover_image_url: string | null;
  gallery_urls: MediaAsset[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  is_featured: boolean;
  is_special_offer: boolean;
  is_published: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
  destination?: Pick<Destination, "id" | "name" | "slug" | "country"> | null;
}

export interface PackageDeparture {
  id: string;
  package_id: string;
  start_date: string;
  end_date: string;
  total_slots: number;
  available_slots: number;
  special_price_kes: number | null;
  special_price_usd: number | null;
  status: "open" | "limited" | "sold_out" | "cancelled";
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_location: string | null;
  package_id: string | null;
  trip_title: string | null;
  rating: number;
  review_text: string;
  avatar_url: string | null;
  photo_urls: string[];
  status: "pending" | "approved" | "rejected";
  is_featured: boolean;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  category: "travel_tips" | "destination_guide" | "visa_info" | "wildlife" | "announcements";
  tags: string[];
  author_id: string | null;
  read_time_minutes: number;
  is_published: boolean;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string | null;
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url: string | null;
  category: "safari" | "beach" | "culture" | "hiking" | "group_trips" | "accommodation" | null;
  destination_id: string | null;
  package_id: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
}
