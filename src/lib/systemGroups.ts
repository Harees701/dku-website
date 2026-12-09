// Shared logic for collapsing catalogue rows into ~5-6 "system" cards per car.
// Used by both the shop grid and the custom-build finder so they group the same
// way (but render differently).

import type { SystemVariant } from "@/components/SystemCard";

// catalogue row: [make, model, variant, years, product, price, bodyType,
// modelCode, material, fitting?, tipTier?, engine?]
// (bodyType/modelCode/material are now empty — the current source sheet doesn't
// carry them; engine was added at index 11.)
export type CatRow = [string, string, string, string, string, number, string, string, string, number?, string?, string?];

export type SystemGroup = {
  key: string;
  family: string;
  make: string;
  model: string;
  variant: string;
  years: string;
  product: string;
  engine: string;
  variants: SystemVariant[];
  hasTips: boolean;
  hasValveOption: boolean;
  minPrice: number;
};

// Family labels follow the Google-compliance terminology guide — no "delete" /
// "decat" strings in customer-facing names (they trip Merchant Center / Ads bots).
export function familyOf(product: string): string {
  const p = product.toLowerCase();
  if (/z pipe/.test(p)) return "Z-Pipe";
  if (/opf delete/.test(p)) return "OPF / GPF Bore Pipe";
  if (/back box delete|dual back box/.test(p)) return "Straight-Through Rear Section";
  if (/centre res|resonator bypass/.test(p)) return "Non-Resonated Centre Pipe";
  if (/sports cat/.test(p)) return "High-Flow Sports Cat";
  if (/\bdecat\b/.test(p)) return "Motorsport Downpipe";
  if (/downpipe-back|front pipe-back/.test(p)) return "Downpipe-Back System";
  return "Cat-Back System"; // cat-backs, full systems, non-res, axle/rear, filter-back …
}

// Derive fuel type from the variant/engine designation. Real variant strings are
// messy, so this is deliberately defensive:
//   • Diesel is checked FIRST so diesel badges that contain an "e" (e-HDi,
//     e-tron-lookalikes) aren't mistaken for hybrids by the "…e" rule.
//   • Diesel markers cover badges that aren't word-isolated (BiTDI, BlueHDi,
//     i-DTEC), Mercedes CDI, Honda i-DTEC, Mini Cooper D/SD, GTD, and a 2-3
//     digit engine code ending in d (320d, 520d, M40d).
//   • Hybrid needs a real badge (330e, A250e, GTE, PHEV, E-Hybrid, plug-in) —
//     a bare "<displacement> e" like "1.6 e-HDi" must NOT count.
export function fuelType(variant: string): "Petrol" | "Diesel" | "Hybrid" {
  const v = ` ${(variant || "").toLowerCase().replace(/[^a-z0-9.\s-]/g, " ")} `;
  if (
    /diesel|tdi|hdi|cdti|\bcdi\b|dci|crdi|bluetec|d4d|d-4d|dtec|duratorq|\d{2,3}\s?d\b|\d\.\d\s?d\b|\bgtd\b|cooper\s?s?d\b/.test(v)
  )
    return "Diesel";
  if (/hybrid|phev|plug-?in|e-hybrid|e-tron|\bgte\b|\d{3}x?e\b/.test(v)) return "Hybrid";
  return "Petrol";
}

// Only cat-back / full systems ship with finished tips.
export const TIP_FAMILIES = new Set(["Cat-Back System"]);

// Families that remove a catalyst / particulate filter → track/off-road only,
// so they must carry the mandatory motorsport disclaimer.
export const OFF_ROAD_FAMILIES = new Set(["Motorsport Downpipe", "OPF / GPF Bore Pipe"]);
export const isOffRoadFamily = (family: string) => OFF_ROAD_FAMILIES.has(family);

/** Group catalogue rows into one entry per car + system family. */
export function groupRows(rows: CatRow[]): SystemGroup[] {
  const map = new Map<string, SystemGroup>();
  for (const r of rows) {
    const family = familyOf(r[4]);
    const key = [r[0], r[1], r[2], r[3], family].join("|");
    let g = map.get(key);
    if (!g) {
      g = {
        key, family, make: r[0], model: r[1], variant: r[2], years: r[3],
        product: r[4], engine: (r[11] as string) || "", variants: [],
        hasTips: TIP_FAMILIES.has(family), hasValveOption: false, minPrice: Infinity,
      };
      map.set(key, g);
    }
    const valve: "fixed" | "valve" = /valve control/i.test(r[4]) ? "valve" : "fixed";
    if (valve === "valve") g.hasValveOption = true;
    g.variants.push({
      material: r[8] || "Stainless Steel",
      valve,
      price: r[5] || 0,
      fitting: (r[9] as number) || 144,
      tipTier: (r[10] as "std" | "premium") || "std",
    });
    if (r[5] && r[5] < g.minPrice) g.minPrice = r[5];
  }
  return [...map.values()].sort(
    (a, b) =>
      a.make.localeCompare(b.make) || a.model.localeCompare(b.model) ||
      a.variant.localeCompare(b.variant) || a.minPrice - b.minPrice
  );
}
