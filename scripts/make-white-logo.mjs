import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "ui");
const src = path.join(dir, "dku-bee-logo.png");
const out = path.join(dir, "dku-bee-logo-light-v2.png");

const { width, height } = await sharp(src).metadata();
const raw = await sharp(src).ensureAlpha().raw().toBuffer();

for (let i = 0; i < raw.length; i += 4) {
  const r = raw[i], g = raw[i + 1], b = raw[i + 2], a = raw[i + 3];
  if (a === 0) continue;

  // Keep the red "DKU PERFORMANCE" wordmark as-is.
  const isRed = r - g > 55 && r - b > 55 && r > 110;
  if (isRed) continue;

  // The bee is a white body with black outlines. We want a white line-art
  // version that sits on a dark header: black ink -> opaque white, the white
  // body fill -> transparent, grey anti-aliased edges -> partial white.
  const lum = 0.299 * r + 0.587 * g + 0.114 * b; // 0 = black ink, 255 = white body
  const ink = (255 - lum) / 255;                 // 1 = full ink, 0 = body/background
  raw[i] = 255;
  raw[i + 1] = 255;
  raw[i + 2] = 255;
  raw[i + 3] = Math.round(a * ink);
}

await sharp(raw, { raw: { width, height, channels: 4 } })
  .png()
  .toFile(out);

console.log("wrote", out, `${width}x${height}`);
