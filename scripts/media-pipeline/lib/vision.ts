// ---------------------------------------------------------------------------
// Multimodal frame-check. For flagship models we don't trust text alone — we
// send the thumbnail/frame to Claude and ask it to confirm genuine model cues
// (wide arches, factory diffuser/quad spacing, badging) vs. a base conversion.
//
// Uses the Anthropic Messages API directly via fetch (no SDK dependency). If no
// ANTHROPIC_API_KEY is set, vision.ran = false and the caller must fall back to
// human review (zero-guessing).
// ---------------------------------------------------------------------------

import type { VisionResult } from "../types";
import { env } from "../config";

const EMPTY: VisionResult = {
  ran: false,
  is_genuine: null,
  is_conversion: null,
  model_cues: [],
  confidence: 0,
};

async function fetchImageAsBase64(
  url: string
): Promise<{ data: string; mediaType: string } | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const mediaType = res.headers.get("content-type")?.split(";")[0] || "image/jpeg";
    if (!/^image\//.test(mediaType)) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    // Anthropic image limit ~5MB; skip oversized to avoid API errors.
    if (buf.byteLength > 4_800_000) return null;
    return { data: buf.toString("base64"), mediaType };
  } catch {
    return null;
  }
}

function buildPrompt(claimedMake: string, claimedModel: string, chassis: string | null): string {
  return [
    `You are verifying a performance-exhaust clip for a UK tuner.`,
    `The text claims this car is a ${claimedMake} ${claimedModel}${chassis ? ` (${chassis})` : ""}.`,
    `Look ONLY at the image. Decide if the visible car is a GENUINE ${claimedModel} or a base-model`,
    `conversion/lookalike (e.g. a 320i/330d dressed as an M3, a base A3 as an RS3).`,
    `Check real cues: wide rear arches/quarters, factory diffuser & quad-tip spacing, genuine badging, body shape.`,
    `If you cannot clearly confirm genuine cues, say is_genuine=false.`,
    `Respond ONLY with minified JSON: {"is_genuine":bool,"is_conversion":bool,"model_cues":[string],"confidence":0-100,"notes":string}`,
  ].join(" ");
}

export async function visionCheck(
  thumbnailUrl: string | undefined,
  claimedMake: string,
  claimedModel: string,
  chassis: string | null
): Promise<VisionResult> {
  if (!env.ANTHROPIC_API_KEY || !thumbnailUrl) return EMPTY;
  const img = await fetchImageAsBase64(thumbnailUrl);
  if (!img) return EMPTY;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: env.VISION_MODEL,
        max_tokens: 400,
        messages: [
          {
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: img.mediaType, data: img.data } },
              { type: "text", text: buildPrompt(claimedMake, claimedModel, chassis) },
            ],
          },
        ],
      }),
    });
    if (!res.ok) return EMPTY;
    const json = (await res.json()) as { content?: { type: string; text?: string }[] };
    const text = json.content?.find((c) => c.type === "text")?.text ?? "";
    const parsed = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
    return {
      ran: true,
      is_genuine: Boolean(parsed.is_genuine),
      is_conversion: Boolean(parsed.is_conversion),
      model_cues: Array.isArray(parsed.model_cues) ? parsed.model_cues.slice(0, 8) : [],
      confidence: Math.max(0, Math.min(100, Number(parsed.confidence) || 0)),
      notes: typeof parsed.notes === "string" ? parsed.notes.slice(0, 300) : undefined,
    };
  } catch {
    return EMPTY;
  }
}
