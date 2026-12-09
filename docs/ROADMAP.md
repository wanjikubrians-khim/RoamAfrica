# Implementation Roadmap & Git Workflow - RoamAfrica

## 1. Git Branching & Workflow

We operate strictly on two primary branches:

- **`main`**: Stable, production-ready code. Deployed to production.
- **`dev`**: Active development and integration branch. Deployed to staging/preview.

### Rules
1. All planning docs are committed to `main` and synced to `dev` at project kickoff.
2. All feature development happens on `dev` (or short-lived feature branches merged into `dev`).
3. Every phase is verified (TypeScript check, lint, build, and functional testing) on `dev` before merging into `main`.
4. Database migrations live in `supabase/migrations/` and are version-controlled alongside the code.

---

## 2. Phased Delivery Plan

### Phase 1: Foundation, Design System & Supabase Setup
- Scaffold Next.js (App Router, TypeScript, Tailwind CSS) on `dev`.
- Configure typography (`Cormorant Garamond` + `Plus Jakarta Sans`) and design tokens.
- Create initial Supabase SQL migrations for all tables, RLS policies, and storage buckets.
- Create `supabase/seed.sql` with initial Kenya & East Africa destinations (Maasai Mara, Amboseli, Diani Beach, Watamu, Tsavo, Naivasha, Mount Kenya, Zanzibar, Tanzania, Uganda, Rwanda) and sample packages.
- Build global layout: responsive Navbar, Footer, Currency Switcher (`KES`/`USD`), and Floating WhatsApp button.

### Phase 2: Public Showcase (Homepage, About, Destinations, Packages)
- **Homepage**: Full-bleed hero, trip finder bar, featured destinations, popular packages, special offers & upcoming departures, testimonials preview.
- **About Us**: Story, mission/vision/values, differentiators.
- **Destinations**: Filterable directory (Kenya, East Africa, Africa, International) + rich detail pages with activities, estimated costs, and linked packages.
- **Tour Packages**: Category & price/duration filtering + rich detail pages with day-by-day itinerary, inclusions/exclusions, and scheduled departures.

### Phase 3: Booking Engine, Services, Gallery & Reviews
- **Booking & Reservations**: Package/destination booking form + Customised/Private Trip builder, reference code generation, and Resend email notifications (client confirmation + admin alert).
- **Flight & Accommodation Services**: Structured enquiry forms for flights, hotels, airport transfers, and complete holiday bundles.
- **Gallery**: Filterable photo & video gallery with lightbox modal.
- **Testimonials & Reviews**: Approved reviews display + public review submission form (moderated).
- **Contact Us**: Contact details, map embed, WhatsApp integration, and contact form.

### Phase 4: Blog / Travel Guide
- Travel Guide listing with category filters (Travel Tips, Destination Guides, Visa Info, Wildlife, Announcements).
- SEO-optimized article detail pages with reading time and related tour packages.

### Phase 5: Admin Dashboard (`/admin`)
- Supabase Auth login & route protection middleware.
- Dashboard overview with live KPIs.
- Full CRUD managers for:
  - Destinations & Packages (including itinerary builder & departure dates)
  - Media / Gallery uploads (Supabase Storage photos & videos)
  - Bookings & Service Enquiries (status workflow & internal notes)
  - Blog / Travel Guide publisher
  - Testimonials moderation (`pending` -> `approved` / `rejected`)
  - Site Settings (contact info, WhatsApp, hero media, announcements, brand settings)

### Phase 6: SEO, Performance & Production Launch
- Dynamic `sitemap.ts`, `robots.ts`, OpenGraph images, and JSON-LD structured data.
- Mobile responsiveness audit & Lighthouse Core Web Vitals optimization.
- Merge `dev` -> `main` and deploy to production.

### Phase 7: Pesapal Online Payments Integration
- Integrate Pesapal API v3 (M-Pesa, Airtel Money, Visa, Mastercard).
- Add deposit / full payment checkout step after booking creation.
- Implement `/api/payments/pesapal/ipn` webhook handler and payment status tracking in `/admin/bookings`.
