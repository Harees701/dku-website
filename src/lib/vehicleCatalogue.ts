// Server-side reader for the exhaust catalogue, used by the per-vehicle pages
// (/shop/[make]/[model]). Reads the same public/data/catalogue.json the shop
// grid fetches client-side, but here at build/server time so the vehicle pages
// prerender with real prices baked in (good for SEO — all content is crawlable).

import fs from "node:fs";
import path from "node:path";
import { exhaustRoutes, type ExhaustRoute } from "./exhaustRoutes";
import { isHiddenRow } from "./catalogueFilters";

// [make, model, variant, years, product, price, bodyType, modelCode, material]
export type Row = [string, string, string, string, string, number, string, string, string];

let _rows: Row[] | null = null;
function allRows(): Row[] {
  if (_rows) return _rows;
  const file = path.join(process.cwd(), "public", "data", "catalogue.json");
  _rows = JSON.parse(fs.readFileSync(file, "utf8")) as Row[];
  return _rows;
}

/** All rows for a make+model (case-insensitive). */
export function rowsFor(make: string, model: string): Row[] {
  const m = make.toLowerCase();
  const mo = model.toLowerCase();
  return allRows().filter(
    (r) => r[0].toLowerCase() === m && r[1].toLowerCase() === mo && !isHiddenRow(r)
  );
}

/** Distinct make/model pairs — drives generateStaticParams + "does this page exist". */
export function allMakeModels(): { make: string; model: string }[] {
  const seen = new Set<string>();
  const out: { make: string; model: string }[] = [];
  for (const r of allRows()) {
    const key = `${r[0]}|||${r[1]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ make: r[0], model: r[1] });
  }
  return out;
}

/** Cheapest price found for a route across the given rows (the "from" price). */
export function routePricing(
  rows: Row[],
  material = "Stainless Steel"
): { route: ExhaustRoute; from: number | null }[] {
  const ss = rows.filter((r) => !material || r[8] === material);
  return exhaustRoutes.map((route) => {
    const matches = ss.filter((r) =>
      route.catalogueNames.some(
        (n) => r[4].toLowerCase() === n.toLowerCase()
      )
    );
    const prices = matches.map((r) => r[5]).filter((p) => p > 0);
    return { route, from: prices.length ? Math.min(...prices) : null };
  });
}

/** Overall price range for a vehicle (for schema priceRange + hero stat). */
export function priceRange(rows: Row[]): { min: number; max: number } | null {
  const prices = rows.map((r) => r[5]).filter((p) => p > 0);
  if (!prices.length) return null;
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
