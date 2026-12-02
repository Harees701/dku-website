import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import InquiryForm from "@/components/InquiryForm";
import { Button, Section } from "@/components/ui";
import { ArrowRight, Clock, Phone, Pin, Star } from "@/components/icons";
import { pageMeta } from "@/lib/meta";
import { hours, site } from "@/lib/site";
import {
  branches,
  getBranch,
  branchLocation,
  branchServices,
} from "@/lib/branches";

type Params = { branch: string };

// Known at build time; allow a blocking route so params can be read directly.
export const instant = false;

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { branch } = await params;
  const b = getBranch(branch);
  if (!b) return { title: "Branch Not Found" };
  return pageMeta({
    title: `${b.heading} | ${b.name}`,
    description: b.intro,
    keywords: [
      `custom exhaust ${b.city}`,
      `performance exhaust ${b.city}`,
      `ECU remapping ${b.city}`,
      `DKU Performance ${b.city}`,
      `exhaust fabrication ${b.region}`,
    ],
    path: `/locations/${b.slug}`,
    image: b.photos[0]?.src,
  });
}

function accentPlace(heading: string, place: string) {
  const i = heading.lastIndexOf(place);
  if (i < 0) return heading;
  return (
    <>
      {heading.slice(0, i)}
      <span className="text-accent">{place}</span>
      {heading.slice(i + place.length)}
    </>
  );
}

export default async function BranchPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { branch } = await params;
  const b = getBranch(branch);
  if (!b) notFound();

  const loc = branchLocation(b);
  const offered = branchServices(b);
  const mapQuery = encodeURIComponent(loc.mapQuery);
  const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  // LocalBusiness + FAQ structured data for the branch's local SEO. Only declare
  // an aggregateRating where the rating belongs to this branch's own listing —
  // never attribute company-wide reviews to a single location.
  const business: Record<string, unknown> = {
    "@type": "AutoRepair",
    name: `${site.name} — ${b.name}`,
    image: `${site.url}${b.photos[0]?.src ?? site.ogImage}`,
    url: `${site.url}/locations/${b.slug}`,
    telephone: loc.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.address.slice(0, -1).join(", "),
      addressLocality: b.city,
      postalCode: loc.address[loc.address.length - 1],
      addressCountry: "GB",
    },
    areaServed: [b.city, ...b.nearbyTowns, b.region.replace(/^the /, ""), "United Kingdom"],
    hasMap: directionsUrl,
    openingHours: ["Mo-Sa 09:00-17:00"],
  };
  if (b.ratingIsBranchSpecific && b.reviews.length > 0) {
    business.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: b.rating.toFixed(1),
      reviewCount: b.reviewCount,
    };
    business.review = b.reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      reviewBody: r.text,
    }));
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "FAQPage",
        mainEntity: b.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Heading — service + place */}
      <PageHero
        breadcrumb={b.name}
        eyebrow={`${b.region} · ${loc.label}`}
        title={accentPlace(b.heading, b.place)}
        sub={b.intro}
        video="/video/showcase.mp4"
        poster={b.photos[0]?.src}
      />

      {/* 2 + 3. Address / phone / hours / directions + embedded map */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
          <div className="rounded-none border border-border bg-surface p-7">
            <h2 className="font-display text-2xl uppercase text-foreground">
              Find Us in {b.name}
            </h2>

            <div className="mt-6 flex items-start gap-3 text-muted">
              <Pin className="mt-0.5 shrink-0 text-accent" width={20} height={20} />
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
              <Phone className="shrink-0 text-accent" width={20} height={20} />
              {loc.phone}
            </a>

            <div className="mt-4 flex items-start gap-3 text-muted">
              <Clock className="mt-0.5 shrink-0 text-accent" width={20} height={20} />
              <div className="leading-relaxed">
                {hours.map((h) => (
                  <p key={h.day}>
                    <span className="text-foreground">{h.day}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <Button href={directionsUrl} external arrow>
                Get Directions
              </Button>
            </div>

            <div className="mt-7 border-t border-border pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Driving directions
              </p>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                {b.directions.map((d, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[0.7rem] font-bold text-accent">
                      {i + 1}
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-none border border-border bg-surface">
            <iframe
              title={`Map to DKU Performance ${b.name}`}
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[360px] w-full"
            />
          </div>
        </div>
      </Section>

      {/* 4. Photos — the workshop and cars built there */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          Inside the <span className="text-accent">{b.name}</span> Workshop
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          A look at the unit and some of the cars built here.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {b.photos.map((p) => (
            <figure
              key={p.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-none border border-border bg-surface"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8 text-xs font-semibold text-white">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* 5. Services this branch offers — each links to its service page */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          What We Do in {b.name}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offered.map((s) => (
            <Link
              key={s.slug}
              href={s.href}
              className="group flex flex-col rounded-none border border-border bg-surface p-6 transition hover:border-accent/50"
            >
              <h3 className="font-display text-xl uppercase text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {s.blurb}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition group-hover:gap-2.5">
                Learn more
                <ArrowRight width={15} height={15} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 5b. Areas we serve — genuine nearby towns, for local/service-area SEO */}
      <Section className="py-16 md:py-24">
        <div className="rounded-none border border-border bg-surface p-8 md:p-12">
          <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
            Areas We <span className="text-accent">Serve</span>
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            Based in {b.city}, our {b.name} workshop is the go-to for custom
            performance exhausts, ECU remapping and carbon cleaning across{" "}
            {b.region}. Drivers come to us from {b.city} and the surrounding towns —
            and with supply-only systems shipped nationwide, you don&apos;t even
            need to be local.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {[b.city, ...b.nearbyTowns].map((town) => (
              <li
                key={town}
                className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground"
              >
                {town}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 6. Recent builds — each links to the car's page */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          Built in <span className="text-accent">{b.name}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          A few recent cars through the {b.name} workshop.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {b.builds.map((build) => (
            <Link
              key={build.car}
              href={build.href}
              className="group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:border-accent/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={build.image}
                  alt={`${build.car} — DKU ${b.name} build`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                  {build.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg uppercase leading-tight text-foreground">
                  {build.car}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition group-hover:gap-2.5">
                  {build.href.startsWith("/shop/")
                    ? "View options & pricing"
                    : "See the build"}
                  <ArrowRight width={15} height={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 7. Google reviews */}
      <Section className="py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              {b.ratingIsBranchSpecific ? (
                <>
                  {b.name} <span className="text-accent">Reviews</span>
                </>
              ) : (
                <>
                  Rated <span className="text-accent">{b.rating.toFixed(1)}</span> on
                  Google
                </>
              )}
            </h2>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} width={18} height={18} />
                ))}
              </span>
              <span className="text-sm text-muted">
                {b.ratingIsBranchSpecific
                  ? `${b.rating.toFixed(1)} from ${b.reviewCount} Google reviews`
                  : `DKU Performance is rated ${b.rating.toFixed(1)} from ${b.reviewCount} Google reviews`}
              </span>
            </div>
          </div>
          <a
            href={b.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
          >
            Read all on Google
            <ArrowRight width={15} height={15} />
          </a>
        </div>

        {b.reviews.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {b.reviews.map((r) => (
              <figure
                key={r.author}
                className="flex flex-col rounded-none border border-border bg-surface p-6"
              >
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} width={15} height={15} />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{r.author}</span>
                  <span className="text-muted">{r.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-none border border-border bg-surface p-8 text-center">
            <p className="mx-auto max-w-2xl leading-relaxed text-muted">
              Our {b.name} branch is new — you&apos;ll find hundreds of reviews for
              DKU Performance on Google, rated{" "}
              <span className="font-semibold text-foreground">
                {b.rating.toFixed(1)} from {b.reviewCount}
              </span>{" "}
              reviews. Had work done with us in {b.name}? We&apos;d love your
              feedback.
            </p>
            <a
              href={b.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-accent-hot"
            >
              Read our Google reviews
              <ArrowRight width={16} height={16} />
            </a>
          </div>
        )}
      </Section>

      {/* 8 + 9. Quote form (branch pre-selected) + local FAQs */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <InquiryForm
            service="Custom exhaust"
            branch={loc.label}
            heading={`Get a Quote — ${b.name}`}
            sub={`Send us your vehicle details and we'll come straight back with a quote for our ${b.name} workshop — by email or WhatsApp, whichever's quickest.`}
          />

          <div>
            <h2 className="font-display text-2xl uppercase text-foreground sm:text-3xl">
              {b.name} FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {b.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-none border border-border bg-surface p-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-foreground">
                    {f.q}
                    <span className="shrink-0 text-accent transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
