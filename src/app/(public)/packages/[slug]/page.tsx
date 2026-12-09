import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  XCircle,
} from "lucide-react";
import { PriceDisplay } from "@/components/public/PriceDisplay";
import { getPackageBySlug, getSiteSettings } from "@/lib/data";
import { CATEGORY_LABELS, formatDuration } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };

  return {
    title: pkg.seo_title || pkg.title,
    description: pkg.seo_description || pkg.summary,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pkg, settings] = await Promise.all([
    getPackageBySlug(slug),
    getSiteSettings(),
  ]);

  if (!pkg) {
    notFound();
  }

  const durationText = formatDuration(pkg.duration_days, pkg.duration_nights);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello RoamAfrica, I would like to enquire about the ${pkg.title} (${durationText}) package.`,
    settings.whatsapp_number
  );

  return (
    <div>
      <section className="relative flex min-h-[55vh] items-end bg-savannah">
        {pkg.cover_image_url && (
          <Image
            src={pkg.cover_image_url}
            alt={pkg.title}
            fill
            priority
            className="object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-savannah/95 via-savannah/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 text-ivory sm:px-6 lg:px-8">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Packages
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded-full bg-gold px-3 py-1 text-savannah">
              {CATEGORY_LABELS[pkg.category]}
            </span>
            <span className="inline-flex items-center gap-1 text-ivory/90">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              {durationText}
            </span>
            {pkg.destination && (
              <span className="inline-flex items-center gap-1 text-ivory/90">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {pkg.destination.name}, {pkg.destination.country}
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">
            {pkg.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-savannah">
                Experience Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-warm sm:text-base">
                {pkg.description || pkg.summary}
              </p>
            </div>

            {pkg.itinerary.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-semibold text-savannah">
                  Day-by-Day Itinerary
                </h2>
                <div className="mt-5 space-y-4">
                  {pkg.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="rounded-2xl border border-savannah/10 bg-alabaster p-6"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                        Day {day.day}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-savannah">
                        {day.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-warm">
                        {day.description}
                      </p>
                      {(day.meals || day.accommodation) && (
                        <div className="mt-4 flex flex-wrap gap-4 border-t border-savannah/10 pt-3 text-xs text-slate-warm">
                          {day.meals && <span>Meals: {day.meals}</span>}
                          {day.accommodation && (
                            <span>Stay: {day.accommodation}</span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-savannah/10 bg-alabaster p-6">
                <h3 className="font-display text-2xl font-semibold text-savannah">
                  Inclusions
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-savannah" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-savannah/10 bg-alabaster p-6">
                <h3 className="font-display text-2xl font-semibold text-savannah">
                  Exclusions
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside>
            <div className="sticky top-28 rounded-2xl border border-savannah/10 bg-alabaster p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                {pkg.price_note}
              </p>
              <p className="mt-1 text-3xl font-bold text-savannah">
                <PriceDisplay
                  priceKes={pkg.price_kes}
                  priceUsd={pkg.price_usd}
                  originalPriceKes={pkg.original_price_kes}
                  originalPriceUsd={pkg.original_price_usd}
                />
              </p>
              <p className="mt-2 text-xs text-slate-warm">
                Duration: {durationText}
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href={`/book?package=${pkg.slug}`}
                  className="block w-full rounded-full bg-savannah px-5 py-3.5 text-center text-sm font-semibold text-ivory transition-colors hover:bg-canopy"
                >
                  Book This Package
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] px-5 py-3 text-sm font-semibold text-[#1a9c4a] transition-colors hover:bg-[#25D366]/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-warm">
                Need different travel dates, a private vehicle, or flight
                add-ons? Let us know during booking and we will customize this
                itinerary for your group.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
