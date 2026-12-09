import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, MapPin } from "lucide-react";
import { PriceDisplay } from "@/components/public/PriceDisplay";
import { getDestinationBySlug, getPackages } from "@/lib/data";
import { CATEGORY_LABELS, formatDuration } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) return { title: "Destination Not Found" };

  return {
    title: destination.seo_title || destination.name,
    description: destination.seo_description || destination.short_description,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const relatedPackages = await getPackages({ destinationId: destination.id });

  return (
    <div>
      <section className="relative flex min-h-[55vh] items-end bg-savannah">
        {destination.cover_image_url && (
          <Image
            src={destination.cover_image_url}
            alt={destination.name}
            fill
            priority
            className="object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-savannah/95 via-savannah/35 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 text-ivory sm:px-6 lg:px-8">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Destinations
          </Link>
          <div className="mt-4 flex items-center gap-1.5 text-sm text-gold">
            <MapPin className="h-4 w-4" />
            <span>{destination.country}</span>
          </div>
          <h1 className="mt-1 font-display text-5xl font-semibold sm:text-6xl">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ivory/85">
            {destination.short_description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-savannah">
                Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-warm sm:text-base">
                {destination.description}
              </p>
            </div>

            {destination.activities.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-semibold text-savannah">
                  Top Activities &amp; Experiences
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {destination.activities.map((activity) => (
                    <div
                      key={activity}
                      className="flex items-center gap-2.5 rounded-xl border border-savannah/10 bg-alabaster px-4 py-3 text-sm text-ink"
                    >
                      <Check className="h-4 w-4 shrink-0 text-terracotta" />
                      <span>{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-savannah/10 bg-alabaster p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Trip Snapshot
              </p>
              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <p className="text-xs text-slate-warm">Estimated Cost</p>
                  <p className="mt-0.5 text-2xl font-bold text-savannah">
                    <PriceDisplay
                      priceKes={destination.estimated_cost_kes}
                      priceUsd={destination.estimated_cost_usd}
                    />
                  </p>
                </div>
                {destination.best_time_to_visit && (
                  <div className="border-t border-savannah/10 pt-4">
                    <p className="text-xs text-slate-warm">Best Time to Visit</p>
                    <p className="mt-1 font-medium text-ink">
                      {destination.best_time_to_visit}
                    </p>
                  </div>
                )}
              </div>

              <Link
                href={`/book?destination=${destination.slug}`}
                className="mt-6 block w-full rounded-full bg-savannah px-5 py-3 text-center text-sm font-semibold text-ivory transition-colors hover:bg-canopy"
              >
                Enquire About {destination.name}
              </Link>
            </div>
          </aside>
        </div>

        {relatedPackages.length > 0 && (
          <div className="mt-20 border-t border-savannah/10 pt-14">
            <h2 className="font-display text-3xl font-semibold text-savannah">
              Available Packages in {destination.name}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg) => (
                <Link
                  key={pkg.id}
                  href={`/packages/${pkg.slug}`}
                  className="group overflow-hidden rounded-2xl border border-savannah/10 bg-alabaster shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    {pkg.cover_image_url && (
                      <Image
                        src={pkg.cover_image_url}
                        alt={pkg.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-savannah">
                      {CATEGORY_LABELS[pkg.category]}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="inline-flex items-center gap-1 text-xs text-slate-warm">
                      <Calendar className="h-3.5 w-3.5 text-terracotta" />
                      {formatDuration(pkg.duration_days, pkg.duration_nights)}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-savannah group-hover:text-terracotta">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-base font-bold text-savannah">
                      <PriceDisplay
                        priceKes={pkg.price_kes}
                        priceUsd={pkg.price_usd}
                      />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
