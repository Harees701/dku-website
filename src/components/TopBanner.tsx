// Slim strip at the very top of every page. Carries id="promo-bar" so the
// Navbar's offset logic positions the fixed header just below it.
export default function TopBanner() {
  return (
    <div
      id="promo-bar"
      className="relative z-[60] border-b border-neutral-300 bg-neutral-200 text-[#7a0c0c]"
    >
      <div className="container-px mx-auto flex max-w-7xl items-center justify-center py-2 text-center text-[0.62rem] font-bold uppercase tracking-[0.18em] sm:text-xs">
        Est. 30+ Years · The Benchmark in Exhaust Engineering
      </div>
    </div>
  );
}
