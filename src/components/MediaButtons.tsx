"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Play, Instagram, TikTok, Close } from "./icons";
import type { CarMedia } from "@/lib/soundClip";

type Kind = "yt" | "ig" | "tt";

// ---- embed URL builders (public posts embed in an iframe, no login needed) ----
function ytEmbed(url?: string): string | null {
  const m = url?.match(/(?:v=|\/shorts\/|youtu\.be\/|\/embed\/)([A-Za-z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null;
}
function igEmbed(url?: string): string | null {
  const m = url?.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : null;
}
function ttEmbed(url?: string): string | null {
  const m = url?.match(/\/video\/(\d+)/);
  return m ? `https://www.tiktok.com/embed/v2/${m[1]}` : null;
}

export default function MediaButtons({
  media,
  carName,
  hero = false,
  onActivate,
}: {
  media?: CarMedia;
  carName: string;
  hero?: boolean;
  onActivate?: () => void;
}) {
  const [playing, setPlaying] = useState<Kind | null>(null);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(null);
    window.addEventListener("keydown", onKey);
    // Lock background scroll while the player is open so the page (and its autoplay
    // hero video / auto-advancing carousels) can't move behind the overlay.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [playing]);

  const embeds: Record<Kind, string | null> = {
    yt: ytEmbed(media?.yt),
    ig: igEmbed(media?.ig),
    tt: ttEmbed(media?.tt),
  };
  // Only offer a button where we can actually embed the post.
  const has = { yt: !!embeds.yt, ig: !!embeds.ig, tt: !!embeds.tt };
  if (!has.yt && !has.ig && !has.tt) return null;

  const open = (k: Kind) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onActivate?.();
    setPlaying(k);
  };
  const linkBase = hero
    ? "inline-flex items-center gap-1.5 text-sm font-semibold transition hover:text-accent"
    : "inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-accent";

  const src = playing ? embeds[playing] : null;
  const label = { yt: "exhaust sound", ig: "on Instagram", tt: "on TikTok" };

  return (
    <>
      <div className={hero ? "flex flex-wrap items-center gap-4" : "mt-3 flex flex-wrap items-center gap-x-4 gap-y-2"}>
        {has.yt && (
          <button
            type="button"
            onClick={open("yt")}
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
        {has.ig && (
          <button type="button" onClick={open("ig")} className={hero ? `${linkBase} text-white/80` : linkBase}>
            <Instagram width={hero ? 18 : 15} height={hero ? 18 : 15} /> Instagram
          </button>
        )}
        {has.tt && (
          <button type="button" onClick={open("tt")} className={hero ? `${linkBase} text-white/80` : linkBase}>
            <TikTok width={hero ? 16 : 14} height={hero ? 16 : 14} /> TikTok
          </button>
        )}
      </div>

      {playing && src && typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-label={`${carName} ${label[playing]}`}
            onClick={() => setPlaying(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          >
            <div
              className={`relative w-full ${playing === "yt" ? "max-w-3xl" : "max-w-[400px]"}`}
              onClick={(e) => e.stopPropagation()}
            >
            <button
              type="button"
              onClick={() => setPlaying(null)}
              aria-label="Close"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-accent hover:text-accent"
            >
              <Close width={18} height={18} />
            </button>
            <p className="mb-2 font-display text-sm uppercase tracking-wider text-white/70">
              {carName} — {label[playing]}
            </p>
            {playing === "yt" ? (
              <div className="aspect-video w-full overflow-hidden rounded-none border border-white/15 bg-black">
                <iframe
                  src={src}
                  title={`${carName} exhaust sound`}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div
                className="w-full overflow-hidden rounded-none border border-white/15 bg-black"
                style={{ height: "min(78vh, 680px)" }}
              >
                <iframe
                  src={src}
                  title={`${carName} ${label[playing]}`}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  scrolling="no"
                  className="h-full w-full"
                />
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
