"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import makesModels from "@/data/makesModels.json";
import { ArrowRight, ChevronDown } from "./icons";

// catalogue row: [make, model, variant, years, product, price, bodyType, modelCode, material]
type Row = [string, string, string, string, string, number, string, string, string];

const MAKES = Object.keys(makesModels as Record<string, string[]>);

// "Find by vehicle" filter that sits on the left of the custom-build showcase.
// Mirrors the shop catalogue's filters (all derived from the sheet so only real
// values show) and jumps straight into /shop with the chosen selection.
export default function ExhaustFinderMini() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [code, setCode] = useState("");
  const [body, setBody] = useState("");
  const [material, setMaterial] = useState("");
  const [variant, setVariant] = useState("");
  const [years, setYears] = useState("");
  const [type, setType] = useState("");
  // Open by default on mobile (user can collapse it); always expanded on desktop.
  const [open, setOpen] = useState(true);

  useEffect(() => {
    fetch("/data/catalogue.json")
      .then((r) => r.json())
      .then((d: Row[]) => setRows(d))
      .catch(() => {});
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

  function find() {
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (model) params.set("model", model);
    if (code) params.set("code", code);
    if (body) params.set("body", body);
    if (material) params.set("material", material);
    if (variant) params.set("variant", variant);
    if (years) params.set("years", years);
    if (type) params.set("type", type);
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  }

  const hasFilters = make || model || code || body || material || variant || years || type;

  return (
    <div className="space-y-3 rounded-none border border-border bg-surface p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start justify-between gap-3 text-left lg:pointer-events-none"
        aria-expanded={open}
      >
        <div>
          <span className="eyebrow">Find yours</span>
          <h3 className="font-display text-xl uppercase text-foreground">
            Find By Vehicle
          </h3>
          <p className="mt-1 text-sm text-muted">
            Pick your car to see the systems and pricing we build for it.
          </p>
        </div>
        <ChevronDown
          width={20}
          height={20}
          className={`mt-1 shrink-0 text-muted transition-transform lg:hidden ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className={`space-y-3 lg:block ${open ? "block" : "hidden"}`}>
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
        placeholder={make ? "All materials" : "Select a make first"}
        disabled={!make}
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

      <button
        onClick={find}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-extrabold uppercase tracking-wider text-white transition hover:gap-3"
      >
        Find exhausts
        <ArrowRight width={16} height={16} />
      </button>

      {hasFilters && (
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
          }}
          className="w-full rounded-lg border border-border py-2.5 text-sm font-semibold text-accent transition hover:border-accent"
        >
          Clear filters
        </button>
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
