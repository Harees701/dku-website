// ---------------------------------------------------------------------------
// Central config / env for the pipeline. All secrets come from env — nothing
// is hard-coded. Copy scripts/media-pipeline/.env.example to .env and fill in.
// ---------------------------------------------------------------------------

import path from "node:path";

export const ROOT = process.cwd();
export const PIPELINE_DIR = path.join(ROOT, "scripts", "media-pipeline");
export const DATA_DIR = path.join(PIPELINE_DIR, "data");
export const EXPORTS_DIR = path.join(PIPELINE_DIR, "exports"); // drop Meta/TikTok JSON/CSV here

// Pipeline artefacts
export const STAGING_FILE = path.join(DATA_DIR, "staging_media.json");
export const CLASSIFIED_FILE = path.join(DATA_DIR, "classified.json");
export const REVIEW_QUEUE_FILE = path.join(DATA_DIR, "review-queue.json");
export const DECISIONS_FILE = path.join(DATA_DIR, "decisions.json");
export const ENGINE_FUEL_MAP_FILE = path.join(DATA_DIR, "engine-fuel-map.json");

// The live site catalogue we validate against.
export const CATALOGUE_FILE = path.join(ROOT, "public", "data", "catalogue.json");

// The published manifest the Next.js app reads (committed, served statically).
export const PUBLISHED_MANIFEST_FILE = path.join(
  ROOT,
  "src",
  "data",
  "verified-media.json"
);

export const env = {
  // Dropbox — a short-lived access token OR a refresh-token app (preferred).
  DROPBOX_ACCESS_TOKEN: process.env.DROPBOX_ACCESS_TOKEN ?? "",
  DROPBOX_REFRESH_TOKEN: process.env.DROPBOX_REFRESH_TOKEN ?? "",
  DROPBOX_APP_KEY: process.env.DROPBOX_APP_KEY ?? "",
  DROPBOX_APP_SECRET: process.env.DROPBOX_APP_SECRET ?? "",
  DROPBOX_ROOT: process.env.DROPBOX_ROOT ?? "", // e.g. "/DKU Performance/Media"

  // YouTube Data API v3
  YOUTUBE_API_KEY: process.env.YOUTUBE_API_KEY ?? "",
  YOUTUBE_CHANNEL_ID: process.env.YOUTUBE_CHANNEL_ID ?? "", // UC… of the DKU channel

  // Anthropic (Claude Vision frame-check)
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY ?? "",
  VISION_MODEL: process.env.VISION_MODEL ?? "claude-opus-4-8",

  // Admin review dashboard gate (also read by the Next.js API route)
  MEDIA_ADMIN_SECRET: process.env.MEDIA_ADMIN_SECRET ?? "",
};

// Confidence policy (the "Zero-Guessing" rule).
export const POLICY = {
  AUTO_APPROVE_MIN: 95,
  // Flagship petrol models that are routinely faked by base-model conversions.
  // These REQUIRE a passing Vision check (or human review) to auto-approve.
  FLAGSHIP_MODELS: new Set(
    [
      "m2", "m3", "m4", "m5", "m8", "m135i", "m140i", "1m",
      "rs3", "rs4", "rs5", "rs6", "rs7", "rsq3", "rsq8", "ttrs", "tt rs",
      "a45", "amg", "amg gt", "c63", "e63", "a35",
      "golf r", "golf gti", "polo gti", "up gti",
      "civic type r", "focus rs", "fiesta st", "i30 n", "yaris gr", "gr yaris",
    ].map((s) => s.toLowerCase())
  ),
};
