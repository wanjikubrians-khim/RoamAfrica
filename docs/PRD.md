# Product Requirements Document (PRD) - RoamAfrica

## 1. Executive Summary

RoamAfrica is a complete digital platform for a Tours and Travel company targeting both **local (Kenyan/East African)** and **international** clients. Beyond acting as a visual showcase for destinations and curated itineraries, the platform serves as a lead-generation, booking, and content-management engine - allowing clients to explore trips, request bookings or custom itineraries, enquire about flights and hotels, and enabling the business owner to manage all content independently from an Admin Dashboard.

---

## 2. Target Audience

1. **Local & Regional Travelers (Kenya & East Africa)**
   - Looking for weekend getaways, group trips, camping/hiking, coastal holidays (Diani, Watamu), and family vacations.
   - Heavily mobile-first; prefer quick WhatsApp communication and M-Pesa payment support.
2. **International Travelers**
   - Looking for iconic African safaris (Maasai Mara, Amboseli, Tsavo, Tanzania, Uganda, Rwanda, Zanzibar), honeymoon packages, and seamless all-inclusive itineraries.
   - Value trust signals (reviews, detailed itineraries, transparent USD pricing, professional design, visa/travel guides) and card payment options.
3. **Business Admin (RoamAfrica Staff)**
   - Needs an intuitive dashboard to add/edit destinations, packages, pricing, travel dates, media, blog posts, and manage incoming bookings/enquiries without writing code.

---

## 3. Functional Requirements

### 3.1 Homepage (`/`)
- **Hero Section**: Full-bleed travel photography/video background with welcoming headline (e.g., *"Discover. Explore. Experience."*), subtitle, and primary CTAs (**Explore Packages** & **Book / Plan a Trip**).
- **Quick Trip Finder Bar**: Filter by destination, package category, or travel month.
- **Featured Destinations**: Curated cards showcasing flagship destinations (Maasai Mara, Diani Beach, Zanzibar, etc.).
- **Popular Tour Packages**: Highlighted packages with price, duration, and quick booking CTA.
- **Special Offers & Upcoming Trips**: Promotional banner/cards with departure dates, limited-slot indicators, and discounted pricing.
- **Why Choose RoamAfrica**: Brief value proposition highlights.
- **Testimonials Preview**: Selected client reviews with ratings and photos.
- **Floating WhatsApp Button**: Persistent site-wide WhatsApp quick-chat button with pre-filled context message.

### 3.2 About Us (`/about`)
- Company story, introduction, and background.
- Mission, Vision, and Core Values.
- Key differentiators (local expertise, affordability, seamless organization, safety, personalized care).
- Commitment statement and call-to-action to start planning a trip.

### 3.3 Destinations (`/destinations` & `/destinations/[slug]`)
- **Initial Focus**: Kenya & Africa, structured to scale seamlessly to international destinations.
- **Region Filtering**: Kenya, East Africa, Rest of Africa, International.
- **Initial Seed Destinations**:
  - *Kenya*: Maasai Mara, Amboseli, Diani Beach, Watamu, Tsavo, Naivasha, Mount Kenya
  - *East Africa*: Zanzibar, Tanzania, Uganda, Rwanda
  - *Expandable*: Other African & International destinations
- **Destination Detail Page**:
  - Hero gallery (photos & videos)
  - Rich description, best time to visit, highlights
  - Key activities list
  - Estimated cost range (KES & USD)
  - Linked available tour packages
  - Direct "Enquire about this destination" button

### 3.4 Tour Packages (`/packages` & `/packages/[slug]`)
- **Supported Categories**:
  - Safari Adventures
  - Beach Holidays
  - Weekend Getaways
  - Camping & Hiking
  - Group Trips
  - Honeymoon Packages
  - Family Vacations
  - Cultural & Historical Tours
  - Customised / Private Trips
- **Filtering & Sorting**: By category, destination, duration, price range, currency toggle (`KES` / `USD`), and special offers.
- **Package Detail Page**:
  - Photo/video gallery
  - Pricing (per person / sharing, KES & USD display)
  - Duration (Days / Nights)
  - Day-by-day interactive itinerary
  - Inclusions & Exclusions lists
  - Available travel dates / upcoming departures (with seats/availability status)
  - Direct Booking Form & WhatsApp enquiry shortcut

### 3.5 Booking & Reservations (`/book` & inline package booking)
- **Standard Package / Destination Booking**:
  - Select package or destination
  - Select preferred travel dates (or pick from scheduled departure dates)
  - Specify number of adults, children, and special requests (dietary, accessibility, rooming)
  - Client contact details (Name, Email, Phone/WhatsApp, Country)
- **Customised / Private Trip Request**:
  - Dedicated mode/form for tailor-made itineraries: preferred destinations, travel style, budget range, dates, group size, and notes.
- **Confirmation & Follow-up**:
  - Unique booking reference code (e.g., `ROAM-2026-XXXX`) displayed immediately on submission.
  - Automated confirmation email sent to the client and instant alert email sent to RoamAfrica admin.
  - Optional "Continue on WhatsApp" button pre-filled with the booking reference.
- **Online Payments (Phase 2 - Pesapal)**:
  - Support deposits or full payments via **Pesapal** (M-Pesa, Airtel Money, Visa, Mastercard).
  - Booking record tracks payment status (`unpaid`, `deposit_paid`, `paid`, `refunded`).

### 3.6 Flight & Accommodation Services (`/services`)
- Dedicated service showcase & structured enquiry forms for:
  - **Flight Bookings** (origin, destination, departure/return dates, cabin class, passengers)
  - **Hotel & Accommodation Reservations** (location, check-in/out, rooms, budget tier)
  - **Airport Transfers** (airport, pickup/dropoff, flight number, passengers)
  - **Complete Holiday Packages** (flights + accommodation + activities bundle)

### 3.7 Gallery (`/gallery`)
- Curated visual showcase of destinations, wildlife, beaches, previous group trips, and travel activities.
- Supports both **high-resolution photography** and **video reels/clips**.
- Filterable by destination, category, or media type (Photos / Videos) with a clean lightbox viewer.

### 3.8 Testimonials & Reviews (`/reviews`)
- Displays approved client reviews with star ratings, trip taken, client name/country, story, and optional client-uploaded photos.
- Public "Share Your Experience" submission form; all submissions enter a `pending` state until approved in the Admin Dashboard to prevent spam.

### 3.9 Contact Us (`/contact`)
- Business phone number(s), email address, physical office location (with embedded map), and business hours.
- Direct WhatsApp chat integration.
- Social media links (Instagram, Facebook, TikTok, X/Twitter, YouTube).
- General contact/enquiry form saved directly into Supabase and emailed to admin.
- All contact details editable via Admin Site Settings.

### 3.10 Blog / Travel Guide (`/blog` & `/blog/[slug]`)
- Editorial articles covering travel tips, destination guides, packing lists, visa information, seasonal wildlife guides, and announcements.
- Filterable by category/tag with reading time estimates, featured images, and related packages.
- SEO-optimized article pages with OpenGraph & structured data.

### 3.11 Admin Dashboard (`/admin`)
Protected by Supabase Authentication with role verification. Allows the owner/staff to:
- **Overview Dashboard**: Quick stats (pending bookings, new enquiries, published packages, pending reviews).
- **Destinations Manager**: Create, edit, archive, reorder destinations, manage activities & media.
- **Packages Manager**: Create, edit, duplicate packages; update KES/USD prices, itineraries, inclusions/exclusions, special offers, and scheduled departure dates/availability.
- **Media Library / Gallery Manager**: Upload photos & videos to Supabase Storage, tag by destination/category, set featured items.
- **Bookings & Enquiries Manager**: View all package bookings, custom trip requests, flight/hotel enquiries, and contact messages; filter by status; update status (`new`, `contacted`, `confirmed`, `completed`, `cancelled`) and add internal notes.
- **Blog / Travel Guide Manager**: Create, edit, draft, and publish articles and announcements.
- **Reviews Moderation**: Approve, feature, or reject submitted client testimonials.
- **Site Settings**: Update company phone, email, WhatsApp number, address, social links, homepage hero content, and announcement banner.

---

## 4. Non-Functional Requirements

- **Mobile-First & Responsive**: Seamless experience across smartphones, tablets, and desktops.
- **SEO Excellence**:
  - Server-side rendered / statically generated public pages via Next.js App Router.
  - Dynamic `<title>`, `<meta description>`, OpenGraph, and Twitter cards per destination, package, and blog post.
  - JSON-LD structured data (`TravelAgency`, `TouristTrip`, `BlogPosting`, `FAQPage`).
  - Auto-generated `sitemap.xml` and `robots.txt`.
- **Performance**: Optimized images (`next/image`), lazy-loaded media, fast Core Web Vitals (LCP < 2.5s).
- **Security**:
  - Strict Supabase Row Level Security (RLS) on all tables.
  - Public users can only read published content and insert bookings/enquiries/reviews; only authenticated admins can read/update customer PII or mutate catalog content.
  - Input validation (Zod) and basic spam/rate protection on public forms.
- **Multi-Currency Display**: Primary pricing stored in KES and USD (configurable default) so both local and international clients see clear, relevant pricing.
