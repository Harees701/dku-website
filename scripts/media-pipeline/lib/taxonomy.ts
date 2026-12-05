// ---------------------------------------------------------------------------
// Taxonomy derivation: turn messy variant / caption text into structured
// engine_size, fuel_type, chassis_variant and system_type.
//
// fuel_type reuses the exact defensive logic from src/lib/systemGroups.ts so the
// pipeline and the live shop agree. Engine size is derived from (a) a curated
// flagship engine table and (b) a generic displacement extractor.
// ---------------------------------------------------------------------------

import type { FuelType, SystemType } from "../types";

// ---- fuel ----------------------------------------------------------------
// Kept in sync with src/lib/systemGroups.ts `fuelType()`, plus an Electric rule.
export function deriveFuel(text: string, make?: string): FuelType {
  const v = ` ${(text || "").toLowerCase().replace(/[^a-z0-9.\s-]/g, " ")} `;
  const mk = (make || "").toLowerCase();
  // Make-specific badges first. Volvo uses lead-D diesel badges (D2–D5) and T8
  // PHEV, which the generic rules below can't tell from a petrol "T5".
  if (mk === "volvo") {
    if (/\bt8\b/.test(v)) return "Hybrid";
    if (/\bd[2-5]\b/.test(v)) return "Diesel";
  }
  // Electric — kept deliberately narrow: an exhaust catalogue has no BEVs, and
  // broad tokens like "i4" (inline-4) / "e-tron" cause false positives.
  if (/\bbev\b|\bfully[\s-]?electric\b|\belectric\b/.test(v)) return "Electric";
  if (
    /diesel|tdi|hdi|cdti|\bcdi\b|dci|crdi|bluetec|bluehdi|bitdi|d4d|d-4d|dtec|i-dtec|duratorq|\d{2,3}\s?d\b|\d\.\d\s?d\b|\bgtd\b|cooper\s?s?d\b/.test(
      v
    )
  )
    return "Diesel";
  if (/hybrid|phev|plug-?in|e-hybrid|\bgte\b|\d{3}x?e\b/.test(v)) return "Hybrid";
  return "Petrol";
}

// ---- chassis -------------------------------------------------------------
// Common UK/EU chassis codes we care about. Longest-first so "G81" wins over "G8".
const CHASSIS_CODES = [
  // BMW
  "G87", "G80", "G81", "G82", "G83", "G20", "G21", "G22", "G42",
  "F80", "F82", "F83", "F87", "F30", "F31", "F32", "F20", "F21",
  "E46", "E90", "E91", "E92", "E93", "E36", "E30",
  // Audi
  "8V", "8Y", "8P", "8S", "B8", "B9", "C7", "C8", "4M", "4S",
  // Merc
  "W176", "W177", "W205", "W206", "C190", "R190",
  // Porsche
  "991", "992", "996", "997", "981", "982", "987", "986", "95B",
  // VW
  "MK7", "MK8", "MK6", "MK5",
];

export function deriveChassis(text: string): string | null {
  const up = ` ${(text || "").toUpperCase().replace(/[^A-Z0-9]/g, " ")} `;
  for (const code of [...CHASSIS_CODES].sort((a, b) => b.length - a.length)) {
    if (new RegExp(`\\b${code}\\b`).test(up)) return code;
  }
  return null;
}

// ---- engine size ---------------------------------------------------------
// Derivation is layered, highest-confidence first. Each layer records its
// `source` so the generated engine-fuel-map.json can be audited / hand-corrected:
//   flagship  — curated exact engine for enthusiast models (engine+fuel matters)
//   code      — an explicit engine-family code in the text (exact)
//   badge     — make badge table → *nominal* displacement (modern badges are
//               decoupled from literal capacity, so treat as nominal, editable)
//   litre     — a literal "3.0 / 2.0 TDI" displacement in the text
export type EngineSource = "flagship" | "code" | "badge" | "litre" | null;
export interface EngineDerivation {
  engine: string | null;
  source: EngineSource;
}

// Curated exact engines for the flagship/enthusiast models.
const FLAGSHIP_ENGINES: { match: RegExp; engine: string }[] = [
  { match: /\bm3\b|\bm4\b|\bm2\b(?!.*competition.*n55)/i, engine: "3.0L S58" }, // G8x
  { match: /\bm5\b|\bm8\b/i, engine: "4.4L S63" },
  { match: /\bm135i\b|\bm140i\b|\bm235i\b|\bm240i\b/i, engine: "3.0L B58" },
  { match: /\brs3\b|\btt\s?rs\b|\bttrs\b/i, engine: "2.5L EA855" },
  { match: /\brs4\b|\brs5\b/i, engine: "2.9L V6 TT" },
  { match: /\brs6\b|\brs7\b/i, engine: "4.0L V8 TT" },
  { match: /\ba45\b/i, engine: "2.0L M139" },
  { match: /\bc63\b|\be63\b/i, engine: "4.0L V8 BiTurbo" },
  { match: /golf\s?r\b|\bs3\b|\bcupra\b/i, engine: "2.0L EA888" },
  { match: /golf\s?gti|\bgti\b/i, engine: "2.0L EA888" },
  { match: /civic\s?type\s?r/i, engine: "2.0L K20C1" },
  { match: /focus\s?rs/i, engine: "2.3L EcoBoost" },
  { match: /\bi30\s?n\b/i, engine: "2.0L Theta" },
  { match: /\b(gr\s?yaris|yaris\s?gr)\b/i, engine: "1.6L G16E" },
];

// Explicit engine-family codes → exact engine (searched across make/model/variant).
const ENGINE_CODES: { re: RegExp; engine: string }[] = [
  { re: /\bS58\b/i, engine: "3.0L S58" }, { re: /\bS55\b/i, engine: "3.0L S55" },
  { re: /\bS63\b/i, engine: "4.4L S63" }, { re: /\bS65\b/i, engine: "4.0L S65" },
  { re: /\bS85\b/i, engine: "5.0L S85" }, { re: /\bB58\b/i, engine: "3.0L B58" },
  { re: /\bB48\b/i, engine: "2.0L B48" }, { re: /\bB46\b/i, engine: "2.0L B46" },
  { re: /\bB38\b/i, engine: "1.5L B38" }, { re: /\bN55\b/i, engine: "3.0L N55" },
  { re: /\bN54\b/i, engine: "3.0L N54" }, { re: /\bN20\b/i, engine: "2.0L N20" },
  { re: /\bN26\b/i, engine: "2.0L N26" }, { re: /\bN47\b/i, engine: "2.0L N47d" },
  { re: /\bN57\b/i, engine: "3.0L N57d" }, { re: /\bM57\b/i, engine: "3.0L M57d" },
  { re: /\bEA888\b/i, engine: "2.0L EA888" }, { re: /\bEA855\b/i, engine: "2.5L EA855" },
  { re: /\bEA113\b/i, engine: "2.0L EA113" }, { re: /\bEA827\b/i, engine: "1.8L EA827" },
  { re: /\bM139\b/i, engine: "2.0L M139" }, { re: /\bM133\b/i, engine: "2.0L M133" },
  { re: /\bM177\b|\bM178\b/i, engine: "4.0L V8 BiTurbo" }, { re: /\bM157\b/i, engine: "5.5L V8" },
  { re: /\bK20C1?\b/i, engine: "2.0L K20C" }, { re: /\bVR6\b/i, engine: "3.2L VR6" },
  { re: /\bN63\b/i, engine: "4.4L N63" },
];

// BMW: last two digits of the badge → nominal displacement. Handles 320i, 118d,
// M340i, 530d, etc. Chassis codes (E87/F20) don't match (no boundary before digits).
const BMW_BADGE: Record<string, string> = {
  "14": "1.5L", "16": "1.6L", "18": "2.0L", "20": "2.0L", "23": "2.0L", "25": "2.0L",
  "28": "2.0L", "30": "3.0L", "35": "3.0L", "40": "3.0L", "45": "3.0L", "48": "4.4L", "50": "4.4L",
};
// Mercedes: badge number → nominal displacement (modern Mercs are decoupled; nominal).
const MERC_BADGE: Record<string, string> = {
  "160": "1.6L", "170": "1.7L", "180": "1.6L", "200": "2.0L", "220": "2.0L", "250": "2.0L",
  "300": "2.0L", "320": "3.0L", "350": "3.0L", "400": "3.0L", "430": "4.3L", "450": "3.0L",
  "500": "4.7L", "550": "4.7L", "35": "2.0L", "43": "3.0L V6 TT", "45": "2.0L", "53": "3.0L",
  "55": "5.4L", "63": "4.0L V8", "65": "6.0L V12",
};
// Audi power-tier badges (35/40/45/50/55 TFSI/TDI) → nominal displacement.
const AUDI_TIER: Record<string, string> = {
  "30": "1.6L", "35": "1.5L", "40": "2.0L", "45": "2.0L", "50": "3.0L", "55": "3.0L", "60": "4.0L",
};
// Misc badge/engine tokens shared across makes.
const TOKEN_ENGINES: { re: RegExp; engine: string }[] = [
  { re: /\bgtd\b/i, engine: "2.0L TDI" }, { re: /\bgte\b/i, engine: "1.4L TSI PHEV" },
  { re: /\br32\b/i, engine: "3.2L VR6" }, { re: /\bt6\b/i, engine: "3.0L T6" },
  { re: /\bt5\b/i, engine: "2.0L T5" }, { re: /\bt8\b/i, engine: "2.0L T8 PHEV" },
  { re: /\bd5\b/i, engine: "2.4L D5" }, { re: /\bd4\b/i, engine: "2.0L D4" },
  { re: /\bd3\b/i, engine: "2.0L D3" },
];

function litre(text: string): string | null {
  const m = (text || "").match(/\b([0-9])\.([0-9])\s?(?:l|litre|liter|tfsi|tsi|tdi|t|v6|v8|v12)?\b/i);
  return m ? `${m[1]}.${m[2]}L` : null;
}

function bmwBadge(text: string): string | null {
  // leading start/space/'('/'/'/'M' (M340i); 3-digit badge, then a letter
  // (i/d/Ci/iL…) or boundary — but never another digit (so years don't match).
  // Chassis codes (E46/F20) don't match: the digits are preceded by a letter.
  const m = text.match(/(?:^|[\s(/]|m)[1-8]([0-9]{2})(?=[a-z]|\b)/i);
  return m ? BMW_BADGE[m[1]] ?? null : null;
}
function mercBadge(text: string): string | null {
  const amg = text.match(/\b(?:amg\s?)?(35|43|45|53|55|63|65)\b/i);
  if (amg && MERC_BADGE[amg[1]]) return MERC_BADGE[amg[1]];
  const m = text.match(/\b[a-z]{1,3}\s?(160|170|180|200|220|250|300|320|350|400|430|450|500|550)\s?(?:d|e|cdi)?\b/i);
  return m ? MERC_BADGE[m[1]] ?? null : null;
}
function audiTier(text: string): string | null {
  const m = text.match(/\b(30|35|40|45|50|55|60)\s?(?:tfsi|tdi)\b/i);
  return m ? AUDI_TIER[m[1]] ?? null : null;
}

export function deriveEngineDetailed(make: string, model: string, variant: string): EngineDerivation {
  const hay = `${make} ${model} ${variant}`;
  for (const { match, engine } of FLAGSHIP_ENGINES) if (match.test(hay)) return { engine, source: "flagship" };
  for (const { re, engine } of ENGINE_CODES) if (re.test(hay)) return { engine, source: "code" };

  const mk = (make || "").toLowerCase();
  let badge: string | null = null;
  if (mk === "bmw") badge = bmwBadge(`${model} ${variant}`);
  else if (mk === "mercedes") badge = mercBadge(`${model} ${variant}`);
  else if (mk === "audi") badge = audiTier(`${model} ${variant}`);
  if (!badge) for (const { re, engine } of TOKEN_ENGINES) if (re.test(hay)) { badge = engine; break; }
  if (badge) return { engine: badge, source: "badge" };

  const lit = litre(variant) ?? litre(model);
  if (lit) return { engine: lit, source: "litre" };
  return { engine: null, source: null };
}

export function deriveEngine(make: string, model: string, variant: string): string | null {
  return deriveEngineDetailed(make, model, variant).engine;
}

export function isFlagship(model: string, flagshipSet: Set<string>): boolean {
  const m = (model || "").toLowerCase().trim();
  if (flagshipSet.has(m)) return true;
  // also match when the flagship token sits inside a longer model/variant string
  for (const f of flagshipSet) if (m.includes(f)) return true;
  return false;
}

// ---- system type ---------------------------------------------------------
export function deriveSystemType(text: string, isCustom = false): SystemType {
  const p = (text || "").toLowerCase();
  if (isCustom || /custom|bespoke|one.?off|hand.?(made|built|fabricated)/.test(p)) return "Custom Build";
  if (/valve\s?control|valved/.test(p)) return "Valved";
  if (/turbo.?back/.test(p)) return "Turbo-Back";
  if (/opf.?back|gpf.?back|opf\s?delete|gpf\s?delete/.test(p)) return "OPF-Back";
  if (/downpipe.?back|front\s?pipe.?back/.test(p)) return "Downpipe-Back";
  if (/sports?\s?cat/.test(p)) return "Sports Cat";
  if (/\bdecat\b|motorsport\s?downpipe/.test(p)) return "Motorsport Downpipe";
  if (/non.?res|resonator\s?bypass|centre\s?res/.test(p)) return "Non-Resonated";
  if (/cat.?back|cat\s?back|full\s?system|back\s?box|axle.?back/.test(p)) return "Cat-Back";
  return "Unknown";
}
