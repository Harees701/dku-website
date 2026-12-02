import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section, Button } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "DPF Cleaning & Carbon Cleaning",
  description:
    "Professional diesel DPF cleaning, regeneration and replacement to clear blockages, cut emissions and keep your vehicle MOT compliant. Diesel specialists at DKU Performance.",
  path: "/dpf-cleaning",
});

const solutionSteps = [
  "First, manually remove the DPF from your exhaust",
  "Then, carefully split open the DPF unit to access the filters",
  "Soak the DPF filter in cleaning chemicals",
  "Reassemble the DPF unit and reinstall in your vehicle",
];

const services = [
  {
    title: "DPF Regeneration",
    body: "Burn off built-up residue and soot in a controlled environment.",
  },
  {
    title: "DPF Cleaning",
    body: "Deep clean and replace to remove particulates.",
  },
  {
    title: "DPF Replacement",
    body: "New exhaust system life.",
  },
];

const myths = [
  {
    title: "‘Going for a blast’ can clean your DPF",
    body: "While passive regeneration happens at high speeds, this isn't enough to properly clean your DPF and can even damage your vehicle.",
  },
  {
    title: "Putting DPF cleaning additives in my car will clean the unit",
    body: "While there are many additives on the market which can help your engine health, there is still no substitute for thorough DPF cleaning or regeneration.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        breadcrumb="DPF Cleaning"
        eyebrow="Carbon Cleaning DPF"
        title={
          <>
            DPF <span className="text-accent">Cleaning</span>
          </>
        }
        sub="Diesel specialists. Professional DPF cleaning, regeneration and replacement to clear blockages, cut emissions and restore lost performance."
        video="/video/dpf.mp4"
        poster="/images/ui/services-img-3.jpg"
      />

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              Carbon Cleaning DPF
            </h2>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              Over time, your vehicle&rsquo;s exhaust and engine components can
              accumulate dirt, grime, and particulates, which not only reduce
              performance but also increase wear and tear.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              The Diesel Particulate Filter captures harmful soot from exhaust
              gases. Without regular maintenance, the DPF can become clogged,
              leading to reduced efficiency, increased emissions, and potential
              engine issues.
            </p>
            <div className="mt-8">
              <Button href="/contact" arrow>
                Contact Us Now
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-none border border-border bg-surface">
            <Image
              src="https://dkuperformance.co.uk/cdn/shop/files/dpf-img.jpg"
              alt="Diesel Particulate Filter cleaning"
              width={1000}
              height={750}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          DKU DPF Solution
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutionSteps.map((step, i) => (
            <div
              key={step}
              className="rounded-none border border-border bg-surface p-6"
            >
              <p className="font-display text-lg text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-sm text-muted leading-relaxed">{step}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-none border border-border bg-surface p-8">
          <h3 className="font-display text-lg uppercase text-foreground">
            DPF Regeneration and Hydro-Clean
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted leading-relaxed">
            <li>
              Manual DPF regenerations with Hydrocarbon Cleaning services
              available
            </li>
            <li>Carbon cleaning removes impurities while vehicle regenerates</li>
          </ul>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 overflow-hidden rounded-none border border-border bg-surface lg:order-1">
            <Image
              src="https://dkuperformance.co.uk/cdn/shop/files/dpf-sec-4-img.jpg"
              alt="DKU Performance DPF cleaning service"
              width={1000}
              height={750}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              DKU Performance Can Help Clean Your DPF For Cleaner Exhausts
            </h2>
            <p className="mt-6 max-w-3xl text-muted leading-relaxed">
              As of February 2014, UK MOT regulations require that any vehicle
              originally fitted with a Diesel Particulate Filter (DPF) must still
              have it in place and in working condition.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              It&rsquo;s actually an offence under the Road Vehicles
              (Construction and Use) Regulations to drive a car that&rsquo;s been
              modified in a way that compromises its original emissions
              standards. Penalties can reach up to &pound;1,000 for cars and
              &pound;2,500 for light goods vehicles.
            </p>
            <p className="mt-4 max-w-3xl text-muted leading-relaxed">
              At DKU Performance, we offer professional DPF cleaning,
              regeneration, and replacement services to keep your vehicle
              compliant, efficient, and running at its best.
            </p>
          </div>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          How Can I Get My DPF Working Properly Again?
        </h2>
        <p className="mt-6 max-w-3xl text-muted leading-relaxed">
          If you&rsquo;ve noticed any signs of a faulty DPF, don&rsquo;t ignore
          them&mdash;get expert advice and sort it out before it ends up costing
          you in performance, repairs, or fines. When your DPF warning light
          comes on, you have a few options:
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-muted leading-relaxed">
          If you&rsquo;re still uncertain of which service would be best for your
          DPF needs, please contact a member of the DKU team for advice, guidance
          or to arrange a visit to our garage.
        </p>
        <div className="mt-8">
          <Button href="/contact" arrow>
            Get In Touch
          </Button>
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          Common Misconceptions
        </h2>
        <p className="mt-6 max-w-3xl text-muted leading-relaxed">
          Cleaning a DPF can be complex, so don&rsquo;t be fooled by quick fixes
          or shortcuts. The only reliable way to restore your DPF is through
          professional repairs and reconditioning.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {myths.map((m) => (
            <div
              key={m.title}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3 className="font-display text-lg text-foreground">{m.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
