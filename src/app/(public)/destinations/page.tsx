import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { PriceDisplay } from "@/components/public/PriceDisplay";
import { getDestinations } from "@/lib/data";
import { REGION_LABELS } from "@/lib/utils";
import type { Region } from "@/types/database";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Kenya, East Africa, and international travel destinations including Maasai Mara, Amboseli, Diani Beach, Watamu, Zanzibar, Tanzania, Uganda, and Rwanda.",
};

const REGIONS: { value?: Region; label: string }[] = [
  { label: "All Destinations" },
  { value: "kenya", label: REGION_LABELS.kenya },
  { value: "east_africa", label: REGION_LABELS.east_africa },
  { value: "africa", label: REGION_LABELS.africa },
  { value: "international", label: REGION_LABELS.international },
];

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const { region } = await searchParams;
  const destinations = await getDestinations(region);

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Where We Go
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Destinations Across Kenya, Africa &amp; Beyond
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            From iconic Big Five reserves and Indian Ocean coastlines to alpine
            peaks and cross-border East African adventures.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((item) => {
            const active = (!region && !item.value) || region === item.value;
            return (
              <Link
                key={item.label}
                href={
                  item.value
                    ? `/destinations?region=${item.value}`
                    : "/destinations"
                }
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-savannah text-ivory"
                    : "border border-border-light bg-alabaster text-savannah hover:bg-sand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group overflow-hidden rounded-2xl border border-border-light bg-alabaster shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                {dest.cover_image_url && (
                  <Image
                    src={dest.cover_image_url}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-savannah">
                  {REGION_LABELS[dest.region]}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-xs font-medium text-terracotta">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{dest.country}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-savannah group-hover:text-terracotta">
                  {dest.name}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-slate-warm">
                  {dest.short_description}
                </p>

                {dest.activities.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dest.activities.slice(0, 3).map((act) => (
                      <span
                        key={act}
                        className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium text-savannah"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-border-light pt-4 text-sm">
                  <span className="text-xs text-slate-warm">Est. from</span>
                  <span className="font-bold text-savannah">
                    <PriceDisplay
                      priceKes={dest.estimated_cost_kes}
                      priceUsd={dest.estimated_cost_usd}
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
