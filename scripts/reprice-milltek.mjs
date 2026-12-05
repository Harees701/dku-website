// Reprice stainless SYSTEMS to EXACTLY 5% below Milltek (owner's revised rule —
// rises allowed). Operates on the CURRENT catalogue.json so Phase-3 enrichment
// (fitting/tip at [9]/[10]) and titanium pricing are preserved; only stainless
// system prices (where a Milltek reference exists) are overwritten.
//
// The Milltek reference price is read from the sheet's "ONLINE PRICE BASIS"
// column, e.g. "5% below Milltek Entry hatch / coupe band (£715)".
//
//   node scripts/reprice-milltek.mjs "<path-to-xlsx>"

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const xlsxPath = process.argv[2];
if (!xlsxPath || !fs.existsSync(xlsxPath)) { console.error("need xlsx path"); process.exit(1); }

const norm = (s) => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ");
const BASIS = "ONLINE PRICE BASIS";

function milltekFromBasis(basis) {
  const b = String(basis || "");
  if (!/milltek/i.test(b)) return null;              // only Milltek-referenced rows
  if (/no milltek price/i.test(b)) return null;
  // Includes premium per-car "...UK price for this car (£X)" references (owner
  // confirmed these Milltek figures, e.g. £4,459 for an M2). Exact-match-only
  // join below prevents one variant's price bleeding onto others.
  const m = b.match(/\(£([\d,]+(?:\.\d+)?)\)/);
  if (!m) return null;
  return Number(m[1].replace(/,/g, ""));
}

const wb = XLSX.readFile(xlsxPath);
const P = XLSX.utils.sheet_to_json(wb.Sheets["Products"], { defval: "" });

// index: make|model|variant|years|product -> 5%-below-Milltek price.
// EXACT match only — Milltek prices are variant-specific (e.g. only the G81 M3
// has one, not the E46), so a loose make|model|product join would wrongly bleed
// one variant's price onto the others.
const exact = new Map();
for (const r of P) {
  const milltek = milltekFromBasis(r[BASIS]);
  if (!milltek) continue;
  exact.set([r.Make, r.Model, r.Variant, r.Years, r.Product].map(norm).join("|"), Math.round(milltek * 0.95));
}
function newPrice(row) {
  const ek = [row[0], row[1], row[2], row[3], row[4]].map(norm).join("|");
  return exact.has(ek) ? exact.get(ek) : null;
}

const curPath = path.join(ROOT, "public", "data", "catalogue.json");
const cur = JSON.parse(fs.readFileSync(curPath, "utf8"));
fs.copyFileSync(curPath, path.join(ROOT, "public", "data", "catalogue.pre-milltek.json"));

let rose = 0, fell = 0, same = 0, untouched = 0;
const examples = [];
const out = cur.map((row) => {
  if (row[8] === "Titanium") { untouched++; return row; } // keep competitor-based Ti
  const np = newPrice(row);
  if (np == null) { untouched++; return row; }            // no Milltek ref → keep
  const old = Number(row[5]) || 0;
  if (Math.round(np) > Math.round(old)) { rose++; if (examples.length < 10 && np - old > 100) examples.push([row[0], row[1], row[4], old, np]); }
  else if (Math.round(np) < Math.round(old)) fell++;
  else same++;
  const r = [...row]; r[5] = np; return r;
});

fs.writeFileSync(curPath, JSON.stringify(out));
console.log("=== REPRICE: EXACTLY 5% BELOW MILLTEK ===");
console.log(`rows: ${out.length}`);
console.log(`stainless systems repriced to Milltek x0.95 — rose: ${rose}, fell: ${fell}, unchanged: ${same}`);
console.log(`untouched (no Milltek ref / titanium): ${untouched}`);
console.log("=== sample rises ===");
examples.forEach((e) => console.log(`  ${e[0]} ${e[1]} ${e[2]}: £${e[3]} -> £${e[4]}`));
