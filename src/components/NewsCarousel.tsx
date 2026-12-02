"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { posts } from "@/lib/site";
import { ArrowRight } from "./icons";

// Light-theme news slider matching the homepage "News" section.
export default function NewsCarousel() {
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
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/news/${post.slug}`}
            className="group w-[86%] shrink-0 snap-center sm:w-[48%]"
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 640px) 86vw, 48vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold uppercase leading-snug text-black md:text-xl">
              {post.title}
            </h3>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
              {post.excerpt}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black">
              Read More
              <ArrowRight
                width={16}
                height={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>

      {/* Prev / next arrows */}
      <button
        onClick={() => scrollToIndex(active - 1)}
        aria-label="Previous"
        className="absolute left-2 top-[28%] flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-black shadow-md backdrop-blur transition hover:bg-white"
      >
        <ArrowRight width={20} height={20} className="rotate-180" />
      </button>
      <button
        onClick={() => scrollToIndex(active + 1)}
        aria-label="Next"
        className="absolute right-2 top-[28%] flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-black shadow-md backdrop-blur transition hover:bg-white"
      >
        <ArrowRight width={20} height={20} />
      </button>

      <div className="mt-8 flex justify-center gap-2.5">
        {posts.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              active === i ? "w-12 bg-accent" : "w-10 bg-black/20 hover:bg-black/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
