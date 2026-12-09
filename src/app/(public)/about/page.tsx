import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RoamAfrica, our mission, vision, values, and commitment to memorable, affordable, and well-organized African travel experiences.",
};

const VALUES = [
  {
    title: "Authentic Local Knowledge",
    description:
      "Every itinerary is crafted by East African travel specialists who know the parks, lodges, seasons, and hidden coastal gems firsthand.",
    icon: Compass,
  },
  {
    title: "Transparent & Accessible",
    description:
      "Honest pricing in KES and USD with clear inclusions and zero hidden surprises, whether you are booking a weekend getaway or a multi-country safari.",
    icon: ShieldCheck,
  },
  {
    title: "Warm Personal Care",
    description:
      "From your first WhatsApp enquiry to your safe return home, a dedicated coordinator handles transfers, timing, and special requests.",
    icon: HeartHandshake,
  },
];

const DIFFERENCES = [
  "Curated packages for both local Kenyan travelers and international visitors",
  "Handpicked camps, coastal resorts, and vetted 4x4 safari vehicles",
  "Flexible group departures alongside fully customized private itineraries",
  "End-to-end support covering flights, hotels, airport transfers, and activities",
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-savannah px-4 py-20 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            About RoamAfrica
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold sm:text-6xl">
            Discover Africa Through Thoughtful, Seamless Travel
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted">
            RoamAfrica is a modern Tours and Travel company built to connect
            local and international explorers with the wildlife, coastlines,
            mountains, and vibrant cultures of Kenya, Africa, and beyond.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Our Story
            </p>
            <h2 className="font-display text-4xl font-semibold text-savannah">
              Memorable, Affordable, and Well-Organized Journeys
            </h2>
            <p className="text-sm leading-relaxed text-slate-warm">
              We started RoamAfrica with a clear belief: extraordinary travel
              should feel effortless. Whether you are a Kenyan resident planning
              a weekend escape to Naivasha or Diani, or an international guest
              arriving for the Great Migration in Maasai Mara and a honeymoon in
              Zanzibar, every detail deserves care.
            </p>
            <p className="text-sm leading-relaxed text-slate-warm">
              Our team combines deep regional partnerships with modern digital
              convenience, making it easy to browse transparent packages,
              customize your route, and get responsive support whenever you need
              it.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-border-light bg-alabaster p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Our Mission
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                To deliver memorable, affordable, and seamlessly organized
                travel experiences that showcase the beauty of Africa while
                upholding hospitality, safety, and local community impact.
              </p>
            </div>
            <div className="rounded-2xl border border-border-light bg-alabaster p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Our Vision
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                To become East Africa&apos;s most trusted digital-first travel
                partner, expanding effortlessly from Kenya&apos;s iconic
                destinations to curated journeys worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-soft py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Our Core Values
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-savannah">
              What Guides Every Trip We Plan
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border-light bg-alabaster p-7"
                >
                  <Icon className="h-7 w-7 text-terracotta" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-savannah">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-warm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-savannah p-8 text-ivory sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Why Choose RoamAfrica
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold">
                Built Around Your Comfort and Curiosity
              </h2>
              <ul className="mt-6 space-y-3">
                {DIFFERENCES.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ivory-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-ivory-muted lg:text-right">
                Ready to plan a safari, beach getaway, or group excursion? Talk
                to our travel planners or explore our curated packages.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-savannah hover:bg-ivory"
                >
                  Explore Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-full border border-border-dark px-6 py-3 text-sm font-semibold text-ivory hover:bg-canopy"
                >
                  Plan a Custom Trip
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
