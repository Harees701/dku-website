import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { ArrowRight } from "@/components/icons";
import { pageMeta } from "@/lib/meta";
import { caseStudies } from "@/lib/caseStudies";

export const metadata = pageMeta({
  title: "Case Studies",
  description:
    "Real DKU Performance exhaust builds — see the work we did, the systems we fitted and the results, across BMW M, Porsche, Ferrari, McLaren and more.",
  keywords: [
    "DKU Performance case studies",
    "custom exhaust builds",
    "BMW exhaust build",
    "Porsche exhaust build",
    "exhaust before and after",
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
        sub="Real cars, real systems, real results. A look at builds that have come through our Walsall and Cardiff workshops — the work we did and how they turned out."
      />

      <Section className="py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((c) => (
            <article
              key={c.car}
              className="group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:border-accent/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.image}
                  alt={`${c.car} — DKU exhaust build`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {c.badge}
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-1 pt-6 text-[0.6rem] uppercase tracking-wider text-white/50">
                  Image for illustration purposes only
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl uppercase leading-tight text-foreground">
                  {c.car}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">The build — </span>
                  {c.work}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">The result — </span>
                  {c.result}
                </p>
                <Link
                  href={c.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-accent transition hover:gap-2.5"
                >
                  {c.href.startsWith("/shop/") ? "View options & pricing" : "Enquire about yours"}
                  <ArrowRight width={15} height={15} />
                </Link>
              </div>
            </article>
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
