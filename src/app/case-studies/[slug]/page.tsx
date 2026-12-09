import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { ArrowRight, Calendar, Cart } from "@/components/icons";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import {
  draftCaseStudies,
  draftBySlug,
  bmwLadder,
  shortLadder,
  type DraftCaseStudy,
} from "@/lib/caseStudyDrafts";

export function generateStaticParams() {
  return draftCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = draftBySlug(slug);
  if (!c) return { title: "Case study" };
  return pageMeta({
    title: `${c.car} Custom Exhaust — Build`,
    description: c.headline,
    keywords: [c.car, "custom exhaust", "DKU Performance", c.category, "exhaust build"],
    path: `/case-studies/${c.slug}`,
    image: c.image,
    type: "article",
  });
}

function Part({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border py-6">
      <h2 className="font-display text-sm uppercase tracking-wider text-accent">{label}</h2>
      <p className="mt-2 text-base leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function Ladder({ c }: { c: DraftCaseStudy }) {
  const rungs = c.ladder === "bmw" ? bmwLadder : shortLadder;
  return (
    <div className="overflow-x-auto rounded-none border border-border">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-surface">
          <tr className="text-[0.7rem] uppercase tracking-wider text-muted">
            <th className="px-4 py-3 font-semibold">Option</th>
            <th className="px-4 py-3 font-semibold">What it is</th>
            <th className="px-4 py-3 font-semibold">Price</th>
          </tr>
        </thead>
        <tbody>
          {rungs.map((r) => {
            const lead = r.option === c.leadOption;
            return (
              <tr
                key={r.option}
                className={`border-t border-border ${lead ? "bg-accent/10" : ""}`}
              >
                <td className="px-4 py-3 font-semibold text-foreground">
                  {r.option}
                  {lead && (
                    <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-white">
                      This build
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-muted">{r.what}</td>
                <td className="px-4 py-3 whitespace-nowrap text-foreground">{r.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = draftBySlug(slug);
  if (!c) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${site.url}/case-studies` },
      { "@type": "ListItem", position: 3, name: c.car, item: `${site.url}/case-studies/${c.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        breadcrumb={c.car}
        eyebrow={`${c.category} · Case study`}
        title={c.car}
        sub={`${c.generation} · ${c.engine}`}
      />

      <section className="container-px mx-auto max-w-4xl py-12 md:py-16">
        {/* Hero image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-none border border-border">
          <Image
            src={c.image}
            alt={`${c.car} — DKU custom exhaust build`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
          {!c.realPhoto && (
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-1.5 pt-6 text-[0.6rem] uppercase tracking-wider text-white/60">
              Image for illustration purposes only
            </span>
          )}
        </div>

        {/* Headline */}
        <h1 className="font-display mt-8 text-2xl uppercase leading-tight text-foreground sm:text-3xl">
          {c.headline}
        </h1>

        {/* The build story */}
        <div className="mt-6">
          <Part label="The car">{c.theCar}</Part>
          <Part label="The brief">{c.theBrief}</Part>
          <Part label="What we built">{c.whatWeBuilt}</Part>
          <Part label="The result">{c.theResult}</Part>
          <Part label="Price and time">{c.priceTime}</Part>
          <Part label="Two ways to get it">{c.getThis}</Part>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={c.shopHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hot"
          >
            <Cart width={18} height={18} /> Buy from the shop
          </Link>
          <Link
            href="/book"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-foreground/25 px-6 py-3.5 text-sm font-bold text-foreground transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <Calendar width={18} height={18} /> Book a custom build
          </Link>
        </div>

        {/* Ladder */}
        <div className="mt-14">
          <h2 className="font-display text-xl uppercase text-foreground">
            Options for this car
          </h2>
          <p className="mb-4 mt-1 text-sm text-muted">
            {c.ladder === "bmw"
              ? "The full BMW ladder — single and Z pipe mid sections included."
              : "Rear section, mid section and the three cat-backs."}{" "}
            {/[0-9]/.test(c.priceFrom)
              ? `From ${c.priceFrom.replace(/^from\s+/i, "")} for this build.`
              : "Priced per car — ask us for a quote."}
          </p>
          <Ladder c={c} />
        </div>

        <div className="mt-12">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
          >
            <ArrowRight width={15} height={15} className="rotate-180" /> All case studies
          </Link>
        </div>
      </section>
    </>
  );
}
