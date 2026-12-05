"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { popularBuilds, type PopularBuild } from "@/lib/popularBuilds";
import { soundClipFor } from "@/lib/soundClip";
import { ArrowRight, Play } from "./icons";

// The cars DKU is known for, shown prominently so visitors see familiar,
// desirable builds the moment they land. Two modes:
//  - "shop":   each card deep-links to that car in the catalogue (real pricing)
//  - "custom": each card is an "Inquire Now" for a custom build (href = #enquire
//              on the page, or /contact as a fallback)
export default function PopularBuilds({
  variant = "shop",
  heading = "Most Popular",
  sub,
  inquireHref = "#enquire",
  limit,
  columns = 3,
  viewAllHref,
  carousel = false,
}: {
  variant?: "shop" | "custom";
  heading?: string;
  sub?: string;
  inquireHref?: string;
  /** Cap the number of cards shown; picks a varied set (one per make+model
   *  first, then tops up) so the strip stays short and diverse. */
  limit?: number;
  /** Max grid columns on desktop (2 when sitting in a narrower side column). */
  columns?: 2 | 3;
  /** Optional "View all →" link in the header. */
  viewAllHref?: string;
  /** Render as a horizontal swipe carousel instead of a grid. */
  carousel?: boolean;
}) {
  let builds = popularBuilds;
  if (limit) {
    // Round-robin across makes so the strip is a varied mix of brands, not
    // several of the same make grouped together.
    const byMake = new Map<string, PopularBuild[]>();
    for (const b of popularBuilds) {
      const q = byMake.get(b.make) ?? [];
      q.push(b);
      byMake.set(b.make, q);
    }
    const queues = [...byMake.values()];
    const out: PopularBuild[] = [];
    let added = true;
    while (out.length < limit && added) {
      added = false;
      for (const q of queues) {
        const next = q.shift();
        if (next) {
          out.push(next);
          added = true;
          if (out.length >= limit) break;
        }
      }
    }
    builds = out;
  }

  // Auto-advance the carousel every few seconds (pauses on hover/touch).
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!carousel) return;
    const el = scrollRef.current;
    if (!el) return;
    let paused = false;
    const pause = () => (paused = true);
    const resume = () => (paused = false);
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    const id = setInterval(() => {
      if (paused) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({
        left: atEnd ? 0 : el.scrollLeft + el.clientWidth * 0.85,
        behavior: "smooth",
      });
    }, 3500);
    return () => {
      clearInterval(id);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
    };
  }, [carousel]);

  const scrollByCard = (dir: number) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="mb-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Fan favourites</span>
          <h2 className="font-display text-2xl uppercase text-foreground sm:text-3xl">
            {heading}
          </h2>
          {sub && <p className="mt-1 max-w-xl text-sm text-muted">{sub}</p>}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="group hidden shrink-0 items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5 sm:inline-flex"
          >
            View all <ArrowRight width={15} height={15} />
          </Link>
        )}
      </div>

      <div className="relative">
      {carousel && (
        <>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:hidden"
          >
            <ArrowRight width={18} height={18} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:hidden"
          >
            <ArrowRight width={18} height={18} />
          </button>
        </>
      )}
      <div
        ref={scrollRef}
        className={
          carousel
            ? "-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
            : `grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                columns === 3 ? "lg:grid-cols-3" : ""
              }`
        }
      >
        {builds.map((b) => {
          const href =
            variant === "custom"
              ? inquireHref
              : b.pageHref ??
                `/shop?make=${encodeURIComponent(b.make)}&model=${encodeURIComponent(b.model)}`;
          return (
            <Link
              key={b.car}
              href={href}
              className={`group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/40 ${
                carousel ? "w-[78%] shrink-0 snap-start sm:w-auto" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={b.image}
                  alt={b.car}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Tells the shopper what "View options" leads to: an off-the-
                    shelf order (Buy Online) or a bespoke workshop build. */}
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white ${
                    variant === "custom" ? "bg-[#7a0c0c]" : "bg-accent"
                  }`}
                >
                  {variant === "custom" ? "Custom Build" : "Buy Online"}
                </span>
                {soundClipFor(b.make, b.model) && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(soundClipFor(b.make, b.model), "_blank", "noopener");
                    }}
                    aria-label={`Listen to the ${b.car} exhaust`}
                    className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white transition hover:bg-accent"
                  >
                    <Play width={13} height={13} /> Listen
                  </button>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-accent">
                  {b.tag}
                </span>
                <h3 className="font-display mt-1 text-lg uppercase leading-tight text-foreground">
                  {b.car}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition group-hover:gap-2.5">
                  {variant === "custom" ? "Inquire now" : "View options"}
                  <ArrowRight width={15} height={15} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      </div>
    </section>
  );
}
