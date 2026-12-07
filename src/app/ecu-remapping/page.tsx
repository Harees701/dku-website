import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import InquiryForm from "@/components/InquiryForm";
import { Button, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Best Remap Company UK - Car ECU Remapping Near Me",
  description:
    "DKU Performance specialises in optimising car performance by fine-tuning the Engine Control Unit (ECU) for each specific make and model. Dyno-tested, custom ECU remapping in Walsall & Cardiff.",
  keywords: [
    "ECU remapping",
    "car remapping",
    "ECU tuning",
    "engine remap",
    "custom remap",
    "ECU remapping Walsall",
    "ECU remapping Cardiff",
    "best remap company UK",
  ],
  path: "/ecu-remapping",
});

const benefits = [
  "Improved Throttle Response",
  "Improved Fuel Economy",
  "Increased Horsepower",
  "Safer Overtaking",
  "Improved Torque",
];

const sections = [
  {
    heading: "What Is ECU Remapping",
    body: [
      "The Engine Control Unit (ECU) is the vehicle's central computer that manages key engine functions like fuel injection, ignition timing, throttle response, and emissions.",
      "It constantly adjusts these settings for optimal performance, adapting to factors such as temperature, altitude, and driving style. Modern ECUs are highly advanced and play a vital role in ensuring your engine runs efficiently, smoothly, and reliably.",
    ],
  },
  {
    heading: "The ECU Remapping Process",
    body: [
      "At DKU Performance, our ECU and car remapping process starts with a detailed assessment of your vehicle's current performance. Using advanced tools connected via the OBD port, our expert technicians extract and analyse engine data to identify areas for improvement. We then precisely adjust ECU settings—such as fuel delivery and ignition timing—to boost performance without compromising reliability. Each remap undergoes thorough testing to ensure quality and is backed by a detailed performance report for full transparency.",
    ],
  },
  {
    heading: "Customisation Options",
    body: [
      "At DKU Performance, we understand that every driver has unique goals. That's why our ECU remapping services are fully customisable—whether you want more power, better fuel efficiency, or smoother drivability.",
      "Our experts tailor the tuning to your driving style, adjusting settings like fuel maps, air-fuel ratios, and ignition timing to deliver the exact performance improvements you're looking for.",
    ],
  },
  {
    heading: "Performance Testing And Validation",
    body: [
      "At DKU Performance, we place a strong emphasis on thorough testing and validation to guarantee the quality of our ECU remapping. After fine-tuning the ECU software, our technicians perform extensive tests using both dyno equipment and real-world driving scenarios. This ensures verified improvements in power, efficiency, and drivability. Our rigorous approach reflects our commitment to delivering reliable, high-performance results that clients can trust.",
    ],
  },
  {
    heading: "Why Choose ECU Remapping?",
    body: [
      "ECU tuning provides a range of benefits for drivers looking to enhance their vehicle's performance. By optimising the engine's software, it boosts throttle response, horsepower, torque, and fuel efficiency. These improvements create a more dynamic driving experience, offer potential cost savings, and lower environmental impact—all without the need for expensive engine upgrades.",
    ],
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        breadcrumb="ECU Remapping"
        eyebrow="Engine Control Unit Remaps"
        title={
          <>
            ECU <span className="text-accent">Remapping</span>
          </>
        }
        sub="DKU Performance specialises in optimising car performance by fine-tuning the Engine Control Unit (ECU) for each specific make and model."
        video="/video/ecu.mp4"
        poster="/images/ui/services-img-2.jpg"
      />

      {/* Intro */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Engine Control Unit Remaps
            </h2>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              DKU Performance specialises in optimising car performance by
              fine-tuning the Engine Control Unit (ECU) for each specific make
              and model.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              Manufacturers typically limit engine performance with default ECU
              settings to comply with global regulations, climates, and fuel
              standards. Using advanced tools connected via the car&apos;s OBD
              port, DKU Performance reprograms the ECU to unlock the
              engine&apos;s full potential, enhancing torque and horsepower.
            </p>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-none border border-border bg-surface">
            <Image
              src="https://dkuperformance.co.uk/cdn/shop/files/ecu-img.jpg"
              alt="ECU remapping at DKU Performance"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Detailed content */}
      <Section className="py-16 md:py-24">
        <div className="space-y-12">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-3xl text-foreground md:text-4xl">
                {s.heading}
              </h2>
              {s.body.map((p, i) => (
                <p
                  key={i}
                  className="mt-6 max-w-3xl text-muted leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
          <div>
            <Button href="/contact">Get in Touch</Button>
          </div>
        </div>
      </Section>

      {/* Why Choose DKU */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          Why Choose DKU?
        </h2>
        <p className="mt-6 max-w-3xl text-muted leading-relaxed">
          DKU Performance is a top choice for ECU tuning, trusted by car
          enthusiasts for our expertise and precision.
        </p>
        <p className="mt-4 max-w-3xl text-muted leading-relaxed">
          Our experienced technicians use advanced equipment to fine-tune ECU
          software for any vehicle, delivering tailored solutions based on your
          specific goals—whether it&apos;s more power, better fuel economy, or
          smoother drivability. What truly sets us apart is our personalised
          approach and dedication to excellence, ensuring your vehicle performs
          at its best and delivers a superior driving experience.
        </p>
      </Section>

      {/* Benefits */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          Benefits Of ECU Remapping
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg text-foreground">{b}</h3>
              <p className="mt-2 text-sm text-muted">
                A real-world gain you feel every time you drive, delivered by a
                safe, custom ECU remap from DKU Performance.
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Enquire Now — ECU remap enquiry (email or WhatsApp) */}
      <Section className="py-16 md:py-24">
        <InquiryForm
          service="ECU Remapping"
          heading="Enquire Now — ECU Remap"
          sub="Send us your make, model, year and variant and we'll come straight back with the best remap and the power gains for your car — by email or WhatsApp."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
