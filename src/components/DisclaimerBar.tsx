"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Close } from "./icons";

export default function DisclaimerBar() {
  const [show, setShow] = useState(true);
  // Let the navbar re-measure its top offset whenever the bar appears/disappears.
  useEffect(() => {
    window.dispatchEvent(new Event("promo:toggle"));
  }, [show]);
  if (!show) return null;
  return (
    <div id="promo-bar" className="relative z-[60] bg-black text-white">
      <div className="container-px mx-auto flex max-w-7xl items-center justify-center gap-3 py-2 text-center text-xs sm:text-sm">
        <p>
          <span className="font-semibold text-accent">Disclaimer:</span>{" "}
          {site.disclaimer}
        </p>
        <button
          onClick={() => setShow(false)}
          aria-label="Dismiss"
          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-80 transition hover:opacity-100"
        >
          <Close width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
