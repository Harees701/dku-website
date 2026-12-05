"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import makesModels from "@/data/makesModels.json";
import { vehicleImage } from "@/lib/vehicleImage";
import { isHiddenRow } from "@/lib/catalogueFilters";
import { groupRows, type CatRow } from "@/lib/systemGroups";
import SystemCard from "./SystemCard";
import { ArrowRight } from "./icons";

const MAKES = Object.keys(makesModels as Record<string, string[]>);

type Build = { car: string; label: string; image: string };

// The custom-build page's own finder + results. Unlike the shop, picking a car
// shows its systems as FITTED bespoke builds (fitted price, enquire CTA, no
// supply-only, no basket) in a distinct presentation.
export default function CustomBuilder({ builds }: { builds: Build[] }) {
  const [rows, setRows] = useState<CatRow[]>([]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  useEffect(() => {
    fetch("/data/catalogue.json")
      .then((r) => r.json())
      .then((d: CatRow[]) => setRows(d))
      .catch(() => {});
  }, []);

  const models = make ? (makesModels as Record<string, string[]>)[make] || [] : [];
  const selected = make && model;

  const groups = useMemo(() => {
    if (!selected) return [];
    const mine = rows.filter(
      (r) => r[0] === make && r[1] === model && !isHiddenRow(r)
    );
    return groupRows(mine);
  }, [rows, make, model, selected]);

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
            }}
            options={MAKES}
            placeholder="Select a make"
          />
          <Select
            label="Model"
            value={model}
            onChange={setModel}
            options={models}
            placeholder={make ? "All models" : "Select a make first"}
            disabled={!make}
          />
          {selected && (
            <button
              onClick={() => {
                setMake("");
                setModel("");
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
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {groups.map((g) => (
                  <SystemCard
                    key={g.key}
                    family={g.family}
                    make={g.make}
                    model={g.model}
                    variant={g.variant}
                    years={g.years}
                    image={vehicleImage(g.make, g.product, g.model, g.variant)}
                    variants={g.variants}
                    hasTips={g.hasTips}
                    hasValveOption={g.hasValveOption}
                    fittedOnly
                  />
                ))}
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
                builds. Pick your car on the left, or tap any to inquire.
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
