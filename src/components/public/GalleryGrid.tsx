"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { GalleryItem } from "@/types/database";

const CATEGORY_FILTERS = [
  { id: "all", label: "All Media" },
  { id: "safari", label: "Safari" },
  { id: "beach", label: "Beach" },
  { id: "hiking", label: "Hiking" },
  { id: "group_trips", label: "Group Trips" },
  { id: "culture", label: "Culture" },
  { id: "accommodation", label: "Stays" },
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === tab.id
                ? "bg-savannah text-ivory"
                : "border border-savannah/15 bg-alabaster text-savannah hover:bg-sand"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-savannah text-left shadow-sm"
          >
            {item.media_type === "image" ? (
              <Image
                src={item.media_url}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <>
                {item.thumbnail_url && (
                  <Image
                    src={item.thumbnail_url}
                    alt={item.title}
                    fill
                    className="object-cover opacity-85"
                  />
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-savannah shadow-md">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
              </>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-savannah/90 via-savannah/30 to-transparent p-4 text-ivory">
              <p className="font-display text-xl font-semibold">{item.title}</p>
              {item.caption && (
                <p className="mt-0.5 line-clamp-1 text-xs text-ivory/80">
                  {item.caption}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-savannah text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              {selected.media_type === "image" ? (
                <Image
                  src={selected.media_url}
                  alt={selected.title}
                  fill
                  className="object-contain"
                />
              ) : (
                <video
                  src={selected.media_url}
                  controls
                  autoPlay
                  className="h-full w-full"
                />
              )}
            </div>

            <div className="p-5">
              <h3 className="font-display text-2xl font-semibold">
                {selected.title}
              </h3>
              {selected.caption && (
                <p className="mt-1 text-sm text-ivory/80">{selected.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
