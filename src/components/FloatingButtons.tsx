"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/analytics";
import { Calendar, Phone, WhatsApp } from "./icons";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6">
      <a
        href="tel:01215024844"
        aria-label="Call DKU Performance"
        onClick={() => trackLead("call", { source: "floating" })}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 ring-4 ring-accent/20 transition hover:scale-105 hover:bg-accent-hot"
      >
        <Phone width={24} height={24} />
      </a>
      <Link
        href="/book"
        aria-label="Book a consultation"
        className="group relative flex h-14 items-center gap-2.5 rounded-full bg-[#7a0c0c] px-6 text-sm font-bold text-white shadow-xl shadow-[#7a0c0c]/50 ring-4 ring-[#7a0c0c]/25 transition hover:scale-105 hover:bg-[#5e0909]"
      >
        {/* Pulsing halo — flashes on every screen size (icon-only on phones). */}
        <span className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-[#7a0c0c] opacity-40" />
        <Calendar width={22} height={22} className="relative animate-pulse" />
        <span className="relative hidden sm:inline">Book a consultation</span>
      </Link>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp DKU Performance"
        onClick={() => trackLead("whatsapp", { source: "floating" })}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 ring-4 ring-green-500/20 transition hover:scale-105"
      >
        <WhatsApp width={28} height={28} />
      </a>
    </div>
  );
}
