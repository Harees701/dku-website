import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";
import { ArrowRight, Check } from "./icons";
import Reveal from "./Reveal";

export default function ServicesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal key={s.slug} delay={i * 80}>
          <Link
            href={s.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-none border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50"
          >
            {/* photo */}
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="pointer-events-none absolute inset-0 object-cover opacity-30 transition duration-700 group-hover:scale-105 group-hover:opacity-45"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
            {/* art */}
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${s.accent} opacity-40 transition-opacity duration-500 group-hover:opacity-70`}
            />

            <div className="relative flex flex-1 flex-col">
              <span className="eyebrow">{s.short}</span>
              <h3 className="font-display mt-3 text-2xl uppercase leading-tight text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {s.blurb}
              </p>

              <ul className="mt-5 space-y-2">
                {s.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-white/80"
                  >
                    <Check width={15} height={15} className="text-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Learn more
                <ArrowRight
                  width={16}
                  height={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
