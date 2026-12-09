// Regenerates the shop data from the owner's master product spreadsheet.
//   node scripts/build-catalogue.mjs "<path to xlsx>"
// Emits:
//   public/data/catalogue.json  rows: [make, model, variant, years, product,
//     price, bodyType, modelCode, material, fitting, tipTier, engine]
//   (bodyType/modelCode/material are empty — not in the new sheet — kept only so
//    the existing row indices 0-10 stay stable; engine is appended at index 11.)
//   src/data/makesModels.json   { make: [models...] }
//   src/data/mediaClips.json    { "make|model": { yt?, ig?, tt? } }  (no replicas)
import XLSX from "xlsx";
import fs from "node:fs";

const SRC = process.argv[2] || "C:/Users/Haree/Downloads/DKU_products_by_make_full_2026-12-04 (3).xlsx";
const wb = XLSX.readFile(SRC);

// ---- Products → catalogue.json -------------------------------------------
const P = XLSX.utils.sheet_to_json(wb.Sheets["Products"], { header: 1, defval: "" }).slice(1);
const num = (v) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : null;
};
const clean = (v) => String(v).trim();

const catalogue = [];
for (const r of P) {
  const make = clean(r[0]);
  const model = clean(r[1]);
  const product = clean(r[5]);
  if (!make || !model || !product) continue;
  const variant = clean(r[2]);
  const engine = clean(r[3]);
  const years = clean(r[4]);
  // Price: the "IN-BETWEEN PRICE (custom vs CRM)" column (L/11), per the owner,
  // falling back to the online-shop price then the custom price if blank.
  const price = num(r[11]) ?? num(r[12]) ?? num(r[9]) ?? 0;
  const fitting = num(r[14]) ?? 144;
  // Tip tier drives the tip-upgrade upcharge in the card. The sheet lists the
  // actual upgrades in col P; only premium tiers carry black-ceramic +£150 or
  // carbon-shroud +£275 (std uses +£95 / +£145 / +£195).
  const tipTier = /\+£(150|275)\b/.test(String(r[15])) ? "premium" : "std";
  // Keep indices 0-10 identical to the old schema (bodyType/modelCode/material
  // empty — absent from this sheet) and append engine at index 11.
  catalogue.push([make, model, variant, years, product, price, "", "", "Stainless Steel", fitting, tipTier, engine]);
}
fs.writeFileSync("public/data/catalogue.json", JSON.stringify(catalogue));

// ---- makesModels.json -----------------------------------------------------
const mm = {};
for (const row of catalogue) {
  (mm[row[0]] ??= new Set()).add(row[1]);
}
const makesModels = {};
for (const make of Object.keys(mm).sort()) makesModels[make] = [...mm[make]].sort();
fs.writeFileSync("src/data/makesModels.json", JSON.stringify(makesModels, null, 0));

// ---- Videos → mediaClips.json --------------------------------------------
// Master video list; skip anything flagged "Replica of" so a lookalike's clip is
// never shown on the genuine car. Key by make|model (lowercase), one clip per
// platform (first genuine one wins).
const V = XLSX.utils.sheet_to_json(wb.Sheets["Videos"], { header: 1, defval: "" }).slice(1);
const platKey = (p) => {
  const s = String(p).toLowerCase();
  if (s.includes("youtube")) return "yt";
  if (s.includes("instagram")) return "ig";
  if (s.includes("tiktok")) return "tt";
  return null;
};
const looksReplica = (t) => /\b(replica|look-?a-?like|conversion|\brep\b|m[0-9]\s?look|rs\s?look|amg\s?look|style\s?kit)\b/i.test(String(t));
const clips = {};
let kept = 0, skippedReplica = 0;
for (const r of V) {
  const plat = platKey(r[0]);
  const link = clean(r[2]);
  const make = clean(r[3]).toLowerCase();
  const model = clean(r[4]).toLowerCase();
  const replicaOf = clean(r[9]);
  const title = clean(r[1]);
  if (!plat || !link || !make || !model) continue;
  if (replicaOf || looksReplica(title)) { skippedReplica++; continue; }
  const key = `${make}|${model}`;
  const entry = (clips[key] ??= {});
  if (!entry[plat]) { entry[plat] = link; kept++; }
}
fs.writeFileSync("src/data/mediaClips.json", JSON.stringify(clips));

console.log(`catalogue.json: ${catalogue.length} rows`);
console.log(`makesModels.json: ${Object.keys(makesModels).length} makes`);
console.log(`mediaClips.json: ${Object.keys(clips).length} cars, ${kept} clips (skipped ${skippedReplica} replicas)`);
const withEngine = catalogue.filter((r) => r[11]).length;
const withPrice = catalogue.filter((r) => r[5] > 0).length;
console.log(`engine populated: ${withEngine} | priced: ${withPrice}`);
