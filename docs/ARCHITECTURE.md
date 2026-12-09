# System Architecture - RoamAfrica

## 1. Architectural Overview

RoamAfrica is built as a unified **Next.js (App Router)** full-stack web application backed by **Supabase** (PostgreSQL, Auth, and Storage). This architecture gives us:
- **Maximum SEO performance** through Server Components, Incremental Static Regeneration (ISR), and dynamic metadata generation for destinations, packages, and travel guides.
- **Zero-ops backend** via Supabase PostgreSQL + Row Level Security (RLS) + Storage.
- **Integrated Admin Dashboard** under `/admin` sharing the same TypeScript types, validation schemas, and Supabase clients.

```mermaid
flowchart TB
    subgraph Client["Users & Browsers"]
        PublicUser["Travelers (Mobile & Desktop)"]
        AdminUser["RoamAfrica Admin"]
    end

    subgraph NextJS["Next.js App Router (Vercel)"]
        PublicPages["Public Pages (SSR / ISR)\n/, /destinations, /packages, /blog, /gallery"]
        BookingFlow["Booking & Enquiry Actions\n(Server Actions + Zod)"]
        AdminPages["Admin Dashboard (/admin)\nProtected Route Group"]
        Webhooks["API Routes (/api/*)\nPesapal IPN Webhook (Phase 2)"]
    end

    subgraph Supabase["Supabase Platform"]
        Postgres[("PostgreSQL + RLS")]
        Auth["Supabase Auth"]
        Storage["Supabase Storage\n(Photos & Videos)"]
    end

    subgraph External["External Services"]
        Resend["Resend\n(Transactional Emails)"]
        WhatsApp["WhatsApp Click-to-Chat"]
        Pesapal["Pesapal API v3\n(M-Pesa + Cards - Phase 2)"]
    end

    PublicUser --> PublicPages
    PublicUser --> BookingFlow
    PublicUser --> WhatsApp
    AdminUser --> AdminPages

    PublicPages --> Postgres
    PublicPages --> Storage
    BookingFlow --> Postgres
    BookingFlow --> Resend
    AdminPages --> Auth
    AdminPages --> Postgres
    AdminPages --> Storage
    Webhooks --> Pesapal
    Webhooks --> Postgres
```

---

## 2. Project Directory Structure

```text
RoamAfrica/
├── docs/                          # Planning & architecture documentation
├── public/                        # Static assets (logo, icons, fallback images)
├── supabase/
│   ├── migrations/                # Versioned SQL migrations
│   └── seed.sql                   # Initial Kenya & East Africa seed data
├── src/
│   ├── app/
│   │   ├── (public)/              # Public website layout (Navbar, Footer, WhatsApp FAB)
│   │   │   ├── page.tsx           # Homepage
│   │   │   ├── about/page.tsx
│   │   │   ├── destinations/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── packages/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── book/page.tsx      # Package & Custom Trip Booking
│   │   │   ├── services/page.tsx  # Flights, Hotels, Transfers, Bundles
│   │   │   ├── gallery/page.tsx
│   │   │   ├── reviews/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── admin/                 # Protected Admin Dashboard layout
│   │   │   ├── login/page.tsx
│   │   │   ├── page.tsx           # Dashboard overview
│   │   │   ├── destinations/
│   │   │   ├── packages/
│   │   │   ├── bookings/
│   │   │   ├── enquiries/
│   │   │   ├── gallery/
│   │   │   ├── reviews/
│   │   │   ├── blog/
│   │   │   └── settings/
│   │   ├── api/
│   │   │   └── payments/pesapal/  # Phase 2: initiate & IPN callback
│   │   ├── sitemap.ts             # Dynamic XML sitemap from Supabase
│   │   └── robots.ts              # Crawl rules (disallow /admin)
│   ├── components/
│   │   ├── ui/                    # Reusable design system primitives
│   │   ├── layout/                # Header, Footer, MobileNav, WhatsAppButton
│   │   ├── public/                # Hero, DestinationCard, PackageCard, BookingForm, etc.
│   │   └── admin/                 # DataTables, MediaUploader, RichTextEditor, StatusBadges
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser client
│   │   │   ├── server.ts          # Server Component / Server Action client
│   │   │   └── middleware.ts      # Session refresh & /admin route guard
│   │   ├── validations/           # Zod schemas for all forms & admin mutations
│   │   ├── email/                 # Resend templates (booking confirmation, admin alert)
│   │   ├── currency.ts            # KES / USD formatting helpers
│   │   └── whatsapp.ts            # Context-aware WhatsApp link generator
│   └── types/
│       └── database.ts            # Auto-generated Supabase TypeScript types
```

---

## 3. Authentication & Security

- **Supabase Auth** handles admin login (email + password) via HTTP-only cookies using `@supabase/ssr`.
- **Middleware (`src/middleware.ts`)** intercepts all requests to `/admin/*` (except `/admin/login`), verifies an active session, and confirms the user has an active `admin` or `editor` record in `admin_profiles`.
- **Row Level Security (RLS)** is enabled on **every** table in PostgreSQL:
  - Public `anon` role: `SELECT` on published catalog/content tables only; `INSERT` on `bookings`, `service_enquiries`, and `testimonials` (forced to `status = 'pending'`).
  - Authenticated admins: Full `SELECT`, `INSERT`, `UPDATE`, `DELETE` via a reusable SQL helper function `is_admin()`.
- **Validation**: Every form submission (public and admin) is validated server-side with **Zod** inside Next.js Server Actions.

---

## 4. Media & Storage Strategy

- **Supabase Storage** buckets:
  - `destinations` (public read, admin write)
  - `packages` (public read, admin write)
  - `gallery` (public read, admin write - photos & compressed MP4/WebM videos)
  - `blog` (public read, admin write)
  - `reviews` (public read, validated client upload or admin write with file size/type limits)
- Images are served via Next.js `<Image />` with Supabase Storage remote patterns configured for automatic WebP/AVIF optimization and responsive `srcset`.
- Videos use lightweight MP4/WebM clips with poster thumbnails (`preload="metadata"`) so mobile users aren't penalized on bandwidth.

---

## 5. SEO Architecture

- **Dynamic Metadata (`generateMetadata`)**: Every destination, package, and blog post outputs custom `<title>`, `<meta description>`, canonical URL, and OpenGraph image.
- **Structured Data (JSON-LD)**:
  - Homepage: `TravelAgency` schema (contact info, social links, area served).
  - Package pages: `TouristTrip` / `Product` schema (price, currency, itinerary summary, availability).
  - Blog posts: `BlogPosting` schema (author, publish date, cover image).
- **Dynamic Sitemap (`src/app/sitemap.ts`)**: Automatically queries published destinations, packages, and blog posts from Supabase.
- **Caching & Revalidation**: Public pages use Next.js caching with on-demand `revalidatePath()` triggered whenever an admin creates/updates/deletes content in `/admin`.

---

## 6. Notifications & WhatsApp Integration

- **Transactional Emails (Resend)**:
  - Client submits booking -> Confirmation email with reference code + summary.
  - Admin receives instant notification email with direct link to `/admin/bookings/[id]`.
- **WhatsApp Deep Linking**:
  - Site-wide floating button opens `https://wa.me/<number>?text=...`.
  - Context-aware links on package pages pre-fill: *"Hi RoamAfrica! I'm interested in the [Package Name] ([Duration]). Could you share more details?"*

---

## 7. Pesapal Payment Architecture (Phase 2)

The database and booking flow are designed from Day 1 to support **Pesapal API v3** (supporting M-Pesa, Airtel Money, Visa, and Mastercard):
1. Client creates a booking (`payment_status = 'unpaid'`).
2. Client clicks **Pay Deposit / Pay Full Amount** -> Server Action calls Pesapal `SubmitOrderRequest` with `merchant_reference = booking.reference_code`.
3. Client completes payment on Pesapal hosted checkout (M-Pesa STK Push or Card).
4. Pesapal calls our `/api/payments/pesapal/ipn` webhook -> Server verifies transaction status with Pesapal `GetTransactionStatus` API -> Updates `payments` table and `bookings.payment_status` -> Sends payment receipt email.
