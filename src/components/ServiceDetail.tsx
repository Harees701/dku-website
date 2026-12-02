import Link from "next/link";
import type { ServiceDetail as SD } from "@/lib/serviceContent";
import { services } from "@/lib/site";
import { Button, Section, SectionHeading } from "./ui";
import ContactSection from "./ContactSection";
import Reveal from "./Reveal";
import { ArrowRight, Check } from "./icons";

export default function ServiceDetail({ data }: { data: SD }) {
  const others = services.filter((s) => s.slug !== data.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 md:pt-44 md:pb-28">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={data.image}
        >
          <source src={data.video} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/65" />
        <div className={`absolute inset-0 bg-gradient-to-br ${data.accent}`} />
        <div className="absolute inset-0 carbon opacity-20" />
        <div className="absolute inset-0 grid-lines opacity-40" />
        <Section className="relative">
          <nav className="mb-6 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="text-accent">/</span>
            <span className="text-white/70">{data.title}</span>
          </nav>
          <p className="eyebrow mb-4">{data.eyebrow}</p>
          <h1 className="font-display max-w-4xl text-5xl uppercase leading-[0.92] text-white sm:text-6xl md:text-7xl">
            {data.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            {data.lede}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" arrow>
              {data.cta}
            </Button>
            <Button href="tel:01215024844" variant="outline">
              Call 0121 502 4844
            </Button>
          </div>

          <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-8">
            {data.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-white md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* Intro */}
      <Section className="py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xl leading-relaxed text-white/90">{data.intro}</p>
        </div>
      </Section>

      {/* Features */}
      <Section className="pb-20 md:pb-24">
        <SectionHeading
          eyebrow="What's Included"
          title={
            <>
              Everything you <span className="text-accent">get</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="h-full rounded-none border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Check width={18} height={18} />
                </div>
                <h3 className="font-display mt-4 text-lg uppercase text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Process */}
      <section className="border-y border-border bg-surface/40 py-20 md:py-24">
        <Section>
          <SectionHeading
            center
            eyebrow="How It Works"
            title={
              <>
                Our <span className="text-accent">process</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.process.map((p, i) => (
              <Reveal key={p.step} delay={i * 80}>
                <div className="relative h-full rounded-none border border-border bg-background p-6">
                  <span className="font-display text-5xl text-accent/30">
                    {p.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg uppercase text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </section>

      {/* FAQ */}
      <Section className="py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Common <span className="text-accent">questions</span>
              </>
            }
            sub="Can't find your answer? Just give us a call — we're happy to help."
          />
          <div className="space-y-4">
            {data.faq.map((f) => (
              <div
                key={f.q}
                className="rounded-none border border-border bg-surface p-6"
              >
                <h3 className="font-display text-lg uppercase text-white">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Other services */}
      <Section className="pb-20">
        <h2 className="font-display mb-8 text-2xl uppercase text-white">
          Explore more services
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              href={s.href}
              className="group flex items-center justify-between rounded-none border border-border bg-surface p-6 transition hover:border-accent/50"
            >
              <div>
                <p className="eyebrow">{s.short}</p>
                <h3 className="font-display mt-1 text-lg uppercase text-white">
                  {s.title}
                </h3>
              </div>
              <ArrowRight
                className="text-accent transition group-hover:translate-x-1"
                width={20}
                height={20}
              />
            </Link>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section className="py-20 md:py-24">
        <ContactSection />
      </Section>
    </>
  );
}
