"use client";

import Image from "next/image";
import { useState } from "react";

// Hero product image + a Gold / Black / Chrome tip-finish selector. Selecting a
// finish swaps the hero photo to the matching recoloured variant (generated
// from the gold original: <base>-black.webp / <base>-chrome.webp), so the
// customer sees the tip colour change on the actual car.
type Finish = { key: "" | "black" | "chrome"; label: string; swatch: string };

const FINISHES: Finish[] = [
  {
    key: "",
    label: "Satin Gold",
    swatch: "linear-gradient(135deg,#f4d27a,#b8860b 55%,#8a6508)",
  },
  {
    key: "black",
    label: "Black",
    swatch: "linear-gradient(135deg,#4a4a4a,#111 60%,#000)",
  },
  {
    key: "chrome",
    label: "Chrome",
    swatch: "linear-gradient(135deg,#ffffff,#c7ccd1 45%,#8a9099)",
  },
];

export default function TipFinishHero({
  base,
  alt,
  finishes = false,
}: {
  base: string;
  alt: string;
  /** Show the Gold/Black/Chrome tip picker (only where recoloured variants
   *  exist — the BMW M photos). When false, just the photo is shown. */
  finishes?: boolean;
}) {
  const [finish, setFinish] = useState<Finish["key"]>("");
  // Recoloured tip variants carry a "-v2" version in the filename so updated
  // renders bust the browser/Next image cache (bump when regenerating).
  const src =
    finishes && finish ? base.replace(/\.webp$/, `-${finish}-v2.webp`) : base;

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none border border-white/10 shadow-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover animate-[fadein_.35s_ease]"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-1.5 pt-8 text-center text-[0.6rem] uppercase tracking-wider text-white/55">
          Image for illustration purposes only
        </span>
      </div>

      {/* Tip-finish selector — only where recoloured variants exist */}
      {finishes && (
      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs uppercase tracking-wider text-white/50">
          Tip finish
        </span>
        <div className="flex gap-2">
          {FINISHES.map((f) => {
            const active = f.key === finish;
            return (
              <button
                key={f.key || "gold"}
                type="button"
                onClick={() => setFinish(f.key)}
                aria-pressed={active}
                title={f.label}
                className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-accent bg-accent/15 text-white"
                    : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                }`}
              >
                <span
                  className={`h-4 w-4 rounded-full ring-1 ring-black/30 ${
                    active ? "outline outline-2 outline-accent outline-offset-1" : ""
                  }`}
                  style={{ background: f.swatch }}
                />
                {f.label}
              </button>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
}
