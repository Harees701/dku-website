// ---------------------------------------------------------------------------
// Loads the live catalogue.json and builds a lookup augmented with derived
// engine_size + fuel_type (the "extend catalogue with engine + fuel" choice).
// Also emits the engine-fuel-map.json mapping table for auditing.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import type { CatalogueMatch, FuelType } from "../types";
import { CATALOGUE_FILE } from "../config";
import { deriveEngine, deriveFuel } from "./taxonomy";

// catalogue row: [make, model, variant, years, product, price, bodyType, modelCode, material, ...]
type CatRow = [string, string, string, string, string, number, string, string, string, number?, string?];

export interface CatalogueEntry {
  make: string;
  model: string;
  variant: string;
  chassis: string; // modelCode column
  years: string;
  engine_size: string | null;
  fuel_type: FuelType;
  shopHref: string;
  /** Pre-lowercased tokens for matching. */
  tokens: Set<string>;
}

export interface CatalogueIndex {
  entries: CatalogueEntry[];
  makes: Set<string>;
  /** make(lower) -> set of model(lower) */
  modelsByMake: Map<string, Set<string>>;
}

const norm = (s: string) => (s || "").toLowerCase().trim();
const tokenize = (s: string) =>
  norm(s)
    .replace(/[^a-z0-9.\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 0);

export function shopHref(make: string, model: string, variant: string): string {
  const q = new URLSearchParams({ make, model });
  if (variant) q.set("variant", variant);
  return `/shop?${q.toString()}`;
}

export function loadCatalogueIndex(): CatalogueIndex {
  const rows = JSON.parse(fs.readFileSync(CATALOGUE_FILE, "utf8")) as CatRow[];
  const seen = new Map<string, CatalogueEntry>();
  const makes = new Set<string>();
  const modelsByMake = new Map<string, Set<string>>();

  for (const r of rows) {
    const [make, model, variant, years, , , , chassis] = r;
    const key = [make, model, variant, chassis].join("|");
    makes.add(norm(make));
    if (!modelsByMake.has(norm(make))) modelsByMake.set(norm(make), new Set());
    modelsByMake.get(norm(make))!.add(norm(model));
    if (seen.has(key)) continue;

    const tokens = new Set<string>([
      ...tokenize(make),
      ...tokenize(model),
      ...tokenize(variant),
      ...tokenize(chassis),
    ]);
    seen.set(key, {
      make,
      model,
      variant,
      chassis: chassis || "",
      years: years || "",
      engine_size: deriveEngine(make, model, variant),
      fuel_type: deriveFuel(`${model} ${variant}`, make),
      shopHref: shopHref(make, model, variant),
      tokens,
    });
  }

  return { entries: [...seen.values()], makes, modelsByMake };
}

export function toMatch(e: CatalogueEntry): CatalogueMatch {
  return {
    make: e.make,
    model: e.model,
    variant: e.variant,
    chassis: e.chassis,
    engine_size: e.engine_size,
    fuel_type: e.fuel_type,
    shopHref: e.shopHref,
  };
}
