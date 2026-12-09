import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { PackageCategory, Region } from "@/types/database";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const REGION_LABELS: Record<Region, string> = {
  kenya: "Kenya",
  east_africa: "East Africa",
  africa: "Africa",
  international: "International",
};

export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  safari: "Safari Adventures",
  beach: "Beach Holidays",
  weekend_getaway: "Weekend Getaways",
  camping_hiking: "Camping & Hiking",
  group_trip: "Group Trips",
  honeymoon: "Honeymoon Packages",
  family: "Family Vacations",
  cultural: "Cultural & Historical",
  custom: "Customised & Private",
};

export function formatDuration(days: number, nights: number): string {
  if (nights <= 0) {
    return `${days} ${days === 1 ? "Day" : "Days"}`;
  }
  return `${days} Days / ${nights} ${nights === 1 ? "Night" : "Nights"}`;
}
