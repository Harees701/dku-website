import clips from "@/data/soundClips.json";

// Per-car exhaust sound clips (real DKU YouTube videos, matched by make + model
// from the master sheet). Keyed by "<make>|<model>" lowercased. Powers the
// "Listen to This Exhaust" buttons.
const map = clips as Record<string, string>;

export function soundClipFor(make: string, model: string): string | undefined {
  if (!make || !model) return undefined;
  return map[`${make.trim().toLowerCase()}|${model.trim().toLowerCase()}`];
}
