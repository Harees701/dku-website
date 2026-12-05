// Shared, sell-focused explanations of the exhaust-upgrade "routes" DKU offers.
// These are vehicle-agnostic (the engineering story is the same car to car);
// the live PRICE for each route comes from the catalogue per make/model/variant
// (see getRoutePricing in vehicleCatalogue.ts). Keep the copy benefit-led — this
// is the content that turns a browser into an enquiry.

export type ExhaustRoute = {
  /** Stable key, also used for anchor links. */
  key: string;
  /** Short display name shown on the card + heading. */
  name: string;
  /** Catalogue product names that map to this route (match on r[4]). */
  catalogueNames: string[];
  /** One-line hook under the name. */
  tagline: string;
  /** What it physically is / what we change. */
  what: string;
  /** What it does to the SOUND. */
  sound: string;
  /** What it does to POWER / response. */
  power: string;
  /** Road-legality / emissions note (honest — builds trust). */
  legal: string;
  /** Fitting labour premium (£) added on top of the item price for
   *  "supplied & fitted". Based on DKU's £95 + VAT (£114) hourly rate × typical
   *  pro-shop install hours for these cars (cat-back ~4h, downpipe/decat ~5h,
   *  OPF ~5.5h, valve-control ~7.5h, Z-pipe ~3.5h), with a £350 minimum. */
  fitFrom: number;
  /** True only for systems that include the visible rear tips (cat-back /
   *  valve systems). Downpipes, Z-pipes and deletes have no tips, so the
   *  tip-finish picker is hidden for them. */
  hasTips?: boolean;
  /** BMW-specific route (the Z-pipe) — hidden on non-BMW vehicle pages. */
  bmwOnly?: boolean;
  /** True for the routes the owner specifically wants led with (the "5"). */
  headline?: boolean;
};

export const exhaustRoutes: ExhaustRoute[] = [
  {
    key: "sports-cat",
    name: "Sports Cat Downpipe",
    catalogueNames: ["SPORTS CAT"],
    tagline: "The road-friendly power route",
    what: "A high-flow sports catalytic downpipe replaces the restrictive factory cat with a 200-cell motorsport cat — freeing up exhaust gas flow right where it matters, at the turbo outlet.",
    sound: "A noticeably harder, deeper tone with more induction and turbo presence — grown-up and purposeful rather than anti-social.",
    power: "The single biggest bolt-on gain on a turbo car: frees trapped spool and unlocks the most power when paired with a remap, without throwing a fault light.",
    legal: "Retains a catalyst, so it keeps emissions in check — the sensible choice for a car that still sees the road and the MOT.",
    fitFrom: 575,
    headline: true,
  },
  {
    key: "decat",
    name: "Decat Downpipe",
    catalogueNames: ["DECAT"],
    tagline: "Maximum flow, track-focused",
    what: "A de-catted downpipe removes the catalyst entirely for the straightest, least-restricted path out of the turbo.",
    sound: "The loudest, rawest setup — aggressive, crackly and uncompromising. Big character, not for the faint-hearted.",
    power: "The absolute maximum flow and the biggest headline numbers when mapped to suit — built for the car that lives for the track.",
    legal: "For off-road and track use only — it removes emissions control, so it is not road-legal. We'll always tell you straight which route keeps you MOT-ready.",
    fitFrom: 575,
    headline: true,
  },
  {
    key: "cat-back",
    name: "Cat-Back System",
    catalogueNames: ["Axle Back Exhaust", "Cat Back Exhaust", "Rear Silencer(s) Exhaust"],
    tagline: "The complete rear transformation",
    what: "A full cat-back replaces everything behind the catalyst — centre section, silencers and tailpipes — in mandrel-bent stainless or titanium, finished with our signature satin-gold tips.",
    sound: "A complete change of voice: deeper at idle, hard-edged on throttle, with the fit-and-finish that makes the car feel properly built.",
    power: "Reduced back-pressure and weight for sharper response and a modest, reliable gain — the foundation most customers build on.",
    legal: "Available fully road-legal with resonators retained — the daily-usable upgrade that still turns heads on a cold start.",
    fitFrom: 475,
    hasTips: true,
    headline: true,
  },
  {
    key: "valve-control",
    name: "Valve-Control System",
    catalogueNames: [
      "Cat Back Exhaust (VALVE CONTROL)",
      "Cat Back Exhaust (SMART VALVE)",
    ],
    tagline: "Two cars in one — quiet or loud, on demand",
    what: "Electronically controlled valves let you switch the car's character from the cabin (or an app) — open for the full soundtrack, closed for a civilised commute.",
    sound: "Everything the cat-back offers, plus total control: whisper past the neighbours at 6am, then open it up on the B-road.",
    power: "Valve-open flow matches a full system for performance; valve-closed keeps drone and volume comfortable for long motorway runs.",
    legal: "The best of both worlds — keep it road-legal and refined when you need to, uncork it when you want to.",
    fitFrom: 895,
    hasTips: true,
    headline: true,
  },
  {
    key: "z-pipe",
    name: "Z-Pipe",
    catalogueNames: ["Z PIPE"],
    tagline: "The BMW M signature mod",
    what: "A BMW-specific centre-section upgrade that replaces the restrictive factory 'Z' pipework with a free-flowing stainless design — the hallmark upgrade on S55 / S58 M cars.",
    sound: "Unlocks that unmistakable M-car bark and overrun crackle without going fully de-catted — the sound BMW owners come to us for.",
    power: "Smooths and straightens the mid-section flow for crisper throttle response and a livelier mid-range.",
    legal: "A popular road-friendly middle ground — big on character, kinder to emissions than a full decat.",
    fitFrom: 400,
    bmwOnly: true,
    headline: true,
  },
  {
    key: "centre-res-delete",
    name: "Centre-Res / Single-Pipe Delete",
    catalogueNames: ["CENTRE RES DELETE", "BACK BOX DELETE", "DUAL BACK BOX DELETE"],
    tagline: "The budget volume-up",
    what: "Removing the centre resonator (or back-box) and running a single straight pipe is the lowest-cost way to wake a car up.",
    sound: "A louder, deeper note with more rasp — the cheapest route to a meaningful change in volume and character.",
    power: "Marginal gains on their own, but drops weight and pairs well with a downpipe for a bigger overall step.",
    legal: "Road-usable in most cases, though expect noticeably more volume — ideal as a first taste before a full system.",
    fitFrom: 350,
  },
  {
    key: "opf-delete",
    name: "OPF / GPF Sports Pipe",
    catalogueNames: ["OPF DELETE"],
    tagline: "For OPF/GPF-equipped cars",
    what: "Later M cars carry a particulate filter (OPF/GPF) that heavily muffles and restricts. Our sports section replaces it for full flow and sound.",
    sound: "Removes the biggest muffling restriction on modern M cars — transforms a quiet OPF car into a proper M soundtrack.",
    power: "Meaningful flow gains on filter-equipped cars, especially alongside a sports-cat or decat and a remap.",
    legal: "Track/off-road use only on OPF/GPF cars — we'll confirm whether your exact car is a filter model before quoting.",
    fitFrom: 650,
  },
];

export const headlineRoutes = exhaustRoutes.filter((r) => r.headline);
