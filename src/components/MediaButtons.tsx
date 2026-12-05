"use client";

import { useEffect, useState } from "react";
import { Play, Instagram, TikTok, Close } from "./icons";
import type { CarMedia } from "@/lib/soundClip";

// Extract a YouTube video id from watch / shorts / youtu.be / embed URLs.
function ytId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(/(?:v=|\/shorts\/|youtu\.be\/|\/embed\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}

// Media buttons for a car (Listen / Instagram / TikTok). "Listen" plays the
// YouTube clip in an on-site lightbox; Instagram/TikTok open the post.
export default function MediaButtons({
  media,
  carName,
  hero = false,
  onActivate,
}: {
  media?: CarMedia;
  carName: string;
  /** Larger styling for the vehicle-page hero. */
  hero?: boolean;
  /** Called when any media button is used (stops the parent card's link nav). */
  onActivate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const id = ytId(media?.yt);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!media || (!media.yt && !media.ig && !media.tt)) return null;

  const stop = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onActivate?.();
  };
  const linkBase = hero
    ? "inline-flex items-center gap-1.5 text-sm font-semibold transition hover:text-accent"
    : "inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-accent";

  return (
    <>
      <div className={hero ? "flex flex-wrap items-center gap-4" : "mt-3 flex flex-wrap items-center gap-x-4 gap-y-2"}>
        {media.yt && (
          <button
            type="button"
            onClick={(e) => {
              stop(e);
              if (id) setOpen(true);
              else window.open(media.yt, "_blank", "noopener");
            }}
            className={
              hero
                ? "inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-3"
                : "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
            }
          >
            <Play width={hero ? 18 : 15} height={hero ? 18 : 15} />
            {hero ? "Listen to this exhaust" : "Listen"}
          </button>
        )}
        {media.ig && (
          <a
            href={media.ig}
            target="_blank"
            rel="noreferrer"
            onClick={stop}
            aria-label={`Watch the ${carName} on Instagram`}
            className={hero ? `${linkBase} text-white/80` : linkBase}
          >
            <Instagram width={hero ? 18 : 15} height={hero ? 18 : 15} /> Instagram
          </a>
        )}
        {media.tt && (
          <a
            href={media.tt}
            target="_blank"
            rel="noreferrer"
            onClick={stop}
            aria-label={`Watch the ${carName} on TikTok`}
            className={hero ? `${linkBase} text-white/80` : linkBase}
          >
            <TikTok width={hero ? 16 : 14} height={hero ? 16 : 14} /> TikTok
          </a>
        )}
      </div>

      {open && id && (
        <div
          role="dialog"
          aria-label={`${carName} exhaust sound`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-accent hover:text-accent"
            >
              <Close width={18} height={18} />
            </button>
            <p className="mb-2 font-display text-sm uppercase tracking-wider text-white/70">
              {carName} — exhaust sound
            </p>
            <div className="aspect-video w-full overflow-hidden rounded-none border border-white/15 bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
                title={`${carName} exhaust sound`}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
