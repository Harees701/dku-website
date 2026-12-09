import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { ArrowRight } from "@/components/icons";
import { pageMeta } from "@/lib/meta";
import { draftCaseStudies } from "@/lib/caseStudyDrafts";

export const metadata = pageMeta({
  title: "Case Studies — Custom Exhaust Builds",
  description:
    "Real DKU Performance exhaust builds — the systems we build for BMW M, Audi RS, Mercedes-AMG, Porsche, Ferrari, Lamborghini and more. Each build broken down: the car, the brief, what we built, the result and the price.",
  keywords: [
    "DKU Performance case studies",
    "custom exhaust builds",
    "BMW M exhaust build",
    "supercar exhaust build",
    "exhaust build examples",
  ],
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Case Studies"
        eyebrow="Our Work"
        title={
          <>
            Case <span className="text-accent">Studies</span>
          </>
        }
        sub="Real cars, real systems, real results. Each build broken down — the car, the brief, what we built and how it turned out — from our Walsall and Cardiff workshops."
      />

      <Section className="py-16 md:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {draftCaseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.image}
                  alt={`${c.car} — DKU custom exhaust build`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white">
                  {c.category}
                </span>
                {!c.realPhoto && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-1 pt-6 text-[0.55rem] uppercase tracking-wider text-white/50">
                    Image for illustration purposes only
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg uppercase leading-tight text-foreground">
                  {c.car}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {c.headline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition group-hover:gap-2.5">
                  Read the build
                  <ArrowRight width={15} height={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-5 rounded-none border border-border bg-surface px-8 py-14 text-center">
          <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
            Want your car featured next?
          </h2>
          <p className="max-w-xl text-muted">
            Tell us about your car and what you&apos;re after — we&apos;ll build
            something worth showing off.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-extrabold text-white transition hover:bg-accent-hot"
          >
            Start your build
            <ArrowRight width={16} height={16} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
