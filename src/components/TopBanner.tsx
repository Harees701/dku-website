"use client";

import { locations } from "@/lib/site";
import { trackLead } from "@/lib/analytics";
import { Phone } from "./icons";

// Slim strip at the very top of every page. Carries id="promo-bar" so the
// Navbar's offset logic positions the fixed header just below it. Shows the HQ
// phone number as a tappable text link (visible on mobile, not just the floating
// icon) alongside the tagline.
export default function TopBanner() {
  return (
    <div
      id="promo-bar"
      className="relative z-[60] border-b border-neutral-300 bg-neutral-200 text-[#7a0c0c]"
    >
      <div className="container-px mx-auto flex max-w-7xl items-center justify-center gap-x-4 py-2 text-center text-[0.62rem] font-bold uppercase tracking-[0.14em] sm:justify-between sm:text-xs">
        <span className="hidden sm:inline">
          Est. 30+ Years · The Benchmark in Exhaust Engineering
        </span>
        <a
          href={locations[0].phoneHref}
          onClick={() => trackLead("call", { source: "topbar" })}
          className="inline-flex items-center gap-1.5 transition hover:text-[#5e0909]"
          aria-label={`Call DKU Performance on ${locations[0].phone}`}
        >
          <Phone width={13} height={13} />
          <span>Call {locations[0].phone}</span>
        </a>
      </div>
    </div>
  );
}
