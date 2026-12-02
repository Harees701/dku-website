// Per-branch content for the location landing pages (/locations/[branch]).
// These are our local-SEO pages — one per workshop — so each carries its own
// heading, directions, builds, reviews and FAQs. The shared template lives in
// src/app/locations/[branch]/page.tsx.
//
// Walsall reviews below are REAL 5★ reviews pulled from the DKU Performance
// Google Business Profile (4.9 from 749 reviews). Cardiff has no separate
// listing yet, so it shows the company-wide rating + a link to Google rather
// than attributing Walsall's reviews to it — swap in Cardiff's own once live.
//
// Still to swap before go-live:
//   • photos[] — build/workshop shots from /public/images; replace with real
//                photos of each unit when available.

import { services, locations } from "./site";

export type BranchPhoto = { src: string; alt: string; caption: string };
export type BranchBuild = {
  car: string;
  badge: string; // short system tag
  image: string;
  href: string; // the car's page, or an enquiry
};
export type BranchReview = {
  author: string;
  rating: number; // out of 5
  date: string; // human relative, e.g. "3 weeks ago"
  text: string;
};
export type BranchFaq = { q: string; a: string };

export type Branch = {
  slug: string; // URL segment under /locations/
  locationKey: string; // joins to a `locations[]` entry in site.ts
  name: string; // short name, e.g. "Walsall"
  city: string;
  region: string;
  /** Genuine nearby towns this workshop regularly serves — drives the
   *  "Areas we serve" section and the schema `areaServed` for local SEO. */
  nearbyTowns: string[];
  /** H1 — the service + the place. */
  heading: string;
  /** Where the place name should accent inside the heading. */
  place: string;
  intro: string;
  /** Two short lines of driving directions. */
  directions: [string, string];
  photos: BranchPhoto[];
  /** Service slugs this branch offers (keys into site.ts `services`). */
  serviceSlugs: string[];
  builds: BranchBuild[];
  /** Headline Google rating for this branch (or company-wide if no own listing). */
  rating: number;
  reviewCount: number;
  /** Whether `rating`/`reviewCount` belong to this branch's own listing. */
  ratingIsBranchSpecific: boolean;
  reviews: BranchReview[];
  reviewsUrl: string;
  faqs: BranchFaq[];
};

export const branches: Branch[] = [
  {
    slug: "walsall",
    locationKey: "walsall",
    name: "Walsall",
    city: "Walsall",
    region: "the West Midlands",
    nearbyTowns: [
      "Birmingham",
      "Wolverhampton",
      "West Bromwich",
      "Dudley",
      "Sutton Coldfield",
      "Cannock",
      "Wednesbury",
      "Willenhall",
      "Aldridge",
      "Bloxwich",
    ],
    heading: "Custom Performance Exhausts in Walsall",
    place: "Walsall",
    intro:
      "Our Midlands HQ on the Bentley Mill Industrial Estate is where DKU Performance started — every system is designed, mandrel-bent and fitted in-house. Exhausts, remaps, carbon cleaning and vehicle security, all under one roof, two minutes from the M6.",
    directions: [
      "Two minutes from Junction 10 of the M6 — come off onto the A454 Wolverhampton Road, then turn into Bentley Mill Way.",
      "Follow it to the end of Bentley Mill Close on the Bentley Mill Industrial Estate — look for the DKU Performance signage.",
    ],
    photos: [
      {
        src: "/images/ui/our-work.webp",
        alt: "Inside the DKU Performance workshop in Walsall",
        caption: "Inside the Walsall workshop",
      },
      {
        src: "/images/ui/who-we-are.webp",
        alt: "The DKU Performance team fabricating a stainless exhaust",
        caption: "Hand-building in-house",
      },
      {
        src: "/images/cars/bmw-m140i-exhaust-upgrade-uk.webp",
        alt: "BMW M140i custom stainless exhaust by DKU Performance",
        caption: "BMW M140i — custom stainless exhaust",
      },
      {
        src: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
        alt: "Audi RS3 8Y on the rolling road at DKU Walsall",
        caption: "Audi RS3 8Y — Stage 1 remap",
      },
    ],
    serviceSlugs: [
      "exhaust-systems",
      "ecu-remapping",
      "dpf-cleaning",
      "vehicle-security",
      "dashcams",
    ],
    builds: [
      {
        car: "BMW M3 Competition (G80)",
        badge: "S58 · Valve-Control Cat-Back",
        image: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
        href: "/shop/bmw/m3",
      },
      {
        car: "Porsche 911 GT3 (992)",
        badge: "4.0 NA · Race Exhaust",
        image: "/images/products/porsche/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp",
        href: "/shop/porsche/911",
      },
      {
        car: "BMW M340i (G20)",
        badge: "B58 · Cat-Back",
        image: "/images/products/bmw/bmw-3series-m340i-blue.webp",
        href: "/shop?make=BMW&model=3%20Series",
      },
      {
        car: "Ferrari 812 Superfast",
        badge: "6.5 V12 · Valved Cat-Back",
        image: "/images/products/supercars/dku-ferrari-812-superfast-crimson-catback-hd.webp",
        href: "/contact",
      },
      {
        car: "McLaren 720S",
        badge: "4.0 V8 TT · Titanium Cat-Back",
        image: "/images/products/supercars/dku-mclaren-720s-papayaspark-titanium-topview.webp",
        href: "/contact",
      },
      {
        car: "Aston Martin Vantage",
        badge: "4.0 V8 · Valved Cat-Back",
        image: "/images/products/supercars/dku-astonmartin-vantage-mattegrey-catback-hd.webp",
        href: "/contact",
      },
    ],
    rating: 4.9,
    reviewCount: 749,
    ratingIsBranchSpecific: true,
    reviews: [
      {
        author: "Kyle Moore",
        rating: 5,
        date: "3 weeks ago",
        text: "I honestly can't recommend DKU Performance enough. They've done a fantastic job on my Ford Puma ST, fitting a completely custom exhaust system, and the results have exceeded my expectations. I went for a custom 3-inch system with a remote-controlled valve, custom back box and quad exhaust tips. The finished product looks fantastic and sounds absolutely unreal!",
      },
      {
        author: "Hardev Singh",
        rating: 5,
        date: "1 week ago",
        text: "Went down to DKU Performance to get a valved catback exhaust designed and custom fitted to my W206 C300. I couldn't recommend anyone better to do this. Huge shout out to Shak and his team as they talked me through the process and answered any questions. Thanks again to everyone at DKU for the time and effort put into the build.",
      },
      {
        author: "A G",
        rating: 5,
        date: "2 weeks ago",
        text: "Exceptional work. Took my car in at 8am for a new exhaust and back box delete, they ran me through the process and within two hours my car was ready and sounding exactly how I wanted it. Very friendly, can't thank this team enough. Very professional — if you want your car sounding the best on the road get yourself over to DKU Performance.",
      },
      {
        author: "Abdullah",
        rating: 5,
        date: "1 week ago",
        text: "Service is exceptional. I was really satisfied with the job and how quick they did it. Reasonable price too.",
      },
    ],
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=DKU+Performance+Walsall",
    faqs: [
      {
        q: "How long does a custom exhaust build take?",
        a: "Most bespoke stainless systems are designed and fitted in a single day once the car is with us. More involved builds — valved systems, titanium or supercars — can take longer, and we'll always give you a firm timescale before you commit.",
      },
      {
        q: "Can I wait while the work is done?",
        a: "For shorter jobs like a remap or a security install you're welcome to wait — there's seating and parking on site. For a full day's fabrication most customers drop the car off and we keep them updated.",
      },
      {
        q: "Where exactly are you and is there parking?",
        a: "We're on Bentley Mill Close, Walsall WS2 0BN — two minutes from M6 J10 on the Bentley Mill Industrial Estate. There's free parking right outside the unit.",
      },
      {
        q: "Do I need to book or can I just turn up?",
        a: "Please book in first so we can set aside a ramp and the right time. The quickest way is the quote form below, a call, or a WhatsApp — we'll confirm a slot that suits you.",
      },
    ],
  },
  {
    slug: "cardiff",
    locationKey: "cardiff",
    name: "Cardiff",
    city: "Cardiff",
    region: "South Wales",
    nearbyTowns: [
      "Newport",
      "Barry",
      "Penarth",
      "Caerphilly",
      "Pontypridd",
      "Bridgend",
      "Cwmbran",
      "Llantrisant",
    ],
    heading: "Custom Performance Exhausts in Cardiff",
    place: "Cardiff",
    intro:
      "Our South Wales branch on Rhymney River Bridge Road brings the same hand-built DKU standard to Cardiff — custom exhausts, ECU remapping, hydrocarbon cleaning and vehicle security, so you can get it all sorted without the trip up the motorway.",
    directions: [
      "Just off the A48(M) / Eastern Avenue — take the exit for Pentwyn and Llanedeyrn and head toward Rhymney River Bridge Road.",
      "We share the site with Elite Alloy Wheel Refurbishment — follow the road to Unit 5 at the rear and look for the DKU signage.",
    ],
    photos: [
      {
        src: "/images/ui/services-img-1.jpg",
        alt: "Custom stainless exhaust fabrication by DKU Performance",
        caption: "Custom stainless fabrication",
      },
      {
        src: "/images/ui/h-contact-img.jpg",
        alt: "DKU Performance workshop",
        caption: "Inside the DKU workshop",
      },
      {
        src: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp",
        alt: "BMW M4 Competition G82 custom exhaust by DKU Performance",
        caption: "BMW M4 Competition — custom cat-back",
      },
      {
        src: "/images/cars/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
        alt: "VW Golf GTI Mk8 custom stainless exhaust at DKU Cardiff",
        caption: "VW Golf GTI Mk8 — valved cat-back",
      },
    ],
    serviceSlugs: [
      "exhaust-systems",
      "ecu-remapping",
      "dpf-cleaning",
      "vehicle-security",
    ],
    builds: [
      {
        car: "BMW M4 Competition (G82)",
        badge: "S58 · Full System",
        image: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp",
        href: "/shop/bmw/m4",
      },
      {
        car: "Porsche 718 Cayman GT4 RS",
        badge: "4.0 NA · Cat-Back",
        image: "/images/products/porsche/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp",
        href: "/shop/porsche/718-cayman",
      },
      {
        car: "VW Golf GTI Mk8",
        badge: "EA888 · Valved Cat-Back",
        image: "/images/cars/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
        href: "/news/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk",
      },
      {
        car: "Alpina B3",
        badge: "S58 · Custom Cat-Back",
        image: "/images/cars/alpina-b3-custom-stainless-steel-exhaust-uk.webp",
        href: "/news/alpina-b3-custom-stainless-steel-exhaust-uk",
      },
    ],
    // Company-wide DKU Performance rating — Cardiff has no separate listing yet,
    // so we show the brand rating and link to Google rather than inventing
    // Cardiff reviews. Add Cardiff's own reviews here once the listing is live.
    rating: 4.9,
    reviewCount: 749,
    ratingIsBranchSpecific: false,
    reviews: [],
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=DKU+Performance",
    faqs: [
      {
        q: "How long does a custom exhaust build take?",
        a: "Most bespoke stainless systems are built and fitted in a day once your car is with us. Valved systems, titanium and more complex cars can take a little longer — we'll confirm the exact timescale before you book in.",
      },
      {
        q: "Can I wait while the work is done?",
        a: "For quicker jobs you're welcome to wait on site. For a full build most customers drop the car off and we keep them posted. As we share the site with Elite Alloy Wheel Refurbishment, you can also get your wheels done in the same visit.",
      },
      {
        q: "Do you do diesel DPF and carbon cleaning in Cardiff?",
        a: "Yes — hydrocarbon engine decarbonising and DPF cleaning are done at the Cardiff branch. They're diesel services, so we'll check your vehicle is suitable when you enquire.",
      },
      {
        q: "Where are you and how do I book?",
        a: "Unit 5, Rhymney River Bridge Road, Cardiff CF23 9AF — just off the A48(M). The fastest way to book is the quote form below, a call or a WhatsApp, and we'll confirm a slot.",
      },
    ],
  },
];

export function getBranch(slug: string): Branch | undefined {
  return branches.find((b) => b.slug === slug);
}

// Resolve a branch's address/phone/map data from the shared site.ts locations.
export function branchLocation(branch: Branch) {
  return locations.find((l) => l.key === branch.locationKey)!;
}

// Resolve a branch's offered services to the shared service entries (for links).
export function branchServices(branch: Branch) {
  return branch.serviceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
}
