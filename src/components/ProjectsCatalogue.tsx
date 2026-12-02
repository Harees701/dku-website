"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import makesModels from "@/data/makesModels.json";
import { vehicleImage } from "@/lib/vehicleImage";
import { ArrowRight } from "./icons";

// catalogue row: [make, model, variant, years, product, price, bodyType, modelCode, material]
type Row = [string, string, string, string, string, number, string, string, string];

const MAKES = Object.keys(makesModels as Record<string, string[]>);

type Entry = { make: string; model: string; count: number; min: number };

const PAGE = 24;

export default function ProjectsCatalogue() {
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
    if (!make) return [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[7]) set.add(r[7]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const bodyOptions = useMemo(() => {
    if (!make) return [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[6]) set.add(r[6]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  const materialOptions = useMemo(() => {
    if (!make) return [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (r[8]) set.add(r[8]);
    }
    return [...set].sort();
  }, [rows, make, model]);

  // Variant options depend on the chosen make (+model); years depend on make
  // (+model +variant) — all derived from the catalogue so only real values show.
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

  // Systems are derived straight from the sheet (catalogue rows) for the current
  // selection, so only systems that actually exist are shown.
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

  // Collapse rows into one card per make+model.
  const entries = useMemo(() => {
    const map = new Map<string, Entry>();
    const ql = q.trim().toLowerCase();
    for (const r of rows) {
      if (make && r[0] !== make) continue;
      if (model && r[1] !== model) continue;
      if (code && r[7] !== code) continue;
      if (body && r[6] !== body) continue;
      if (material && r[8] !== material) continue;
      if (variant && r[2] !== variant) continue;
      if (years && r[3] !== years) continue;
      if (type && r[4] !== type) continue;
      if (ql && !`${r[0]} ${r[1]} ${r[7]} ${r[6]} ${r[8]}`.toLowerCase().includes(ql)) continue;
      const key = `${r[0]}|||${r[1]}`;
      const e = map.get(key);
      if (e) {
        e.count++;
        if (r[5] && (!e.min || r[5] < e.min)) e.min = r[5];
      } else {
        map.set(key, { make: r[0], model: r[1], count: 1, min: r[5] || 0 });
      }
    }
    return [...map.values()].sort(
      (a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model)
    );
  }, [rows, make, model, code, body, material, variant, years, type, q]);

  useEffect(() => setLimit(PAGE), [make, model, code, body, material, variant, years, type, q]);

  const shown = entries.slice(0, limit);

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
      {/* Left sidebar: filters */}
      <aside className="mb-8 lg:mb-0">
        <div className="space-y-3 rounded-none border border-border bg-surface p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <h3 className="font-display text-lg text-foreground">Filter</h3>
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
            label="System"
            value={type}
            onChange={setType}
            options={systemOptions}
            placeholder="All systems"
          />
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">
              Search
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search make or model…"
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
      </aside>

      {/* Right: results */}
      <div>
        <p className="mb-6 text-sm text-muted">
          {loading
            ? "Loading vehicles…"
            : `${entries.length.toLocaleString()} ${
                entries.length === 1 ? "vehicle" : "vehicles"
              }`}
        </p>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((e) => (
          <Link
            key={`${e.make}-${e.model}`}
            href={`/shop?make=${encodeURIComponent(e.make)}&model=${encodeURIComponent(e.model)}`}
            className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-none border border-border"
          >
            <Image
              src={vehicleImage(e.make, undefined, e.model)}
              alt={`${e.make} ${e.model}`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="absolute inset-0 object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {e.make}
            </span>
            <div className="relative p-6">
              <h3 className="font-display text-2xl uppercase leading-tight text-white">
                {e.model}
              </h3>
              <p className="mt-2 text-sm text-white/70">
                {e.count} exhaust {e.count === 1 ? "option" : "options"}
                {e.min ? ` · from £${e.min.toLocaleString()}` : ""}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                View options
                <ArrowRight
                  width={16}
                  height={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {shown.length < entries.length && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-full border border-border px-8 py-3 text-sm font-extrabold text-foreground transition hover:border-accent hover:bg-accent hover:text-white"
          >
            Load more ({(entries.length - shown.length).toLocaleString()} more)
          </button>
        </div>
      )}

      {!loading && entries.length === 0 && (
        <p className="mt-10 rounded-none border border-border bg-surface px-6 py-10 text-center text-muted">
          No vehicles match those filters.{" "}
          <a href="/contact" className="text-accent">
            Ask us about a custom build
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
