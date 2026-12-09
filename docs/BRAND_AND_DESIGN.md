# Brand & Design System - RoamAfrica

## 1. Visual Direction

RoamAfrica's visual identity balances **editorial luxury** with **warm African adventure**. The interface is intentionally spacious, photography-led, and uncluttered - feeling like a bespoke travel magazine paired with an effortless modern booking engine.

### Core Design Principles
- **Photography First**: Large, breathing aspect ratios with subtle dark gradients behind white text for legibility.
- **Uncluttered Elegance**: Generous whitespace, clear visual hierarchy, and focused calls to action.
- **Mobile-First Experience**: Thumb-friendly navigation, sticky booking CTAs on package pages, and effortless WhatsApp access.
- **Configurable Brand Tokens**: Primary and accent colors plus logo assets can be updated via `site_settings` in the Admin Dashboard.

---

## 2. Proposed Color Palette

| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Background (Light)** | Warm Ivory | `#FAF7F2` | Main page canvas, airy luxury feel |
| **Surface / Cards** | Pure Alabaster | `#FFFFFF` | Elevated cards, booking panels, forms |
| **Surface (Subtle)** | Soft Sand | `#F2EBE1` | Section alternation, tag backgrounds |
| **Primary Brand** | Deep Savannah Green | `#1B3B2B` | Primary buttons, dark sections, footer, headings |
| **Primary Hover** | Forest Canopy | `#132A1F` | Interactive hover states |
| **Accent** | Terracotta Ochre | `#C86D3B` | Special offers, highlights, secondary CTAs |
| **Luxury Highlight** | Safari Gold | `#D4A353` | Star ratings, subtle dividers, badges |
| **Text (Primary)** | Charcoal Ink | `#1C1E1D` | Primary readable body copy |
| **Text (Muted)** | Warm Slate | `#5C615E` | Captions, metadata, secondary labels |
| **WhatsApp CTA** | WhatsApp Emerald | `#25D366` | Recognizable floating WhatsApp button |

---

## 3. Typography

Paired via `next/font/google` for zero layout shift:

- **Display / Editorial Headings**: **`Cormorant Garamond`** (or `Playfair Display`) - Refined, high-contrast serif that evokes boutique hospitality and luxury travel.
  - Used for hero headlines (*"Discover. Explore. Experience."*), destination titles, and section headers.
- **UI & Body Copy**: **`Plus Jakarta Sans`** - Clean, modern geometric sans-serif with crisp legibility on mobile screens.
  - Used for navigation, package details, pricing, itineraries, forms, and the Admin Dashboard.

---

## 4. Key UI Components & Patterns

1. **Navigation Bar**
   - Transparent overlay over full-bleed hero on the Homepage; transitions smoothly to a translucent Warm Ivory glass bar on scroll.
   - Top-level links: *Destinations, Packages, Flights & Hotels, Gallery, Travel Guide, About, Contact* + prominent **Book Now** button + **KES / USD** currency switcher.
2. **Destination & Package Cards**
   - Rounded corners (`rounded-2xl`), subtle hover zoom on imagery (`scale-105 duration-500`), crisp duration/category pills, and clear starting price.
3. **Interactive Itinerary Accordion**
   - Day-by-day expandable timeline on package detail pages showing activities, meals, and accommodation icons.
4. **Sticky Mobile Booking Bar**
   - On mobile package pages, a compact bottom bar shows the starting price and a **Book / Enquire** button so users never have to hunt for the booking CTA.
5. **Floating WhatsApp Button**
   - Bottom-right subtle pill/icon with optional tooltip (*"Chat with a Travel Expert"*) that adapts its pre-filled message based on the current page.
6. **Admin Dashboard UI**
   - Clean, functional sidebar layout in neutral light surfaces (`#F8FAFC` / `#FFFFFF`) with Deep Savannah Green active states, fast search/filter tables, drag-and-drop media uploads, and clear status badges.
