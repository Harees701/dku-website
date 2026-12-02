import PageHero from "@/components/PageHero";
import HomeContact from "@/components/HomeContact";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { Pin, Phone, Mail, Clock } from "@/components/icons";
import { locations, hours, site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

const description =
  "Get in touch with DKU Performance in Walsall or Cardiff for custom exhausts, ECU remapping, DPF cleaning and vehicle security. Request a personalised quote or book your car in today.";

export const metadata = pageMeta({
  title: "Contact Us",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        video="/video/drive.mp4"
        poster="/images/ui/h-contact-img.jpg"
        breadcrumb="Contact Us"
        eyebrow="Get in Touch"
        title={
          <>
            Let&apos;s build <span className="text-accent">something</span>
          </>
        }
        sub="Request a personalised quote or book your car in. We're here to help and answer any questions you have."
      />

      {/* Locations + contact details */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          Visit <span className="text-accent">Us</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Two workshops, one standard. Drop by either location, give us a call
          or send an email — we&apos;ll get you sorted.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {locations.map((loc) => (
            <div
              key={loc.phoneHref}
              className="rounded-none border border-border bg-surface p-6"
            >
              <p className="font-display text-lg text-foreground">{loc.label}</p>

              <div className="mt-4 flex items-start gap-3 text-muted">
                <Pin className="mt-0.5 shrink-0 text-accent" />
                <address className="not-italic leading-relaxed">
                  {loc.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <a
                href={loc.phoneHref}
                className="mt-4 flex items-center gap-3 text-muted transition hover:text-foreground"
              >
                <Phone className="shrink-0 text-accent" />
                {loc.phone}
              </a>

              <a
                href={`mailto:${site.email}`}
                className="mt-3 flex items-center gap-3 text-muted transition hover:text-foreground"
              >
                <Mail className="shrink-0 text-accent" />
                {site.email}
              </a>

              <div className="mt-4 flex items-start gap-3 text-muted">
                <Clock className="mt-0.5 shrink-0 text-accent" />
                <div className="leading-relaxed">
                  {hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-foreground">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Enquiry form */}
      <HomeContact />

      <PageNews />
      <Newsletter />
    </>
  );
}
