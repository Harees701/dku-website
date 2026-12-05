// ---------------------------------------------------------------------------
// Admin review API for the media pipeline. INERT until MEDIA_ADMIN_SECRET is
// set in the environment (returns 503), so shipping it to prod is safe.
//
//   GET  /api/media-review   → the NEEDS_HUMAN_REVIEW queue (header-gated)
//   POST /api/media-review   → record an approve/reject decision
//
// Decisions are appended to scripts/media-pipeline/data/decisions.json. To
// publish them, re-run `npx tsx scripts/media-pipeline/classify.ts` (which folds
// decisions into src/data/verified-media.json) and commit. On Vercel the FS is
// read-only at runtime — run the dashboard locally, or swap the store() below
// for Vercel KV / Blob. See scripts/media-pipeline/README.md.
// ---------------------------------------------------------------------------

import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "scripts", "media-pipeline", "data");
const REVIEW_QUEUE_FILE = path.join(DATA_DIR, "review-queue.json");
const DECISIONS_FILE = path.join(DATA_DIR, "decisions.json");

function authed(req: Request): boolean {
  const secret = process.env.MEDIA_ADMIN_SECRET;
  if (!secret) return false; // not configured → inert
  const header = req.headers.get("x-admin-secret") ?? "";
  return header === secret;
}

function readJson<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

export async function GET(req: Request) {
  if (!process.env.MEDIA_ADMIN_SECRET)
    return NextResponse.json({ error: "Media review not configured." }, { status: 503 });
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const queue = readJson<unknown[]>(REVIEW_QUEUE_FILE, []);
  const decisions = readJson<{ assetId: string }[]>(DECISIONS_FILE, []);
  const decided = new Set(decisions.map((d) => d.assetId));
  // Only surface items not yet decided.
  const pending = (queue as { asset: { id: string } }[]).filter((q) => !decided.has(q.asset.id));
  return NextResponse.json({ queue: pending, decidedCount: decisions.length });
}

export async function POST(req: Request) {
  if (!process.env.MEDIA_ADMIN_SECRET)
    return NextResponse.json({ error: "Media review not configured." }, { status: 503 });
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as {
    assetId?: string;
    decision?: "approve" | "reject";
    destination?: "shop" | "custom_build" | "both" | null;
    listen?: boolean;
    reviewer?: string;
    note?: string;
  };
  if (!body.assetId || (body.decision !== "approve" && body.decision !== "reject"))
    return NextResponse.json({ error: "assetId and decision are required." }, { status: 400 });

  const decisions = readJson<Record<string, unknown>[]>(DECISIONS_FILE, []);
  // Upsert by assetId.
  const next = decisions.filter((d) => d.assetId !== body.assetId);
  next.push({
    assetId: body.assetId,
    decision: body.decision,
    destination: body.decision === "approve" ? body.destination ?? "both" : null,
    listen: Boolean(body.listen),
    reviewer: body.reviewer ?? "admin",
    note: body.note ?? "",
    decidedAt: new Date().toISOString(),
  });

  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DECISIONS_FILE, JSON.stringify(next, null, 2));
  } catch (e) {
    return NextResponse.json(
      { error: "Could not persist decision (read-only FS?). Use Vercel KV/Blob in prod.", detail: String(e) },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true, decided: next.length });
}
