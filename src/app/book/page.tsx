import Image from "next/image";
import BookConsultation from "@/components/BookConsultation";
import { Calendar, Check, Clock, Phone, Pin } from "@/components/icons";
import { locations } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Book a Free Consultation — Walsall & Cardiff",
  description:
    "Book a free consultation with DKU Performance — on-site at our Walsall or Cardiff workshop (1 hour) or a 30-minute phone call. Honest advice on your build, no obligation. Open Mon–Sat.",
  keywords: [
    "book exhaust consultation",
    "performance exhaust quote",
    "DKU Performance booking",
    "Walsall exhaust specialist",
    "Cardiff exhaust specialist",
  ],
  path: "/book",
});

const perks = [
  "Talk through your build one-to-one with our team",
  "Honest advice on systems, sound, power and fit",
  "A clear price and realistic timescale — no obligation",
];

export default function BookPage() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-border bg-black">
        <Image
          src="/images/products/porsche/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-background" />
        <div className="container-px relative z-10 mx-auto max-w-3xl py-20 text-center md:py-28">
          <span className="eyebrow">Let&apos;s talk about your car</span>
          <h1 className="font-display mt-3 text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
            Book a Consultation
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Sit down with our team to plan your build, pricing and timescales —
            in person at the workshop or over the phone. No obligation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-wider">
            <Badge icon={<Pin width={15} height={15} />}>On-site · 1 hour</Badge>
            <Badge icon={<Clock width={15} height={15} />}>Phone · 30 min</Badge>
            <Badge icon={<Calendar width={15} height={15} />}>Mon–Sat · 8:30–5</Badge>
          </div>
        </div>
      </section>

      {/* ---------------- BODY ---------------- */}
      <section className="container-px mx-auto max-w-6xl py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
          <BookConsultation />

          {/* Info / trust panel */}
          <aside className="space-y-5 lg:space-y-6">
            <div className="rounded-none border border-border bg-surface p-6">
              <h2 className="font-display text-lg uppercase text-foreground">What to expect</h2>
              <ul className="mt-4 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <Check width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-none border border-border bg-surface p-6">
              <h2 className="font-display text-lg uppercase text-foreground">Our workshops</h2>
              <div className="mt-4 space-y-5">
                {locations.map((l) => (
                  <div key={l.key}>
                    <p className="text-sm font-bold text-foreground">{l.label}</p>
                    <p className="mt-1 flex items-start gap-2 text-sm leading-relaxed text-muted">
                      <Pin width={15} height={15} className="mt-0.5 shrink-0 text-accent" />
                      <span>{l.address.join(", ")}</span>
                    </p>
                    <a
                      href={l.phoneHref}
                      className="mt-1 flex items-center gap-2 text-sm text-muted transition hover:text-accent"
                    >
                      <Phone width={15} height={15} className="shrink-0 text-accent" />
                      {l.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Badge({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-white/80 backdrop-blur-sm">
      <span className="text-accent">{icon}</span>
      {children}
    </span>
  );
}
