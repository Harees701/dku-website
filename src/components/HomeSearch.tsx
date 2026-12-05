"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Real homepage catalogue search — type a make or model and it searches the
// shop (via ?q=). Replaces the old link that only looked like a search box.
export default function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const t = q.trim();
    router.push(t ? `/shop?q=${encodeURIComponent(t)}` : "/shop");
  };

  return (
    <form
      onSubmit={go}
      className="mt-4 flex items-center gap-2 rounded-full border border-border bg-background py-1.5 pl-5 pr-1.5 transition focus-within:border-accent"
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="shrink-0 text-accent"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search make or model…"
        aria-label="Search the catalogue by make or model"
        className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-accent-hot"
      >
        Search
      </button>
    </form>
  );
}
