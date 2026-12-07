import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Section } from "@/components/ui";
import { ArrowRight } from "@/components/icons";
import { mediaFor } from "@/lib/soundClip";
import MediaButtons from "@/components/MediaButtons";
import { photosForCar, listenClipForCar } from "@/lib/media/verifiedMedia";
import { VerifiedGallery, ListenToExhaust } from "@/components/VerifiedMedia";
import InquiryForm from "@/components/InquiryForm";
import TipFinishHero from "@/components/TipFinishHero";
import UpgradeRoutes from "@/components/UpgradeRoutes";
import MotorsportDisclaimer from "@/components/MotorsportDisclaimer";
import PageNews from "@/components/PageNews";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import {
  getVehiclePage,
  vehiclePages,
  toSlug,
} from "@/lib/vehiclePages";
import {
  rowsFor,
  routePricing,
  priceRange,
  gbp,
  type Row,
} from "@/lib/vehicleCatalogue";
import { exhaustRoutes, headlineRoutes } from "@/lib/exhaustRoutes";
import { isOffRoadFamily } from "@/lib/systemGroups";

type Params = { make: string; model: string };

// Every param is known via generateStaticParams; allow a blocking route so the
// page can read params directly (cacheComponents instant-navigation opt-out).
export const instant = false;

// Only the hand-authored vehicles prerender for now. Add an entry to
// vehiclePages.ts (+ photos) to light up the next car — the template is shared.
export function generateStaticParams() {
  return vehiclePages.map((v) => ({
    make: toSlug(v.make),
    model: toSlug(v.model),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { make, model } = await params;
  const v = vehiclePages.find(
    (x) => toSlug(x.make) === make && toSlug(x.model) === model
  );
  if (!v) return { title: "Vehicle Not Found" };
  return pageMeta({
    title: v.seo.title,
    description: v.seo.description,
    keywords: v.seo.keywords,
    path: `/shop/${make}/${model}`,
    image: v.heroImage,
  });
}

// The spotlight generation's rows (G80 for the M3) drive the "from" prices.
function spotlightRows(rows: Row[], v: { generations: { code: string }[] }): Row[] {
  const top = v.generations[0]?.code?.split(/[/ ]/)[0] ?? "";
  const hit = rows.filter((r) => new RegExp(top, "i").test(r[2]));
  return hit.length ? hit : rows;
}

const FAQS = (name: string, fromTxt: string) => [
  {
    q: `How much does a ${name} exhaust cost?`,
    a: `DKU ${name} systems start at ${fromTxt}. A sports cat or decat sits at the affordable end, a full valve-control or titanium cat-back at the top. Every quote is tailored to your exact variant and whether you want supply-only or supplied-and-fitted.`,
  },
  {
    q: "Will it be louder, and can I keep it road-legal?",
    a: "Yes to louder — but you choose how far. Resonated cat-backs and sports cats stay civil and road-friendly; decats and OPF deletes are for track use only. Valve-control systems let you switch between quiet and loud on demand. We'll always tell you straight which route keeps you MOT-ready.",
  },
  {
    q: "Do I need a remap as well?",
    a: "The exhaust transforms sound and frees flow on its own. To unlock the full power potential — especially from a sports cat, decat or OPF delete — we recommend pairing it with an ECU remap, which we can do in-house at the same time.",
  },
  {
    q: "Supply only or fitted?",
    a: "Both. We ship systems nationwide for supply-only, or fit at our Walsall HQ and Cardiff workshops. Fitted orders include a proper inspection and a road test.",
  },
];

export default async function VehiclePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { make, model } = await params;
  const v = getVehiclePage(make, model);
  if (!v) notFound();
  const media = mediaFor(v.make, v.model);
  // Pipeline-verified media (only AUTO_APPROVED / human-approved items reach the
  // manifest). Empty today → renders nothing; lights up as media is approved.
  const verifiedPhotos = photosForCar(v.make, v.model, "shop");
  const verifiedListen = listenClipForCar(v.make, v.model, "shop");

  const rows = rowsFor(v.make, v.model);
  const spot = spotlightRows(rows, v);
  // The Z-pipe is a BMW-M-specific route; hide it on non-BMW vehicles.
  const isBmw = v.make === "BMW";
  const routesForVehicle = exhaustRoutes.filter((r) => isBmw || !r.bmwOnly);
  const pricing = routePricing(spot).filter((p) => isBmw || !p.route.bmwOnly);
  const range = priceRange(spot);
  const fromTxt = range ? gbp(range.min) : "POA";

  const headlinePricing = pricing.filter((p) => p.route.headline);
  const NUM_WORDS: Record<number, string> = { 3: "Three", 4: "Four", 5: "Five", 6: "Six" };
  const routeCountWord = NUM_WORDS[headlinePricing.length] ?? `${headlinePricing.length}`;
  const faqs = FAQS(v.name, fromTxt);

  // ---- Structured data (crawlable, boosts rich results) ----
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Shop", item: `${site.url}/shop` },
          {
            "@type": "ListItem",
            position: 3,
            name: `${v.name} Exhausts`,
            item: `${site.url}/shop/${make}/${model}`,
          },
        ],
      },
      {
        "@type": "Product",
        name: `${v.name} Performance Exhaust Systems`,
        image: `${site.url}${v.heroImage}`,
        description: v.seo.description,
        brand: { "@type": "Brand", name: "DKU Performance" },
        category: "Performance Exhaust System",
        ...(range
          ? {
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "GBP",
                lowPrice: range.min,
                highPrice: range.max,
                offerCount: spot.length,
                availability: "https://schema.org/InStock",
                seller: { "@type": "Organization", name: site.name },
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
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

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden border-b border-black/10 bg-neutral-950 pt-32 pb-0 md:pt-40">
        <div className="container-px relative mx-auto max-w-7xl">
          <nav className="mb-6 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <span className="text-accent">/</span>
            <Link href="/shop" className="transition hover:text-white">Shop</Link>
            <span className="text-accent">/</span>
            <span className="text-white/70">{v.name}</span>
          </nav>

          <div className="grid items-end gap-10 pb-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="eyebrow mb-4">Performance Exhausts · {v.make}</p>
              <h1 className="font-display text-5xl uppercase leading-[0.92] text-white sm:text-6xl md:text-7xl">
                {v.model} <span className="text-accent">Exhausts</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                {v.spec.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="#enquire" arrow>Get a quote</Button>
                <Button
                  href="#routes"
                  variant="outline"
                  className="!text-white border-white/50 hover:!text-background"
                >
                  See upgrade routes ↓
                </Button>
                <MediaButtons media={media} carName={v.name} hero />
                <ListenToExhaust item={verifiedListen} />
              </div>
              {range && (
                <p className="mt-6 text-sm text-white/50">
                  Systems for this car{" "}
                  <span className="font-bold text-accent">
                    {gbp(range.min)} – {gbp(range.max)}
                  </span>{" "}
                  · supply-only or fitted
                </p>
              )}
            </div>

            <TipFinishHero
              base={v.heroImage}
              finishes={v.tipFinishes}
              alt={v.gallery[0]?.alt ?? `${v.name} with a DKU exhaust`}
            />
          </div>
        </div>
      </section>

      {/* ---------- SPEC SUMMARY ---------- */}
      <Section className="py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3">The car</p>
            <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
              {v.make} {v.spec.variant}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Spotlight spec — the current, most-requested generation. Scroll down for
              every generation we build for, {v.generations[v.generations.length - 1].code}{" "}
              to {v.generations[0].code}.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-none border border-border bg-border sm:grid-cols-3">
            {[
              ["Make", v.make],
              ["Model", v.model],
              ["Variant", v.spec.variant],
              ["Years", v.spec.years],
              ["Engine", v.spec.engine],
              ["Power", v.spec.power],
              ["Torque", v.spec.torque],
              ["0–62 mph", v.spec.zeroToSixty],
              ["Drivetrain", v.spec.drivetrain],
            ].map(([k, val]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="text-[0.65rem] uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ---------- UPGRADE ROUTES (the 5) ---------- */}
      <section id="routes" className="border-y border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Choose your route</p>
            <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
              {routeCountWord} ways to <span className="text-accent">upgrade</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Every {v.name} is different, and so is every owner. From a road-friendly
              sports cat to a full valve-control system, here's each route — what it
              changes, and the DKU price for your {v.generations[0].code}.
            </p>
          </div>

          <UpgradeRoutes
            vehicleName={v.name}
            make={v.make}
            model={v.model}
            generation={v.generations[0].code}
            routes={headlinePricing.map(({ route, from }) => ({
              key: route.key,
              name: route.name,
              tagline: route.tagline,
              what: route.what,
              sound: route.sound,
              power: route.power,
              item: from,
              fit: route.fitFrom,
              hasTips: route.hasTips,
            }))}
          />
        </Section>
      </section>

      {/* ---------- GALLERY ---------- */}
      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Real builds</p>
          <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
            {v.model}s we've <span className="text-accent">built</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every photo is a real DKU system on a real customer car — satin-gold tips,
            mandrel-bent stainless, shot on our ramp. No stock images.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {v.gallery.map((g) => (
            <div
              key={g.src}
              className="group relative aspect-[4/5] overflow-hidden rounded-none border border-border"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-1 pt-6 text-[0.55rem] uppercase tracking-wider text-white/50">
                Image for illustration purposes only
              </span>
            </div>
          ))}
        </div>
        {/* Pipeline-verified customer builds (photos approved via /admin/media-review). */}
        <VerifiedGallery photos={verifiedPhotos} heading={`Verified ${v.model} builds`} />
      </Section>

      {/* ---------- ROUTES EXPLAINED ---------- */}
      <section className="border-y border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The detail</p>
            <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
              Every route, <span className="text-accent">explained</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Not sure what's right for your {v.name}? Here's the honest breakdown —
              including the BMW-specific Z-pipe and the single-pipe centre-res delete.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            {routesForVehicle.map((route, i) => {
              const price = pricing.find((p) => p.route.key === route.key)?.from;
              return (
                <details
                  key={route.key}
                  open={i === 0}
                  className="group rounded-none border border-border bg-surface px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-lg uppercase text-foreground">
                        {route.name}
                      </span>
                      <span className="hidden text-sm text-muted sm:inline">
                        {route.tagline}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      {price ? (
                        <span className="text-sm font-bold text-accent">
                          {gbp(price)}
                        </span>
                      ) : null}
                      <span className="text-accent transition group-open:rotate-45">＋</span>
                    </span>
                  </summary>
                  <div className="mt-4 grid gap-4 border-t border-border pt-4 text-sm leading-relaxed text-muted sm:grid-cols-2">
                    <p><span className="font-semibold text-foreground">What it is — </span>{route.what}</p>
                    <p><span className="font-semibold text-foreground">Sound — </span>{route.sound}</p>
                    <p><span className="font-semibold text-foreground">Power — </span>{route.power}</p>
                    <p><span className="font-semibold text-foreground">Road use — </span>{route.legal}</p>
                  </div>
                </details>
              );
            })}
          </div>
          {routesForVehicle.some((r) => isOffRoadFamily(r.name)) && (
            <MotorsportDisclaimer className="mt-8" />
          )}
        </Section>
      </section>

      {/* ---------- GENERATIONS ---------- */}
      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Fitment</p>
          <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
            Every {v.model} <span className="text-accent">generation</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            We build for every {v.name} ever made. Tell us your chassis code and exact
            variant and we'll match the right system.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {v.generations.map((g) => (
            <div key={g.code} className="rounded-none border border-border bg-surface p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl uppercase text-accent">{g.code}</h3>
                <span className="text-sm text-muted">{g.years}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground">{g.engine}</p>
              <p className="text-sm text-muted">{g.power}</p>
              {g.note && <p className="mt-2 text-xs text-muted">{g.note}</p>}
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <section className="border-t border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow mb-4">FAQs</p>
              <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
                Before you <span className="text-accent">buy</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Still unsure? Send your reg and we'll talk you through the best route for
                your exact {v.name}.
              </p>
              <div className="mt-6">
                <Button href="#enquire" variant="outline" arrow>Ask us anything</Button>
              </div>
            </div>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="rounded-none border border-border bg-surface px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                    {f.q}
                    <span className="text-accent">＋</span>
                  </summary>
                  <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      </section>

      {/* ---------- FITTING LOCATIONS — internal links to the local-SEO pages ---------- */}
      <Section className="pt-4 pb-2">
        <div className="rounded-none border border-border bg-surface p-8 text-center md:p-10">
          <p className="eyebrow mb-3">Supplied or fitted</p>
          <h2 className="font-display text-2xl uppercase leading-tight text-foreground sm:text-3xl">
            {v.name} exhausts — built &amp; fitted at our workshops
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Order supply-only for fast UK &amp; worldwide delivery, or have your {v.name} system
            fitted by our team — full inspection and road test included. Two workshops:
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/locations/walsall" variant="outline" arrow>
              {v.model} exhausts in Walsall
            </Button>
            <Button href="/locations/cardiff" variant="outline" arrow>
              {v.model} exhausts in Cardiff
            </Button>
          </div>
        </div>
      </Section>

      {/* ---------- ENQUIRE ---------- */}
      <Section className="py-16 md:py-24">
        <InquiryForm
          service={`${v.name} Exhaust System`}
          heading={`Get your ${v.name} quote`}
          sub={`Send your variant, chassis code and reg and we'll come straight back with a tailored quote for your ${v.name} — by email or WhatsApp, whichever's quickest.`}
        />
      </Section>

      <PageNews />
    </>
  );
}
