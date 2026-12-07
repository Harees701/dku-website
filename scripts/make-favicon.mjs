// Generates the site's favicon/app icons from the DKU bee so search engines and
// browser tabs show the DKU mark (not Next.js's default "N").
//   node scripts/make-favicon.mjs
import sharp from "sharp";
import pngToIco from "png-to-ico";
import fs from "node:fs";

const SRC = "public/images/ui/dku-fav.png"; // the brand "D" monogram (red, transparent)
const S = 512;
// Circle-safe: Google masks favicons to a circle, so keep the mark well inside
// the inscribed circle — scale it to ~66% of the canvas, centred, on near-black.
const beeW = Math.round(S * 0.66);
const bee = await sharp(SRC).resize({ width: beeW, fit: "inside" }).toBuffer();
const meta = await sharp(bee).metadata();

const base = sharp({
  create: { width: S, height: S, channels: 4, background: "#0d0f12" },
})
  .composite([{ input: bee, left: Math.round((S - (meta.width ?? beeW)) / 2), top: Math.round((S - (meta.height ?? beeW)) / 2) }])
  .png();
const basePng = await base.toBuffer();

// App Router file-convention icons.
await sharp(basePng).resize(512).png().toFile("src/app/icon.png");
await sharp(basePng).resize(180).png().toFile("src/app/apple-icon.png");

// favicon.ico (16/32/48) — what Google and legacy browsers fetch.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(basePng).resize(s).png().toBuffer()));
const ico = await pngToIco(pngs);
fs.writeFileSync("src/app/favicon.ico", ico);

console.log(`icon.png + apple-icon.png written; favicon.ico ${Math.round(ico.length / 1024)}KB (${sizes.join("/")})`);
