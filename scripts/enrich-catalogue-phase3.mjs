// Phase 3 enrichment — adds the data the shop's option dropdowns need onto each
// catalogue row, without changing the Phase-1 prices. Appends two backward-
// compatible fields (existing consumers read indices 0-8 and ignore the rest):
//   row[9]  = fitting add-on £ at Walsall / Cardiff (90 / 144 / 240)
//   row[10] = tip-upgrade tier: "std" (+95/145/195) or "premium" (+150/195/275)
//
//   node scripts/enrich-catalogue-phase3.mjs "<path-to-xlsx>"

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const xlsxPath = process.argv[2];
if (!xlsxPath || !fs.existsSync(xlsxPath)) {
  console.error("Usage: node scripts/enrich-catalogue-phase3.mjs <path-to-xlsx>");
  process.exit(1);
}

const norm = (s) => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ");
const FIT = "FITTING ADD-ON (Walsall / Cardiff)";
const TIP = "CUSTOM SHOP TIP UPGRADES";

const wb = XLSX.readFile(xlsxPath);
const P = XLSX.utils.sheet_to_json(wb.Sheets["Products"], { defval: "" });

const exact = new Map(); // make|model|variant|years|product -> {fit,tier}
const loose = new Map(); // make|model|product -> [{fit,tier}]
for (const r of P) {
  const fit = Number(r[FIT]) || 0;
  const tier = /\+£150/.test(String(r[TIP])) ? "premium" : "std";
  const v = { fit, tier };
  exact.set([r.Make, r.Model, r.Variant, r.Years, r.Product].map(norm).join("|"), v);
  const lk = [r.Make, r.Model, r.Product].map(norm).join("|");
  if (!loose.has(lk)) loose.set(lk, []);
  loose.get(lk).push(v);
}

// Fallback fitting when a row has no sheet match: deletes / OPF / centre-res cost
// less to fit (£90); everything else defaults to the standard £144.
function fallbackFit(product) {
  const p = product.toLowerCase();
  if (/delete|decat|centre res|resonator/.test(p)) return 90;
  return 144;
}

const curPath = path.join(ROOT, "public", "data", "catalogue.json");
const cur = JSON.parse(fs.readFileSync(curPath, "utf8"));
fs.copyFileSync(curPath, path.join(ROOT, "public", "data", "catalogue.pre-phase3.json"));

let matched = 0, fell = 0;
const out = cur.map((row) => {
  const ek = [row[0], row[1], row[2], row[3], row[4]].map(norm).join("|");
  let v = exact.get(ek);
  if (!v) {
    const cands = loose.get([row[0], row[1], row[4]].map(norm).join("|"));
    if (cands && new Set(cands.map((c) => c.fit)).size === 1) v = cands[0];
  }
  const r = [...row];
  if (v && v.fit) { r[9] = v.fit; r[10] = v.tier; matched++; }
  else { r[9] = fallbackFit(String(row[4] || "")); r[10] = "std"; fell++; }
  return r;
});

fs.writeFileSync(curPath, JSON.stringify(out));
console.log("=== PHASE 3 ENRICHMENT ===");
console.log(`rows: ${out.length}`);
console.log(`fitting+tier joined from sheet: ${matched}`);
console.log(`fitting fallback (by product):  ${fell}`);
const fitDist = {};
for (const r of out) fitDist[r[9]] = (fitDist[r[9]] || 0) + 1;
console.log("fitting distribution:", JSON.stringify(fitDist));
const tierDist = {};
for (const r of out) tierDist[r[10]] = (tierDist[r[10]] || 0) + 1;
console.log("tip-tier distribution:", JSON.stringify(tierDist));
