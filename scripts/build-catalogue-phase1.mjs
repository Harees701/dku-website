// Phase 1 pricing rebuild — regenerates the shop catalogue from the owner's
// master spreadsheet (DKU_products_by_make_full). Writes a STAGED catalogue +
// a before/after report; it never overwrites the live catalogue.json directly.
//
//   node scripts/build-catalogue-phase1.mjs "<path-to-xlsx>"
//
// Rules (from the pricing-plan spec + the sheet's "Pricing notes"):
//   • Stainless rows   → price = ONLINE SHOP PRICE (inc VAT, supply only)
//                        (= current DKU price or 5% below Milltek, per the sheet)
//   • Valve Control    → its own ONLINE SHOP PRICE (scraps the old 1.45x)
//   • SMART VALVE       → dropped (the app/remote control becomes a £300–450
//                        upgrade add-on later, not a product tier)
//   • Titanium          → offered ONLY on cars a premium rival sells Ti for
//                        (Competitor prices sheet); price = 5% below the cheapest
//                        of Akrapovič / Capristo / iPE. 3x multiplier scrapped.
//                        Cars with no competitor Ti → titanium row dropped.
//   • OPF Delete pre-2018 is hidden at render time (catalogueFilters.ts).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const xlsxPath = process.argv[2];
if (!xlsxPath || !fs.existsSync(xlsxPath)) {
  console.error("Usage: node scripts/build-catalogue-phase1.mjs <path-to-xlsx>");
  process.exit(1);
}

const norm = (s) => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ");
const round99 = (n) => Math.max(0, Math.round(n) ); // sheet prices are already rounded

const wb = XLSX.readFile(xlsxPath);
const P = XLSX.utils.sheet_to_json(wb.Sheets["Products"], { defval: "" });
const COMP = XLSX.utils.sheet_to_json(wb.Sheets["Competitor prices"], { defval: "" });
const ONLINE = "ONLINE SHOP PRICE (inc VAT, supply only)";
const WEBP = "DKU WEBSITE PRICE";

// ---- sheet online-price indexes (exact + loose) ----
const exact = new Map(); // make|model|variant|years|product -> price
const loose = new Map(); // make|model|product -> [rows]
for (const r of P) {
  const price = Number(r[ONLINE]) || Number(r[WEBP]) || 0;
  if (!price) continue;
  exact.set([r.Make, r.Model, r.Variant, r.Years, r.Product].map(norm).join("|"), price);
  const lk = [r.Make, r.Model, r.Product].map(norm).join("|");
  if (!loose.has(lk)) loose.set(lk, []);
  loose.get(lk).push(price);
}
function sheetPrice(row) {
  const ek = [row[0], row[1], row[2], row[3], row[4]].map(norm).join("|");
  if (exact.has(ek)) return exact.get(ek);
  // Loose join ONLY when unambiguous — every matching variant shares one price.
  // Otherwise we'd wrongly collapse variant-specific prices (e.g. RR Sport SVR).
  const lk = [row[0], row[1], row[4]].map(norm).join("|");
  if (loose.has(lk)) {
    const distinct = [...new Set(loose.get(lk))];
    if (distinct.length === 1) return distinct[0];
  }
  return null;
}

// ---- competitor titanium index: competitor key -> ti price (5% below cheapest rival) ----
// Keys look like AUDI_RS3_8Y, BMW_M3M4_F8X, PORSCHE_911_992 … map make + model tokens.
const tiByMakeModel = new Map(); // "audi|rs3" -> ti price
function addTi(make, model, price) {
  const k = `${norm(make)}|${norm(model)}`;
  if (!tiByMakeModel.has(k) || price < tiByMakeModel.get(k)) tiByMakeModel.set(k, price);
}
const MAKE_FIX = { AUDI: "Audi", BMW: "BMW", FERRARI: "Ferrari", LAMBO: "Lamborghini", MASERATI: "Maserati", MCLAREN: "McLaren", MERC: "Mercedes", PORSCHE: "Porsche", VW: "Volkswagen" };
for (const c of COMP) {
  const key = String(c["Car (competitor key)"] || "");
  if (!key || !key.includes("_")) continue;
  const parts = key.split("_");
  const make = MAKE_FIX[parts[0]];
  if (!make) continue;
  const brandPrices = [c["Akrapovič £"], c["Capristo £"], c["iPE £"]].map(Number).filter((n) => n > 0);
  if (!brandPrices.length) continue;
  const ti = round99(Math.min(...brandPrices) * 0.95); // 5% below cheapest rival
  // model guess = the middle tokens joined (strip the chassis code last token if it looks like one)
  const mid = parts.slice(1);
  if (/^[A-Z0-9]{2,6}$/.test(mid[mid.length - 1]) && mid.length > 1) mid.pop(); // drop chassis code
  const model = mid.join(" ");
  addTi(make, model, ti);
  // also index each model in a bundled key like M3M4 -> M3, M4
  for (const m of model.split(/(?=[A-Z])/).join(" ").split(/\s+/)) {
    if (m.length >= 2) addTi(make, m, ti);
  }
}

// ---- transform the current catalogue ----
const curPath = path.join(ROOT, "public", "data", "catalogue.json");
const cur = JSON.parse(fs.readFileSync(curPath, "utf8"));

let dropSmart = 0, ssUpdated = 0, ssKept = 0, ssCapped = 0, tiRepriced = 0, tiDropped = 0;
const out = [];
for (const row of cur) {
  const product = String(row[4] || "");
  const material = row[8];
  if (/smart valve/i.test(product)) { dropSmart++; continue; }

  if (material === "Titanium") {
    const k = `${norm(row[0])}|${norm(row[1])}`;
    if (tiByMakeModel.has(k)) {
      const n = [...row]; n[5] = tiByMakeModel.get(k); out.push(n); tiRepriced++;
    } else { tiDropped++; }
    continue;
  }

  // Stainless (incl. valve control, decats, deletes, sports cats …)
  const sheetP = sheetPrice(row);
  if (sheetP != null) {
    // "Prices are never raised" — take the lower of the sheet price and the
    // current live price so no customer-facing price goes up.
    const current = Number(row[5]) || 0;
    let price = sheetP;
    if (current > 0 && sheetP > current) { price = current; ssCapped++; }
    const n = [...row]; n[5] = price; out.push(n); ssUpdated++;
  } else { out.push([...row]); ssKept++; }
}

// ---- write staged catalogue + report ----
fs.writeFileSync(path.join(ROOT, "public", "data", "catalogue.staged.json"), JSON.stringify(out));

function avgByProduct(rows, mat) {
  const m = {};
  for (const r of rows) {
    if (mat && r[8] !== mat) continue;
    if (!r[5]) continue;
    (m[r[4]] = m[r[4]] || []).push(r[5]);
  }
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)]));
}
const before = avgByProduct(cur, "Stainless Steel");
const after = avgByProduct(out, "Stainless Steel");

console.log("=== PHASE 1 PRICING REBUILD (staged) ===");
console.log(`current rows: ${cur.length}  ->  staged rows: ${out.length}`);
console.log(`stainless prices updated from sheet: ${ssUpdated}`);
console.log(`  of which capped (sheet>current, kept current): ${ssCapped}`);
console.log(`stainless kept (no sheet match):     ${ssKept}`);
console.log(`SMART VALVE rows dropped:            ${dropSmart}`);
console.log(`titanium repriced (competitor cars): ${tiRepriced}`);
console.log(`titanium dropped (no rival Ti):      ${tiDropped}`);
console.log("\n=== avg STAINLESS price by product (before -> after) ===");
for (const k of Object.keys(after).sort()) {
  console.log(`  ${k.padEnd(40)} £${(before[k] ?? "—").toString().padStart(6)} -> £${after[k]}`);
}
console.log("\nStaged file written: public/data/catalogue.staged.json (live catalogue.json unchanged)");
