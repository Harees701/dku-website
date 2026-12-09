"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import makesModels from "@/data/makesModels.json";
import { vehicleImage } from "@/lib/vehicleImage";
import { isHiddenRow } from "@/lib/catalogueFilters";
import { groupRows, fuelType, type CatRow } from "@/lib/systemGroups";
import SystemCard from "./SystemCard";
import { ArrowRight, ChevronDown } from "./icons";

const MAKES = Object.keys(makesModels as Record<string, string[]>);

type Build = { car: string; label: string; image: string };

// The custom-build page's own finder + results. Unlike the shop, picking a car
// shows its systems as FITTED bespoke builds (fitted price, enquire CTA, no
// supply-only, no basket) in a distinct presentation.
export default function CustomBuilder({ builds }: { builds: Build[] }) {
  const [rows, setRows] = useState<CatRow[]>([]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [engine, setEngine] = useState(""); // engine size
  const [variant, setVariant] = useState("");
  const [fuel, setFuel] = useState(""); // Petrol / Diesel / Hybrid
  // Advanced filters live under an "Extras" expander on mobile so the finder
  // stays short and the results are visible (always shown on desktop).
  const [extrasOpen, setExtrasOpen] = useState(false);

  useEffect(() => {
    fetch("/data/catalogue.json")
      .then((r) => r.json())
      .then((d: CatRow[]) => setRows(d))
      .catch(() => {});
  }, []);

  // Reveal Extras if an advanced filter is active so it isn't hidden on mobile.
  useEffect(() => {
    if (engine || fuel || variant) setExtrasOpen(true);
  }, [engine, fuel, variant]);

  const models = make ? (makesModels as Record<string, string[]>)[make] || [] : [];
  const selected = make && model;

  // Rows for the chosen car (before the finer code/variant/fuel filters) — used
  // to build the dropdown option lists so only real values show.
  const carRows = useMemo(
    () => rows.filter((r) => r[0] === make && r[1] === model && !isHiddenRow(r)),
    [rows, make, model]
  );
  const engineOptions = useMemo(
    () => [...new Set(carRows.map((r) => r[11] as string).filter(Boolean))].sort(),
    [carRows]
  );
  const variantOptions = useMemo(
    () =>
      [...new Set(
        carRows
          .filter((r) => (!engine || r[11] === engine) && (!fuel || fuelType(r[2]) === fuel))
          .map((r) => r[2])
          .filter(Boolean)
      )].sort(),
    [carRows, engine, fuel]
  );
  const fuelOptions = useMemo(
    () => [...new Set(carRows.map((r) => fuelType(r[2])))].sort(),
    [carRows]
  );

  const groups = useMemo(() => {
    if (!selected) return [];
    const mine = carRows.filter(
      (r) =>
        (!engine || r[11] === engine) &&
        (!variant || r[2] === variant) &&
        (!fuel || fuelType(r[2]) === fuel)
    );
    return groupRows(mine);
  }, [carRows, selected, engine, variant, fuel]);

  // Mobile: results are a left/right swipe carousel (same as the shop); sm+ grid.
  const resultsRef = useRef<HTMLDivElement>(null);
  const scrollResults = (dir: number) => {
    const el = resultsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-8">
      {/* Left: finder */}
      <aside className="mb-8 lg:mb-0">
        <div className="space-y-3 rounded-none border border-border bg-surface p-5 lg:sticky lg:top-24">
          <div>
            <span className="eyebrow">Build yours</span>
            <h3 className="font-display text-xl uppercase text-foreground">
              Find Your Car
            </h3>
            <p className="mt-1 text-sm text-muted">
              Pick your car to see the custom systems we build for it — every price
              is built &amp; fitted at our workshops.
            </p>
          </div>
          <Select
            label="Make"
            value={make}
            onChange={(v) => {
              setMake(v);
              setModel("");
              setEngine("");
              setVariant("");
              setFuel("");
            }}
            options={MAKES}
            placeholder="Select a make"
          />
          <Select
            label="Model"
            value={model}
            onChange={(v) => {
              setModel(v);
              setEngine("");
              setVariant("");
              setFuel("");
            }}
            options={models}
            placeholder={make ? "All models" : "Select a make first"}
            disabled={!make}
          />
          {/* Advanced filters — tucked into "Extras" on mobile so the finder
              stays short; always shown on desktop. */}
          <button
            type="button"
            onClick={() => setExtrasOpen((o) => !o)}
            aria-expanded={extrasOpen}
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted transition hover:border-accent hover:text-foreground lg:hidden"
          >
            <span>Extras · engine, fuel, variant</span>
            <ChevronDown
              width={16}
              height={16}
              className={`shrink-0 transition-transform ${extrasOpen ? "rotate-180" : ""}`}
            />
          </button>
          <div className={`space-y-3 lg:block ${extrasOpen ? "block" : "hidden"}`}>
            <Select
              label="Engine"
              value={engine}
              onChange={(v) => {
                setEngine(v);
                setVariant("");
              }}
              options={engineOptions}
              placeholder={selected ? "All engines" : "Select a model first"}
              disabled={!selected || engineOptions.length === 0}
            />
            <Select
              label="Fuel Type"
              value={fuel}
              onChange={(v) => {
                setFuel(v);
                setVariant("");
              }}
              options={fuelOptions}
              placeholder={selected ? "All fuel types" : "Select a model first"}
              disabled={!selected || fuelOptions.length === 0}
            />
            <Select
              label="Variant"
              value={variant}
              onChange={setVariant}
              options={variantOptions}
              placeholder={selected ? "All variants" : "Select a model first"}
              disabled={!selected || variantOptions.length === 0}
            />
          </div>
          {selected && (
            <button
              onClick={() => {
                setMake("");
                setModel("");
                setEngine("");
                setVariant("");
                setFuel("");
              }}
              className="w-full rounded-lg border border-border py-2.5 text-sm font-semibold text-accent transition hover:border-accent"
            >
              Back to featured builds
            </button>
          )}
          <a
            href="#enquire"
            className="block w-full rounded-lg bg-accent py-2.5 text-center text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-accent-hot"
          >
            Enquire for a quote
          </a>
        </div>
      </aside>

      {/* Right: fitted results when a car is picked, else featured builds */}
      <div>
        {selected ? (
          <>
            <div className="mb-6">
              <span className="eyebrow">Built &amp; fitted · {make}</span>
              <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
                {model} Custom Builds
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                {groups.length} system{groups.length === 1 ? "" : "s"} we build for
                the {make} {model} — hand-fabricated and fitted at Walsall or
                Cardiff. Prices include VAT and fitting; options below.
              </p>
            </div>
            {groups.length > 0 ? (
              <div className="relative">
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
                  {groups.map((g) => (
                    <div key={g.key} className="w-[82%] shrink-0 snap-start sm:w-auto sm:shrink">
                      <SystemCard
                        family={g.family}
                        make={g.make}
                        model={g.model}
                        variant={g.variant}
                        years={g.years}
                        engine={g.engine}
                        image={vehicleImage(g.make, g.product, g.model, g.variant)}
                        variants={g.variants}
                        hasTips={g.hasTips}
                        hasValveOption={g.hasValveOption}
                        fittedOnly
                        enquireHref="#enquire"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="rounded-none border border-border bg-surface px-6 py-10 text-center text-muted">
                We haven&apos;t catalogued the {make} {model} yet — but we build
                custom systems for almost anything.{" "}
                <a href="#enquire" className="text-accent">
                  Enquire and we&apos;ll quote it.
                </a>
              </p>
            )}
          </>
        ) : (
          <>
            <div className="mb-6">
              <span className="eyebrow">Featured &amp; popular</span>
              <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
                Our Builds
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                A mix of the cars we&apos;re asked for most and our featured custom
                builds. Pick your car on the left, or tap any to enquire.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {builds.map((p) => (
                <Link
                  key={p.car}
                  href="#enquire"
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-none border border-border"
                >
                  <Image
                    src={p.image}
                    alt={`${p.car} — ${p.label}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="absolute inset-0 object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="relative p-5">
                    <span className="eyebrow">{p.car}</span>
                    <h3 className="font-display mt-1.5 text-lg uppercase leading-tight text-white">
                      {p.label}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Custom dropdown (not a native <select>) so a long variant list stays a short,
// scrollable panel on mobile instead of an OS picker that fills the screen.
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
