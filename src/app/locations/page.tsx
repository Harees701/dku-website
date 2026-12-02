import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { Pin, Phone, Mail, Clock, ArrowRight } from "@/components/icons";
import { locations, hours, site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Our Locations — Walsall HQ & Cardiff Workshop",
  description:
    "Find DKU Performance — our Midlands HQ in Walsall (two minutes from the M6) and our Cardiff branch in South Wales. Custom exhausts, ECU remapping, carbon cleaning and vehicle security at both.",
  keywords: [
    "DKU Performance Walsall",
    "DKU Performance Cardiff",
    "exhaust specialist Walsall",
    "exhaust specialist Cardiff",
    "performance workshop West Midlands",
    "performance workshop South Wales",
  ],
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageHero
        video="/video/drive.mp4"
        poster="/images/ui/services-img-2.jpg"
        breadcrumb="Locations"
        eyebrow="Find Us"
        title={
          <>
            Our <span className="text-accent">locations</span>
          </>
        }
        sub="Find your nearest DKU Performance workshop. Our Midlands HQ in Walsall and our Cardiff branch — one standard across both."
      />

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          Where to <span className="text-accent">find us</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Drop by either location, give us a call or send an email — we&apos;ll
          get you booked in and sorted.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {locations.map((loc) => (
            <div
              key={loc.key}
              className="rounded-none border border-border bg-surface p-8"
            >
              <p className="font-display text-xl text-foreground">{loc.label}</p>

              <div className="mt-5 flex items-start gap-3 text-muted">
                <Pin className="mt-0.5 shrink-0 text-accent" />
                <address className="not-italic leading-relaxed">
                  {loc.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <a
                href={loc.phoneHref}
                className="mt-4 flex items-center gap-3 text-muted transition hover:text-foreground"
              >
                <Phone className="shrink-0 text-accent" />
                {loc.phone}
              </a>

              <a
                href={`mailto:${site.email}`}
                className="mt-3 flex items-center gap-3 text-muted transition hover:text-foreground"
              >
                <Mail className="shrink-0 text-accent" />
                {site.email}
              </a>

              <div className="mt-4 flex items-start gap-3 text-muted">
                <Clock className="mt-0.5 shrink-0 text-accent" />
                <div className="leading-relaxed">
                  {hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-foreground">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/locations/${loc.key}`}
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-3"
                >
                  View this branch
                  <ArrowRight width={16} height={16} />
                </Link>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    loc.mapQuery,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
                >
                  View on map
                  <ArrowRight width={16} height={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
