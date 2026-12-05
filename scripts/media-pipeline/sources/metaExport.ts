// ---------------------------------------------------------------------------
// Meta (Instagram + Facebook) connector. Two modes:
//   1) Official Graph API (if META_* tokens are set) — not required.
//   2) Local export parser (default, robust): drop a Meta Business Suite /
//      "Download your information" export into scripts/media-pipeline/exports/
//      and we parse the posts JSON. No scraping, nothing to get blocked.
//
// Meta exports vary by product; we read the common shapes defensively:
//   - Instagram: content/posts_1.json  (array of { media:[{uri,title,creation_timestamp}], title })
//   - Facebook:  posts/your_posts_1.json (array of { data:[{post}], attachments, timestamp })
// Put the original IG/FB permalink in a sibling .csv (columns: file,url) if you
// want real embed links; otherwise the local media uri is used.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import path from "node:path";
import type { SourceKind, StagingAsset } from "../types";
import { EXPORTS_DIR } from "../config";

function readJsonSafe<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return null;
  }
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// Map a permalink-CSV (file -> url) so parsed items can carry real embed URLs.
function loadPermalinkMap(): Map<string, string> {
  const map = new Map<string, string>();
  for (const f of walk(EXPORTS_DIR).filter((f) => f.endsWith(".csv"))) {
    const lines = fs.readFileSync(f, "utf8").split(/\r?\n/).slice(1);
    for (const line of lines) {
      const [file, url] = line.split(",").map((s) => s?.trim().replace(/^"|"$/g, ""));
      if (file && url) map.set(path.basename(file), url);
    }
  }
  return map;
}

function parseInstagram(files: string[], permalinks: Map<string, string>): StagingAsset[] {
  const assets: StagingAsset[] = [];
  for (const file of files.filter((f) => /content[\\/].*posts.*\.json$/i.test(f))) {
    const arr = readJsonSafe<any[]>(file) ?? [];
    for (const post of arr) {
      const media = post.media ?? [];
      for (const m of media) {
        const base = path.basename(m.uri ?? "");
        const url = permalinks.get(base) ?? m.uri ?? "";
        assets.push({
          id: `instagram:${base || m.creation_timestamp}`,
          source: "instagram",
          sourceId: base || String(m.creation_timestamp ?? ""),
          mediaType: /\.(mp4|mov)$/i.test(base) ? "video" : "image",
          url,
          thumbnailUrl: /\.(jpg|jpeg|png|webp)$/i.test(base) ? url : undefined,
          title: m.title || post.title || "",
          fileName: base,
          createdAt: m.creation_timestamp
            ? new Date(m.creation_timestamp * 1000).toISOString()
            : undefined,
        });
      }
    }
  }
  return assets;
}

function parseFacebook(files: string[], permalinks: Map<string, string>): StagingAsset[] {
  const assets: StagingAsset[] = [];
  for (const file of files.filter((f) => /posts[\\/].*your_posts.*\.json$/i.test(f))) {
    const arr = readJsonSafe<any[]>(file) ?? [];
    for (const post of arr) {
      const text =
        (post.data ?? []).map((d: any) => d.post).filter(Boolean).join(" ") || post.title || "";
      const atts = (post.attachments ?? []).flatMap((a: any) => a.data ?? []);
      for (const at of atts) {
        const uri = at.media?.uri ?? at.external_context?.url;
        if (!uri) continue;
        const base = path.basename(uri);
        assets.push({
          id: `facebook:${base || post.timestamp}`,
          source: "facebook",
          sourceId: base || String(post.timestamp ?? ""),
          mediaType: /\.(mp4|mov)$/i.test(base) ? "video" : "image",
          url: permalinks.get(base) ?? uri,
          title: text,
          fileName: base,
          createdAt: post.timestamp ? new Date(post.timestamp * 1000).toISOString() : undefined,
        });
      }
    }
  }
  return assets;
}

export function ingestMetaExports(): StagingAsset[] {
  const files = walk(EXPORTS_DIR);
  if (files.length === 0) {
    console.warn(`[meta] no exports in ${EXPORTS_DIR} — skipping`);
    return [];
  }
  const permalinks = loadPermalinkMap();
  const ig = parseInstagram(files, permalinks);
  const fb = parseFacebook(files, permalinks);
  console.log(`[meta] instagram ${ig.length}, facebook ${fb.length}`);
  return [...ig, ...fb];
}

// Re-export the kind union so ingest.ts can label cleanly.
export type MetaKind = Extract<SourceKind, "instagram" | "facebook">;
