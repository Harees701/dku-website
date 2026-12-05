"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import makesModels from "@/data/makesModels.json";
import { vehicleImage, exhaustWhiteImage } from "@/lib/vehicleImage";
import { isHiddenRow } from "@/lib/catalogueFilters";
import { Cart, ChevronDown } from "./icons";

// catalogue row: [make, model, variant, years, product, price, bodyType, modelCode, material]
type Row = [string, string, string, string, string, number, string, string, string];

const MAKES = Object.keys(makesModels as Record<string, string[]>);

const PAGE = 48;

export default function ShopCatalogue({ headerSlot }: { headerSlot?: ReactNode }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [code, setCode] = useState("");
  const [body, setBody] = useState("");
  const [material, setMaterial] = useState("");
  const [variant, setVariant] = useState("");
  const [years, setYears] = useState("");
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(PAGE);
  // Open by default on mobile (user can collapse it); always expanded on desktop.
  const [filtersOpen, setFiltersOpen] = useState(true);

  // Allow deep links like /shop?make=BMW&model=M140i (used by the finder and the
  // popular-builds cards). Reacts to search-param changes so same-page navigation
  // (finder on the shop page itself) still updates the catalogue.
  const searchParams = useSearchParams();
  useEffect(() => {
    const m = searchParams.get("make");
    setMake(m && MAKES.includes(m) ? m : "");
    setModel(searchParams.get("model") ?? "");
    setType(searchParams.get("type") ?? "");
    setCode(searchParams.get("code") ?? "");
    setBody(searchParams.get("body") ?? "");
    setMaterial(searchParams.get("material") ?? "");
    setVariant(searchParams.get("variant") ?? "");
    setYears(searchParams.get("years") ?? "");
  }, [searchParams]);

  useEffect(() => {
    fetch("/data/catalogue.json")
      .then((r) => r.json())
      .then((d: Row[]) => {
        setRows(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const models = make ? (makesModels as Record<string, string[]>)[make] || [] : [];

  const codeOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[7]) set.add(r[7]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const bodyOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[6]) set.add(r[6]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const materialOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[8]) set.add(r[8]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const variantOptions = useMemo(() => {
    if (!make) return [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[2]) set.add(r[2]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const yearsOptions = useMemo(() => {
    if (!make) return [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (variant && r[2] !== variant) continue;
      if (r[3]) set.add(r[3]);
    }
    return [...set].sort();
  }, [rows, make, model, variant]);

  // Products/systems derived from the sheet for the current selection.
  const systemOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (variant && r[2] !== variant) continue;
      if (years && r[3] !== years) continue;
      if (r[4]) set.add(r[4]);
    }
    return [...set].sort();
  }, [rows, make, model, variant, years]);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (isHiddenRow(r)) return false;
      if (make && r[0] !== make) return false;
      if (model && r[1] !== model) return false;
      if (code && r[7] !== code) return false;
      if (body && r[6] !== body) return false;
      if (material && r[8] !== material) return false;
      if (variant && r[2] !== variant) return false;
      if (years && r[3] !== years) return false;
      if (type && r[4] !== type) return false;
      if (ql) {
        const hay = `${r[0]} ${r[1]} ${r[2]} ${r[3]} ${r[4]} ${r[6]} ${r[7]} ${r[8]}`.toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
  }, [rows, make, model, code, body, material, variant, years, type, q]);

  useEffect(() => setLimit(PAGE), [make, model, code, body, material, variant, years, type, q]);

  const shown = filtered.slice(0, limit);

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
      {/* Left sidebar: filters */}
      <aside className="mb-8 lg:mb-0">
        <div className="rounded-none border border-border bg-surface lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <div className="space-y-3 p-5">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className="flex w-full items-center justify-between text-left lg:pointer-events-none"
            aria-expanded={filtersOpen}
          >
            <h3 className="font-display text-lg text-foreground">Filter</h3>
            <ChevronDown
              width={20}
              height={20}
              className={`text-muted transition-transform lg:hidden ${
                filtersOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          <div className={`space-y-3 lg:block ${filtersOpen ? "block" : "hidden"}`}>
        <Select
          label="Make"
          value={make}
          onChange={(v) => {
            setMake(v);
            setModel("");
            setCode("");
            setBody("");
            setMaterial("");
            setVariant("");
            setYears("");
            setType("");
          }}
          options={MAKES}
          placeholder="All makes"
        />
        <Select
          label="Model"
          value={model}
          onChange={(v) => {
            setModel(v);
            setCode("");
            setBody("");
            setMaterial("");
            setVariant("");
            setYears("");
            setType("");
          }}
          options={models}
          placeholder={make ? "All models" : "Select a make first"}
          disabled={!make}
        />
        <Select
          label="Model Code"
          value={code}
          onChange={setCode}
          options={codeOptions}
          placeholder={make ? "All model codes" : "Select a make first"}
          disabled={!make}
        />
        <Select
          label="Body Type"
          value={body}
          onChange={setBody}
          options={bodyOptions}
          placeholder={make ? "All body types" : "Select a make first"}
          disabled={!make}
        />
        <Select
          label="Material"
          value={material}
          onChange={setMaterial}
          options={materialOptions}
          placeholder="All materials"
        />
        <Select
          label="Variant"
          value={variant}
          onChange={(v) => {
            setVariant(v);
            setYears("");
          }}
          options={variantOptions}
          placeholder={make ? "All variants" : "Select a make first"}
          disabled={!make}
        />
        <Select
          label="Year"
          value={years}
          onChange={setYears}
          options={yearsOptions}
          placeholder={make ? "All years" : "Select a make first"}
          disabled={!make}
        />
        <Select
          label="Product"
          value={type}
          onChange={setType}
          options={systemOptions}
          placeholder="All products"
        />
        <label className="block">
          <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">
            Search
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. M140i, valve, titanium"
            className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none ring-accent/40 transition focus:ring-2"
          />
        </label>

          {(make || model || code || body || material || variant || years || type || q) && (
            <button
              onClick={() => {
                setMake("");
                setModel("");
                setCode("");
                setBody("");
                setMaterial("");
                setVariant("");
                setYears("");
                setType("");
                setQ("");
              }}
              className="w-full rounded-lg border border-border py-2.5 text-sm font-semibold text-accent transition hover:border-accent"
            >
              Clear filters
            </button>
          )}
          </div>
          </div>
        </div>
      </aside>

      {/* Right: results */}
      <div>
        {/* Popular builds only show when no filter/search is active — once the
            visitor starts narrowing down, get out of the way and show results. */}
        {!(make || model || code || body || material || variant || years || type || q) &&
          headerSlot}
        <p className="mb-6 text-sm text-muted">
          {loading
            ? "Loading catalogue…"
            : `${filtered.length.toLocaleString()} ${
                filtered.length === 1 ? "product" : "products"
              }`}
        </p>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((r, i) => (
          <div
            key={i}
            className="group flex h-full flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src={vehicleImage(r[0], r[4], r[1], r[2])}
                alt={`${r[0]} ${r[1]} ${r[4]}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              {/* Hover: cross-fade to the exhaust system on a white background.
                  PLACEHOLDER render for now — swap per-car renders in later. */}
              <Image
                src={exhaustWhiteImage(r[0], r[1], r[2])}
                alt={`${r[0]} ${r[4]} exhaust system`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute left-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs uppercase tracking-wider text-white/90">
                {r[0]}
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-1.5 pt-6 text-[0.6rem] uppercase tracking-wider text-white/50 transition-opacity duration-500 group-hover:opacity-0">
                Image for illustration purposes only
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-base uppercase leading-tight text-foreground">
                {r[4]}
                {r[8] === "Titanium" && (
                  <span className="text-accent"> · Titanium</span>
                )}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {r[1]}
                {r[2] ? ` · ${r[2]}` : ""}
                {r[3] ? ` · ${r[3]}` : ""}
              </p>
              <p className="mt-3 text-lg font-bold text-accent">
                {r[5] ? `£${r[5].toLocaleString()}` : "POA"}
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-semibold text-foreground transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"
              >
                <Cart width={16} height={16} /> Enquire
              </a>
            </div>
          </div>
        ))}
      </div>

      {shown.length < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-full border border-border px-8 py-3 text-sm font-extrabold text-foreground transition hover:border-accent hover:bg-accent hover:text-white"
          >
            Load more ({(filtered.length - shown.length).toLocaleString()} more)
          </button>
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <p className="mt-10 rounded-none border border-border bg-surface px-6 py-10 text-center text-muted">
          No products match those filters. Try clearing some, or{" "}
          <a href="/contact" className="text-accent">
            ask us for a custom build
          </a>
          .
        </p>
      )}
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">
        {label}
      </span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none ring-accent/40 transition focus:ring-2 disabled:opacity-50"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
