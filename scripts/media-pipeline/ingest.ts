// ---------------------------------------------------------------------------
// Stage 1: ingest. Pulls normalized media from every configured source into
// scripts/media-pipeline/data/staging_media.json. Sources with no credentials
// / no export files are skipped with a warning (so you can run incrementally).
//
//   npx tsx scripts/media-pipeline/ingest.ts
// ---------------------------------------------------------------------------

import fs from "node:fs";
import { STAGING_FILE, DATA_DIR } from "./config";
import type { StagingAsset } from "./types";
import { ingestDropbox } from "./sources/dropbox";
import { ingestYouTube } from "./sources/youtube";
import { ingestMetaExports } from "./sources/metaExport";
import { ingestTikTokExports } from "./sources/tiktokExport";

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const batches = await Promise.all([
    ingestDropbox().catch((e) => (console.error("[dropbox]", e.message), [] as StagingAsset[])),
    ingestYouTube().catch((e) => (console.error("[youtube]", e.message), [] as StagingAsset[])),
    Promise.resolve(ingestMetaExports()),
    Promise.resolve(ingestTikTokExports()),
  ]);

  // Flatten + de-dupe by id (same clip can appear in two exports).
  const seen = new Set<string>();
  const all: StagingAsset[] = [];
  for (const a of batches.flat()) {
    if (seen.has(a.id)) continue;
    seen.add(a.id);
    all.push(a);
  }

  fs.writeFileSync(STAGING_FILE, JSON.stringify(all, null, 2));
  const bySource = all.reduce<Record<string, number>>((m, a) => ((m[a.source] = (m[a.source] ?? 0) + 1), m), {});
  console.log(`\n[ingest] wrote ${all.length} assets → ${STAGING_FILE}`);
  console.log("[ingest] by source:", bySource);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
