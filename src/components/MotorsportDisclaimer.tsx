// Mandatory UK legal disclaimer for Motorsport Downpipe / OPF-GPF Bore Pipe and
// off-road custom fabrication (per the Google-compliance terminology guide).
// Must be shown prominently wherever these parts are offered.
export default function MotorsportDisclaimer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-none border-l-4 border-amber-500 bg-amber-500/10 px-5 py-4 text-sm leading-relaxed text-foreground ${className}`}
    >
      <span className="font-bold text-amber-500">Motorsport &amp; Off-Road Use Only:</span>{" "}
      This component is designed exclusively for closed-circuit racing, track days, and
      off-road competition use. It does not feature EC type-approval and is not legal for
      use on UK public highways (will not pass a UK MOT emissions test). For road-legal
      performance upgrades, please select our EC-Approved Sports Cat or OPF/GPF-Back
      exhaust ranges.
    </div>
  );
}
