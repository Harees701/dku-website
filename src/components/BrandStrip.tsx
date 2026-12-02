import { Check } from "./icons";

// A brand-coloured band carrying a partner's own logo + key approvals, so the
// Ghost / SmarTrack pages visibly use each partner's real colour theme.
export default function BrandStrip({
  logo,
  alt,
  color,
  points,
}: {
  logo: string;
  alt: string;
  color: string; // the partner's brand colour
  points: string[];
}) {
  return (
    <section
      className="border-y border-white/10"
      style={{
        background: `linear-gradient(135deg, ${color} 0%, #0a0a0a 70%)`,
      }}
    >
      <div className="container-px mx-auto flex max-w-7xl flex-col items-center gap-8 py-10 md:flex-row md:justify-between md:py-12">
        <div className="flex h-20 items-center rounded-none bg-white px-8 py-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={alt} className="max-h-full w-auto object-contain" />
        </div>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:justify-end">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm font-semibold text-white">
              <Check width={18} height={18} className="shrink-0 text-white" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
