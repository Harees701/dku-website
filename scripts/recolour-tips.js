// Generate black & chrome tip variants from the gold DKU exhaust photos.
// The satin-gold tips are the only bright, warm, highly-saturated region in
// each shot (the underside is neutral grey metal), so a soft hue+sat+value
// mask around gold lets us recolour just the tips and leave the car/body alone.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const DIR = "C:/Users/Haree/dku-website/public/images/products/bmw";

function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max === 0 ? 0 : d / max, max];
}
function hsv2rgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
// smoothstep + a soft band around a centre
const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const band = (x, lo, hi, feather) =>
  smooth(lo - feather, lo, x) * (1 - smooth(hi, hi + feather, x));

async function process(file) {
  const base = path.join(DIR, file);
  const { data, info } = await sharp(base)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const make = (mode) => {
    const out = Buffer.from(data);
    for (let i = 0; i < out.length; i += channels) {
      const px = i / channels;
      const x = (px % width) / width; // 0..1 left→right
      const y = Math.floor(px / width) / height; // 0..1 top→bottom
      // Region of interest: only the central band where the exhaust tips sit.
      // Excludes the number plate (near the top) and the ramp posts/"ONE" text
      // (at the far left/right), so those keep their original colour.
      const roi = band(x, 0.18, 0.82, 0.05) * band(y, 0.34, 0.6, 0.05);
      if (roi <= 0.01) continue;

      const r = out[i], g = out[i + 1], b = out[i + 2];
      const [h, s, v] = rgb2hsv(r, g, b);
      // gold mask: warm hue ~20–70°, decently saturated, reasonably bright
      const w =
        roi *
        band(h, 20, 72, 14) *
        smooth(0.28, 0.5, s) *
        smooth(0.3, 0.5, v);
      if (w <= 0.01) continue;

      let nr, ng, nb;
      if (mode === "black") {
        // dark gunmetal: keep shading gradient (v) but crush it, kill saturation
        const nv = v * 0.26 + 0.03;
        [nr, ng, nb] = hsv2rgb(220, 0.08, nv);
      } else {
        // chrome: desaturated bright silver with a faintly cool tint
        const nv = Math.min(1, v * 1.06 + 0.04);
        [nr, ng, nb] = hsv2rgb(210, 0.05, nv);
      }
      out[i] = r + (nr - r) * w;
      out[i + 1] = g + (ng - g) * w;
      out[i + 2] = b + (nb - b) * w;
    }
    return out;
  };

  const stem = file.replace(/\.webp$/, "");
  for (const mode of ["black", "chrome"]) {
    const buf = make(mode);
    const dest = path.join(DIR, `${stem}-${mode}-v2.webp`);
    await sharp(buf, { raw: { width, height, channels } })
      .webp({ quality: 82 })
      .toFile(dest);
    console.log("wrote", path.basename(dest));
  }
}

(async () => {
  const files = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".webp") && !/-(black|chrome)(-v\d+)?\.webp$/.test(f));
  console.log("source images:", files.length);
  for (const f of files) await process(f);
  console.log("done");
})();
