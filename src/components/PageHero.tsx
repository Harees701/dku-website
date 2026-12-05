import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  sub,
  breadcrumb,
  video,
  poster,
  compact = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  breadcrumb?: string;
  /** Path to a background video (e.g. "/video/drive.mp4") to render behind the hero. */
  video?: string;
  /** Fallback/poster image shown while the video loads. */
  poster?: string;
  /** Shorter hero — less vertical padding + smaller title, so content below the
   *  hero sits closer to the top of the page. */
  compact?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden border-b border-black/10 bg-neutral-950 ${
        compact ? "pt-28 pb-8 md:pt-32 md:pb-10" : "pt-36 pb-16 md:pt-44 md:pb-24"
      }`}
    >
      {video && (
        <>
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={poster}
          >
            <source src={video} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/70" />
          <div className="absolute inset-0 carbon opacity-20" />
        </>
      )}
      <div className="absolute inset-0 grid-lines opacity-50" />
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-px relative mx-auto max-w-7xl">
        <nav className="mb-6 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <span className="text-accent">/</span>
          <span className="text-white/70">{breadcrumb}</span>
        </nav>
        {eyebrow && <p className={`eyebrow ${compact ? "mb-3" : "mb-4"}`}>{eyebrow}</p>}
        <h1
          className={`font-display max-w-4xl uppercase leading-[0.92] text-white ${
            compact ? "text-4xl sm:text-5xl md:text-6xl" : "text-5xl sm:text-6xl md:text-7xl"
          }`}
        >
          {title}
        </h1>
        {sub && (
          <p
            className={`max-w-2xl leading-relaxed text-white/70 ${
              compact ? "mt-4 text-base" : "mt-6 text-lg"
            }`}
          >
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
