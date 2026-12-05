// ---------------------------------------------------------------------------
// Read side of the pipeline: the Next.js site imports the published manifest
// (only AUTO_APPROVED + human-approved media reach here) and queries it per car
// and per destination. Pure data, safe to import in server or client components.
// ---------------------------------------------------------------------------

import manifest from "@/data/verified-media.json";

export type Destination = "shop" | "custom_build" | "both";
export type MediaType = "video" | "image" | "audio";

export interface VerifiedMediaItem {
  id: string;
  source: "dropbox" | "youtube" | "instagram" | "tiktok" | "facebook";
  mediaType: MediaType;
  url: string;
  thumbnailUrl?: string;
  title?: string;
  make: string;
  model: string;
  chassis_variant: string | null;
  engine_size: string | null;
  fuel_type: "Petrol" | "Diesel" | "Hybrid" | "Electric" | null;
  system_type: string;
  destination: Destination;
  listen: boolean;
  carKey: string; // "make|model" lowercased
  shopHref: string;
}

const ITEMS = manifest as VerifiedMediaItem[];

const keyOf = (make: string, model: string) => `${make}|${model}`.toLowerCase();

function wants(item: VerifiedMediaItem, dest: Exclude<Destination, "both">): boolean {
  return item.destination === dest || item.destination === "both";
}

/** All verified media for a car, optionally scoped to a destination surface. */
export function mediaForCar(
  make: string,
  model: string,
  dest?: Exclude<Destination, "both">
): VerifiedMediaItem[] {
  const k = keyOf(make, model);
  return ITEMS.filter((m) => m.carKey === k && (!dest || wants(m, dest)));
}

/** Verified photos for a car (gallery). */
export function photosForCar(make: string, model: string, dest?: Exclude<Destination, "both">) {
  return mediaForCar(make, model, dest).filter((m) => m.mediaType === "image");
}

/** The single best "Listen" clip for a car (video with listen flag). */
export function listenClipForCar(
  make: string,
  model: string,
  dest?: Exclude<Destination, "both">
): VerifiedMediaItem | null {
  return (
    mediaForCar(make, model, dest).find((m) => m.listen && m.mediaType === "video") ?? null
  );
}

export function hasVerifiedMedia(make: string, model: string): boolean {
  return ITEMS.some((m) => m.carKey === keyOf(make, model));
}
