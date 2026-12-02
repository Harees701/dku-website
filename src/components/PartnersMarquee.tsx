import { partners } from "@/lib/site";

export default function PartnersMarquee() {
  const row = [...partners, ...partners];
  return (
    <div className="relative flex overflow-hidden border-y border-border bg-black/40 py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="animate-marquee flex min-w-full shrink-0 items-center justify-around gap-16">
        {row.map((p, i) => (
          <span
            key={i}
            className="font-display whitespace-nowrap text-xl uppercase tracking-widest text-white/35 transition hover:text-white"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
