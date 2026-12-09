import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { PriceDisplay } from "@/components/public/PriceDisplay";
import {
  getFeaturedDestinations,
  getFeaturedPackages,
  getFeaturedTestimonials,
  getSiteSettings,
} from "@/lib/data";
import { CATEGORY_LABELS, formatDuration } from "@/lib/utils";

export default async function HomePage() {
  const [settings, destinations, packages, testimonials] = await Promise.all([
    getSiteSettings(),
    getFeaturedDestinations(),
    getFeaturedPackages(),
    getFeaturedTestimonials(),
  ]);

  const specialOffers = packages.filter((pkg) => pkg.is_special_offer);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-savannah">
        {settings.hero_config.media_url && (
          <Image
            src={settings.hero_config.media_url}
            alt="African safari landscape"
            fill
            priority
            className="object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-savannah/90 via-savannah/40 to-savannah/30" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Kenya, East Africa &amp; Beyond
            </p>
            <h1 className="font-display text-5xl font-semibold leading-tight text-ivory sm:text-6xl lg:text-7xl">
              {settings.hero_config.headline}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              {settings.hero_config.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta/90"
              >
                Explore Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-savannah"
              >
                Plan a Custom Trip
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Destinations
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-savannah">
              Iconic Places to Explore
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-savannah hover:text-terracotta"
          >
            View all destinations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-savannah shadow-sm"
            >
              <div className="relative aspect-[3/4] w-full">
                {dest.cover_image_url && (
                  <Image
                    src={dest.cover_image_url}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-savannah/90 via-savannah/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                  <div className="flex items-center gap-1 text-xs font-medium text-gold">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{dest.country}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold">
                    {dest.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-ivory/80">
                    {dest.short_description}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-gold">
                    From{" "}
                    <PriceDisplay
                      priceKes={dest.estimated_cost_kes}
                      priceUsd={dest.estimated_cost_usd}
                    />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="bg-sand/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
                Curated Experiences
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-savannah">
                Popular Travel Packages
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-savannah hover:text-terracotta"
            >
              Browse all packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-savannah/10 bg-alabaster shadow-sm transition-shadow hover:shadow-md"
              >
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-sand"
                >
                  {pkg.cover_image_url && (
                    <Image
                      src={pkg.cover_image_url}
                      alt={pkg.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-savannah">
                      {CATEGORY_LABELS[pkg.category]}
                    </span>
                    {pkg.is_special_offer && (
                      <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">
                        Special Offer
                      </span>
                    )}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-warm">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-terracotta" />
                      {formatDuration(pkg.duration_days, pkg.duration_nights)}
                    </span>
                    {pkg.destination && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-terracotta" />
                        {pkg.destination.name}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-savannah">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="hover:text-terracotta"
                    >
                      {pkg.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-warm">
                    {pkg.summary}
                  </p>

                  <div className="mt-auto flex items-end justify-between border-t border-savannah/10 pt-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-warm">
                        {pkg.price_note}
                      </p>
                      <p className="text-lg font-bold text-savannah">
                        <PriceDisplay
                          priceKes={pkg.price_kes}
                          priceUsd={pkg.price_usd}
                          originalPriceKes={pkg.original_price_kes}
                          originalPriceUsd={pkg.original_price_usd}
                        />
                      </p>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="rounded-full bg-savannah px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-canopy"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      {specialOffers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-savannah px-8 py-12 text-ivory sm:px-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  Limited-Time Deals &amp; Upcoming Trips
                </p>
                <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                  Seasonal Offers Ready for Booking
                </h2>
                <p className="text-sm text-ivory/80">
                  Take advantage of curated group departures, honeymoon savings,
                  and early-bird safari rates tailored for both residents and
                  international guests.
                </p>
              </div>
              <Link
                href="/packages?offer=true"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-savannah transition-colors hover:bg-ivory"
              >
                View Special Offers
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Travel With Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
            The RoamAfrica Difference
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-savannah">
            Thoughtfully Organized From Start to Finish
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-savannah/10 bg-alabaster p-7">
            <Compass className="h-7 w-7 text-terracotta" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-savannah">
              Local Expertise
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-warm">
              Deep roots across Kenya and East Africa allow us to craft authentic
              itineraries with trusted lodges, guides, and seamless transfers.
            </p>
          </div>
          <div className="rounded-2xl border border-savannah/10 bg-alabaster p-7">
            <ShieldCheck className="h-7 w-7 text-terracotta" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-savannah">
              Transparent &amp; Reliable
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-warm">
              Clear pricing in KES and USD with upfront inclusions, prompt
              WhatsApp support, and dedicated trip coordination.
            </p>
          </div>
          <div className="rounded-2xl border border-savannah/10 bg-alabaster p-7">
            <Sparkles className="h-7 w-7 text-terracotta" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-savannah">
              Tailor-Made Journeys
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-warm">
              From weekend group getaways to private luxury honeymoons, flights,
              and hotels, every detail adapts to your schedule and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sand/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
                Traveler Stories
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-savannah">
                What Our Guests Say
              </h2>
            </div>
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-savannah hover:text-terracotta"
            >
              Read all reviews
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((review) => (
              <div
                key={review.id}
                className="flex flex-col rounded-2xl border border-savannah/10 bg-alabaster p-7"
              >
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/85">
                  &ldquo;{review.review_text}&rdquo;
                </p>
                <div className="mt-6 border-t border-savannah/10 pt-4">
                  <p className="text-sm font-semibold text-savannah">
                    {review.client_name}
                  </p>
                  <p className="text-xs text-slate-warm">
                    {[review.client_location, review.trip_title]
                      .filter(Boolean)
                      .join(" | ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
