"use client";

import { useEffect, useRef } from "react";
import { Star, ArrowRight } from "./icons";
import type { BranchReview } from "@/lib/branches";

// Real Google reviews shown in a swipeable, auto-advancing carousel (homepage
// social proof). Same card styling as the location pages.
export default function ReviewsCarousel({
  reviews,
  rating,
  reviewCount,
  reviewsUrl,
  heading = "What our customers say",
}: {
  reviews: BranchReview[];
  rating: number;
  reviewCount: number;
  reviewsUrl: string;
  heading?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-advance every few seconds; pause on hover / touch.
  useEffect(() => {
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
        left: atEnd ? 0 : el.scrollLeft + el.clientWidth * 0.8,
        behavior: "smooth",
      });
    }, 4500);
    return () => {
      clearInterval(id);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
    };
  }, []);

  const scrollByCard = (dir: number) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (!reviews.length) return null;

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-px mx-auto max-w-[1480px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="eyebrow">Reviews</span>
          <h2 className="font-display text-4xl uppercase text-foreground md:text-5xl">
            {heading}
          </h2>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} width={18} height={18} />
              ))}
            </span>
            <span className="text-sm text-muted">
              {rating.toFixed(1)} from {reviewCount.toLocaleString()} Google reviews
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Prev / next — desktop only (swipe on mobile). */}
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous reviews"
            className="absolute left-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:flex"
          >
            <ArrowRight width={18} height={18} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next reviews"
            className="absolute right-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur transition hover:border-accent hover:text-accent sm:flex"
          >
            <ArrowRight width={18} height={18} />
          </button>

          <div
            ref={scrollRef}
            className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
          >
            {reviews.map((r) => (
              <figure
                key={r.author}
                className="flex w-[85%] shrink-0 snap-start flex-col rounded-none border border-border bg-surface p-6 sm:w-[360px]"
              >
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} width={15} height={15} />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{r.author}</span>
                  <span className="text-muted">{r.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href={reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
          >
            Read more on Google <ArrowRight width={15} height={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
