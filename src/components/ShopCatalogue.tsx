"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import makesModels from "@/data/makesModels.json";
import { vehicleImage } from "@/lib/vehicleImage";
import { isHiddenRow } from "@/lib/catalogueFilters";
import { ChevronDown } from "./icons";
import SystemCard from "./SystemCard";
import { groupRows, familyOf, type CatRow } from "@/lib/systemGroups";

type Row = CatRow;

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
  // Advanced filters live under an "Extras" expander on mobile so the results
  // stay visible without scrolling past the whole panel (always shown on desktop).
  const [extrasOpen, setExtrasOpen] = useState(false);

  // Allow deep links like /shop?make=BMW&model=M140i (used by the finder and the
  // popular-builds cards). Reacts to search-param changes so same-page navigation
  // (finder on the shop page itself) still updates the catalogue.
  const searchParams = useSearchParams();
  useEffect(() => {
    const m = searchParams.get("make");
    setMake(m && MAKES.includes(m) ? m : "");
    setModel(searchParams.get("model") ?? "");
    setQ(searchParams.get("q") ?? "");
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

  // System families for the current selection — the compliant display labels
  // (Motorsport Downpipe, OPF/GPF Bore Pipe …), never the raw "DELETE"/"DECAT"
  // catalogue strings.
  const systemOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (variant && r[2] !== variant) continue;
      if (years && r[3] !== years) continue;
      if (isHiddenRow(r)) continue;
      if (r[4]) set.add(familyOf(r[4]));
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
      if (type && familyOf(r[4]) !== type) return false;
      if (ql) {
        // Search on the compliant family label, not the raw "DELETE/DECAT" string.
        const hay = `${r[0]} ${r[1]} ${r[2]} ${r[3]} ${familyOf(r[4])} ${r[6]} ${r[7]} ${r[8]}`.toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
  }, [rows, make, model, code, body, material, variant, years, type, q]);

  // Group filtered rows into one card per car + system family (shared logic).
  const groups = useMemo(() => groupRows(filtered), [filtered]);

  useEffect(() => setLimit(PAGE), [make, model, code, body, material, variant, years, type, q]);
  // If an advanced filter is active (e.g. via a deep link), reveal Extras so it
  // isn't hidden on mobile.
  useEffect(() => {
    if (code || body || material || variant || years) setExtrasOpen(true);
  }, [code, body, material, variant, years]);

  const shown = groups.slice(0, limit);

  // Mobile: results are a left/right swipe carousel; sm+ is a grid.
  const resultsRef = useRef<HTMLDivElement>(null);
  const scrollResults = (dir: number) => {
    const el = resultsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
      {/* Left sidebar: filters */}
      <aside className="mb-8 lg:mb-0">
        <div className="rounded-none border border-border bg-surface lg:sticky lg:top-24">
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
          label="Product"
          value={type}
          onChange={setType}
          options={systemOptions}
          placeholder="All products"
        />

        {/* Advanced filters — tucked into "Extras" on mobile so the results are
            visible without scrolling past the whole panel; always shown on
            desktop where the sidebar has room. */}
        <button
          type="button"
          onClick={() => setExtrasOpen((o) => !o)}
          aria-expanded={extrasOpen}
          className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted transition hover:border-accent hover:text-foreground lg:hidden"
        >
          <span>Extras · code, body, material, variant, year</span>
          <ChevronDown
            width={16}
            height={16}
            className={`shrink-0 transition-transform ${extrasOpen ? "rotate-180" : ""}`}
          />
        </button>
        <div className={`space-y-3 lg:block ${extrasOpen ? "block" : "hidden"}`}>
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
        </div>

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
            : `${groups.length.toLocaleString()} ${
                groups.length === 1 ? "system" : "systems"
              }`}
        </p>

        {/* Results — swipe carousel on mobile, grid on sm+. One card per car +
            system family, with option dropdowns. */}
        <div className="relative">
          {/* Mobile-only prev/next arrows */}
          <button
            type="button"
            onClick={() => scrollResults(-1)}
            aria-label="Previous"
            className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:hidden"
          >
            <ChevronDown width={18} height={18} className="rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => scrollResults(1)}
            aria-label="Next"
            className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:hidden"
          >
            <ChevronDown width={18} height={18} className="-rotate-90" />
          </button>
          <div
            ref={resultsRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 xl:grid-cols-3"
          >
            {shown.map((g) => (
              <div key={g.key} className="w-[82%] shrink-0 snap-start sm:w-auto sm:shrink">
                <SystemCard
                  family={g.family}
                  make={g.make}
                  model={g.model}
                  variant={g.variant}
                  years={g.years}
                  image={vehicleImage(g.make, g.product, g.model, g.variant)}
                  variants={g.variants}
                  hasTips={g.hasTips}
                  hasValveOption={g.hasValveOption}
                />
              </div>
            ))}
          </div>
        </div>

        {shown.length < groups.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setLimit((l) => l + PAGE)}
              className="rounded-full border border-border px-8 py-3 text-sm font-extrabold text-foreground transition hover:border-accent hover:bg-accent hover:text-white"
            >
              Load more ({(groups.length - shown.length).toLocaleString()} more)
            </button>
          </div>
        )}

      {!loading && groups.length === 0 && (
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

// Custom dropdown (not a native <select>) so the options list has a capped,
// scrollable height — on mobile a native select with a long list (e.g. every
// variant for a make) opens an OS picker that fills the whole screen; this keeps
// it to a short scrollable panel instead.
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
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
  };

  return (
    <div className="block" ref={ref}>
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">
        {label}
      </span>
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 text-left text-sm outline-none ring-accent/40 transition focus:ring-2 disabled:opacity-50"
        >
          <span className={`truncate ${value ? "text-foreground" : "text-muted"}`}>
            {value || placeholder}
          </span>
          <ChevronDown
            width={18}
            height={18}
            className={`shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && !disabled && (
          <ul
            role="listbox"
            className="absolute left-0 right-0 z-30 mt-1 max-h-56 overflow-y-auto rounded-lg border border-border bg-surface py-1 shadow-xl"
          >
            <li>
              <button
                type="button"
                onClick={() => pick("")}
                className={`block w-full px-3 py-2 text-left text-sm transition hover:bg-accent/10 ${
                  value ? "text-muted" : "font-semibold text-accent"
                }`}
              >
                {placeholder}
              </button>
            </li>
            {options.map((o) => (
              <li key={o}>
                <button
                  type="button"
                  onClick={() => pick(o)}
                  className={`block w-full px-3 py-2 text-left text-sm transition hover:bg-accent/10 ${
                    o === value ? "bg-accent/10 font-semibold text-accent" : "text-foreground"
                  }`}
                >
                  {o}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
