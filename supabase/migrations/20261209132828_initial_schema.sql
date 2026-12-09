-- Initial schema for RoamAfrica Tours and Travel Platform

create extension if not exists "pgcrypto";

-- Reusable updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Admin Profiles (linked to Supabase auth.users)
create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'admin' check (role in ('super_admin', 'admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.handle_updated_at();

-- Helper function for RLS policies
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
  );
$$;

-- 2. Site Settings (singleton configuration table)
create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null default 'RoamAfrica',
  tagline text not null default 'Discover. Explore. Experience.',
  phone text not null default '+254 700 000 000',
  email text not null default 'info@roamafrica.com',
  whatsapp_number text not null default '254700000000',
  address text not null default 'Nairobi, Kenya',
  map_embed_url text,
  social_links jsonb not null default '{
    "instagram": "",
    "facebook": "",
    "tiktok": "",
    "twitter": "",
    "youtube": ""
  }'::jsonb,
  hero_config jsonb not null default '{
    "headline": "Discover. Explore. Experience.",
    "subheadline": "Curated African safaris, coastal escapes, and tailor-made journeys across Kenya, East Africa, and beyond.",
    "media_url": "",
    "media_type": "image"
  }'::jsonb,
  announcement_bar jsonb not null default '{
    "enabled": false,
    "text": "",
    "link_url": ""
  }'::jsonb,
  brand_config jsonb not null default '{
    "logo_url": "",
    "primary_color": "#1B3B2B",
    "accent_color": "#C86D3B"
  }'::jsonb,
  updated_at timestamptz not null default now()
);

create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- 3. Destinations
create table public.destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  region text not null check (region in ('kenya', 'east_africa', 'africa', 'international')),
  country text not null,
  short_description text not null default '',
  description text not null default '',
  cover_image_url text,
  gallery_urls jsonb not null default '[]'::jsonb,
  activities text[] not null default '{}',
  best_time_to_visit text,
  estimated_cost_kes numeric(12, 2),
  estimated_cost_usd numeric(12, 2),
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_destinations_region on public.destinations(region);
create index idx_destinations_published on public.destinations(is_published, sort_order);

create trigger set_destinations_updated_at
  before update on public.destinations
  for each row execute function public.handle_updated_at();

-- 4. Tour Packages
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  destination_id uuid references public.destinations(id) on delete set null,
  title text not null,
  slug text not null unique,
  category text not null check (category in (
    'safari',
    'beach',
    'weekend_getaway',
    'camping_hiking',
    'group_trip',
    'honeymoon',
    'family',
    'cultural',
    'custom'
  )),
  summary text not null default '',
  description text not null default '',
  duration_days integer not null check (duration_days > 0),
  duration_nights integer not null default 0 check (duration_nights >= 0),
  price_kes numeric(12, 2),
  price_usd numeric(12, 2),
  original_price_kes numeric(12, 2),
  original_price_usd numeric(12, 2),
  price_note text not null default 'Per person sharing',
  cover_image_url text,
  gallery_urls jsonb not null default '[]'::jsonb,
  itinerary jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  is_featured boolean not null default false,
  is_special_offer boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_packages_destination on public.packages(destination_id);
create index idx_packages_category on public.packages(category);
create index idx_packages_published on public.packages(is_published, is_featured, is_special_offer);

create trigger set_packages_updated_at
  before update on public.packages
  for each row execute function public.handle_updated_at();

-- 5. Package Departures (scheduled travel dates & availability)
create table public.package_departures (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  total_slots integer not null default 12 check (total_slots > 0),
  available_slots integer not null default 12 check (available_slots >= 0),
  special_price_kes numeric(12, 2),
  special_price_usd numeric(12, 2),
  status text not null default 'open' check (status in ('open', 'limited', 'sold_out', 'cancelled')),
  created_at timestamptz not null default now(),
  constraint chk_departure_dates check (end_date >= start_date)
);

create index idx_package_departures_package on public.package_departures(package_id, start_date);

-- 6. Bookings (package, destination, and custom trip requests)
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  booking_type text not null default 'package' check (booking_type in ('package', 'destination', 'custom')),
  package_id uuid references public.packages(id) on delete set null,
  destination_id uuid references public.destinations(id) on delete set null,
  departure_id uuid references public.package_departures(id) on delete set null,
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  client_country text,
  preferred_start_date date,
  preferred_end_date date,
  adults integer not null default 1 check (adults > 0),
  children integer not null default 0 check (children >= 0),
  budget_range text,
  preferred_currency text not null default 'KES' check (preferred_currency in ('KES', 'USD')),
  estimated_total numeric(12, 2),
  special_requests text,
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'deposit_paid', 'paid', 'refunded')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_bookings_status on public.bookings(status, created_at desc);
create index idx_bookings_reference on public.bookings(reference_code);

create trigger set_bookings_updated_at
  before update on public.bookings
  for each row execute function public.handle_updated_at();

-- 7. Service Enquiries (flights, accommodation, transfers, holiday bundles, general contact)
create table public.service_enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null check (enquiry_type in (
    'flight',
    'accommodation',
    'transfer',
    'holiday_bundle',
    'general_contact'
  )),
  client_name text not null,
  client_email text not null,
  client_phone text,
  subject text,
  message text,
  details jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_service_enquiries_status on public.service_enquiries(status, created_at desc);

create trigger set_service_enquiries_updated_at
  before update on public.service_enquiries
  for each row execute function public.handle_updated_at();

-- 8. Gallery Items (photos & videos)
create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  media_url text not null,
  thumbnail_url text,
  category text check (category in ('safari', 'beach', 'culture', 'hiking', 'group_trips', 'accommodation')),
  destination_id uuid references public.destinations(id) on delete set null,
  package_id uuid references public.packages(id) on delete set null,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index idx_gallery_items_published on public.gallery_items(is_published, sort_order);

-- 9. Testimonials and Reviews
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_location text,
  package_id uuid references public.packages(id) on delete set null,
  trip_title text,
  rating integer not null check (rating >= 1 and rating <= 5),
  review_text text not null,
  avatar_url text,
  photo_urls text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_testimonials_status on public.testimonials(status, is_featured, created_at desc);

-- 10. Blog Posts / Travel Guide
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null,
  cover_image_url text,
  category text not null default 'travel_tips' check (category in (
    'travel_tips',
    'destination_guide',
    'visa_info',
    'wildlife',
    'announcements'
  )),
  tags text[] not null default '{}',
  author_id uuid references public.admin_profiles(id) on delete set null,
  read_time_minutes integer not null default 5,
  is_published boolean not null default false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_blog_posts_published on public.blog_posts(is_published, published_at desc);

create trigger set_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.handle_updated_at();

-- 11. Payments (Pesapal-ready for Phase 2)
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete restrict,
  provider text not null default 'pesapal',
  merchant_reference text not null unique,
  pesapal_tracking_id text unique,
  amount numeric(12, 2) not null check (amount > 0),
  currency text not null default 'KES' check (currency in ('KES', 'USD')),
  payment_method text check (payment_method in ('mpesa', 'card', 'airtel_money', 'other')),
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'reversed')),
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_payments_booking on public.payments(booking_id);

create trigger set_payments_updated_at
  before update on public.payments
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.admin_profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.destinations enable row level security;
alter table public.packages enable row level security;
alter table public.package_departures enable row level security;
alter table public.bookings enable row level security;
alter table public.service_enquiries enable row level security;
alter table public.gallery_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.payments enable row level security;

-- admin_profiles
create policy "Admins can view own profile"
  on public.admin_profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Super admins can manage profiles"
  on public.admin_profiles for all
  using (
    exists (
      select 1 from public.admin_profiles
      where id = auth.uid() and role = 'super_admin' and is_active = true
    )
  );

-- site_settings
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can manage site settings"
  on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- destinations
create policy "Public can read published destinations"
  on public.destinations for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage destinations"
  on public.destinations for all
  using (public.is_admin())
  with check (public.is_admin());

-- packages
create policy "Public can read published packages"
  on public.packages for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage packages"
  on public.packages for all
  using (public.is_admin())
  with check (public.is_admin());

-- package_departures
create policy "Public can read open package departures"
  on public.package_departures for select
  using (
    status <> 'cancelled'
    or public.is_admin()
  );

create policy "Admins can manage package departures"
  on public.package_departures for all
  using (public.is_admin())
  with check (public.is_admin());

-- bookings
create policy "Public can submit bookings"
  on public.bookings for insert
  with check (status = 'new' and payment_status = 'unpaid');

create policy "Admins can manage bookings"
  on public.bookings for all
  using (public.is_admin())
  with check (public.is_admin());

-- service_enquiries
create policy "Public can submit service enquiries"
  on public.service_enquiries for insert
  with check (status = 'new');

create policy "Admins can manage service enquiries"
  on public.service_enquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- gallery_items
create policy "Public can read published gallery items"
  on public.gallery_items for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage gallery items"
  on public.gallery_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- testimonials
create policy "Public can read approved testimonials"
  on public.testimonials for select
  using (status = 'approved' or public.is_admin());

create policy "Public can submit pending testimonials"
  on public.testimonials for insert
  with check (status = 'pending' and is_featured = false);

create policy "Admins can manage testimonials"
  on public.testimonials for all
  using (public.is_admin())
  with check (public.is_admin());

-- blog_posts
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage blog posts"
  on public.blog_posts for all
  using (public.is_admin())
  with check (public.is_admin());

-- payments
create policy "Admins can read payments"
  on public.payments for select
  using (public.is_admin());
