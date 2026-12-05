"use client";

// ---------------------------------------------------------------------------
// Renders pipeline-verified media (only AUTO_APPROVED / human-approved items
// reach here) on product pages and custom-build case studies:
//   <VerifiedGallery>  — lazy photo grid with a lightbox
//   <ListenToExhaust>  — poster + a Listen badge; the heavy embed iframe only
//                        mounts on click, so it never costs Core Web Vitals.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import Image from "next/image";
import type { VerifiedMediaItem } from "@/lib/media/verifiedMedia";

// ---- embed builders (public posts embed with no login) --------------------
function embedSrc(item: VerifiedMediaItem): string | null {
  const u = item.url;
  const yt = u.match(/(?:v=|\/shorts\/|youtu\.be\/|\/embed\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const ig = u.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  if (ig) return `https://www.instagram.com/${ig[1]}/${ig[2]}/embed`;
  const tt = u.match(/\/video\/(\d+)/);
  if (tt) return `https://www.tiktok.com/embed/v2/${tt[1]}`;
  // Direct Dropbox/CDN video
  if (/\.(mp4|webm|mov)(\?|$)/i.test(u)) return u;
  return null;
}
const isYouTube = (u: string) => /youtube\.com|youtu\.be/.test(u);
const isDirectVideo = (u: string) => /\.(mp4|webm|mov)(\?|$)/i.test(u);

export function ListenToExhaust({
  item,
  className = "",
}: {
  item: VerifiedMediaItem | null;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const src = item ? embedSrc(item) : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!item || !src) return null;

  const portrait = !isYouTube(item.url) && !isDirectVideo(item.url); // IG/TikTok are portrait

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-accent-hot ${className}`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
        Listen to this exhaust
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${item.make} ${item.model} exhaust sound`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            className={`relative w-full ${isYouTube(item.url) || isDirectVideo(item.url) ? "max-w-3xl" : "max-w-[400px]"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-accent hover:text-accent"
            >
              ✕
            </button>
            {isDirectVideo(item.url) ? (
              <video src={src} controls autoPlay playsInline className="w-full rounded-none border border-white/15 bg-black" />
            ) : (
              <div
                className={`w-full overflow-hidden rounded-none border border-white/15 bg-black ${portrait ? "" : "aspect-video"}`}
                style={portrait ? { height: "min(78vh, 680px)" } : undefined}
              >
                <iframe
                  src={src}
                  title={`${item.make} ${item.model} exhaust sound`}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function VerifiedGallery({
  photos,
  heading = "Verified builds",
}: {
  photos: VerifiedMediaItem[];
  heading?: string;
}) {
  const [active, setActive] = useState<VerifiedMediaItem | null>(null);
  if (photos.length === 0) return null;

  return (
    <section className="my-10">
      <h3 className="font-display mb-4 text-xl uppercase text-foreground">{heading}</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            className="group relative aspect-[4/3] overflow-hidden rounded-none border border-border"
          >
            <Image
              src={p.thumbnailUrl ?? p.url}
              alt={`${p.make} ${p.model}${p.chassis_variant ? ` ${p.chassis_variant}` : ""} — ${p.system_type}`}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={active.url}
              alt={`${active.make} ${active.model}`}
              width={1600}
              height={1200}
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
