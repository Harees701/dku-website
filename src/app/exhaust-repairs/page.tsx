import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import InquiryForm from "@/components/InquiryForm";
import { Button, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

// Hidden, ads-only landing page: not in the nav or sitemap, and noindex so it
// never shows in organic search. It exists purely so the "exhaust repair" Search
// ads land on a message-matched page; Google Ads still evaluates its content for
// Quality Score even though it's noindex.
export const metadata = {
  ...pageMeta({
    title: "Exhaust Repairs & Leak Fixes — Walsall & Cardiff",
    description:
      "Fast exhaust repairs at DKU Performance — blowing exhausts, leaks, cracked welds, broken hangers, failed flexi joints and holed silencers fixed at our Walsall & Cardiff workshops, often same day. Repaired properly in stainless, not just replaced.",
    keywords: [
      "exhaust repair",
      "exhaust leak repair",
      "blowing exhaust fix",
      "exhaust welding",
      "exhaust repair near me",
      "exhaust repair Walsall",
      "exhaust repair Cardiff",
      "flexi joint repair",
      "exhaust specialists",
    ],
    path: "/exhaust-repairs",
  }),
  robots: { index: false, follow: false },
};

// What we actually repair — matches real workshop work, nothing invented.
const fixes = [
  { t: "Exhaust leaks & blows", b: "That drone or buzz usually means a leak at a joint, gasket or cracked seam. We find it and seal it properly." },
  { t: "Holed or blowing silencers", b: "Rusted or split back boxes and centre silencers repaired, re-cored or remade in stainless so it lasts." },
  { t: "Cracked welds & joints", b: "Failed factory or aftermarket welds re-welded cleanly — TIG where it matters, not a smear of paste." },
  { t: "Broken hangers & mounts", b: "Snapped rubber mounts and brackets that let the system knock on the floor, replaced and re-aligned." },
  { t: "Failed flexi joints", b: "The braided flexi behind the manifold cracks with age and heat — we cut it out and weld in a new one." },
  { t: "Rattles & heat shields", b: "Loose heat shields and rattling clamps tracked down and secured — no more tin-can rattle over bumps." },
  { t: "Decat / sports-cat issues", b: "Blowing or failed cats and connections sorted, with road-legal options explained before any work." },
  { t: "Diesel DPF / mid-pipe", b: "Cracked DPF housings and mid-section leaks on diesels repaired or replaced — paired with cleaning if needed." },
];

const steps = [
  { h: "1 · Inspect", b: "Car up on the ramp, system checked end to end — manifold, flexi, cats, centre section, silencer, hangers and every joint." },
  { h: "2 · Diagnose", b: "We show you exactly where it's leaking or failed and whether it's a repair or a replacement, with the cost before we start." },
  { h: "3 · Repair in-house", b: "Because we fabricate exhausts here, we can weld, re-core or make a new section in stainless — not just bolt on a parts-bin replacement." },
  { h: "4 · Road test", b: "Finished system checked for leaks and road-tested so it's quiet, secure and sound before you drive away." },
];

const faqs = [
  {
    q: "Can you fix an exhaust leak the same day?",
    a: "Most leaks, blowing joints, hangers and flexi-joint repairs are done the same day once the car is with us. We'll always give you a firm timescale before you commit.",
  },
  {
    q: "Do you repair exhausts or just replace them?",
    a: "Both — and because we build exhausts in-house we can genuinely repair far more than a fit-and-forget centre can. We'll re-weld, re-core or fabricate a new stainless section where a parts shop would only sell you a whole new system.",
  },
  {
    q: "How much does an exhaust repair cost?",
    a: "It depends on the fault — a hanger or small weld is inexpensive; a holed silencer or flexi joint is more. We inspect first and quote you the exact price before any work starts, so there are no surprises.",
  },
  {
    q: "Where are you based?",
    a: "Two UK workshops — our Walsall HQ in the West Midlands and our Cardiff branch in South Wales. Book your car into whichever is closest.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        breadcrumb="Exhaust Repairs"
        eyebrow="Exhaust Repairs & Leak Fixes"
        title={
          <>
            Exhaust <span className="text-accent">Repairs</span>
          </>
        }
        sub="Blowing exhaust? Leak, rattle or a snapped hanger? We fix exhausts properly — in stainless, often same day — at our Walsall & Cardiff workshops."
        video="/video/exhaust.mp4"
        poster="/images/ui/services-img-1.jpg"
      />

      {/* Intro */}
      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl text-foreground md:text-4xl">
            Exhaust repairs done right
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            A blowing or leaking exhaust is louder, slower and will fail an MOT — and
            most places will only sell you a whole new system. We&apos;re exhaust
            fabricators first, so we actually <span className="text-foreground">repair</span>{" "}
            exhausts: re-welding cracked joints, replacing failed flexis, re-coring
            holed silencers and making new stainless sections to order.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Everything is done in-house at our Walsall and Cardiff workshops, quoted
            up front, and most jobs are turned around the same day. Drop the car in or
            book a slot and we&apos;ll have you quiet and road-legal again fast.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquire" arrow>Get a repair quote</Button>
            <Button href="/locations/walsall" variant="outline">Walsall</Button>
            <Button href="/locations/cardiff" variant="outline">Cardiff</Button>
          </div>
        </div>
      </Section>

      {/* What we fix */}
      <section className="border-y border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <h2 className="font-display text-3xl text-foreground md:text-4xl">
            What we fix
          </h2>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            From a cheap rattle to a full section rebuild — if it&apos;s on the exhaust,
            we repair it.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fixes.map((f) => (
              <div key={f.t} className="rounded-none border border-border bg-surface p-6">
                <h3 className="font-display text-lg uppercase leading-tight text-foreground">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.b}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* Process */}
      <Section className="py-16 md:py-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          How a repair works
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.h} className="rounded-none border border-border bg-surface p-6">
              <h3 className="font-display text-xl uppercase text-accent">{s.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why DKU */}
      <section className="border-y border-border bg-surface/40 py-16 md:py-24">
        <Section>
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Why repair it with DKU?
            </h2>
            <p className="mt-6 text-muted leading-relaxed">
              Most &quot;exhaust specialists&quot; are fitters — they swap in a mass-made
              replacement and move on. We design and hand-build exhaust systems from
              mandrel-bent T304 stainless every day, so we can repair the exact section
              that&apos;s failed, weld it cleanly, and send you off with something that
              lasts rather than rusts again in a year.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              And if the system is too far gone, you&apos;re already in the right place for
              a proper{" "}
              <a href="/performance-exhausts-systems" className="text-accent underline underline-offset-4">
                custom-built replacement
              </a>
              .
            </p>
          </div>
        </Section>
      </section>

      {/* FAQ */}
      <Section className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">FAQs</p>
          <h2 className="font-display text-3xl text-foreground md:text-4xl">
            Common questions
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="rounded-none border border-border bg-surface px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                  {f.q}
                  <span className="text-accent">＋</span>
                </summary>
                <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Enquire */}
      <Section className="pb-16 md:pb-24" id="enquire">
        <InquiryForm
          service="Exhaust Repair"
          heading="Enquire — Exhaust Repair"
          sub="Tell us your car and what it's doing — blowing, rattling, leaking, failed MOT — and we'll come straight back with a repair quote by email or WhatsApp."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
