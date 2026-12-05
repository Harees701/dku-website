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
export function deriveFuel(text: string): FuelType {
  const v = ` ${(text || "").toLowerCase().replace(/[^a-z0-9.\s-]/g, " ")} `;
  // Electric first (BEV badges), then diesel, then hybrid, else petrol.
  if (/\bev\b|\belectric\b|\be-tron\b(?!.*quattro)|\btaycan\b|\bi4\b|\bix\b|\beqs\b|\beqe\b/.test(v))
    return "Electric";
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
// Curated engine table for the flagship/enthusiast models whose engine+fuel
// isolation actually matters. Keyed by a token found in make/model/variant.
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

/** "3.0", "2.0 TFSI", "1.6 TDI" → "3.0L". Returns null if no displacement. */
function displacement(text: string): string | null {
  const m = (text || "").match(/\b([0-9])\.([0-9])\s?(?:l|litre|liter|tfsi|tsi|tdi|t|v6|v8)?/i);
  return m ? `${m[1]}.${m[2]}L` : null;
}

export function deriveEngine(make: string, model: string, variant: string): string | null {
  const hay = `${make} ${model} ${variant}`;
  for (const { match, engine } of FLAGSHIP_ENGINES) {
    if (match.test(hay)) return engine;
  }
  return displacement(variant) ?? displacement(model);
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
