// Generates the clean "picture coming soon" placeholder (DKU logo centred on a
// dark card) used for any car/product without a real designed photo yet.
//   node scripts/make-placeholder.mjs
import sharp from "sharp";
import fs from "node:fs";

const W = 1200, H = 900;
const bg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="g" cx="50%" cy="44%" r="72%">
    <stop offset="0%" stop-color="#1c2127"/><stop offset="100%" stop-color="#0d1012"/>
  </radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="50%" y="705" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
        font-size="27" font-weight="700" letter-spacing="7" fill="#6b7178">PICTURE COMING SOON</text>
</svg>`;

const logoW = 640;
const logoH = Math.round((logoW * 1188) / 2046);
const logo = await sharp("public/images/ui/dku-bee-logo-light-v2.png").resize({ width: logoW }).toBuffer();
const out = "public/images/products/dku-awaiting.webp";
await sharp(Buffer.from(bg))
  .composite([{ input: logo, left: Math.round((W - logoW) / 2), top: Math.round((H - logoH) / 2) - 45 }])
  .webp({ quality: 88 })
  .toFile(out);
const m = await sharp(out).metadata();
console.log(`written ${out}  ${m.width}x${m.height}  ${Math.round(fs.statSync(out).size / 1024)}KB`);
