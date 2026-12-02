import { locations, hours, site } from "@/lib/site";
import ContactForm from "./ContactForm";
import { Clock, Mail, Phone, Pin } from "./icons";
import { SectionHeading } from "./ui";

export default function ContactSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Request a <span className="text-accent">quote</span>
            </>
          }
          sub="Tell us about your car and what you're after. We'll come back with a personalised quote — no obligation."
        />

        <div className="mt-8 space-y-6">
          {locations.map((loc) => (
            <div
              key={loc.key}
              className="rounded-none border border-border bg-surface p-5"
            >
              <p className="font-display text-lg uppercase text-white">
                {loc.label}
              </p>
              <div className="mt-3 space-y-2 text-sm text-muted">
                <p className="flex items-start gap-2">
                  <Pin width={16} height={16} className="mt-0.5 text-accent" />
                  {loc.address.join(", ")}
                </p>
                <a
                  href={loc.phoneHref}
                  className="flex items-center gap-2 text-white transition hover:text-accent"
                >
                  <Phone width={16} height={16} className="text-accent" />
                  {loc.phone}
                </a>
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-white transition hover:text-accent"
            >
              <Mail width={16} height={16} className="text-accent" />
              {site.email}
            </a>
            <p className="flex items-center gap-2 text-muted">
              <Clock width={16} height={16} className="text-accent" />
              {hours[0].day}: {hours[0].time} · {hours[1].day}: {hours[1].time}
            </p>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
