import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import ExhaustFinderMini from "@/components/ExhaustFinderMini";
import { popularBuilds } from "@/lib/popularBuilds";
import InquiryForm from "@/components/InquiryForm";
import { Button, Section } from "@/components/ui";
import { Check, Phone } from "@/components/icons";
import { pageMeta } from "@/lib/meta";
import { locations } from "@/lib/site";

export const metadata = pageMeta({
  title: "Custom Build Systems — Performance Exhausts",
  description:
    "Custom stainless steel performance exhaust systems fabricated in-house at DKU Performance — reduced backpressure, more power, a deeper note and a lifetime guarantee on every build. Browse our work by make and model.",
  keywords: [
    "performance exhaust systems",
    "custom exhaust",
    "stainless steel exhaust",
    "cat-back exhaust",
    "exhaust by make model",
    "custom exhaust UK",
  ],
  path: "/performance-exhausts-systems",
});

const benefits = [
  "Reduced backpressure for improved horsepower and torque",
  "Better throttle response and mid-range performance",
  "Improved fuel efficiency through cleaner combustion",
  "Deeper, more purposeful exhaust note",
  "Full range, cat-back systems, headers, high-flow cats, and custom builds",
  "Fabricated in-house from high-grade stainless steel",
  "Lifetime guarantee on every system",
];

// Real, photographed DKU builds on the Ventro One lift — matched to make,
// model and variant. Each links to the Inquire Now form for a custom build.
const featured = [
  {
    car: "Toyota Supra · Mk4 (A80)",
    title: "Stainless Single-Exit",
    image: "/images/projects/toyota-supra-mk4.webp",
    href: "#enquire",
  },
  {
    car: "Nissan GT-R · R35",
    title: "Stainless Quad Exit",
    image: "/images/projects/nissan-gtr-r35.webp",
    href: "#enquire",
  },
  {
    car: "Toyota GR Yaris · GR-FOUR",
    title: "Stainless Cat-Back",
    image: "/images/projects/toyota-gr-yaris.webp",
    href: "#enquire",
  },
  {
    car: "Nissan 370Z · Nismo",
    title: "Stainless Cat-Back",
    image: "/images/projects/nissan-370z-nismo.webp",
    href: "#enquire",
  },
  {
    car: "Toyota GR86 · ZN8",
    title: "Stainless Cat-Back",
    image: "/images/projects/toyota-gr86.webp",
    href: "#enquire",
  },
];

// Mix the popular builds with the featured custom builds, capped at 8, so the
// page leads with a varied set (our hero BMW builds + featured project cars)
// without being overloaded. All link to the Inquire Now form.
const showcase = (() => {
  const pop = popularBuilds.map((b) => ({ car: b.car, label: b.tag, image: b.image }));
  const feat = featured.map((p) => ({ car: p.car, label: p.title, image: p.image }));
  const out: { car: string; label: string; image: string }[] = [];
  for (let i = 0; i < Math.max(pop.length, feat.length) && out.length < 6; i++) {
    if (pop[i]) out.push(pop[i]);
    if (feat[i] && out.length < 6) out.push(feat[i]);
  }
  return out;
})();

export default function Page() {
  return (
    <>
      <PageHero
        video="/video/exhaust.mp4"
        poster="/images/ui/services-img-1.jpg"
        breadcrumb="Custom Build Systems"
        eyebrow="Our Services"
        title={
          <>
            Custom <span className="text-accent">Build</span> Systems
          </>
        }
        sub="Custom stainless steel exhaust systems, built specifically for your vehicle to free up airflow and unlock the power your engine was always capable of producing."
      />

      {/* Bespoke fabrication is quote-based, never a basket — a clear "from"
          price with Call + Enquire CTAs so customers know where to start. */}
      <Section className="pt-14 md:pt-20">
        <div className="flex flex-col gap-6 rounded-none border border-accent/30 bg-gradient-to-br from-accent/10 to-surface p-8 sm:flex-row sm:items-center sm:justify-between md:p-10">
          <div>
            <span className="eyebrow">Bespoke fabrication</span>
            <p className="mt-2 font-display text-3xl uppercase leading-tight text-foreground sm:text-4xl">
              Custom builds from{" "}
              <span className="text-accent">£450</span>
            </p>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Every custom system is quoted to your exact car — tell us what you
              drive and what you&apos;re after, and we&apos;ll come straight back
              with a price. No two builds are the same, so we quote, we don&apos;t
              checkout.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:items-end">
            <Button href="#enquire" arrow>
              Enquire now
            </Button>
            <a
              href={locations[0].phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition hover:border-accent hover:text-accent"
            >
              <Phone width={16} height={16} /> Call {locations[0].phone}
            </a>
          </div>
        </div>
      </Section>

      {/* Featured & popular builds — exhaust finder on the left, a set of 6
          custom builds on the right (2-up), each opening the Inquire Now form. */}
      <Section className="pt-10 md:pt-14">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-8">
          {/* Left: exhaust finder */}
          <aside className="mb-8 lg:mb-0">
            <ExhaustFinderMini />
          </aside>

          {/* Right: custom builds */}
          <div>
            <div className="mb-6">
              <span className="eyebrow">Featured &amp; popular</span>
              <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
                Our Builds
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                A mix of the cars we&apos;re asked for most and our featured custom
                builds. Tap any to inquire about a build for yours.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {showcase.map((p) => (
                <Link
                  key={p.car}
                  href="#enquire"
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-none border border-border"
                >
                  <Image
                    src={p.image}
                    alt={`${p.car} — ${p.label}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="absolute inset-0 object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="relative p-5">
                    <span className="eyebrow">{p.car}</span>
                    <h3 className="font-display mt-1.5 text-lg uppercase leading-tight text-white">
                      {p.label}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl text-foreground md:text-4xl">
            Built For Performance, Not Compliance
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            Your factory exhaust was designed for cost and compliance, not
            performance. At DKU Performance, we fabricate custom stainless steel
            exhaust systems built specifically for your vehicle, freeing up
            airflow, reducing backpressure, and unlocking the power your engine
            was always capable of producing. With over two decades of hands-on
            experience and a lifetime guarantee on every system we build, you
            won&apos;t find a more committed team anywhere in the UK.
          </p>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-3xl text-foreground md:text-4xl">
            The Benefits
          </h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-none border border-border bg-surface p-6"
              >
                <Check className="text-accent" width={24} height={24} />
                <p className="mt-4 text-sm text-muted">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Button href="#enquire" arrow>
            Inquire Now
          </Button>
        </div>
      </Section>

      {/* Inquire Now — custom exhaust enquiry (email or WhatsApp) */}
      <Section className="pb-4 md:pb-8">
        <InquiryForm
          service="Custom Build System"
          heading="Inquire Now — Custom Build"
          sub="Tell us your vehicle and we'll come straight back with a quote for a custom build — by email or WhatsApp, whichever's quickest."
        />
      </Section>

      {/* Closing CTA */}
      <Section className="py-16 md:py-24">
        <div className="flex flex-col items-center gap-5 rounded-none border border-border bg-surface px-8 py-14 text-center">
          <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
            Want your car featured next?
          </h2>
          <p className="max-w-xl text-muted">
            Book a consultation and let&apos;s build something worth showing off.
          </p>
          <Button href="/contact" arrow>
            Start your build
          </Button>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
