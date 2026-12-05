import Image from "next/image";
import Link from "next/link";
import { footerQuickLinks, hours, locations, site } from "@/lib/site";
import { Clock, Mail, Phone, Pin } from "./icons";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Delivery and Returns Policy", href: "/delivery-returns" },
];

export default function Footer() {
  return (
    <footer className="panel-dark border-t border-white/10 bg-black text-white">
      <div className="container-px mx-auto max-w-7xl py-14 md:py-16">
        {/* Centered logo */}
        <Link
          href="/"
          aria-label="DKU Performance — home"
          className="mx-auto flex w-fit items-center gap-3"
        >
          <Image
            src="/images/ui/dku-bee-v2.png"
            alt=""
            width={934}
            height={1188}
            className="h-14 w-auto"
          />
          <Image
            src="/images/ui/dku-logo-white.svg"
            alt="DKU Performance"
            width={341}
            height={25}
            className="h-6 w-auto"
          />
        </Link>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.5fr_1fr_1.3fr]">
          {/* ADDRESS */}
          <div>
            <h4 className="text-xl font-bold tracking-wide text-white">ADDRESS</h4>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {locations.map((loc) => (
                <div key={loc.key} className="text-sm">
                  <p className="font-bold uppercase text-white">{loc.label}</p>
                  <p className="mt-3 flex items-start gap-2 text-muted">
                    <Pin width={16} height={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>
                      {loc.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                          {line === loc.address[loc.address.length - 1] ? "" : ","}
                        </span>
                      ))}
                    </span>
                  </p>
                  <a
                    href={loc.phoneHref}
                    className="mt-3 flex items-center gap-2 text-white transition hover:text-accent"
                  >
                    <Phone width={15} height={15} className="text-accent" />
                    {loc.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* STAY IN TOUCH */}
          <div>
            <h4 className="text-xl font-bold tracking-wide text-white">
              STAY IN TOUCH
            </h4>
            <div className="mt-6 space-y-4 text-sm">
              <a
                href={locations[0].phoneHref}
                className="flex items-center gap-3 text-white transition hover:text-accent"
              >
                <Phone width={16} height={16} className="text-accent" />
                {locations[0].phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 break-all text-white transition hover:text-accent"
              >
                <Mail width={16} height={16} className="shrink-0 text-accent" />
                {site.email}
              </a>
              <p className="flex items-start gap-3 text-muted">
                <Clock width={16} height={16} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  {hours[0].day} ({hours[0].time})
                  <span className="block">
                    {hours[1].day} ({hours[1].time})
                  </span>
                </span>
              </p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-xl font-bold tracking-wide text-white">
              QUICK LINKS
            </h4>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
              <ul className="space-y-3">
                {footerQuickLinks.slice(0, 4).map((l) => (
                  <li key={l.label}>
                    <Link href={l.href ?? "#"} className="text-white/80 transition hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {footerQuickLinks.slice(4).map((l) => (
                  <li key={l.label}>
                    <Link href={l.href ?? "#"} className="text-white/80 transition hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href ?? "#"} className="text-white/80 transition hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-muted">
            <span className="font-semibold text-accent">Disclaimer:</span>{" "}
            {site.disclaimer}
          </p>
          <p className="mt-3 text-xs text-muted">
            © {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
