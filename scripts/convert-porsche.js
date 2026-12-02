// Convert the owner's Porsche PNGs (Downloads/DKU_Porsche_Images) to web-ready
// webp with clean kebab-case slugs, into public/images/products/porsche.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SRC = "C:/Users/Haree/Downloads/DKU_Porsche_Images";
const OUT = "C:/Users/Haree/dku-website/public/images/products/porsche";

const slug = (f) => f.replace(/\.png$/i, "").toLowerCase().replace(/[_\s]+/g, "-") + ".webp";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(SRC).filter((f) => /\.png$/i.test(f));
  console.log("converting", files.length, "images");
  for (const f of files) {
    const dest = path.join(OUT, slug(f));
    await sharp(path.join(SRC, f))
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(dest);
    console.log(" →", path.basename(dest));
  }
  console.log("done");
})();
