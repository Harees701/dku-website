import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import BrandStrip from "@/components/BrandStrip";
import InquiryForm from "@/components/InquiryForm";
import { Button, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Autowatch Ghost-II CANbus Immobiliser Installation",
  description:
    "Protect your car from key cloning, hacking and key theft with the TASSA-verified Autowatch Ghost-II CANbus immobiliser, professionally installed from just £499 by DKU Performance in Walsall & Cardiff.",
  keywords: [
    "Autowatch Ghost II",
    "Ghost immobiliser",
    "CANbus immobiliser",
    "key cloning protection",
    "keyless theft protection",
    "TASSA verified immobiliser",
    "Ghost immobiliser Walsall",
    "Ghost immobiliser Cardiff",
  ],
  path: "/ghost-immobiliser",
});

const features = [
  "Immobilises your car by communicating with the ECU",
  "Disarm sequence is input using existing buttons in your car",
  "Uses your on-board CAN data network",
  "No radio frequency signals transmitted",
  "Completely customisable disarm sequence",
  "Service/Valet mode allows access to your vehicle without compromising the disarm sequence",
  "Secure emergency code allows you to access your car if you forget the disarm sequence",
  "App support allows for quick disarming with a linked mobile device – up to 2 devices can be setup",
];

export default function GhostImmobiliserPage() {
  return (
    <>
      <PageHero
        breadcrumb="Vehicle Security"
        eyebrow="Vehicle Security"
        title={
          <>
            Autowatch Ghost-II CANbus{" "}
            <span className="text-accent">Immobiliser</span>
          </>
        }
        sub="Protect your vehicle from key cloning, hacking, and even key theft with the Ghost-II CANbus immobiliser. This advanced system communicates directly with your car's ECU, keeping it immobilised until you enter a unique, secure code. TASSA verified, the Ghost-II offers unbeatable protection and peace of mind."
        video="/video/security.mp4"
        poster="/images/cars/bmw-m3-g80-ghost-immobiliser-uk.webp"
      />

      <BrandStrip
        logo="/images/partners/autowatch-ghost.svg"
        alt="Autowatch Ghost"
        color="#009183"
        points={["TASSA verified", "No RF signal to clone", "Hidden & silent"]}
      />

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Autowatch Ghost-II</p>
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              Get Your Car Protected From Just £499
            </h2>
            <p className="mt-2 text-sm text-muted">
              (RRP Inclusive of VAT and installation)
            </p>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              The Ghost-II immobiliser is compact, discreet, and easily managed
              through a smartphone app&mdash;making it simple to add powerful
              protection to your vehicle. It integrates directly with your car's
              CAN bus system and existing controls, with no key fobs or visible
              indicators to reveal its presence.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              To start the vehicle, you'll need to enter a custom disarm sequence
              using buttons already in your car, such as those on the steering
              wheel or door panels. This PIN-style code can be up to 20 inputs
              long, giving you full control over your vehicle's security while
              keeping everything seamless and hidden.
            </p>
            <div className="mt-8">
              <Button href="#enquire" arrow>
                Enquire Now
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-none border border-border bg-surface">
            <Image
              src="https://dkuperformance.co.uk/cdn/shop/files/gost-img.jpg"
              alt="Autowatch Ghost-II CANbus immobiliser installed by DKU Performance"
              width={1000}
              height={750}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <section className="border-y border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
            Features
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f}
                className="rounded-none border border-border bg-surface p-6"
              >
                <p className="text-muted leading-relaxed">{f}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">App Support</p>
          <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
            Search For &ldquo;Autowatch Ghost-2&rdquo;
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            We rely on phone manufacturers and operating system providers like
            Apple and Android, which means software updates can occasionally
            affect how Bluetooth interacts with the Ghost-II Immobiliser. This is
            rare but can happen, especially following major iOS updates, and is
            usually resolved in later minor updates.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Because of this, the app should be used as a convenience
            feature&mdash;not your primary disarm method. Always remember your
            disarm sequence and keep your emergency code accessible at all times
            for uninterrupted security.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-none border border-border bg-surface px-6 py-4">
              <p className="font-display text-lg text-foreground">App Store</p>
              <p className="text-sm text-muted">Download Now!</p>
            </div>
            <div className="rounded-none border border-border bg-surface px-6 py-4">
              <p className="font-display text-lg text-foreground">Google Play</p>
              <p className="text-sm text-muted">Download Now!</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Enquire Now — Ghost immobiliser enquiry (email or WhatsApp) */}
      <Section className="pb-16 md:pb-24">
        <InquiryForm
          service="Autowatch Ghost Immobiliser"
          heading="Enquire Now — Ghost Immobiliser"
          sub="Send your vehicle details for a quote on a professionally fitted Autowatch Ghost-II — by email or WhatsApp for the fastest response."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
