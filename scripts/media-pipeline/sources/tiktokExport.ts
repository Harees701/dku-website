// ---------------------------------------------------------------------------
// TikTok connector. Preferred: parse a local TikTok data export
// (Settings → Account → Download your data → JSON). We read the posted-video
// list defensively since TikTok's export shape changes:
//   user_data.json → Activity → "Video Browsing History" / "Video List" / Posts
// Also accepts a simple CSV (url,caption,date) you paste from your TikTok Studio.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import path from "node:path";
import type { StagingAsset } from "../types";
import { EXPORTS_DIR } from "../config";

function readJsonSafe<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return null;
  }
}

function videoIdFromUrl(url: string): string | null {
  return url.match(/\/video\/(\d+)/)?.[1] ?? null;
}

function fromCsv(file: string): StagingAsset[] {
  const rows = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(1);
  const out: StagingAsset[] = [];
  for (const line of rows) {
    if (!line.trim()) continue;
    const [url, caption, date] = line.split(",").map((s) => s?.trim().replace(/^"|"$/g, ""));
    const id = url ? videoIdFromUrl(url) : null;
    if (!id) continue;
    out.push({
      id: `tiktok:${id}`,
      source: "tiktok",
      sourceId: id,
      mediaType: "video",
      url,
      title: caption ?? "",
      createdAt: date || undefined,
    });
  }
  return out;
}

function fromExportJson(file: string): StagingAsset[] {
  const json = readJsonSafe<any>(file);
  if (!json) return [];
  // Dig for an array of posted videos under a few known shapes.
  const lists: any[] =
    json?.Video?.Videos?.VideoList ??
    json?.["Activity"]?.["Video Browsing History"]?.["VideoList"] ??
    json?.Activity?.["Posts"]?.["VideoList"] ??
    [];
  const out: StagingAsset[] = [];
  for (const v of lists) {
    const url = v.Link ?? v.VideoLink ?? v.shareURL ?? "";
    const id = videoIdFromUrl(url) ?? String(v.Date ?? "");
    if (!url && !id) continue;
    out.push({
      id: `tiktok:${id}`,
      source: "tiktok",
      sourceId: id,
      mediaType: "video",
      url,
      title: v.Title ?? v.Caption ?? v.Likes ?? "",
      createdAt: v.Date || undefined,
    });
  }
  return out;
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

export function ingestTikTokExports(): StagingAsset[] {
  const files = walk(EXPORTS_DIR);
  const csvs = files.filter((f) => /tiktok.*\.csv$/i.test(f));
  const jsons = files.filter((f) => /tiktok.*\.json$|user_data.*\.json$/i.test(f));
  const out = [...csvs.flatMap(fromCsv), ...jsons.flatMap(fromExportJson)];
  // de-dupe by id
  const seen = new Set<string>();
  const deduped = out.filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)));
  if (deduped.length === 0) console.warn(`[tiktok] no exports in ${EXPORTS_DIR} — skipping`);
  else console.log(`[tiktok] ${deduped.length} videos`);
  return deduped;
}
