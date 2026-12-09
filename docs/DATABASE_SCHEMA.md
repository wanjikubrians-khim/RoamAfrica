# Database Schema - RoamAfrica (Supabase / PostgreSQL)

All tables live in the `public` schema with **Row Level Security (RLS)** enabled. Timestamps use `timestamptz` defaulting to `now()`.

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    admin_profiles ||--o{ blog_posts : authors
    destinations ||--o{ packages : features
    destinations ||--o{ gallery_items : showcases
    packages ||--o{ package_departures : schedules
    packages ||--o{ bookings : receives
    destinations ||--o{ bookings : receives
    package_departures ||--o{ bookings : reserves
    bookings ||--o{ payments : tracks
    packages ||--o{ testimonials : reviewed_in
    packages ||--o{ gallery_items : showcases

    site_settings {
        uuid id PK
        text company_name
        text phone
        text email
        text whatsapp_number
        jsonb brand_config
    }

    destinations {
        uuid id PK
        text name
        text slug UK
        text region
        text country
        numeric estimated_cost_kes
        numeric estimated_cost_usd
        boolean is_featured
        boolean is_published
    }

    packages {
        uuid id PK
        uuid destination_id FK
        text title
        text slug UK
        text category
        int duration_days
        numeric price_kes
        numeric price_usd
        boolean is_special_offer
        boolean is_published
    }

    package_departures {
        uuid id PK
        uuid package_id FK
        date start_date
        date end_date
        int total_slots
        int available_slots
        text status
    }

    bookings {
        uuid id PK
        text reference_code UK
        text booking_type
        uuid package_id FK
        uuid destination_id FK
        uuid departure_id FK
        text client_name
        text client_email
        text status
        text payment_status
    }

    payments {
        uuid id PK
        uuid booking_id FK
        text provider
        text pesapal_tracking_id
        numeric amount
        text currency
        text status
    }
```

---

## 2. Table Definitions

### 2.1 `admin_profiles`
Controls access to the `/admin` dashboard, linked to `auth.users`.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | References `auth.users(id)` ON DELETE CASCADE |
| `full_name` | `text` | Admin display name |
| `role` | `text` | `'super_admin' \| 'admin' \| 'editor'` (default `'admin'`) |
| `is_active` | `boolean` | Default `true` |
| `created_at` | `timestamptz` | Default `now()` |

Helper SQL function for RLS:
```sql
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and is_active = true
  );
$$;
```

---

### 2.2 `site_settings`
Single-row configuration table so the client can manage branding, contact info, hero content, and announcements from `/admin/settings`.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Singleton row |
| `company_name` | `text` | Default `'RoamAfrica'` |
| `tagline` | `text` | Default `'Discover. Explore. Experience.'` |
| `phone` | `text` | Primary phone number |
| `email` | `text` | Business email |
| `whatsapp_number` | `text` | International format without `+` (e.g., `2547XXXXXXXX`) |
| `address` | `text` | Business location / office address |
| `map_embed_url` | `text` | Google Maps embed URL |
| `social_links` | `jsonb` | `{ instagram, facebook, tiktok, twitter, youtube }` |
| `hero_config` | `jsonb` | `{ headline, subheadline, media_url, media_type }` |
| `announcement_bar` | `jsonb` | `{ enabled, text, link_url }` |
| `brand_config` | `jsonb` | `{ logo_url, primary_color, accent_color }` |
| `updated_at` | `timestamptz` | Auto-updated on change |

---

### 2.3 `destinations`
Showcases Kenya, East Africa, Africa, and international destinations.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `name` | `text` NOT NULL | e.g., `"Maasai Mara"`, `"Diani Beach"`, `"Zanzibar"` |
| `slug` | `text` UNIQUE NOT NULL | URL-friendly slug (`maasai-mara`) |
| `region` | `text` NOT NULL | `'kenya' \| 'east_africa' \| 'africa' \| 'international'` |
| `country` | `text` NOT NULL | e.g., `"Kenya"`, `"Tanzania"` |
| `short_description` | `text` | Card summary |
| `description` | `text` | Full editorial description (Markdown/HTML) |
| `cover_image_url` | `text` | Primary hero image |
| `gallery_urls` | `jsonb` | Array of `{ url, type: 'image'\|'video', caption }` |
| `activities` | `text[]` | e.g., `['Game Drives', 'Hot Air Balloon', 'Cultural Visits']` |
| `best_time_to_visit` | `text` | e.g., `"July  to  October (Great Migration)"` |
| `estimated_cost_kes` | `numeric(12,2)` | Starting estimate in KES |
| `estimated_cost_usd` | `numeric(12,2)` | Starting estimate in USD |
| `is_featured` | `boolean` | Show on homepage (default `false`) |
| `is_published` | `boolean` | Visibility toggle (default `true`) |
| `sort_order` | `int` | Manual ordering (default `0`) |
| `seo_title` | `text` | Optional custom meta title |
| `seo_description` | `text` | Optional custom meta description |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

### 2.4 `packages`
Curated tour packages across all client-requested categories.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `destination_id` | `uuid` FK | References `destinations(id)` ON DELETE SET NULL |
| `title` | `text` NOT NULL | e.g., `"3-Day Maasai Mara Great Migration Safari"` |
| `slug` | `text` UNIQUE NOT NULL | URL slug |
| `category` | `text` NOT NULL | `'safari' \| 'beach' \| 'weekend_getaway' \| 'camping_hiking' \| 'group_trip' \| 'honeymoon' \| 'family' \| 'cultural' \| 'custom'` |
| `summary` | `text` | Short overview for cards |
| `description` | `text` | Full trip description |
| `duration_days` | `int` NOT NULL | Number of days |
| `duration_nights` | `int` NOT NULL | Number of nights |
| `price_kes` | `numeric(12,2)` | Price per person in KES |
| `price_usd` | `numeric(12,2)` | Price per person in USD |
| `original_price_kes` | `numeric(12,2)` | Optional strikethrough price for special offers |
| `original_price_usd` | `numeric(12,2)` | Optional strikethrough price for special offers |
| `price_note` | `text` | e.g., `"Per person sharing"` |
| `cover_image_url` | `text` | Primary image |
| `gallery_urls` | `jsonb` | Array of photos/videos |
| `itinerary` | `jsonb` | Array of `{ day: number, title: string, description: string, meals?: string, accommodation?: string }` |
| `inclusions` | `text[]` | List of what's included |
| `exclusions` | `text[]` | List of what's excluded |
| `is_featured` | `boolean` | Highlight on homepage |
| `is_special_offer` | `boolean` | Highlight in Special Offers section |
| `is_published` | `boolean` | Visibility toggle |
| `seo_title` / `seo_description` | `text` | SEO overrides |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

### 2.5 `package_departures`
Scheduled travel dates and live seat availability for group/upcoming trips.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `package_id` | `uuid` FK NOT NULL | References `packages(id)` ON DELETE CASCADE |
| `start_date` | `date` NOT NULL | Departure date |
| `end_date` | `date` NOT NULL | Return date |
| `total_slots` | `int` | Total capacity |
| `available_slots` | `int` | Remaining seats |
| `special_price_kes` | `numeric(12,2)` | Optional date-specific price override |
| `special_price_usd` | `numeric(12,2)` | Optional date-specific price override |
| `status` | `text` | `'open' \| 'limited' \| 'sold_out' \| 'cancelled'` |
| `created_at` | `timestamptz` | Default `now()` |

---

### 2.6 `bookings`
Stores package bookings, destination bookings, and custom trip requests.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `reference_code` | `text` UNIQUE NOT NULL | e.g., `ROAM-2026-4821` |
| `booking_type` | `text` NOT NULL | `'package' \| 'destination' \| 'custom'` |
| `package_id` | `uuid` FK | Nullable; references `packages(id)` |
| `destination_id` | `uuid` FK | Nullable; references `destinations(id)` |
| `departure_id` | `uuid` FK | Nullable; references `package_departures(id)` |
| `client_name` | `text` NOT NULL | Full name |
| `client_email` | `text` NOT NULL | Email address |
| `client_phone` | `text` NOT NULL | Phone / WhatsApp |
| `client_country` | `text` | Country of residence |
| `preferred_start_date` | `date` | Requested travel start date |
| `preferred_end_date` | `date` | Requested travel end date |
| `adults` | `int` NOT NULL | Default `1` |
| `children` | `int` NOT NULL | Default `0` |
| `budget_range` | `text` | Used for custom trip requests |
| `preferred_currency` | `text` | `'KES' \| 'USD'` |
| `estimated_total` | `numeric(12,2)` | Calculated estimate (nullable for custom) |
| `special_requests` | `text` | Dietary, rooming, itinerary wishes |
| `status` | `text` NOT NULL | `'new' \| 'contacted' \| 'quoted' \| 'confirmed' \| 'completed' \| 'cancelled'` |
| `payment_status` | `text` NOT NULL | `'unpaid' \| 'deposit_paid' \| 'paid' \| 'refunded'` |
| `admin_notes` | `text` | Internal staff notes |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

### 2.7 `service_enquiries`
Handles Flight bookings, Hotel/Accommodation reservations, Airport transfers, Holiday bundles, and general Contact Us messages.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `enquiry_type` | `text` NOT NULL | `'flight' \| 'accommodation' \| 'transfer' \| 'holiday_bundle' \| 'general_contact'` |
| `client_name` | `text` NOT NULL | Full name |
| `client_email` | `text` NOT NULL | Email |
| `client_phone` | `text` | Phone / WhatsApp |
| `subject` | `text` | Optional subject |
| `message` | `text` | Free-text details |
| `details` | `jsonb` | Structured fields (e.g., `{ origin, destination, check_in, check_out, passengers, cabin_class }`) |
| `status` | `text` NOT NULL | `'new' \| 'in_progress' \| 'resolved' \| 'archived'` |
| `admin_notes` | `text` | Internal follow-up notes |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

### 2.8 `gallery_items`
Curated photo and video gallery.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `title` | `text` NOT NULL | Media title |
| `caption` | `text` | Optional description |
| `media_type` | `text` NOT NULL | `'image' \| 'video'` |
| `media_url` | `text` NOT NULL | Supabase Storage URL |
| `thumbnail_url` | `text` | Video poster image |
| `category` | `text` | `'safari' \| 'beach' \| 'culture' \| 'hiking' \| 'group_trips' \| 'accommodation'` |
| `destination_id` | `uuid` FK | Optional link to `destinations(id)` |
| `package_id` | `uuid` FK | Optional link to `packages(id)` |
| `is_featured` | `boolean` | Default `false` |
| `is_published` | `boolean` | Default `true` |
| `sort_order` | `int` | Default `0` |
| `created_at` | `timestamptz` | Default `now()` |

---

### 2.9 `testimonials`
Client reviews and trip photos with admin moderation.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `client_name` | `text` NOT NULL | Reviewer name |
| `client_location` | `text` | e.g., `"Nairobi, Kenya"` or `"London, UK"` |
| `package_id` | `uuid` FK | Optional link to package taken |
| `trip_title` | `text` | Free-text fallback (e.g., `"Maasai Mara Safari"`) |
| `rating` | `int` NOT NULL | `CHECK (rating >= 1 AND rating <= 5)` |
| `review_text` | `text` NOT NULL | Experience story |
| `avatar_url` | `text` | Optional reviewer photo |
| `photo_urls` | `text[]` | Optional trip photos uploaded by client |
| `status` | `text` NOT NULL | `'pending' \| 'approved' \| 'rejected'` (default `'pending'`) |
| `is_featured` | `boolean` | Show on homepage (default `false`) |
| `created_at` | `timestamptz` | Default `now()` |

---

### 2.10 `blog_posts`
Travel guide articles, visa info, tips, and announcements.
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `title` | `text` NOT NULL | Article headline |
| `slug` | `text` UNIQUE NOT NULL | URL slug |
| `excerpt` | `text` | Short preview |
| `content` | `text` NOT NULL | Markdown / rich content |
| `cover_image_url` | `text` | Featured image |
| `category` | `text` NOT NULL | `'travel_tips' \| 'destination_guide' \| 'visa_info' \| 'wildlife' \| 'announcements'` |
| `tags` | `text[]` | Search/filter tags |
| `author_id` | `uuid` FK | References `admin_profiles(id)` |
| `read_time_minutes` | `int` | Estimated reading time |
| `is_published` | `boolean` | Default `false` |
| `published_at` | `timestamptz` | Publication date |
| `seo_title` / `seo_description` | `text` | SEO overrides |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

### 2.11 `payments` (Phase 2 - Pesapal Ready)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | Default `gen_random_uuid()` |
| `booking_id` | `uuid` FK NOT NULL | References `bookings(id)` ON DELETE RESTRICT |
| `provider` | `text` NOT NULL | Default `'pesapal'` |
| `merchant_reference` | `text` UNIQUE NOT NULL | Sent to Pesapal |
| `pesapal_tracking_id` | `text` UNIQUE | Returned by Pesapal |
| `amount` | `numeric(12,2)` NOT NULL | Transaction amount |
| `currency` | `text` NOT NULL | `'KES' \| 'USD'` |
| `payment_method` | `text` | `'mpesa' \| 'card' \| 'airtel_money' \| 'other'` |
| `status` | `text` NOT NULL | `'pending' \| 'completed' \| 'failed' \| 'reversed'` |
| `raw_payload` | `jsonb` | Audit log of Pesapal IPN response |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

---

## 3. Row Level Security (RLS) Summary

| Table | Public (`anon`) | Admin (`is_admin()`) |
| :--- | :--- | :--- |
| `site_settings` | `SELECT` | `ALL` |
| `destinations`, `packages`, `package_departures`, `gallery_items`, `blog_posts` | `SELECT` where `is_published = true` | `ALL` |
| `testimonials` | `SELECT` where `status = 'approved'`; `INSERT` (forced `pending`) | `ALL` |
| `bookings`, `service_enquiries` | `INSERT` only (no public read of PII) | `ALL` |
| `payments` | No direct access (handled via secure server routes) | `SELECT` |
| `admin_profiles` | No access | `SELECT` own / `ALL` for `super_admin` |
