# RoamAfrica — Tours & Travel Platform

> **Discover. Explore. Experience.**

RoamAfrica is a modern, full-featured Tours & Travel web platform designed to attract both local (Kenyan/East African) and international travelers. Built with an editorial luxury-travel aesthetic, it showcases African and international destinations, curated tour packages, custom trip planning, flight/accommodation enquiries, a travel guide blog, and a full self-service Admin Dashboard powered by **Next.js** and **Supabase**.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js (App Router, TypeScript) |
| **Styling** | Tailwind CSS |
| **Database & Auth** | Supabase (PostgreSQL, Row Level Security, Auth) |
| **Media Storage** | Supabase Storage (Photos & Videos) |
| **Email Notifications** | Resend (Booking confirmations & admin alerts) |
| **Payments (Phase 2)** | Pesapal (M-Pesa, Airtel Money, Visa, Mastercard) |
| **Hosting** | Vercel |

---

## Planning & Documentation

All project planning documents live in the [`docs/`](./docs/) directory:

1. [**Product Requirements Document (PRD)**](./docs/PRD.md) — Complete functional & non-functional requirements mapped from the client brief.
2. [**System Architecture**](./docs/ARCHITECTURE.md) — Application structure, routing, Supabase integration, SEO architecture, and Pesapal payment design.
3. [**Database Schema**](./docs/DATABASE_SCHEMA.md) — PostgreSQL tables, relationships, Row Level Security (RLS) policies, and storage buckets.
4. [**Brand & Design System**](./docs/BRAND_AND_DESIGN.md) — Visual identity, color palette, typography, and mobile-first UI principles.
5. [**Implementation Roadmap & Git Workflow**](./docs/ROADMAP.md) — Phased delivery milestones and branching conventions.

---

## Branching Strategy

This repository uses a two-branch workflow:

- **`main`** — Production-ready, stable releases only. Protected from direct commits once development begins; updated via pull requests / merges from `dev`.
- **`dev`** — Active integration and development branch. All features, fixes, and schema updates are built and verified here before merging into `main`.

### Typical Workflow
```bash
# Always branch or work from dev
git checkout dev
git pull origin dev

# Commit changes and push to dev
git add .
git commit -m "feat: <description>"
git push origin dev

# When a milestone is tested and ready for production, merge dev -> main
git checkout main
git merge dev
git push origin main
```

---

## Project Status

- [x] Repository initialized (`main` & `dev` branches)
- [x] Planning & architecture documentation
- [ ] Phase 1: Next.js + Supabase project scaffolding & database migrations
- [ ] Phase 2: Public storefront (Homepage, About, Destinations, Packages)
- [ ] Phase 3: Booking engine, Flight/Hotel enquiries, Gallery & Reviews
- [ ] Phase 4: Travel Guide / Blog
- [ ] Phase 5: Admin Dashboard CMS
- [ ] Phase 6: SEO, QA & Production Launch
- [ ] Phase 7: Pesapal Online Payments (M-Pesa & International Cards)
