"use client";

import { useEffect, useState } from "react";

// UK/GDPR cookie consent banner wired to Google Consent Mode v2. Consent starts
// DENIED (set in Analytics.tsx); this banner grants it on "Accept". The choice
// is remembered so the banner only shows until the visitor decides.
const KEY = "dku-consent-v1";
type Gtag = (...args: unknown[]) => void;

function updateConsent(granted: boolean) {
  const w = window as unknown as { gtag?: Gtag };
  const v = granted ? "granted" : "denied";
  w.gtag?.("consent", "update", {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
}

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "granted") updateConsent(true);
    else if (saved !== "denied") setShow(true); // undecided → show banner
  }, []);

  function choose(granted: boolean) {
    localStorage.setItem(KEY, granted ? "granted" : "denied");
    updateConsent(granted);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[80] border-t border-border bg-surface/95 backdrop-blur"
    >
      <div className="container-px mx-auto flex max-w-5xl flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          We use cookies to measure traffic and improve our ads. Essential cookies
          always run; analytics &amp; advertising cookies only with your consent.{" "}
          <a href="/privacy-policy" className="text-accent underline underline-offset-2">
            Privacy policy
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => choose(false)}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-accent"
          >
            Decline
          </button>
          <button
            onClick={() => choose(true)}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-accent-hot"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
