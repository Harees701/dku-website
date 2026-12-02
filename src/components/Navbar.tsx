"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav, site } from "@/lib/site";
import {
  Calendar,
  Cart,
  ChevronDown,
  Close,
  Facebook,
  Instagram,
  Mail,
  Menu,
  Phone,
  TikTok,
  User,
  WhatsApp,
  Youtube,
} from "./icons";

// Social links rendered as their real brand-coloured badges (not plain red),
// so they read as the official YouTube/Facebook/Instagram/TikTok marks.
// WhatsApp is added here too so a quick-contact button lives at the top as
// well as in the floating bottom bar.
const INSTAGRAM_GRADIENT =
  "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)";

const socials = [
  { Icon: Youtube, href: site.socials.youtube, label: "YouTube", bg: "#ff0000" },
  { Icon: Facebook, href: site.socials.facebook, label: "Facebook", bg: "#1877f2" },
  { Icon: Instagram, href: site.socials.instagram, label: "Instagram", bg: INSTAGRAM_GRADIENT },
  { Icon: TikTok, href: site.socials.tiktok, label: "TikTok", bg: "#010101" },
  { Icon: WhatsApp, href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", bg: "#25d366" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Distance (px) the header is pushed down so it sits just below the
  // disclaimer bar. As you scroll, the bar scrolls away and this shrinks to 0,
  // so the header rises to the very top with no gap.
  const [topOffset, setTopOffset] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => {
      const bar = document.getElementById("promo-bar");
      const barH = bar ? bar.getBoundingClientRect().height : 0;
      setScrolled(window.scrollY > 24);
      setTopOffset(Math.max(0, barH - window.scrollY));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("promo:toggle", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("promo:toggle", update);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        style={{ top: topOffset }}
        className={`fixed inset-x-0 z-50 bg-neutral-200 transition-shadow duration-300 ${
          scrolled ? "border-b border-neutral-300 shadow-md shadow-black/10" : ""
        }`}
      >
      <nav className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20">
        {/* Left: menu + utility */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7a0c0c] text-white shadow-sm shadow-[#7a0c0c]/30 ring-1 ring-black/10 transition hover:bg-[#5e0909]"
          >
            <Menu />
          </button>
          <Link
            href="/shop"
            aria-label="Shop"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:text-[#7a0c0c] sm:flex"
          >
            <Cart width={18} height={18} />
          </Link>
          <Link
            href="/contact"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:text-[#7a0c0c] sm:flex"
          >
            <User width={18} height={18} />
          </Link>
        </div>

        {/* Center: bee mascot + "DKU PERFORMANCE" wordmark, as on the live site. */}
        <Link
          href="/"
          aria-label="DKU Performance — home"
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        >
          <span className="flex items-center gap-2 md:gap-3">
            <Image
              src="/images/ui/dku-bee-v2.png"
              alt=""
              width={934}
              height={1188}
              priority
              className="h-8 w-auto invert drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] md:h-10"
            />
            <Image
              src="/images/ui/dku-logo.svg"
              alt="DKU Performance"
              width={341}
              height={25}
              priority
              className="h-[0.8rem] w-auto invert md:h-[1.05rem]"
            />
          </span>
          <span className="mt-0.5 text-[0.5rem] font-extrabold uppercase tracking-[0.35em] text-[#7a0c0c] md:text-[0.6rem]">
            Est. 2001
          </span>
        </Link>

        {/* Right: social links as their real brand-coloured badges.
            Hidden on mobile (they overlap the centred logo) — they live in the
            slide-out menu + the floating WhatsApp button covers quick contact. */}
        <div className="hidden items-center gap-2 md:flex">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-300 text-[#7a0c0c] ring-1 ring-black/5 transition hover:bg-neutral-400"
            >
              <Icon width={16} height={16} />
            </a>
          ))}
        </div>
      </nav>
      </header>

      {/* Slide-out menu — sibling of <header> so it escapes the header's
          z-index stacking context and sits above the disclaimer bar. */}
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

// Full-width slide-out menu (mirrors the live dkuperformance.co.uk layout):
// a light panel with the text nav on the left and two big feature cards on the
// right. Groups like "Services" (ECU/DPF/Security/Dashcams/Finance) stay nested
// and hidden behind an expandable accordion; "Who We Are" becomes a feature
// card instead of a list item. "Case Studies" appears as a text link in the
// nav list AND as the "Our Work" feature card.
const menuNav = primaryNav.filter((i) => i.label !== "Who We Are");

const menuFeatures = [
  {
    label: "Who We Are",
    href: "/about",
    image:
      "/images/products/porsche/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp",
  },
  {
    label: "Our Work",
    href: "/case-studies",
    image:
      "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
  },
];

const menuSocials = [
  { Icon: Youtube, href: site.socials.youtube, label: "YouTube" },
  { Icon: Facebook, href: site.socials.facebook, label: "Facebook" },
  { Icon: Instagram, href: site.socials.instagram, label: "Instagram" },
  { Icon: TikTok, href: site.socials.tiktok, label: "TikTok" },
];

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  return (
    <div
      className={`fixed inset-0 z-[100] bg-white text-neutral-900 transition-all duration-300 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex h-full flex-col">
        {/* Top bar */}
        <div className="relative flex shrink-0 items-center justify-between border-b border-neutral-200 bg-neutral-100 px-5 py-3 sm:px-8 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:bg-accent"
            >
              <Close />
            </button>
            <Link
              href="/shop"
              onClick={onClose}
              aria-label="Shop"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:text-accent sm:flex"
            >
              <Cart width={18} height={18} />
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              aria-label="Contact"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:text-accent sm:flex"
            >
              <User width={18} height={18} />
            </Link>
          </div>

          <Link
            href="/"
            onClick={onClose}
            aria-label="DKU Performance — home"
            className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 md:gap-3"
          >
            <Image
              src="/images/ui/dku-bee-v2.png"
              alt=""
              width={934}
              height={1188}
              className="h-9 w-auto invert drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] md:h-10"
            />
            <Image
              src="/images/ui/dku-logo.svg"
              alt="DKU Performance"
              width={341}
              height={25}
              className="hidden h-3.5 w-auto invert sm:block md:h-4"
            />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {menuSocials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                rel="noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white transition hover:brightness-110 sm:h-9 sm:w-9"
              >
                <Icon width={15} height={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Body: nav list (left) + feature cards (right) */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row">
          <nav className="shrink-0 px-6 py-6 lg:w-[320px] lg:border-r lg:border-neutral-200 lg:px-10 lg:py-10">
            <ul>
              {menuNav.map((item, i) => {
                const isBook = item.label === "Book a Consultation";
                const style = { animationDelay: `${Math.min(i, 8) * 30}ms` };

                // Group (e.g. Services) → collapsible accordion that hides its
                // children until tapped.
                if (item.children) {
                  const expanded = openGroup === item.label;
                  return (
                    <li key={item.label} className="animate-fade-up" style={style}>
                      <button
                        type="button"
                        onClick={() => setOpenGroup(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between py-2.5 text-lg text-neutral-700 transition hover:text-accent"
                      >
                        {item.label}
                        <ChevronDown
                          width={18}
                          height={18}
                          className={`transition-transform duration-300 ${expanded ? "rotate-180 text-accent" : ""}`}
                        />
                      </button>
                      <div
                        className={`grid overflow-hidden transition-all duration-300 ${
                          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <ul className="min-h-0 border-l border-neutral-200 pl-4">
                          {item.children.map((c) => (
                            <li key={c.label}>
                              <Link
                                href={c.href ?? "#"}
                                onClick={onClose}
                                className="block py-2 text-base text-neutral-600 transition hover:translate-x-1 hover:text-accent"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="animate-fade-up" style={style}>
                    <Link
                      href={item.href ?? "#"}
                      onClick={onClose}
                      className={
                        isBook
                          ? "my-2 flex items-center gap-2 rounded-full bg-[#7a0c0c] px-5 py-3 text-lg font-bold text-white shadow-md shadow-[#7a0c0c]/30 transition hover:bg-[#5e0909]"
                          : "block py-2.5 text-lg text-neutral-700 transition hover:translate-x-1 hover:text-accent"
                      }
                    >
                      {isBook && <Calendar width={18} height={18} />}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="grid flex-1 grid-cols-1 content-start gap-5 p-6 sm:grid-cols-2 lg:gap-6 lg:p-10">
            {menuFeatures.map((f) => (
              <Link
                key={f.label}
                href={f.href}
                onClick={onClose}
                className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-none"
              >
                <Image
                  src={f.image}
                  alt={f.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="relative p-6 font-display text-3xl text-white sm:text-4xl">
                  {f.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
