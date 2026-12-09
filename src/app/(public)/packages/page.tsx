import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { PriceDisplay } from "@/components/public/PriceDisplay";
import { getPackages } from "@/lib/data";
import { CATEGORY_LABELS, formatDuration } from "@/lib/utils";
import type { PackageCategory } from "@/types/database";

export const metadata: Metadata = {
  title: "Tour Packages",
  description:
    "Browse safari adventures, beach holidays, weekend getaways, camping and hiking, group trips, honeymoon packages, family vacations, and customized private tours.",
};

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [
  PackageCategory,
  string,
][];

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; offer?: string }>;
}) {
  const { category, offer } = await searchParams;
  const offerOnly = offer === "true";
  const packages = await getPackages({ category, offerOnly });

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Curated Travel Packages
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Find Your Next Journey
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Explore safari adventures, beach escapes, weekend getaways, group
            trips, honeymoons, and tailor-made private itineraries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/packages"
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              !category && !offerOnly
                ? "bg-savannah text-ivory"
                : "border border-border-light bg-alabaster text-savannah hover:bg-sand"
            }`}
          >
            All Packages
          </Link>
          <Link
            href="/packages?offer=true"
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              offerOnly
                ? "bg-terracotta text-white"
                : "border border-terracotta bg-alabaster text-terracotta hover:bg-terracotta-soft"
            }`}
          >
            Special Offers
          </Link>
          {CATEGORIES.map(([key, label]) => (
            <Link
              key={key}
              href={`/packages?category=${key}`}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                category === key
                  ? "bg-savannah text-ivory"
                  : "border border-border-light bg-alabaster text-savannah hover:bg-sand"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {packages.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border-light bg-alabaster p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-savannah">
              No packages found in this category yet
            </h2>
            <p className="mt-2 text-sm text-slate-warm">
              We can craft a customized itinerary tailored to your preferred
              dates, destination, and budget.
            </p>
            <Link
              href="/book"
              className="mt-5 inline-block rounded-full bg-savannah px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-canopy"
            >
              Request a Custom Package
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-light bg-alabaster shadow-sm transition-shadow hover:shadow-md"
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
                    <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-savannah">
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
                  <h2 className="mt-3 font-display text-2xl font-semibold text-savannah">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="hover:text-terracotta"
                    >
                      {pkg.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-warm">
                    {pkg.summary}
                  </p>
                  <div className="mt-auto flex items-end justify-between border-t border-border-light pt-5">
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
                      className="rounded-full bg-savannah px-4 py-2 text-xs font-semibold text-ivory hover:bg-canopy"
                    >
                      View Itinerary
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
