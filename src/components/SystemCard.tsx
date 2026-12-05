"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Cart, Play, Instagram, TikTok } from "./icons";
import { isOffRoadFamily } from "@/lib/systemGroups";
import { mediaFor } from "@/lib/soundClip";

// One "system" per car (e.g. Cat-Back System) collapsing what used to be many
// separate product cards. Dropdowns pick material / valve / tip finish / fitting
// and the price updates live.

export type SystemVariant = {
  material: string; // "Stainless Steel" | "Titanium"
  valve: "fixed" | "valve"; // valve-control or not (cat-back family only)
  price: number; // supply-only base price
  fitting: number; // fitting add-on at Walsall / Cardiff
  tipTier: "std" | "premium";
};

const TIP_UPCHARGE = {
  std: { "Black ceramic": 95, "Burnt titanium": 145, "Carbon shroud": 195 },
  premium: { "Black ceramic": 150, "Burnt titanium": 195, "Carbon shroud": 275 },
} as const;

const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

export default function SystemCard({
  family,
  make,
  model,
  variant,
  years,
  image,
  variants,
  hasTips,
  hasValveOption,
  fittedOnly = false,
}: {
  family: string;
  make: string;
  model: string;
  variant: string;
  years: string;
  image: string;
  variants: SystemVariant[];
  hasTips: boolean;
  hasValveOption: boolean;
  /** Custom-build mode: always fitted (no supply-only option), bespoke CTA. */
  fittedOnly?: boolean;
}) {
  const materials = useMemo(
    () => [...new Set(variants.map((v) => v.material))].sort((a) => (a === "Stainless Steel" ? -1 : 1)),
    [variants]
  );
  const media = mediaFor(make, model);

  const [material, setMaterial] = useState(materials[0]);
  const [valve, setValve] = useState<"fixed" | "valve">("fixed");
  const [tip, setTip] = useState<"Polished" | "Black ceramic" | "Burnt titanium" | "Carbon shroud">("Polished");

  // Find the base variant for the current material + valve selection (fall back
  // to the same material / anything if the exact combo doesn't exist).
  const base =
    variants.find((v) => v.material === material && (!hasValveOption || v.valve === valve)) ||
    variants.find((v) => v.material === material) ||
    variants[0];

  const tipUp = tip === "Polished" ? 0 : TIP_UPCHARGE[base.tipTier][tip];
  // Custom-build cards are quoted fitted; shop cards are supply-only.
  const fit = fittedOnly ? base.fitting : 0;
  const total = base.price + tipUp + fit;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50">
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={image}
          alt={`${make} ${model} ${family}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs uppercase tracking-wider text-white/90">
          {make}
        </span>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-1.5 pt-6 text-[0.6rem] uppercase tracking-wider text-white/50">
          Image for illustration purposes only
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base uppercase leading-tight text-foreground">
          {family}
          {material === "Titanium" && <span className="text-accent"> · Titanium</span>}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {model}
          {variant ? ` · ${variant}` : ""}
          {years ? ` · ${years}` : ""}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {materials.length > 1 && (
            <Mini label="Material" value={material} onChange={(v) => setMaterial(v)} options={materials} />
          )}
          {hasValveOption && (
            <Mini
              label="Valve"
              value={valve}
              onChange={(v) => setValve(v as "fixed" | "valve")}
              options={["fixed", "valve"]}
              display={{ fixed: "Fixed", valve: "Valve control" }}
            />
          )}
          {hasTips && (
            <Mini
              label="Tip finish"
              value={tip}
              onChange={(v) => setTip(v as typeof tip)}
              options={["Polished", "Black ceramic", "Burnt titanium", "Carbon shroud"]}
              display={{
                Polished: "Polished (inc.)",
                "Black ceramic": `Black ceramic +£${TIP_UPCHARGE[base.tipTier]["Black ceramic"]}`,
                "Burnt titanium": `Burnt titanium +£${TIP_UPCHARGE[base.tipTier]["Burnt titanium"]}`,
                "Carbon shroud": `Carbon shroud +£${TIP_UPCHARGE[base.tipTier]["Carbon shroud"]}`,
              }}
            />
          )}
        </div>

        <p className="mt-3 text-lg font-bold text-accent">from {gbp(total)}</p>
        <p className="-mt-1 text-[0.7rem] text-muted">
          inc VAT{fittedOnly ? " · built & fitted at Walsall / Cardiff" : ""}
        </p>
        {isOffRoadFamily(family) && (
          <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-500">
            Track / off-road use only · not UK road-legal
          </p>
        )}

        {media && (media.yt || media.ig || media.tt) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            {media.yt && (
              <a
                href={media.yt}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
              >
                <Play width={15} height={15} /> Listen
              </a>
            )}
            {media.ig && (
              <a
                href={media.ig}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Watch on Instagram"
                className="inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-accent"
              >
                <Instagram width={15} height={15} /> Insta
              </a>
            )}
            {media.tt && (
              <a
                href={media.tt}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Watch on TikTok"
                className="inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-accent"
              >
                <TikTok width={14} height={14} /> TikTok
              </a>
            )}
          </div>
        )}

        <a
          href="#enquire"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-semibold text-foreground transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"
        >
          {fittedOnly ? "Enquire about this build" : (
            <>
              <Cart width={16} height={16} /> Enquire
            </>
          )}
        </a>
      </div>
    </div>
  );
}

function Mini({
  label,
  value,
  onChange,
  options,
  display,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  display?: Record<string, string>;
}) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-[0.6rem] uppercase tracking-wider text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-lg border border-border bg-surface px-2 text-xs text-foreground outline-none ring-accent/40 transition focus:ring-2"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {display?.[o] ?? o}
          </option>
        ))}
      </select>
    </label>
  );
}
