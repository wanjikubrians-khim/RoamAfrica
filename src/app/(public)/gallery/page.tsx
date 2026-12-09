import type { Metadata } from "next";
import { GalleryGrid } from "@/components/public/GalleryGrid";
import { getGalleryItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photography and videos from RoamAfrica safaris, coastal holidays, hiking adventures, and group trips.",
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Moments Across Africa
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Photo &amp; Video Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            A visual showcase of our destinations, wildlife encounters, beach
            escapes, and unforgettable group journeys.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GalleryGrid items={items} />
      </section>
    </div>
  );
}
