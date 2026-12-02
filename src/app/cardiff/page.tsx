import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Button, Section } from "@/components/ui";
import { Pin, Phone } from "@/components/icons";
import { locations } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "DKU Cardiff",
  description:
    "You know us from Birmingham. Now we've got a second DKU Performance workshop on Rhymney River Bridge Road, Cardiff — custom exhausts, ECU remapping, hydrocarbon cleaning and vehicle security for South Wales.",
  path: "/cardiff",
});

const cardiff = locations[1];

const cardiffServices = [
  {
    title: "Custom Exhausts",
    body: "Built by us in T304 stainless. Made for your car, not pulled off a shelf. Lifetime guarantee.",
  },
  {
    title: "ECU Remapping",
    body: "More power, better response, and a car that still drives properly every day.",
  },
  {
    title: "Hydrocarbon Cleaning",
    body: "Clears carbon build-up from the engine. Helps with smoke, rough running and MOT emissions.",
  },
  {
    title: "Vehicle Security",
    body: "Autowatch Ghost-II immobilisers and SmartTrack GPS tracking, fitted properly by people who do it every week.",
  },
];

export default function CardiffPage() {
  return (
    <>
      <PageHero
        breadcrumb="Cardiff"
        eyebrow="Cardiff Branch"
        title={
          <>
            Now Open In <span className="text-accent">Cardiff</span> Too.
          </>
        }
        sub="You know us from Birmingham. Now we&apos;ve got a second workshop on Rhymney River Bridge Road, so South Wales drivers can get their exhausts, remaps, carbon cleaning and security sorted without the long trip up the motorway."
        video="/video/showcase.mp4"
        poster="/images/ui/services-img-1.jpg"
      />

      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
          What We Do in Cardiff
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {cardiffServices.map((s) => (
            <div
              key={s.title}
              className="rounded-none border border-border bg-surface p-6"
            >
              <h3 className="font-display text-xl uppercase text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
              Find Us
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted">
              Unit 5, Rhymney River Bridge Road, Cardiff CF23 9AF
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">
              Mon to Sat, 9am to 5pm. Sundays by appointment.
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">
              We&apos;re working alongside Elite Alloy Wheel Refurbishment, so if
              your wheels need doing too, you can get it all done in one visit.
            </p>
          </div>

          <div className="rounded-none border border-border bg-surface p-6">
            <h3 className="font-display text-xl uppercase text-foreground">
              {cardiff.label}
            </h3>
            <div className="mt-5 flex items-start gap-3 text-muted">
              <Pin className="mt-0.5 shrink-0 text-accent" width={20} height={20} />
              <address className="not-italic leading-relaxed">
                {cardiff.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div className="mt-4 flex items-center gap-3 text-muted">
              <Phone className="shrink-0 text-accent" width={20} height={20} />
              <a
                href={cardiff.phoneHref}
                className="transition hover:text-foreground"
              >
                {cardiff.phone}
              </a>
            </div>
            <div className="mt-6">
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
