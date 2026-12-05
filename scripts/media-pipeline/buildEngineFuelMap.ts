// ---------------------------------------------------------------------------
// Generates data/engine-fuel-map.json: one row per distinct catalogue car with
// the derived engine_size + fuel_type, so the team can audit (and hand-correct)
// the derivations that the matcher's engine/fuel isolation rules rely on.
//
//   npx tsx scripts/media-pipeline/buildEngineFuelMap.ts
// ---------------------------------------------------------------------------

import fs from "node:fs";
import { DATA_DIR, ENGINE_FUEL_MAP_FILE } from "./config";
import { loadCatalogueIndex } from "./lib/catalogueIndex";

interface MapRow {
  make: string;
  model: string;
  variant: string;
  chassis: string;
  engine_size: string | null;
  fuel_type: string;
  /** true when engine_size couldn't be derived — a candidate for manual fill. */
  needs_engine: boolean;
}

function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const { entries } = loadCatalogueIndex();
  const rows: MapRow[] = entries
    .map((e) => ({
      make: e.make,
      model: e.model,
      variant: e.variant,
      chassis: e.chassis,
      engine_size: e.engine_size,
      fuel_type: e.fuel_type,
      needs_engine: e.engine_size === null,
    }))
    .sort((a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model));

  fs.writeFileSync(ENGINE_FUEL_MAP_FILE, JSON.stringify(rows, null, 2));
  const missing = rows.filter((r) => r.needs_engine).length;
  const byFuel = rows.reduce<Record<string, number>>((m, r) => ((m[r.fuel_type] = (m[r.fuel_type] ?? 0) + 1), m), {});
  console.log(`[engine-fuel-map] ${rows.length} cars → ${ENGINE_FUEL_MAP_FILE}`);
  console.log(`[engine-fuel-map] fuel split:`, byFuel);
  console.log(`[engine-fuel-map] engine_size missing on ${missing} cars (edit the JSON to fill).`);
}

main();
