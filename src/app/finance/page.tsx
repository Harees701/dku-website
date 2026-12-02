import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Button, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "0% Finance Options — Spread the Cost",
  description:
    "0% APR finance on all DKU Performance purchases — spread the cost of your exhaust, remap or security install over 4 or 12 months with no interest.",
  keywords: [
    "0% finance exhaust",
    "performance exhaust finance UK",
    "spread the cost car modifications",
    "DKU Performance finance",
  ],
  path: "/finance",
});

const highlights = [
  { value: "0% APR", label: "No interest, ever" },
  { value: "4 or 12", label: "Months to pay" },
  { value: "No interest", label: "Pay exactly what it costs" },
];

export default function FinancePage() {
  return (
    <>
      <PageHero
        breadcrumb="Finance"
        eyebrow="Finance"
        title={
          <>
            Split the cost. Keep the <span className="text-accent">passion.</span>
          </>
        }
        sub="0% APR finance on everything we do — spread the cost over 4 or 12 months with absolutely no interest added."
        video="/video/drive.mp4"
        poster="/images/ui/services-img-1.jpg"
      />

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          Split the cost. Keep the{" "}
          <span className="text-accent">passion.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          We know the upgrades you want don&apos;t always line up with the right
          time to spend. That&apos;s why we offer 0% APR finance on all purchases
          — so nothing has to wait. Whether you&apos;re after a custom exhaust, a
          performance remap, or a Japanese import you&apos;ve had your eye on for
          a while, you can get it now and spread the cost over 4 or 12 months
          with absolutely no interest added on top. You pay exactly what it
          costs. Just broken down into payments that work around you.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.value}
              className="rounded-none border border-border bg-surface p-6"
            >
              <p className="font-display text-3xl text-foreground md:text-4xl">
                {h.value}
              </p>
              <p className="mt-2 text-sm text-muted">{h.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/contact" arrow>
            Get in Touch
          </Button>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
