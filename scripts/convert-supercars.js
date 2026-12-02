// Convert the owner's supercar JPGs (Downloads/DKU_Supercar_Images) to web-ready
// webp with clean kebab-case slugs, into public/images/products/supercars.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SRC = "C:/Users/Haree/Downloads/DKU_Supercar_Images";
const OUT = "C:/Users/Haree/dku-website/public/images/products/supercars";

const slug = (f) =>
  f.replace(/\.(jpe?g|png)$/i, "").toLowerCase().replace(/[_\s]+/g, "-") + ".webp";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(SRC).filter((f) => /\.(jpe?g|png)$/i.test(f));
  console.log("converting", files.length, "images");
  for (const f of files) {
    const dest = path.join(OUT, slug(f));
    await sharp(path.join(SRC, f))
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(dest);
  }
  console.log("done →", OUT);
})();
