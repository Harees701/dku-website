"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";

// Horizontally scrollable services carousel with elongated pagination bars —
// mirrors the "Our Services" slider on dkuperformance.co.uk.
export default function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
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
    <div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s) => (
          <Link
            key={s.slug}
            href={s.href}
            className="group w-[86%] shrink-0 snap-center sm:w-[48%]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={s.image}
                alt={s.cardTitle}
                fill
                sizes="(max-width: 640px) 86vw, 48vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="font-display mt-5 text-2xl leading-tight text-foreground md:text-[1.9rem]">
              {s.cardTitle}
            </h3>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-center gap-2.5">
        {services.map((s, i) => (
          <button
            key={s.slug}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              active === i ? "w-12 bg-accent" : "w-10 bg-black/15 hover:bg-black/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
