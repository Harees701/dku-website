"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import toys from "@/data/toys.json";
import { ArrowRight } from "./icons";

type Toy = { name: string; price: number | null; cat: string; img: string };
const products = toys as Toy[];

// Dark-theme accessories slider for the homepage, mirroring NewsCarousel's UX.
export default function AccessoriesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.children.length - 1;
    const idx = Math.max(0, Math.min(i, max));
    const card = track.children[idx] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const cc = c.offsetLeft - track.offsetLeft + c.clientWidth / 2;
        const d = Math.abs(cc - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <Link
            key={p.name}
            href="/toys-accessories"
            className="group w-[70%] shrink-0 snap-center overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50 sm:w-[38%] lg:w-[23%]"
          >
            <div className="relative aspect-square bg-white">
              <Image
                src={p.img}
                alt={p.name}
                fill
                sizes="(max-width: 640px) 70vw, (max-width: 1024px) 38vw, 23vw"
                className="object-contain p-4 transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[0.6rem] uppercase tracking-wider text-white/90">
                {p.cat}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-display line-clamp-2 text-sm uppercase leading-tight text-foreground">
                {p.name}
              </h3>
              <p className="mt-2 text-base font-bold text-accent">
                {p.price ? `£${p.price.toFixed(2)}` : "POA"}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Prev / next arrows */}
      <button
        onClick={() => scrollToIndex(active - 1)}
        aria-label="Previous"
        className="absolute left-2 top-[32%] flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur transition hover:bg-accent"
      >
        <ArrowRight width={20} height={20} className="rotate-180" />
      </button>
      <button
        onClick={() => scrollToIndex(active + 1)}
        aria-label="Next"
        className="absolute right-2 top-[32%] flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur transition hover:bg-accent"
      >
        <ArrowRight width={20} height={20} />
      </button>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {products.map((p, i) => (
          <button
            key={p.name}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              active === i ? "w-10 bg-accent" : "w-8 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
