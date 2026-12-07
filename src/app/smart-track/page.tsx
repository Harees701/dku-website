import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import BrandStrip from "@/components/BrandStrip";
import InquiryForm from "@/components/InquiryForm";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "SmarTrack S5PLUSiMOB Vehicle Tracker | DKU Performance",
  description:
    "Track, immobilise, and remotely start your car with the Thatcham and insurance approved SmarTrack S5PLUSiMOB vehicle security system, fitted by DKU Performance.",
  path: "/smart-track",
});

const reasons = [
  {
    title: "Lower Insurance Premiums",
    body: "Many insurers offer discounts for vehicles with approved tracking devices.",
  },
  {
    title: "Peace of Mind",
    body: "Real-time tracking helps you feel secure, especially in high-risk areas.",
  },
  {
    title: "Quick Recovery If Stolen",
    body: "Instantly share your vehicle&rsquo;s live location with police for faster recovery.",
  },
];

const features = [
  {
    title: "24-Hour Backup Battery",
    body: "An internal backup battery keeps the device operational for up to 24 hours if the main power is cut.",
  },
  {
    title: "Intelligent Immobilisation",
    body: "The system immobilises automatically when the engine turns off. Only a registered Driver ID Bluetooth card can deactivate the immobiliser.",
  },
  {
    title: "Two Driver ID Cards",
    body: "Two Driver ID Bluetooth cards are included, each uniquely paired to your vehicle.",
  },
  {
    title: "Emergency Remote Start",
    body: "An emergency backup feature lets the monitoring centre start your vehicle remotely when needed.",
  },
];

export default function SmartTrackPage() {
  return (
    <>
      <PageHero
        breadcrumb="Vehicle Security"
        eyebrow="SmarTrack S5PLUSiMOB"
        title={
          <>
            Keep Your Vehicle <span className="text-accent">Safe</span> With
            SmarTrack
          </>
        }
        sub="Track, immobilise, and even start your car remotely with the SmarTrack S5PLUSiMOB&mdash;Thatcham and insurance approved for top-level security."
        video="/video/security.mp4"
        poster="/images/cars/smarttrack-gps-for-vw-golf-r-mk85-uk.webp"
      />

      <BrandStrip
        logo="/images/partners/smartrack.png"
        alt="SmarTrack"
        color="#b0006f"
        points={["Thatcham approved", "Insurance approved", "24/7 monitoring"]}
      />

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl uppercase leading-tight text-foreground md:text-4xl">
              Cutting-Edge Vehicle Tracking
            </h2>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              The SmarTrack S5PLUSiMOB is a cutting-edge vehicle tracking device
              using advanced GPS, GLONASS, GPRS, and GSM technology for real-time
              location and speed monitoring. Its standout capability is
              intelligent immobilisation&mdash;your vehicle won&rsquo;t start
              without the authorised driver&rsquo;s card.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              Getting set up takes just three steps: install the device, register
              with SmarTrack, and download the smartphone app.
            </p>
          </div>
          <div className="overflow-hidden rounded-none border border-border bg-surface">
            <Image
              src="https://dkuperformance.co.uk/cdn/shop/files/smart-track-img.jpg"
              alt="SmarTrack S5PLUSiMOB vehicle tracking device"
              width={960}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase leading-tight text-foreground md:text-4xl">
          Why Choose The S5PLUSiMOB?
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3
                className="font-display text-lg text-foreground"
                dangerouslySetInnerHTML={{ __html: r.title }}
              />
              <p
                className="mt-3 text-sm text-muted leading-relaxed"
                dangerouslySetInnerHTML={{ __html: r.body }}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase leading-tight text-foreground md:text-4xl">
          Built-In Security Features
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg text-foreground">{f.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Enquire Now — SmarTrack enquiry (email or WhatsApp) */}
      <Section className="py-16 md:py-24">
        <InquiryForm
          service="SmarTrack GPS Tracking"
          heading="Enquire Now — SmarTrack Fitting"
          sub="Want the SmarTrack S5PLUSiMOB fitted to your vehicle? Send your details for a quote — by email or WhatsApp for the fastest response."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
