// Shared, pure (no fs/node) catalogue row rules so the client shop grid and the
// server-rendered vehicle pages hide the same rows consistently.

// Catalogue row: [make, model, variant, years, product, price, bodyType,
// modelCode, material, ...optional enrichment]. Only the first fields are read,
// so accept any row at least this wide.
type AnyRow = [string, string, string, string, string, number, string, string, string, ...unknown[]];

// OPF/GPF (petrol particulate filter) was only fitted to cars from ~September
// 2018 onward, so an "OPF Delete" makes no sense on an older car. Hide the OPF
// Delete product on any fitment whose year range is entirely before 2018.
// A range reaching 2018+ (or "present"/"onwards") is kept.
export function isHiddenOpfRow(row: AnyRow): boolean {
  const product = (row[4] || "").toLowerCase();
  if (!product.includes("opf")) return false;
  const years = row[3] || "";
  if (/present|onward|on\b|date|\+/i.test(years)) return false; // open-ended → current car
  const found = (years.match(/\d{4}/g) || []).map(Number);
  if (found.length === 0) return false; // no year info → leave it
  return Math.max(...found) < 2018;
}

/** True if a catalogue row should be hidden from customer-facing listings. */
export function isHiddenRow(row: AnyRow): boolean {
  return isHiddenOpfRow(row);
}
