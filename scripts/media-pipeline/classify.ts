// ---------------------------------------------------------------------------
// Stage 2: classify. Reads staging_media.json and, for each asset, applies:
//   1. Conversion/replica hard-reject  (conversionFilter)
//   2. Catalogue text match + confidence (matcher, against real catalogue.json)
//   3. Fuel/engine isolation checks
//   4. Vision frame-check for flagship models (zero-guessing if unavailable)
//   5. The >=95% + zero-flags AUTO_APPROVE policy
//
// Outputs:
//   data/classified.json      — every asset with full taxonomy + status
//   data/review-queue.json     — only NEEDS_HUMAN_REVIEW items (for the admin UI)
//   src/data/verified-media.json — published manifest (AUTO_APPROVED + human
//                                  approvals from decisions.json)
//
//   npx tsx scripts/media-pipeline/classify.ts
// ---------------------------------------------------------------------------

import fs from "node:fs";
import {
  STAGING_FILE,
  CLASSIFIED_FILE,
  REVIEW_QUEUE_FILE,
  DECISIONS_FILE,
  PUBLISHED_MANIFEST_FILE,
  POLICY,
} from "./config";
import type {
  ClassifiedAsset,
  Flag,
  PublishedMediaItem,
  ReviewDecision,
  StagingAsset,
  VerificationStatus,
  VehicleTaxonomy,
  VisionResult,
} from "./types";
import { loadCatalogueIndex } from "./lib/catalogueIndex";
import { assetText, matchVehicle } from "./lib/matcher";
import { scanForConversion, scanFuelMismatch } from "./lib/conversionFilter";
import { deriveChassis, deriveEngine, deriveFuel, deriveSystemType, isFlagship } from "./lib/taxonomy";
import { visionCheck } from "./lib/vision";

const nowIso = () => new Date().toISOString();
const readJson = <T>(f: string, fallback: T): T =>
  fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, "utf8")) as T) : fallback;

function carKey(make: string, model: string) {
  return `${make}|${model}`.toLowerCase();
}

async function classifyOne(
  asset: StagingAsset,
  index: ReturnType<typeof loadCatalogueIndex>
): Promise<ClassifiedAsset> {
  const text = assetText(asset);
  const flags: Flag[] = [];

  // (1) conversion / replica hard gate
  const conv = scanForConversion(text);
  flags.push(...conv.flags);
  flags.push(...scanFuelMismatch(text));

  // (2) catalogue text match
  const m = matchVehicle(text, index);
  flags.push(...m.flags);

  // Build taxonomy from the matched car where possible, else from the text.
  const isCustom = /custom|bespoke|one.?off|workshop|fabricat/i.test(text);
  const taxonomy: VehicleTaxonomy = {
    make: m.match?.make ?? null,
    model: m.match?.model ?? null,
    chassis_variant: m.match?.chassis || deriveChassis(text),
    engine_size:
      m.match?.engine_size ??
      (m.match ? deriveEngine(m.match.make, m.match.model, m.match.variant) : null),
    fuel_type: (m.match?.fuel_type ?? deriveFuel(text)) || null,
    system_type: deriveSystemType(text, isCustom),
  };

  // (3) flagship → Vision check (zero-guessing if it can't run)
  const flagship = taxonomy.model ? isFlagship(taxonomy.model, POLICY.FLAGSHIP_MODELS) : false;
  let vision: VisionResult = { ran: false, is_genuine: null, is_conversion: null, model_cues: [], confidence: 0 };
  if (flagship && !conv.isConversion) {
    vision = await visionCheck(
      asset.thumbnailUrl,
      taxonomy.make ?? "",
      taxonomy.model ?? "",
      taxonomy.chassis_variant
    );
    if (!vision.ran) {
      flags.push({
        code: "VISION_UNAVAILABLE_FLAGSHIP",
        detail: "Flagship model could not be visually verified — routed to human review (zero-guessing).",
      });
    } else if (vision.is_conversion || vision.is_genuine === false) {
      flags.push({
        code: "VISION_CONTRADICTS_TEXT",
        detail: "Vision frame-check could not confirm genuine model cues.",
        evidence: vision.notes,
      });
    }
  }

  // (4) confidence: start from text, boost/penalise with vision.
  let confidence = m.textConfidence;
  if (vision.ran) {
    if (vision.is_genuine && !vision.is_conversion) confidence = Math.min(100, (confidence + vision.confidence) / 2 + 10);
    else confidence = Math.min(confidence, 50);
  }
  if (conv.isConversion) confidence = Math.min(confidence, 30);
  if (m.textConfidence < 60) flags.push({ code: "LOW_TEXT_CONFIDENCE", detail: `Text match confidence ${m.textConfidence}.` });
  confidence = Math.round(Math.max(0, Math.min(100, confidence)));

  // (5) status policy
  let status: VerificationStatus;
  if (conv.isConversion || flags.some((f) => f.code === "FUEL_MISMATCH")) {
    status = "REJECTED_CONVERSION_OR_AMBIGUOUS";
  } else if (
    confidence >= POLICY.AUTO_APPROVE_MIN &&
    m.match &&
    taxonomy.fuel_type &&
    taxonomy.engine_size &&
    (!flagship || (vision.ran && vision.is_genuine && !vision.is_conversion))
  ) {
    status = "AUTO_APPROVED";
  } else {
    status = "NEEDS_HUMAN_REVIEW";
  }

  // destination heuristic (reviewer can override)
  const destination =
    status === "REJECTED_CONVERSION_OR_AMBIGUOUS"
      ? null
      : taxonomy.system_type === "Custom Build"
        ? "custom_build"
        : "both";
  const listen = asset.mediaType !== "image" && status !== "REJECTED_CONVERSION_OR_AMBIGUOUS";

  return {
    asset,
    taxonomy,
    match: m.match,
    destination,
    listen,
    confidence_score: confidence,
    verification_status: status,
    flags,
    vision,
    classifiedAt: nowIso(),
  };
}

function buildManifest(classified: ClassifiedAsset[], decisions: ReviewDecision[]): PublishedMediaItem[] {
  const byId = new Map(decisions.map((d) => [d.assetId, d]));
  const out: PublishedMediaItem[] = [];
  for (const c of classified) {
    const decision = byId.get(c.asset.id);
    const approved = c.verification_status === "AUTO_APPROVED" || decision?.decision === "approve";
    if (!approved || !c.match) continue;
    out.push({
      id: c.asset.id,
      source: c.asset.source,
      mediaType: c.asset.mediaType,
      url: c.asset.url,
      thumbnailUrl: c.asset.thumbnailUrl,
      title: c.asset.title,
      make: c.match.make,
      model: c.match.model,
      chassis_variant: c.taxonomy.chassis_variant,
      engine_size: c.taxonomy.engine_size,
      fuel_type: c.taxonomy.fuel_type,
      system_type: c.taxonomy.system_type,
      destination: (decision?.destination ?? c.destination ?? "both") as PublishedMediaItem["destination"],
      listen: decision?.listen ?? c.listen,
      carKey: carKey(c.match.make, c.match.model),
      shopHref: c.match.shopHref,
    });
  }
  return out;
}

async function main() {
  const staging = readJson<StagingAsset[]>(STAGING_FILE, []);
  if (staging.length === 0) {
    console.error(`No staging assets at ${STAGING_FILE} — run ingest.ts first.`);
    process.exit(1);
  }
  const index = loadCatalogueIndex();
  console.log(`[classify] catalogue entries: ${index.entries.length}; assets: ${staging.length}`);

  const classified: ClassifiedAsset[] = [];
  for (const a of staging) classified.push(await classifyOne(a, index));

  const counts = classified.reduce<Record<string, number>>(
    (m, c) => ((m[c.verification_status] = (m[c.verification_status] ?? 0) + 1), m),
    {}
  );
  const reviewQueue = classified.filter((c) => c.verification_status === "NEEDS_HUMAN_REVIEW");
  const decisions = readJson<ReviewDecision[]>(DECISIONS_FILE, []);
  const manifest = buildManifest(classified, decisions);

  fs.writeFileSync(CLASSIFIED_FILE, JSON.stringify(classified, null, 2));
  fs.writeFileSync(REVIEW_QUEUE_FILE, JSON.stringify(reviewQueue, null, 2));
  fs.writeFileSync(PUBLISHED_MANIFEST_FILE, JSON.stringify(manifest, null, 2));

  console.log("[classify] status:", counts);
  console.log(`[classify] review queue: ${reviewQueue.length} → ${REVIEW_QUEUE_FILE}`);
  console.log(`[classify] published manifest: ${manifest.length} → ${PUBLISHED_MANIFEST_FILE}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
