// ---------------------------------------------------------------------------
// Shared types for the DKU media-ingestion + strict-classification pipeline.
// ---------------------------------------------------------------------------

export type SourceKind = "dropbox" | "youtube" | "instagram" | "tiktok" | "facebook";

export type MediaType = "video" | "image" | "audio";

/** One raw asset as pulled from a source, before any classification. */
export interface StagingAsset {
  /** Stable id: `${source}:${sourceId}`. */
  id: string;
  source: SourceKind;
  sourceId: string;
  mediaType: MediaType;
  /** Playable/viewable URL (embed URL for socials, temp/CDN link for Dropbox). */
  url: string;
  /** Poster/thumbnail still, used for the Vision frame-check + lazy posters. */
  thumbnailUrl?: string;
  /** Free-text the classifier reads: caption/title/description. */
  title?: string;
  description?: string;
  /** Folder path (Dropbox) — a strong, trusted signal we control. */
  folderPath?: string;
  fileName?: string;
  hashtags?: string[];
  /** ISO date if known. */
  createdAt?: string;
  /** Anything source-specific we want to keep. */
  raw?: Record<string, unknown>;
}

export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";

export type SystemType =
  | "Cat-Back"
  | "Turbo-Back"
  | "OPF-Back"
  | "Downpipe-Back"
  | "Valved"
  | "Non-Resonated"
  | "Sports Cat"
  | "Motorsport Downpipe"
  | "Custom Build"
  | "Unknown";

export type Destination = "shop" | "custom_build" | "both";

export type VerificationStatus =
  | "AUTO_APPROVED"
  | "NEEDS_HUMAN_REVIEW"
  | "REJECTED_CONVERSION_OR_AMBIGUOUS";

/** The strict taxonomy every asset must resolve to before it can be published. */
export interface VehicleTaxonomy {
  make: string | null;
  model: string | null;
  chassis_variant: string | null; // G80, G81, G20, F80, E46 …
  engine_size: string | null; // "3.0L S58", "2.0L B48"
  fuel_type: FuelType | null;
  system_type: SystemType;
}

/** A conversion/replica or engine/fuel mismatch finding — these are hard gates. */
export interface Flag {
  code:
    | "CONVERSION_KEYWORD"
    | "FUEL_MISMATCH"
    | "ENGINE_MISMATCH"
    | "AMBIGUOUS_MODEL"
    | "NO_CATALOGUE_MATCH"
    | "LOW_TEXT_CONFIDENCE"
    | "VISION_CONTRADICTS_TEXT"
    | "VISION_UNAVAILABLE_FLAGSHIP";
  detail: string;
  /** The exact token/phrase that tripped it, for the review UI. */
  evidence?: string;
}

export interface VisionResult {
  ran: boolean;
  is_genuine: boolean | null;
  is_conversion: boolean | null;
  model_cues: string[];
  confidence: number; // 0–100
  notes?: string;
}

/** The catalogue row we believe this asset belongs to (if any). */
export interface CatalogueMatch {
  make: string;
  model: string;
  variant: string;
  chassis: string;
  engine_size: string | null;
  fuel_type: FuelType;
  /** Deep link into the shop for this exact car. */
  shopHref: string;
}

/** Final classified asset — the pipeline's unit of output. */
export interface ClassifiedAsset {
  asset: StagingAsset;
  taxonomy: VehicleTaxonomy;
  match: CatalogueMatch | null;
  destination: Destination | null;
  /** Whether the Listen (exhaust sound) badge should show for this asset. */
  listen: boolean;
  confidence_score: number; // 0–100
  verification_status: VerificationStatus;
  flags: Flag[];
  vision: VisionResult;
  classifiedAt: string;
}

/** A human decision recorded by the admin review dashboard. */
export interface ReviewDecision {
  assetId: string;
  decision: "approve" | "reject";
  destination: Destination | null;
  listen: boolean;
  reviewer?: string;
  decidedAt: string;
  note?: string;
}

/** The published manifest the Next.js site reads at build/runtime. */
export interface PublishedMediaItem {
  id: string;
  source: SourceKind;
  mediaType: MediaType;
  url: string;
  thumbnailUrl?: string;
  title?: string;
  make: string;
  model: string;
  chassis_variant: string | null;
  engine_size: string | null;
  fuel_type: FuelType | null;
  system_type: SystemType;
  destination: Destination;
  listen: boolean;
  /** Lowercase `make|model` key, matching src/data/mediaClips.json convention. */
  carKey: string;
  shopHref: string;
}
