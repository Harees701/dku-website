// ---------------------------------------------------------------------------
// Text matcher: resolve an asset's text (title + folder + filename + hashtags)
// to the single best catalogue car, with a 0–100 confidence and flags.
//
// Scoring is deliberately conservative — make+model+chassis all agreeing is what
// earns a high score; a bare make match does not.
// ---------------------------------------------------------------------------

import type { CatalogueMatch, Flag } from "../types";
import type { CatalogueEntry, CatalogueIndex } from "./catalogueIndex";
import { toMatch } from "./catalogueIndex";
import { deriveChassis, deriveFuel } from "./taxonomy";

export interface MatchResult {
  entry: CatalogueEntry | null;
  match: CatalogueMatch | null;
  /** Text-only confidence before Vision adjusts it. */
  textConfidence: number;
  flags: Flag[];
}

const norm = (s: string) => (s || "").toLowerCase();

/** Concatenate the signals we trust, folder/filename weighted implicitly by
 *  being repeated (we control those, unlike free-text captions). */
export function assetText(parts: {
  title?: string;
  description?: string;
  folderPath?: string;
  fileName?: string;
  hashtags?: string[];
}): string {
  return [
    parts.folderPath,
    parts.folderPath, // doubled: folder is a high-trust signal
    parts.fileName,
    parts.title,
    parts.description,
    (parts.hashtags ?? []).join(" "),
  ]
    .filter(Boolean)
    .join("  ")
    .trim();
}

export function matchVehicle(text: string, index: CatalogueIndex): MatchResult {
  const hay = ` ${norm(text).replace(/[^a-z0-9.\s-]/g, " ")} `;
  const flags: Flag[] = [];

  // 1) Make must appear.
  let make: string | null = null;
  for (const m of index.makes) {
    if (new RegExp(`\\b${m.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`).test(hay)) {
      if (!make || m.length > make.length) make = m;
    }
  }
  if (!make) {
    return {
      entry: null,
      match: null,
      textConfidence: 0,
      flags: [{ code: "NO_CATALOGUE_MATCH", detail: "No known make found in text." }],
    };
  }

  // 2) Candidate models for that make, longest-match first.
  const models = [...(index.modelsByMake.get(make) ?? [])].sort((a, b) => b.length - a.length);
  let model: string | null = null;
  for (const mdl of models) {
    if (new RegExp(`\\b${mdl.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`).test(hay)) {
      model = mdl;
      break;
    }
  }

  const chassis = deriveChassis(text);

  // 3) Score candidate catalogue entries.
  const candidates = index.entries.filter((e) => norm(e.make) === make);
  let best: CatalogueEntry | null = null;
  let bestScore = -1;

  for (const e of candidates) {
    let score = 40; // make matched
    if (model && norm(e.model) === model) score += 30;
    else if (model && norm(e.model).includes(model)) score += 18;

    if (chassis && norm(e.chassis) === norm(chassis)) score += 25;
    else if (chassis && e.chassis && norm(text).includes(norm(e.chassis))) score += 15;

    // variant token overlap (e.g. "competition", "340i", "gt4")
    const vTokens = norm(e.variant).split(/\s+/).filter((t) => t.length > 2);
    const overlap = vTokens.filter((t) => hay.includes(` ${t}`)).length;
    score += Math.min(overlap * 4, 12);

    // fuel agreement between text and this entry
    const textFuel = deriveFuel(text);
    if (textFuel === e.fuel_type) score += 8;
    else score -= 20; // disagreement is a strong negative

    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }

  const textConfidence = Math.max(0, Math.min(100, bestScore));

  if (!model) {
    flags.push({
      code: "AMBIGUOUS_MODEL",
      detail: `Make "${make}" found but no specific model matched in the catalogue.`,
    });
  }
  if (best) {
    const textFuel = deriveFuel(text);
    if (textFuel !== best.fuel_type) {
      flags.push({
        code: "FUEL_MISMATCH",
        detail: `Text reads as ${textFuel} but the matched car is ${best.fuel_type}.`,
        evidence: `${textFuel} vs ${best.fuel_type}`,
      });
    }
  }

  return {
    entry: best,
    match: best ? toMatch(best) : null,
    textConfidence,
    flags,
  };
}
