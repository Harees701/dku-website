import media from "@/data/mediaClips.json";

// Per-car media links (real DKU posts, matched by make + model from the master
// sheet). yt = YouTube (exhaust sound), ig = Instagram, tt = TikTok. Keyed by
// "<make>|<model>" lowercased.
export type CarMedia = { yt?: string; ig?: string; tt?: string };
const map = media as Record<string, CarMedia>;

export function mediaFor(make: string, model: string): CarMedia | undefined {
  if (!make || !model) return undefined;
  return map[`${make.trim().toLowerCase()}|${model.trim().toLowerCase()}`];
}

/** Back-compat: the YouTube clip (exhaust sound) for a car. */
export function soundClipFor(make: string, model: string): string | undefined {
  return mediaFor(make, model)?.yt;
}
