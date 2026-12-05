# DKU Media Ingestion & Strict Vehicle-Matching Pipeline

Two-stage pipeline that collects DKU media from **Dropbox, YouTube, Instagram, TikTok and Facebook**, verifies vehicle accuracy against the live `public/data/catalogue.json`, and publishes only verified items to the site (`/shop` product pages + custom-build case studies, with the **Listen** badge).

```
ingest  →  staging_media.json  →  classify  →  classified.json
                                              ├→ review-queue.json  → admin UI → decisions.json
                                              └→ src/data/verified-media.json (published manifest)
```

## Accuracy model (why it won't attach the wrong car)

Nothing is published on a guess. An asset is only `AUTO_APPROVED` when **all** hold:

1. **No conversion/replica/lookalike** keyword in caption, folder, filename, hashtags or audio (`conversion`, `replica`, `rep`, `M3 look`, `AMG style`, `quad conversion`, `bodykit`, …). Any hit → `REJECTED_CONVERSION_OR_AMBIGUOUS`, re-classified as the genuine base model.
2. **Engine/fuel isolation** — a diesel/hybrid badge (`320d`, `330e`, `GTD`, `TDI`) paired with a petrol flagship (`M3`, `Golf R`, `RS4`) is a hard `FUEL_MISMATCH` reject.
3. **Catalogue match ≥ 95%** confidence (make + model + chassis + fuel agreement).
4. **Vision frame-check passes** for flagship models (BMW M, Audi RS, AMG, Golf R, Type R, …). If `ANTHROPIC_API_KEY` is unset, flagships can **never** auto-approve — they go to human review (zero-guessing).

Everything else → **human review queue** → `/admin/media-review`.

## Install

```bash
npm i -D tsx            # already added to package.json scripts
cp scripts/media-pipeline/.env.example .env.local   # fill in what you have
```

## Run

```bash
npm run media:map        # build data/engine-fuel-map.json (audit engine+fuel derivations)
npm run media:ingest     # pull sources → data/staging_media.json
npm run media:classify   # classify → review-queue.json + verified-media.json
```

Sources with no credentials / no export files are skipped with a warning, so you can start with just one (e.g. Dropbox or YouTube) and add the rest later.

### Social exports (robust, no scrapers)

Drop Meta "Download your information" and TikTok "Download your data" exports into
`scripts/media-pipeline/exports/`. The parsers read them locally — nothing to get rate-limited or blocked.
Optionally add a `permalinks.csv` (`file,url`) so parsed items carry real embed URLs.

## Human review → publish

1. Set `MEDIA_ADMIN_SECRET` in the environment (the `/admin/media-review` API is **inert** until you do).
2. Open `/admin/media-review`, paste the secret, Approve/Reject, set destination + Listen.
   Decisions are written to `data/decisions.json`.
3. Re-run `npm run media:classify` to fold decisions into `src/data/verified-media.json`, then commit + deploy.

> **Vercel note:** the serverless filesystem is read-only, so run the dashboard locally (`npm run dev`)
> where `decisions.json` can be written, **or** swap the `fs` store in `src/app/api/media-review/route.ts`
> for Vercel KV / Blob. The read-only published manifest (`verified-media.json`) deploys fine.

## Frontend usage

```tsx
import { photosForCar, listenClipForCar } from "@/lib/media/verifiedMedia";
import { VerifiedGallery, ListenToExhaust } from "@/components/VerifiedMedia";

// product page (/shop/[make]/[model]) or custom-build case study:
<ListenToExhaust item={listenClipForCar(make, model, "shop")} />
<VerifiedGallery photos={photosForCar(make, model, "shop")} />
```

The Listen embed iframe only mounts on click (poster-first), so it costs nothing on Core Web Vitals.

## Files

| File | Purpose |
|---|---|
| `ingest.ts` | Stage 1 — all sources → `staging_media.json` |
| `classify.ts` | Stage 2 — strict taxonomy + guardrails → manifest + review queue |
| `buildEngineFuelMap.ts` | Audit table of derived engine/fuel per car |
| `lib/taxonomy.ts` | engine/fuel/system/chassis derivation (reuses the site's fuel logic) |
| `lib/conversionFilter.ts` | conversion/replica + fuel-mismatch hard gates |
| `lib/matcher.ts` | text → catalogue car + confidence |
| `lib/vision.ts` | Claude Vision flagship frame-check |
| `sources/*.ts` | Dropbox / YouTube / Meta-export / TikTok-export connectors |
| `src/app/admin/media-review/*` | approval dashboard (env-gated) |
| `src/components/VerifiedMedia.tsx` | gallery + lazy Listen player |
| `src/lib/media/verifiedMedia.ts` | manifest reader for the site |
