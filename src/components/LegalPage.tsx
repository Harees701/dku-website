import PageHero from "./PageHero";
import { Section } from "./ui";

export type LegalSection = { heading: string; body: string[] };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        breadcrumb={title}
        eyebrow="Legal"
        title={title}
        sub={`Last updated ${updated}`}
      />
      <Section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-white/85">{intro}</p>
          <div className="mt-10 space-y-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="font-display text-2xl uppercase text-white">
                  {s.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {s.body.map((p, i) => (
                    <p key={i} className="leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-none border border-border bg-surface p-6 text-sm text-muted">
            This is a template document provided for the website rebuild. Please
            have it reviewed and tailored by a qualified professional before
            publishing.
          </div>
        </div>
      </Section>
    </>
  );
}
