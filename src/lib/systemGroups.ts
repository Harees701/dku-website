// Shared logic for collapsing catalogue rows into ~5-6 "system" cards per car.
// Used by both the shop grid and the custom-build finder so they group the same
// way (but render differently).

import type { SystemVariant } from "@/components/SystemCard";

// catalogue row: [make, model, variant, years, product, price, bodyType,
// modelCode, material, fitting?, tipTier?]
export type CatRow = [string, string, string, string, string, number, string, string, string, number?, string?];

export type SystemGroup = {
  key: string;
  family: string;
  make: string;
  model: string;
  variant: string;
  years: string;
  product: string;
  variants: SystemVariant[];
  hasTips: boolean;
  hasValveOption: boolean;
  minPrice: number;
};

export function familyOf(product: string): string {
  const p = product.toLowerCase();
  if (/z pipe/.test(p)) return "Z-Pipe";
  if (/opf delete/.test(p)) return "OPF Sports Pipe";
  if (/back box delete|dual back box/.test(p)) return "Back Box Delete";
  if (/centre res|resonator bypass/.test(p)) return "Centre Res Delete";
  if (/sports cat/.test(p)) return "Sports Cat";
  if (/\bdecat\b/.test(p)) return "Decat";
  if (/downpipe-back|front pipe-back/.test(p)) return "Downpipe-Back System";
  return "Cat-Back System"; // cat-backs, full systems, non-res, axle/rear, filter-back …
}

// Only cat-back / full systems ship with finished tips.
export const TIP_FAMILIES = new Set(["Cat-Back System"]);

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
        product: r[4], variants: [], hasTips: TIP_FAMILIES.has(family),
        hasValveOption: false, minPrice: Infinity,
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
