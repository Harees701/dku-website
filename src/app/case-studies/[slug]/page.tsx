import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { ArrowRight, Calendar, Cart, Check } from "@/components/icons";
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
  return {
    title: `${c.car} exhaust — case study (draft)`,
    description: c.headline,
    // Drafts are not published: keep them out of search until a real build is attached.
    robots: { index: false, follow: false },
  };
}

// Highlight [bracketed] placeholders so the team can see what still needs filling.
function Body({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <mark
            key={i}
            className="rounded-sm bg-accent/15 px-1 text-accent decoration-accent/40"
          >
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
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

const NEEDED = [
  "The real build to feature, with the video link and five or more photos",
  "The customer's brief for this build, in a sentence",
  "Pipe size, material, valve type and tips",
  "How long the car was in the workshop",
  "Confirmation the years and engine above are right",
];

export default async function DraftCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = draftBySlug(slug);
  if (!c) notFound();

  return (
    <>
      <PageHero
        breadcrumb={c.car}
        eyebrow={`${c.category} · Case study`}
        title={c.car}
        sub={`${c.generation} · ${c.engine}`}
      />

      <section className="container-px mx-auto max-w-4xl py-12 md:py-16">
        {/* Draft banner */}
        <div className="mb-8 rounded-none border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
          <span className="font-bold uppercase tracking-wider text-accent">Draft — not published.</span>{" "}
          Built to the standard layout from the content plan. Highlighted{" "}
          <mark className="rounded-sm bg-accent/15 px-1 text-accent">[bracketed]</mark> text and the
          photo are placeholders — swap in the real build, photos, video and sound before this goes live.
        </div>

        {/* Hero image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-none border border-border">
          <Image
            src={c.image}
            alt={`${c.car} — DKU exhaust build`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-1.5 pt-6 text-[0.6rem] uppercase tracking-wider text-white/60">
            {c.realPhoto ? "Real DKU build — swap for this car's own photos" : "Image for illustration only — real photos to be added"}
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display mt-8 text-2xl uppercase leading-tight text-foreground sm:text-3xl">
          <Body text={c.headline} />
        </h1>

        {/* The 7 parts */}
        <div className="mt-6">
          <Part label="The car"><Body text={c.theCar} /></Part>
          <Part label="The brief"><Body text={c.theBrief} /></Part>
          <Part label="What we built"><Body text={c.whatWeBuilt} /></Part>
          <Part label="The result"><Body text={c.theResult} /></Part>
          <Part label="Price and time"><Body text={c.priceTime} /></Part>
          <Part label="Two ways to get it"><Body text={c.getThis} /></Part>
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
            From {c.priceFrom} for this build.
          </p>
          <Ladder c={c} />
        </div>

        {/* What's still needed */}
        <div className="mt-12 rounded-none border border-border bg-surface p-6">
          <h2 className="font-display text-base uppercase text-foreground">
            To finish this page
          </h2>
          <ul className="mt-4 space-y-2.5">
            {NEEDED.map((n) => (
              <li key={n} className="flex gap-3 text-sm text-muted">
                <Check width={16} height={16} className="mt-0.5 shrink-0 text-accent" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          {c.social && c.social !== "[video link]" && (
            <p className="mt-4 text-xs text-muted">
              Footage seen on your socials: <span className="text-foreground">{c.social}</span>
            </p>
          )}
        </div>

        <div className="mt-10">
          <Link
            href="/case-studies/drafts"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
          >
            <ArrowRight width={15} height={15} className="rotate-180" /> All 20 drafts
          </Link>
        </div>
      </section>
    </>
  );
}
