// ---------------------------------------------------------------------------
// Anti-conversion / replica / lookalike guardrail. This is a HARD gate: any hit
// means the asset can never be AUTO_APPROVED and must be re-classified as the
// genuine base model, never the flagship it imitates.
// ---------------------------------------------------------------------------

import type { Flag } from "../types";

// Whole-phrase and whole-word patterns. Word-boundaried so "representation" or
// "restyled" don't false-trigger "rep"/"style" — but "M3 style", "M4 look",
// "320i M3 conversion", "RS look", "quad conversion" all do.
const CONVERSION_PATTERNS: RegExp[] = [
  /\bconversions?\b/i,
  /\breplicas?\b/i,
  /\blook-?a-?likes?\b/i,
  /\breps?\b/i, // "rep" / "reps" as a standalone word
  /\b(m[0-9]|rs|amg|gti|gtd|type\s?r|r)\s?-?\s?look\b/i, // "M3 look", "RS look", "AMG look"
  /\b(m[0-9]|rs|amg|gti|r)\s?-?\s?style\b/i, // "M4 style", "AMG style"
  /\bstyle\s?(kit|bumper|diffuser|exhaust)\b/i,
  /\bquad\s?(tip\s?)?conversion\b/i,
  /\bdiffuser\s?upgrade\b/i,
  /\b(body-?kit|bodykit)\b/i,
  /\b(m-?sport|msport)\s?to\s?m[0-9]\b/i,
  /\bconverted\s?to\b/i,
  /\bmade\s?to\s?look\b/i,
];

export interface ConversionScan {
  isConversion: boolean;
  flags: Flag[];
}

export function scanForConversion(text: string): ConversionScan {
  const flags: Flag[] = [];
  const hay = text || "";
  for (const re of CONVERSION_PATTERNS) {
    const m = hay.match(re);
    if (m) {
      flags.push({
        code: "CONVERSION_KEYWORD",
        detail: "Caption/folder/hashtag indicates a conversion, replica or lookalike build.",
        evidence: m[0],
      });
    }
  }
  return { isConversion: flags.length > 0, flags };
}

// Flagship *petrol* models a diesel/hybrid clip must never be attached to, even
// if the rear looks identical. If text mentions BOTH a diesel/hybrid badge AND
// one of these, it's almost certainly a base car dressed up — flag it.
const PETROL_FLAGSHIP_TOKENS =
  /\b(m[2-8]|1m|rs[3-7]|rsq[38]|tt\s?rs|a45|a35|c63|e63|golf\s?r|golf\s?gti|polo\s?gti|civic\s?type\s?r|focus\s?rs|fiesta\s?st|i30\s?n|gr\s?yaris|yaris\s?gr)\b/i;

const DIESEL_HYBRID_BADGE =
  /\b(\d{2,3}d|tdi|hdi|cdti|cdi|dci|crdi|gtd|bluetec|d4d|dtec|\d{3}e|gte|phev|e-?hybrid|plug-?in)\b/i;

export function scanFuelMismatch(text: string): Flag[] {
  const hay = text || "";
  const diesel = hay.match(DIESEL_HYBRID_BADGE);
  const flagship = hay.match(PETROL_FLAGSHIP_TOKENS);
  if (diesel && flagship) {
    return [
      {
        code: "FUEL_MISMATCH",
        detail:
          "Text pairs a diesel/hybrid badge with a petrol-only flagship — treat as the base diesel/hybrid model, never the petrol flagship.",
        evidence: `${diesel[0]} + ${flagship[0]}`,
      },
    ];
  }
  return [];
}
