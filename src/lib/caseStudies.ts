// Case studies — real DKU builds with the work done and the result. Uses the
// real lift/product photos already in /public/images/products. Each links to
// the car's page where one exists, otherwise to an enquiry.

export type CaseStudy = {
  car: string;
  badge: string; // short system tag
  image: string;
  work: string; // what we fitted
  result: string; // the outcome
  href: string;
};

export const caseStudies: CaseStudy[] = [
  {
    car: "BMW M3 Competition (G80)",
    badge: "S58 · Valve-Control Cat-Back",
    image: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
    work: "Full valve-control cat-back with a 200-cell sports cat, hand-built in mandrel-bent stainless with satin-gold tips.",
    result: "Transformed the muted OPF soundtrack into a hard-edged straight-six bark, freed trapped flow and sharpened throttle response — quiet-mode civil, open-mode savage.",
    href: "/shop/bmw/m3",
  },
  {
    car: "BMW M4 Competition (G82)",
    badge: "S58 · Full System",
    image: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp",
    work: "Valved cat-back and sports cat package in Isle of Man Green, finished with our signature satin-gold quad tips.",
    result: "A deeper, louder, more exotic note with crisper spool and a noticeable power gain once mapped to suit.",
    href: "/shop/bmw/m4",
  },
  {
    car: "Porsche 911 GT3 (992)",
    badge: "4.0 NA · Race Exhaust",
    image: "/images/products/porsche/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp",
    work: "Lightweight race cat-back for the naturally-aspirated 4.0 flat-six, built to let the engine sing to the redline.",
    result: "Unlocked the full motorsport howl and reduced weight, with a razor-sharp top-end that does the GT3 justice.",
    href: "/shop/porsche/911",
  },
  {
    car: "Porsche 718 Cayman GT4 RS",
    badge: "4.0 NA · Cat-Back",
    image: "/images/products/porsche/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp",
    work: "Free-flowing stainless cat-back tailored to the GT4 RS's 4.0 flat-six.",
    result: "Stripped out the restriction for a harder, more exotic induction-fed scream and freer flow.",
    href: "/shop/porsche/718-cayman",
  },
  {
    car: "Ferrari 812 Superfast",
    badge: "6.5 V12 · Valved Cat-Back",
    image: "/images/products/supercars/dku-ferrari-812-superfast-crimson-catback-hd.webp",
    work: "Bespoke valved cat-back for the 6.5-litre V12, engineered to amplify one of the greatest engines ever made.",
    result: "A spine-tingling V12 wail on demand, with valve-closed refinement for the cruise home.",
    href: "/contact",
  },
  {
    car: "McLaren 720S",
    badge: "4.0 V8 TT · Cat-Back",
    image: "/images/products/supercars/dku-mclaren-720s-papayaspark-titanium-topview.webp",
    work: "Titanium cat-back with an X-pipe centre section for the twin-turbo V8, shown in the engine bay.",
    result: "Lighter, louder and far more characterful than the factory system, with a harder edge under boost.",
    href: "/contact",
  },
  {
    car: "BMW M340i (G20)",
    badge: "B58 · Cat-Back",
    image: "/images/products/bmw/bmw-3series-m340i-blue.webp",
    work: "Stainless valved cat-back with satin-gold tips for the B58-powered M340i xDrive.",
    result: "Woke up the B58's big straight-six sound with pops and crackle on overrun, without droning on the motorway.",
    href: "/shop?make=BMW&model=3%20Series",
  },
  {
    car: "Aston Martin Vantage",
    badge: "4.0 V8 · Valved Cat-Back",
    image: "/images/products/supercars/dku-astonmartin-vantage-mattegrey-catback-hd.webp",
    work: "Valve-control cat-back for the AMG-sourced 4.0 twin-turbo V8.",
    result: "Gave the Vantage the aggressive, theatrical soundtrack its looks deserve, switchable at the touch of a button.",
    href: "/contact",
  },
];
