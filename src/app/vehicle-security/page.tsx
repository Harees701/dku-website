import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";
import { Section } from "@/components/ui";
import { ArrowRight, Shield, Pin, Clock } from "@/components/icons";
import { pageMeta } from "@/lib/meta";

// Engaging "why protect your car" reasons — the real risks behind tracking.
const reasons = [
  {
    Icon: Clock,
    stat: "Under 60s",
    title: "Stolen in seconds",
    body: "Relay attacks let thieves amplify your key's signal from inside your home and drive off before you wake — no keys, no broken glass.",
  },
  {
    Icon: Shield,
    stat: "Keyless",
    title: "Nothing to clone",
    body: "A hidden Ghost immobiliser transmits no RF signal, so there's nothing for a thief to intercept, clone or relay. The car simply won't move.",
  },
  {
    Icon: Pin,
    stat: "24/7",
    title: "Tracked & recoverable",
    body: "If the worst happens, SmarTrack's monitored GPS pinpoints your vehicle so it can be recovered fast — and insurers recognise it.",
  },
];

export const metadata = pageMeta({
  title: "Vehicle Security — Ghost Immobilisers & GPS Trackers",
  description:
    "Autowatch Ghost immobilisers and SmartTrack GPS tracking — insurer-recognised protection against keyless theft, professionally fitted by DKU Performance in Walsall & Cardiff.",
  keywords: [
    "Autowatch Ghost immobiliser",
    "SmartTrack GPS tracker",
    "keyless theft protection",
    "vehicle security Walsall",
    "car immobiliser fitting UK",
    "Thatcham tracker",
  ],
  path: "/vehicle-security",
});

// Each card carries its partner's own real brand colour: Autowatch Ghost is
// teal (#009183), SmarTrack is magenta (#b0006f).
const products = [
  {
    href: "/ghost-immobiliser",
    title: "Autowatch Ghost Immobiliser",
    description:
      "A silent, hidden CANbus immobiliser that keeps your car locked until you enter a custom disarm sequence on your existing buttons. No key fobs, no RF signals, nothing for a thief to clone or relay.",
    bg: "linear-gradient(145deg, #00463f 0%, #0a0a0a 60%)",
    ring: "#009183",
    text: "#2fd4c1",
    label: "Autowatch Ghost",
    logo: "/images/partners/autowatch-ghost.svg",
    logoBg: "bg-white", // navy/teal logo → light chip
  },
  {
    href: "/smart-track",
    title: "SmarTrack GPS Tracking",
    description:
      "Thatcham-approved GPS tracking with 24/7 monitoring, so if the worst happens your vehicle can be located and recovered fast. Insurer-recognised and discreetly fitted out of sight.",
    bg: "linear-gradient(145deg, #3d0027 0%, #0a0a0a 60%)",
    ring: "#b0006f",
    text: "#ff54b0",
    label: "SmarTrack",
    logo: "/images/partners/smartrack.png",
    logoBg: "bg-neutral-900 ring-1 ring-white/15", // white logo → dark chip
  },
];

export default function VehicleSecurityPage() {
  return (
    <>
      <PageHero
        breadcrumb="Vehicle Security"
        eyebrow="Vehicle Security"
        title={
          <>
            Protect your <span className="text-accent">car</span>
          </>
        }
        sub="Keyless theft, key cloning, and relay attacks are at record highs. DKU Performance fits insurer-recognised, hidden protection that stops thieves driving away — and helps recover your car if they try."
        video="/video/security.mp4"
        poster="/images/cars/bmw-m3-g80-ghost-immobiliser-uk.webp"
      />

      <Section className="py-16 md:py-24">
        <p className="max-w-3xl text-muted leading-relaxed">
          Modern vehicles are stolen in seconds. Relay attacks capture and
          amplify your key&rsquo;s signal from outside your home, while key
          cloning and keyless theft let criminals drive off without ever
          touching your original key. The hardware in your car isn&rsquo;t
          enough on its own &mdash; which is why we fit two layers of
          insurer-recognised protection. The Autowatch Ghost immobiliser stops
          the car from being driven away in the first place, and SmartTrack GPS
          tracking gives you the best possible chance of recovery if it&rsquo;s
          ever taken. Choose one, or combine both for complete peace of mind.
        </p>

        {/* Why protect your car — engaging risk band over a real build photo */}
        <div className="mt-12 overflow-hidden rounded-none border border-border">
          <div className="relative">
            <Image
              src="/images/cars/bmw-m3-g80-ghost-immobiliser-uk.webp"
              alt="Vehicle protected by DKU Performance"
              width={1600}
              height={700}
              className="h-56 w-full object-cover sm:h-72"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
            <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
              <span className="eyebrow text-accent">Why it matters</span>
              <h2 className="font-display max-w-xl text-2xl uppercase leading-tight text-white sm:text-4xl">
                Keyless theft is at record highs
              </h2>
              <p className="mt-3 max-w-lg text-sm text-white/80">
                Most high-value cars are now taken without the keys ever leaving
                your house. Here&rsquo;s how we stop it.
              </p>
            </div>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="bg-surface p-6">
                <r.Icon className="text-accent" width={26} height={26} />
                <p className="font-display mt-3 text-2xl text-accent">{r.stat}</p>
                <h3 className="font-display mt-1 text-lg uppercase text-foreground">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              style={{ background: p.bg, borderColor: `${p.ring}66` }}
              className="group rounded-none border p-8 transition hover:-translate-y-1"
            >
              <span
                className={`inline-flex h-12 items-center rounded-lg px-4 ${p.logoBg}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.label}
                  className="max-h-7 w-auto object-contain"
                />
              </span>
              <h2 className="font-display mt-4 text-xl text-white">{p.title}</h2>
              <p className="mt-4 text-sm text-white/70 leading-relaxed">
                {p.description}
              </p>
              <span
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: p.text }}
              >
                Learn more
                <ArrowRight width={16} height={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Ask for a quote — vehicle-security enquiry (email or WhatsApp) */}
      <Section className="pb-16 md:pb-24">
        <InquiryForm
          service="Vehicle Security"
          heading="Ask For A Quote"
          sub="Send your vehicle details and we'll quote for a Ghost immobiliser, SmarTrack GPS, or both — by email or WhatsApp for the fastest response."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
