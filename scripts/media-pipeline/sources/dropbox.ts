// ---------------------------------------------------------------------------
// Dropbox connector (primary source). Recursively lists a folder, keeps media
// files, and resolves a temporary direct link for each. Folder hierarchy is
// preserved in folderPath — our most trusted classification signal.
//
// Auth: either a long-lived DROPBOX_ACCESS_TOKEN, or an app with refresh token
// (DROPBOX_REFRESH_TOKEN + APP_KEY + APP_SECRET) which we exchange on demand.
// ---------------------------------------------------------------------------

import path from "node:path";
import type { MediaType, StagingAsset } from "../types";
import { env } from "../config";

const VIDEO_EXT = new Set([".mp4", ".mov", ".m4v", ".webm", ".avi"]);
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic"]);
const AUDIO_EXT = new Set([".mp3", ".wav", ".m4a", ".aac"]);

function mediaTypeOf(name: string): MediaType | null {
  const ext = path.extname(name).toLowerCase();
  if (VIDEO_EXT.has(ext)) return "video";
  if (IMAGE_EXT.has(ext)) return "image";
  if (AUDIO_EXT.has(ext)) return "audio";
  return null;
}

async function accessToken(): Promise<string> {
  if (env.DROPBOX_ACCESS_TOKEN) return env.DROPBOX_ACCESS_TOKEN;
  if (env.DROPBOX_REFRESH_TOKEN && env.DROPBOX_APP_KEY && env.DROPBOX_APP_SECRET) {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: env.DROPBOX_REFRESH_TOKEN,
    });
    const auth = Buffer.from(`${env.DROPBOX_APP_KEY}:${env.DROPBOX_APP_SECRET}`).toString("base64");
    const res = await fetch("https://api.dropbox.com/oauth2/token", {
      method: "POST",
      headers: { authorization: `Basic ${auth}`, "content-type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!res.ok) throw new Error(`Dropbox token refresh failed: ${res.status}`);
    return ((await res.json()) as { access_token: string }).access_token;
  }
  throw new Error("No Dropbox credentials configured.");
}

interface DbxEntry {
  ".tag": "file" | "folder";
  id: string;
  name: string;
  path_display: string;
  client_modified?: string;
}

async function listFolder(token: string, root: string): Promise<DbxEntry[]> {
  const out: DbxEntry[] = [];
  let res = await fetch("https://api.dropboxapi.com/2/files/list_folder", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ path: root, recursive: true, limit: 2000 }),
  });
  if (!res.ok) throw new Error(`Dropbox list_folder failed: ${res.status} ${await res.text()}`);
  let data = (await res.json()) as { entries: DbxEntry[]; cursor: string; has_more: boolean };
  out.push(...data.entries);
  while (data.has_more) {
    res = await fetch("https://api.dropboxapi.com/2/files/list_folder/continue", {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ cursor: data.cursor }),
    });
    if (!res.ok) throw new Error(`Dropbox continue failed: ${res.status}`);
    data = (await res.json()) as typeof data;
    out.push(...data.entries);
  }
  return out;
}

async function temporaryLink(token: string, pathDisplay: string): Promise<string | null> {
  const res = await fetch("https://api.dropboxapi.com/2/files/get_temporary_link", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ path: pathDisplay }),
  });
  if (!res.ok) return null;
  return ((await res.json()) as { link: string }).link;
}

export async function ingestDropbox(): Promise<StagingAsset[]> {
  if (!env.DROPBOX_ACCESS_TOKEN && !env.DROPBOX_REFRESH_TOKEN) {
    console.warn("[dropbox] no credentials — skipping");
    return [];
  }
  const token = await accessToken();
  const root = env.DROPBOX_ROOT || "";
  const entries = await listFolder(token, root);
  const files = entries.filter((e) => e[".tag"] === "file" && mediaTypeOf(e.name));
  console.log(`[dropbox] ${files.length} media files under "${root || "/"}"`);

  const assets: StagingAsset[] = [];
  for (const f of files) {
    const mediaType = mediaTypeOf(f.name)!;
    // For images we can link directly; for big videos you'd optimise to webp/HLS
    // in a later step — here we just resolve a temporary streaming link.
    const url = (await temporaryLink(token, f.path_display)) ?? "";
    assets.push({
      id: `dropbox:${f.id}`,
      source: "dropbox",
      sourceId: f.id,
      mediaType,
      url,
      thumbnailUrl: mediaType === "image" ? url : undefined,
      fileName: f.name,
      folderPath: path.dirname(f.path_display),
      createdAt: f.client_modified,
      raw: { path_display: f.path_display },
    });
  }
  return assets;
}
