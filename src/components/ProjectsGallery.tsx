"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/site";
import { ArrowRight, Close } from "./icons";

const KNOWN_MAKES = [
  "Mercedes-AMG",
  "Mercedes",
  "Volkswagen",
  "VW",
  "BMW",
  "Audi",
  "Alpina",
  "Lotus",
  "Porsche",
  "Mini",
  "Ford",
  "Vauxhall",
  "Volvo",
  "Bentley",
];

function makeOf(p: Project) {
  if (p.make) return p.make;
  return KNOWN_MAKES.find((m) => p.car.toLowerCase().startsWith(m.toLowerCase())) ?? p.car.split(" ")[0];
}
function modelOf(p: Project) {
  if (p.model) return p.model;
  const make = makeOf(p);
  return p.car.slice(make.length).trim() || p.car;
}
function serviceOf(p: Project) {
  return p.service ?? p.category;
}

// Facets are only shown when the dataset has 2+ distinct values for them,
// so new columns from the Shopify export (system/valve/transmission) light up
// automatically once they're populated.
const FACETS: { key: string; label: string; get: (p: Project) => string | undefined }[] = [
  { key: "make", label: "Make", get: makeOf },
  { key: "model", label: "Model", get: modelOf },
  { key: "service", label: "Service", get: serviceOf },
  { key: "system", label: "System", get: (p) => p.system },
  { key: "valve", label: "Valve", get: (p) => p.valve },
  { key: "transmission", label: "Transmission", get: (p) => p.transmission },
];

const PAGE = 24;

export default function ProjectsGallery({ items }: { items: Project[] }) {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);

  // Options per facet (only facets with >1 distinct value are rendered).
  const facetOptions = useMemo(() => {
    return FACETS.map((f) => {
      const values = new Set<string>();
      for (const p of items) {
        const v = f.get(p);
        if (v) values.add(v);
      }
      return { ...f, options: [...values].sort((a, b) => a.localeCompare(b)) };
    }).filter((f) => f.options.length > 1);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      for (const f of FACETS) {
        const sel = filters[f.key];
        if (sel && f.get(p) !== sel) return false;
      }
      if (q) {
        const hay = `${p.car} ${p.title} ${makeOf(p)} ${modelOf(p)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, filters, query]);

  const activeCount =
    Object.values(filters).filter(Boolean).length + (query ? 1 : 0);

  function setFacet(key: string, value: string) {
    setVisible(PAGE);
    setFilters((f) => {
      const next = { ...f };
      if (value) next[key] = value;
      else delete next[key];
      return next;
    });
  }
  function reset() {
    setFilters({});
    setQuery("");
    setVisible(PAGE);
  }

  const shown = filtered.slice(0, visible);

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-none border border-border bg-surface p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE);
            }}
            placeholder="Search car or build…"
            className="w-full rounded-lg border border-border bg-black/30 px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
          {facetOptions.map((f) => (
            <select
              key={f.key}
              value={filters[f.key] ?? ""}
              onChange={(e) => setFacet(f.key, e.target.value)}
              className="w-full rounded-lg border border-border bg-black/30 px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            >
              <option value="">All {f.label}</option>
              {f.options.map((o) => (
                <option key={o} value={o} className="bg-surface">
                  {o}
                </option>
              ))}
            </select>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "build" : "builds"}
            {activeCount > 0 && " match your filters"}
          </p>
          {activeCount > 0 && (
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-accent hover:text-foreground"
            >
              <Close width={14} height={14} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {shown.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          No builds match those filters. Try clearing some.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Link
              key={`${p.car}-${p.title}-${i}`}
              href={p.href}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-none border border-border"
            >
              <Image
                src={p.image}
                alt={`${p.car} — ${p.title}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="absolute inset-0 object-cover transition duration-700 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${p.accent} via-black/30`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {serviceOf(p)}
              </span>
              <div className="relative p-6">
                <span className="eyebrow">{p.car}</span>
                <h3 className="font-display mt-2 text-2xl uppercase text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.work.map((w) => (
                    <span
                      key={w}
                      className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs text-white/80"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {filtered.length > visible && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setVisible((v) => v + PAGE)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:bg-accent hover:text-white"
          >
            Load more
            <ArrowRight
              width={16}
              height={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      )}
    </div>
  );
}
