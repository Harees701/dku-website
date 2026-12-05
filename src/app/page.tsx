import Link from "next/link";
import { Button } from "@/components/ui";
import ServicesCarousel from "@/components/ServicesCarousel";
import PopularBuilds from "@/components/PopularBuilds";
import NewsCarousel from "@/components/NewsCarousel";
import HomeContact from "@/components/HomeContact";
import Newsletter from "@/components/Newsletter";
import SocialIcons from "@/components/SocialIcons";
import { ArrowRight, Pin } from "@/components/icons";
import { locations } from "@/lib/site";
import type { Metadata } from "next";

// Homepage canonical (the root layout sets title/description/OG; the canonical
// is per-page). Points at the site root to avoid duplicate-page issues.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative h-[64svh] min-h-[440px] w-full overflow-hidden bg-black">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/cars/bmw-m140i-exhaust-upgrade-uk.webp"
        >
          <source src="/video/hero-cover.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        <div className="container-px relative z-10 mx-auto flex h-full max-w-[1480px] flex-col items-center justify-center text-center">
          <span className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/70 sm:text-sm">
            Walsall &amp; Cardiff · Supplied &amp; Fitted
          </span>
          <h1 className="font-display text-[2.1rem] font-semibold uppercase leading-[0.92] text-white sm:text-6xl md:text-7xl">
            Unlocked Performance.
            <br />
            <span className="text-accent">Precision Built.</span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-4">
            <Button
              href="/shop"
              arrow
              className="!bg-[#7a0c0c] hover:!bg-[#5e0909] !shadow-[#7a0c0c]/50 ring-2 ring-white/15"
            >
              Shop Exhaust Systems
            </Button>
            <Button
              href="/performance-exhausts-systems"
              arrow
              className="!bg-[#7a0c0c] hover:!bg-[#5e0909] !shadow-[#7a0c0c]/50 ring-2 ring-white/15"
            >
              Build a Custom Exhaust
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- TAGLINE BANNER (directly under the hero) ---------------- */}
      <section className="border-y border-neutral-500 bg-neutral-400 py-3 text-center sm:py-4">
        <p className="container-px font-display text-sm font-extrabold uppercase leading-tight tracking-wide text-[#7a0c0c] sm:text-lg">
          Est. 30+ Years · The Benchmark in Exhaust Engineering
        </p>
      </section>

      {/* ------- TWO-WAY SPLIT — Buy Online vs Custom Build ------- */}
      <section className="container-px mx-auto max-w-7xl pt-8 pb-2 md:pt-10 md:pb-4">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {/* Card 1 — Buy Online */}
          <div className="flex flex-col rounded-none border border-border bg-surface p-7 transition hover:border-accent/50 md:p-9">
            <span className="w-fit rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Buy Online
            </span>
            <h2 className="font-display mt-4 text-2xl uppercase leading-tight text-foreground sm:text-3xl">
              Buy Online — 20,000+ Direct-Fit Systems
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
              Search by your car&apos;s make and model to order precision-engineered
              exhaust systems, downpipes, and components with fast UK &amp; worldwide
              shipping.
            </p>
            <div className="mt-6">
              <Button href="/shop" arrow>
                Shop by Car
              </Button>
            </div>
          </div>

          {/* Card 2 — Build a Custom Exhaust */}
          <div className="flex flex-col rounded-none border border-border bg-surface p-7 transition hover:border-accent/50 md:p-9">
            <span className="w-fit rounded-full bg-[#7a0c0c] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Custom Build
            </span>
            <h2 className="font-display mt-4 text-2xl uppercase leading-tight text-foreground sm:text-3xl">
              Build a Custom Exhaust — Hand-Fabricated In-House
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
              Book your vehicle into our Walsall or Cardiff workshops for a one-off
              stainless steel or titanium system tailored to your exact sound, valve
              setup, and tailpipe style.
            </p>
            <div className="mt-6">
              <Button
                href="/performance-exhausts-systems"
                variant="outline"
                arrow
              >
                Get a Custom Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Social links under the hero — mobile only (header socials are hidden
          on phones to keep the logo clear). */}
      <section className="border-b border-border bg-background py-5 md:hidden">
        <SocialIcons />
      </section>

      {/* ---------------- INTRO ---------------- */}
      <section className="bg-background pt-10 text-center md:pt-12">
        <div className="container-px mx-auto max-w-3xl">
          <span className="eyebrow">Bespoke · Hand-built in Walsall &amp; Cardiff</span>
          <h2 className="font-display mt-3 text-3xl leading-tight text-foreground sm:text-4xl md:text-[2.75rem]">
            DKU Performance Exhaust Systems
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            We design and custom-build bespoke exhaust systems, tailored to each
            customer&apos;s individual needs and crafted to the highest standards.
            Every system is hand-made in-house from mandrel-bent T304 stainless
            steel or titanium — supplied worldwide or professionally fitted at our
            Walsall and Cardiff workshops.
          </p>
          <div className="mt-8 h-px w-24 mx-auto bg-accent" />
        </div>
      </section>

      {/* ------- POPULAR BUILDS — carousel ------- */}
      <section className="container-px mx-auto max-w-[1480px] py-16 md:py-20">
        <PopularBuilds
          heading="Popular Builds"
          sub="Our best-known builds — swipe through and tap any for options and pricing."
          limit={9}
          viewAllHref="/shop"
          carousel
        />
      </section>

      {/* ------- ABOUT US (our story) + panels ------- */}
      <section className="container-px mx-auto max-w-[1480px] pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* About us — our story */}
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="font-display mt-2 text-3xl uppercase leading-[0.95] text-foreground sm:text-4xl">
              Built by hand, not by machine
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
              <p>
                We started DKU with one belief: a car&apos;s exhaust should be
                built for it, not bought off a shelf. Every system that leaves our
                workshop is designed around your exact make, model and variant —
                measured, mandrel-bent and hand-welded in T304 stainless steel or
                titanium until the fit, the flow and the note are exactly right.
              </p>
              <p>
                From a subtle sports cat to a full valve-control build, we take as
                much pride in the welds you&apos;ll never see as the satin-gold
                tips you will. Supplied worldwide or professionally fitted at our
                Walsall and Cardiff workshops — either way, it&apos;s hand-made,
                one car at a time.
              </p>
            </div>
            <p className="font-script mt-6 text-3xl leading-none text-accent sm:text-4xl">
              The DKU Performance Team
            </p>
            <div className="mt-7">
              <Button href="/about" variant="outline" arrow>
                Our story
              </Button>
            </div>
          </div>

          {/* Panels: find + quote */}
          <aside className="flex flex-col gap-6">
            {/* Find your car */}
            <div className="rounded-none border border-border bg-surface p-8">
              <span className="eyebrow">Find your car</span>
              <h3 className="font-display mt-2 text-2xl uppercase leading-tight text-foreground">
                Search the catalogue
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                20,000+ systems across 58 makes — find yours by make and model.
              </p>
              <Link
                href="/shop"
                className="mt-4 flex items-center gap-3 rounded-full border border-border bg-background px-5 py-3 text-sm text-muted transition hover:border-accent hover:text-foreground"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-accent">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                Search make or model…
              </Link>
              <div className="mt-4 flex flex-wrap gap-2">
                {["BMW", "Porsche", "Ferrari", "McLaren", "Audi", "Mercedes"].map((m) => (
                  <Link
                    key={m}
                    href={`/shop?make=${encodeURIComponent(m)}`}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted transition hover:border-accent hover:text-foreground"
                  >
                    {m}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quote CTA */}
            <div className="rounded-none border border-accent/40 bg-accent/10 p-8">
              <h3 className="font-display text-2xl uppercase leading-tight text-foreground">
                Not sure what you need?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Send your make, model &amp; reg — we&apos;ll come back with a
                tailored quote by email or WhatsApp.
              </p>
              <div className="mt-5">
                <Button href="/contact" arrow>
                  Get a quote
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------------- OUR SERVICES ---------------- */}
      <section className="bg-background py-10 md:py-14">
        <div className="container-px mx-auto max-w-7xl">
          <h2 className="font-display mb-12 text-center text-4xl text-foreground md:text-5xl">
            Our Services
          </h2>
          <ServicesCarousel />
        </div>
      </section>

      {/* ---------------- OUR PARTNERS ---------------- */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-px mx-auto max-w-5xl text-center">
          <h2 className="font-display mb-12 text-4xl text-foreground md:text-5xl">
            Our Partners
          </h2>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { src: "/images/partners/autowatch-ghost.svg", alt: "Autowatch Ghost", dark: false },
              { src: "/images/partners/smartrack.png", alt: "SmarTrack", dark: true },
              { src: "/images/partners/elite-awrs.png", alt: "Elite AWRS", dark: true },
            ].map((p) => (
              <div
                key={p.alt}
                className={`flex h-32 items-center justify-center rounded-none p-8 ${
                  p.dark ? "bg-neutral-900 ring-1 ring-white/10" : "bg-neutral-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- OUR LOCATIONS ---------------- */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-px mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <span className="eyebrow">Find us</span>
            <h2 className="font-display text-4xl text-foreground md:text-5xl">
              Our Locations
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Two UK workshops and growing — including our newest branch now open
              in Cardiff.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((loc) => {
              const isNew = loc.key === "cardiff";
              return (
                <div
                  key={loc.key}
                  className={`relative rounded-none border bg-surface p-8 transition hover:-translate-y-1 ${
                    isNew ? "border-accent/60" : "border-border"
                  }`}
                >
                  {isNew && (
                    <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                      Now Open
                    </span>
                  )}
                  <Pin className="text-accent" width={26} height={26} />
                  <h3 className="font-display mt-4 text-2xl uppercase text-foreground">
                    {loc.label}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {loc.address.join(", ")}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={loc.phoneHref}
                      className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                    >
                      {loc.phone}
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        loc.mapQuery,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                    >
                      Get directions <ArrowRight width={15} height={15} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Button href="/contact" arrow>
              Inquire for more
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- BECOME A DEALER ---------------- */}
      <section className="relative overflow-hidden bg-surface py-20 text-center md:py-28">
        <div className="container-px relative z-10 mx-auto max-w-3xl">
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            Become a Dealer
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Are you a talented professional with a wealth of experience in the
            automobile industry? Do you have a passion for upgrades and
            innovations? We invite you to join our network and become a valued
            member of our team. Let&apos;s work together to take your business to
            the next level.
          </p>
          <div className="mt-9 flex justify-center">
            <Button href="/contact">Get in Touch</Button>
          </div>
        </div>
      </section>

      {/* ---------------- GET IN TOUCH (form) ---------------- */}
      <HomeContact />

      {/* ---------------- NEWS ---------------- */}
      <section className="bg-white py-16 text-black md:py-24">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-display text-4xl text-black md:text-5xl">News</h2>
            <Link
              href="/news"
              className="group inline-flex items-center gap-2 text-lg font-medium text-black md:text-2xl"
            >
              See All News
              <ArrowRight
                width={22}
                height={22}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <NewsCarousel />
        </div>
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <Newsletter />
    </>
  );
}
