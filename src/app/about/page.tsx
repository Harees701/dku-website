import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Button, Section } from "@/components/ui";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { pageMeta } from "@/lib/meta";

const description =
  "Over two decades in the making — from building custom stainless steel exhausts at 19 to becoming one of the UK's leading Japanese sports car importers. This is the story of DKU Performance.";

export const metadata = pageMeta({
  title: "Who We Are",
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        video="/video/showcase.mp4"
        poster="/images/ui/who-we-are.webp"
        breadcrumb="Who We Are"
        eyebrow="About Us"
        title={
          <>
            Driven By <span className="text-accent">Passion</span>
          </>
        }
        sub="Over two decades of building, importing and tuning high-performance cars — all driven by one goal: to be the best."
      />

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="prose max-w-3xl">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Our Story
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              Over two decades ago, our founder began his journey driven by a
              passion for high-performance cars. At just 19, while building
              custom stainless steel exhaust systems, he purchased his first
              Subaru Impreza WRX — sparking a lifelong enthusiasm for importing
              Japanese sports cars.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              A trip to Japan proved transformative. Surrounded by car culture,
              he felt &quot;like a kid in a candy store.&quot; That experience
              inspired a business partnership with a close friend and Japanese
              national. Together, they began importing high-performance grey
              imports, eventually establishing a West Midlands showroom with
              over 100 vehicles in stock.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              From those early days, DKU Performance grew into one of the
              UK&apos;s leading Japanese sports car importers — and the passion
              that started it all still drives everything we do today.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-border">
            <Image
              src="/images/ui/who-we-are.webp"
              alt="DKU Performance workshop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="rounded-none border border-accent/30 bg-surface p-8 text-center">
          <p className="font-display text-2xl text-foreground">
            We stand by the quality of our work — that&apos;s why all of our
            exhaust systems come with a lifetime guarantee.
          </p>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-last aspect-[4/3] overflow-hidden rounded-none border border-border lg:order-first">
            <Image
              src="/images/ui/our-work.webp"
              alt="DKU Performance custom exhaust fabrication"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="prose max-w-3xl">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Our Mission
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              Our mission is simple: to be the best — not just in maintaining
              and servicing vehicles, but in delivering outstanding customer
              service every step of the way.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              Whether you want a precision-engineered direct-fit system shipped to
              your door, or a one-off custom exhaust hand-built on your car at our
              Walsall or Cardiff workshops, we take pride in delivering it tailored
              to your exact needs and crafted to the highest standard.
            </p>
            <div className="mt-8">
              <Button href="/contact">Get in Touch</Button>
            </div>
          </div>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
