import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "@/components/icons";
import { draftCaseStudies, type DraftCaseStudy } from "@/lib/caseStudyDrafts";

export const metadata: Metadata = {
  title: "Case study drafts (internal)",
  description: "Draft case studies for the 20 priority cars, awaiting real builds.",
  robots: { index: false, follow: false },
};

const CATEGORIES: DraftCaseStudy["category"][] = ["BMW", "Performance car", "Supercar"];

export default function DraftsIndexPage() {
  return (
    <>
      <PageHero
        breadcrumb="Case study drafts"
        eyebrow="Internal · Not published"
        title={
          <>
            20 Case Study <span className="text-accent">Drafts</span>
          </>
        }
        sub="Every priority car scaffolded to the shared layout. Each is noindex until a real build — photos, video, sound, brief — is attached. Review, then fill in the bracketed details."
      />

      <section className="container-px mx-auto max-w-6xl py-12 md:py-16">
        {CATEGORIES.map((cat) => {
          const items = draftCaseStudies.filter((c) => c.category === cat);
          return (
            <div key={cat} className="mb-14">
              <h2 className="font-display mb-6 text-2xl uppercase text-foreground">
                {cat === "BMW" ? "BMW" : cat === "Supercar" ? "Supercars & super SUVs" : "Other performance cars"}
                <span className="ml-2 text-base text-muted">({items.length})</span>
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/case-studies/${c.slug}`}
                    className="group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={c.image}
                        alt={c.car}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white ${
                          c.realPhoto ? "bg-accent" : "bg-black/70"
                        }`}
                      >
                        {c.realPhoto ? "Real photo" : "Needs photo"}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg uppercase leading-tight text-foreground">
                        {c.car}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{c.engine}</p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-accent">
                        {c.leadOption}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition group-hover:gap-2.5">
                        Open draft <ArrowRight width={15} height={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
