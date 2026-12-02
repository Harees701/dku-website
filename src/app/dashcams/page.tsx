import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section, Button } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Dashcams UK - 4K Car Dashcams",
  description:
    "A dashcam isn't just a camera, it's evidence. DKU Performance supplies and fits up to 4K dashcams chosen for real-world UK driving conditions. Call 0121 502 4844!",
  path: "/dashcams",
});

const features = [
  "Up to 4K resolution with wide dynamic range (WDR) for clear footage day and night",
  "Intelligent voltage cut-off to help prevent battery drain during parking mode",
  "G-sensor incident lock — critical footage is automatically saved and protected",
  "Capacitor-based models available for improved resistance to heat and cold",
  "GPS speed and location logging on select models",
  "Dual-channel options for simultaneous front and rear recording",
];

export default function Page() {
  return (
    <>
      <PageHero
        breadcrumb="Dashcams"
        eyebrow="Dashcam"
        title={
          <>
            Stay Protected on Every Drive with a{" "}
            <span className="text-accent">Dashcam</span>
          </>
        }
        sub="A dashcam isn't just a camera, it's evidence. In the event of an accident, insurance dispute, or parking incident, clear time-stamped footage can protect your no-claims bonus, help resolve claims faster, and save you from paying for something that wasn't your fault."
        video="/video/dashcam.mp4"
        poster="/images/ui/dash-cam-service-card.webp"
      />

      <Section className="py-16 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              Chosen for Real-World UK Driving
            </h2>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              A dashcam isn&apos;t just a camera, it&apos;s evidence. In the
              event of an accident, insurance dispute, or parking incident,
              clear time-stamped footage can protect your no-claims bonus, help
              resolve claims faster, and save you from paying for something that
              wasn&apos;t your fault.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              The systems we supply are chosen for real-world UK driving
              conditions, not just spec sheet numbers.
            </p>
          </div>
          <div className="overflow-hidden rounded-none border border-border bg-surface">
            <Image
              src="https://cdn.shopify.com/s/files/1/0937/5829/2310/files/dashcam-banner-desktop.webp"
              alt="DKU Performance dashcam installation"
              width={1200}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          The Features That Actually Matter
        </h2>
        <p className="mt-6 max-w-3xl text-muted leading-relaxed">
          Every unit in our range comes with the features that actually matter:
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature}
              className="rounded-none border border-border bg-surface p-6"
            >
              <p className="text-sm text-muted leading-relaxed">{feature}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="rounded-none border border-border bg-surface p-10 text-center">
          <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-muted leading-relaxed">
            Want the right dashcam fitted properly for your vehicle? Get in touch
            with the team today.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" arrow>
              Contact Us Now
            </Button>
          </div>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
