// Central site content for DKU Performance.
// Swap copy/prices/phone numbers here and it updates everywhere.

// Copyright year — bump each January (kept static so the site can fully
// prerender; Next.js 16 disallows new Date() during prerender).
export const copyrightYear = 2026;

export const site = {
  name: "DKU Performance",
  tagline: "Unlocked Performance. Precision Built.",
  metaTitle:
    "Custom Performance Exhausts · Walsall & Cardiff | DKU Performance",
  description:
    "DKU Performance hand-builds custom stainless-steel and titanium performance exhaust systems, tailored to your car at our Walsall and Cardiff workshops. Cat-backs, downpipes, valve-control systems and more — supplied and professionally fitted.",
  ogImage: "/images/ui/DKU_OG.png",
  url: "https://www.dkuperformance.com",
  email: "enquiries@dkuperformance.co.uk",
  disclaimer: "Using an illegal modified vehicle on public roads is an offence.",
  socials: {
    youtube: "https://youtube.com/@dkuperformance",
    facebook: "https://facebook.com/dkuperformance",
    instagram: "https://instagram.com/dkuperformance",
    tiktok: "https://tiktok.com/@dkuperformance",
  },
  whatsapp: "447766222978", // +44 7766 222978
};

export const locations = [
  {
    key: "walsall",
    label: "Midlands (HQ)",
    address: [
      "Bentley Mill Close",
      "Bentley Mill Ind. Est.",
      "Walsall, West Midlands",
      "WS2 0BN",
    ],
    phone: "0121 502 4844",
    phoneHref: "tel:01215024844",
    mapQuery: "Bentley Mill Close, Walsall, WS2 0BN",
  },
  {
    key: "cardiff",
    label: "Cardiff (Branch)",
    address: ["Unit 5", "Rhymney River Bridge Rd", "Cardiff", "CF23 9AF"],
    phone: "0292 252 3484",
    phoneHref: "tel:02922523484",
    mapQuery: "Rhymney River Bridge Rd, Cardiff, CF23 9AF",
  },
];

export const hours = [
  { day: "Monday – Saturday", time: "9am – 5pm" },
  { day: "Sundays", time: "appointment only" },
];

export type NavItem = { label: string; href?: string; children?: NavItem[] };

// Slide-out menu. ECU / DPF / Dashcams are grouped under an expandable
// "Services" item so the exhaust/case-study pages lead.
export const primaryNav: NavItem[] = [
  // Priority order (left side of the menu): Buy Online · Build a Custom Exhaust ·
  // Case Studies · Services · Book a Consultation — then the rest.
  { label: "Buy Online", href: "/shop" },
  { label: "Build a Custom Exhaust", href: "/performance-exhausts-systems" },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Services",
    children: [
      { label: "Vehicle Security", href: "/vehicle-security" },
      { label: "ECU Remapping", href: "/ecu-remapping" },
      { label: "DPF Cleaning", href: "/dpf-cleaning" },
      { label: "Dashcams", href: "/dashcams" },
      { label: "Finance", href: "/finance" },
    ],
  },
  { label: "Book a Consultation", href: "/book" },
  { label: "Accessories", href: "/toys-accessories" },
  { label: "News", href: "/news" },
  { label: "Locations", href: "/locations" },
  { label: "Contact Us", href: "/contact" },
  { label: "Who We Are", href: "/about" },
];

// Footer "Quick Links" — matches the live footer column grouping
// (first four form the left sub-column, the last two the middle sub-column).
export const footerQuickLinks: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Shop", href: "/shop" },
  { label: "Toys & Accessories", href: "/toys-accessories" },
  { label: "Locations", href: "/locations" },
  { label: "Build a Custom Exhaust", href: "/performance-exhausts-systems" },
  { label: "Finance", href: "/finance" },
];

export type Service = {
  slug: string;
  title: string;
  cardTitle: string; // label shown on the homepage services carousel (live wording)
  short: string;
  blurb: string;
  href: string;
  accent: string; // tailwind-ish gradient used for the card art
  image: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "exhaust-systems",
    title: "Build Your Exhaust",
    cardTitle: "BUILD YOUR EXHAUST",
    short: "Bespoke stainless & titanium systems",
    blurb:
      "Hand-built, mandrel-bent exhaust systems in T304 stainless or titanium — designed around your car for the perfect note, flow and fit.",
    href: "/performance-exhausts-systems",
    accent: "from-orange-600/30 via-red-700/20 to-transparent",
    image: "/images/ui/services-img-1.jpg",
    highlights: [
      "T304 stainless & titanium",
      "Cat-back, turbo-back & valved",
      "Custom tips & sound tuning",
    ],
  },
  {
    slug: "ecu-remapping",
    title: "ECU Remapping",
    cardTitle: "ECU REMAPPING",
    short: "Stage 1–3 custom tuning",
    blurb:
      "Custom-dialled maps for more power, sharper response and better economy — developed on our rolling road, not generic files.",
    href: "/ecu-remapping",
    accent: "from-sky-500/30 via-blue-700/20 to-transparent",
    image: "/images/ui/services-img-2.jpg",
    highlights: ["Stage 1, 2 & 3", "Economy & EGR maps", "Dyno-verified gains"],
  },
  {
    slug: "vehicle-security",
    title: "Autowatch Ghost II & Tracking",
    cardTitle: "AUTOWATCH GHOST - II CANBUS IMMOBILISER",
    short: "CAN-bus immobiliser & GPS",
    blurb:
      "Autowatch Ghost II CAN-bus immobilisers and SmartTrack GPS tracking — Thatcham-recognised protection against theft and key cloning.",
    href: "/vehicle-security",
    accent: "from-violet-500/30 via-purple-700/20 to-transparent",
    image: "/images/ui/ghost-immobiliser-service-card.webp",
    highlights: ["Ghost II immobiliser", "SmartTrack GPS", "Insurance approved"],
  },
  {
    slug: "dpf-cleaning",
    title: "DPF & Hydrocarbon Cleaning",
    cardTitle: "HYDRO CARBON CLEANING",
    short: "Restore flow & performance",
    blurb:
      "Machine DPF cleaning and hydrocarbon engine decarbonising to clear blockages, cut emissions and bring lost performance back.",
    href: "/dpf-cleaning",
    accent: "from-emerald-500/30 via-green-700/20 to-transparent",
    image: "/images/ui/services-img-3.jpg",
    highlights: ["DPF flush & bake", "Hydrocarbon decarbon", "Diesel specialists"],
  },
  {
    slug: "dashcams",
    title: "Dash Cam Installation",
    cardTitle: "DASH CAM",
    short: "Front, rear & parking mode",
    blurb:
      "Professionally hard-wired dash cams with front, rear and parking protection — tidy installs, no dangling wires.",
    href: "/dashcams",
    accent: "from-amber-500/30 via-orange-700/20 to-transparent",
    image: "/images/ui/dash-cam-service-card.webp",
    highlights: ["Hard-wired installs", "Front + rear 4K", "Parking mode"],
  },
];

export type ProjectCategory = "Exhaust" | "Remap" | "Security";

export type Project = {
  title: string;
  car: string;
  category: ProjectCategory;
  work: string[];
  summary: string;
  accent: string;
  image: string;
  href: string;
  // Optional structured fields — populated from the Shopify metaobject export
  // to power the filterable gallery. Derived from `car`/`category` when absent.
  make?: string;
  model?: string;
  service?: string;
  system?: string;
  valve?: string;
  transmission?: string;
};

// All real builds mirrored from dkuperformance.co.uk/pages/projects.
export const projects: Project[] = [
  {
    title: "Custom Stainless Exhaust",
    car: "BMW M140i",
    category: "Exhaust",
    work: ["Muffler delete", "Full-back system", "Stainless"],
    summary:
      "Custom stainless exhaust work on the M140i — muffler delete vs full-back, built around the B58 for the perfect note.",
    accent: "from-red-600/40 to-black",
    image: "/images/cars/bmw-m140i-exhaust-upgrade-uk.webp",
    href: "/news/bmw-m140i-exhaust-upgrade",
  },
  {
    title: "Custom Stainless Exhaust",
    car: "Lotus Emira",
    category: "Exhaust",
    work: ["Cat-back exhaust", "V6 & 4-cyl", "Sound design"],
    summary:
      "A bespoke stainless system for the Emira — unlocking the soundtrack this chassis always deserved, on V6 and 4-cylinder.",
    accent: "from-emerald-600/40 to-black",
    image:
      "/images/cars/Lotus_Emira_Custom_Stainless_Steel_Exhaust_UK_V6_4-Cylinder.png",
    href: "/news/vw-golf-gti-mk8-exhaust",
  },
  {
    title: "Custom Stainless Exhaust",
    car: "VW Golf GTI Mk8",
    category: "Exhaust",
    work: ["Cat-back exhaust", "Sports cat", "Valved"],
    summary:
      "A bespoke stainless cat-back with a valved rear section — loud on demand, refined for the daily commute.",
    accent: "from-blue-600/40 to-black",
    image:
      "/images/cars/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
    href: "/news/vw-golf-gti-mk8-exhaust",
  },
  {
    title: "Custom Stainless Exhaust",
    car: "Alpina B3",
    category: "Exhaust",
    work: ["Cat-back exhaust", "Custom tips", "De-res"],
    summary:
      "A refined custom stainless system for the B3 — a deeper, more purposeful tone while keeping it grand-tourer civilised.",
    accent: "from-indigo-600/40 to-black",
    image: "/images/cars/alpina-b3-custom-stainless-steel-exhaust-uk.webp",
    href: "/news/bmw-m140i-exhaust-upgrade",
  },
  {
    title: "Stage 1 ECU Remap",
    car: "Audi RS3 8Y",
    category: "Remap",
    work: ["Stage 1 remap", "2.5 TFSI", "Power gains"],
    summary:
      "A custom Stage 1 map developed on our rolling road for the 2.5 TFSI five-cylinder — big, usable gains on pump fuel.",
    accent: "from-orange-500/40 to-black",
    image: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
    href: "/news/audi-rs3-8y-stage-1-remap",
  },
  {
    title: "2.9 TFSI ECU Remap",
    car: "Audi RS4 B9",
    category: "Remap",
    work: ["Stage 1 tuning", "Twin-turbo V6", "Dyno run"],
    summary:
      "A Stage 1 map for the twin-turbo V6 — sharper throttle, stronger mid-range and smoother part-throttle driving.",
    accent: "from-sky-600/40 to-black",
    image: "/images/cars/audi-rs4-b9-29-tfsi-ecu-remap-uk.webp",
    href: "/news/audi-rs4-b9-remap",
  },
  {
    title: "Stage 1 ECU Remap",
    car: "Mini Cooper S B46",
    category: "Remap",
    work: ["Stage 1 remap", "B46 engine", "Dyno run"],
    summary:
      "A Stage 1 map for the Cooper S B46 — waking up the little hot hatch with a sharper, punchier power delivery.",
    accent: "from-amber-600/40 to-black",
    image: "/images/cars/mini-cooper-s-b46-stage-1-ecu-remap-uk.webp",
    href: "/news/audi-rs3-8y-stage-1-remap",
  },
  {
    title: "Autowatch Ghost II",
    car: "BMW M3 G80",
    category: "Security",
    work: ["Ghost II immobiliser", "Hidden install", "Keyless theft protection"],
    summary:
      "A fully hidden Autowatch Ghost II CAN-bus immobiliser — no key cloning, no relay attack, no start without the PIN.",
    accent: "from-violet-600/40 to-black",
    image: "/images/cars/bmw-m3-g80-ghost-immobiliser-uk.webp",
    href: "/news/bmw-m3-g80-ghost-immobiliser",
  },
  {
    title: "Ghost Immobiliser",
    car: "Porsche Cayman",
    category: "Security",
    work: ["Autowatch Ghost", "CAN-bus", "Keyless theft protection"],
    summary:
      "An Autowatch Ghost CAN-bus immobiliser hidden on the Cayman — keyless-theft protection with no fobs to clone.",
    accent: "from-purple-600/40 to-black",
    image: "/images/cars/ghost-immobiliser-for-porsche-cayman-uk.webp",
    href: "/news/bmw-m3-g80-ghost-immobiliser",
  },
  {
    title: "SmartTrack S5 GPS",
    car: "Mercedes-AMG A45",
    category: "Security",
    work: ["SmartTrack S5", "Driver tags", "Stolen vehicle recovery"],
    summary:
      "A Thatcham S5 SmartTrack tracker with driver-recognition tags and 24/7 monitoring for stolen-vehicle recovery.",
    accent: "from-rose-600/40 to-black",
    image: "/images/cars/smarttrack-s5-gps-for-amg-a45-uk.webp",
    href: "/news/amg-a45-smarttrack-gps",
  },
  {
    title: "SmartTrack GPS",
    car: "VW Golf R Mk8.5",
    category: "Security",
    work: ["SmartTrack GPS", "Theft protection", "Thatcham"],
    summary:
      "A Thatcham-approved SmartTrack GPS install on the Golf R Mk8.5 — live tracking and theft protection around the clock.",
    accent: "from-cyan-600/40 to-black",
    image: "/images/cars/smarttrack-gps-for-vw-golf-r-mk85-uk.webp",
    href: "/news/amg-a45-smarttrack-gps",
  },
  {
    title: "SmartTrack GPS",
    car: "Porsche Cayman",
    category: "Security",
    work: ["SmartTrack GPS", "Live tracking", "Recovery"],
    summary:
      "SmartTrack GPS tracking fitted to the Cayman — live location, movement alerts and Thatcham-grade recovery.",
    accent: "from-teal-600/40 to-black",
    image: "/images/cars/smarttrack-gps-for-porsche-cayman-uk.webp",
    href: "/news/amg-a45-smarttrack-gps",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMins: number;
  image: string;
};

// The live DKU Performance blog. The first group are evergreen buyer-guide
// articles (the questions drivers Google before choosing a system); the rest are
// per-car build write-ups.
export const posts: Post[] = [
  {
    slug: "is-a-decat-legal-uk-decat-vs-sports-cat",
    title: "Is a Decat Legal in the UK? Decat vs Sports Cat Explained",
    excerpt:
      "Decats, sports cats and the UK law — what each one does to sound, power and your MOT, and how to pick the right route for a road car.",
    category: "Guide",
    date: "2026-11-26",
    readMins: 7,
    image: "/images/products/porsche/dku-porsche-911-992-gt3-sharkblue-sportscatback.webp",
  },
  {
    slug: "cat-back-vs-turbo-back-vs-axle-back-exhaust",
    title: "Cat-Back vs Turbo-Back vs Axle-Back Exhaust — What's the Difference?",
    excerpt:
      "The three most common performance exhaust systems explained — what each replaces, how much sound and power to expect, and which suits your car.",
    category: "Guide",
    date: "2026-11-24",
    readMins: 7,
    image: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
  },
  {
    slug: "valved-exhaust-systems-explained",
    title: "Valved Exhaust Systems Explained — Are They Worth It?",
    excerpt:
      "How a valve-control exhaust lets you switch between quiet and loud on demand, what it costs, and whether it's the right choice for a daily-driven performance car.",
    category: "Guide",
    date: "2026-11-21",
    readMins: 6,
    image: "/images/products/porsche/dku-porsche-macan-gts-fl-blue-b-hd.webp",
  },
  {
    slug: "does-a-performance-exhaust-add-horsepower",
    title: "Does a Performance Exhaust Add Horsepower?",
    excerpt:
      "The honest answer on exhausts and power — where the gains really come from, why backpressure is misunderstood, and when to pair an exhaust with a remap.",
    category: "Guide",
    date: "2026-11-18",
    readMins: 7,
    image: "/images/products/supercars/dku-mclaren-720s-papayaorange-catback.webp",
  },
  {
    slug: "stainless-steel-vs-titanium-exhaust",
    title: "Stainless Steel vs Titanium Exhaust — Which Should You Choose?",
    excerpt:
      "Titanium saves weight and sounds exotic; T304 stainless is tougher and better value. A straight comparison to help you choose the right material for your build.",
    category: "Guide",
    date: "2026-11-14",
    readMins: 6,
    image: "/images/products/supercars/dku-mclaren-570s-onyxblack-titanium-topview.webp",
  },
  {
    slug: "bmw-m140i-exhaust-upgrade-uk",
    title: "BMW M140i Exhaust Upgrade UK – Muffler Delete vs Full System",
    excerpt:
      "Custom stainless exhaust work on the M140i — muffler delete vs a full-back system, built around the B58 for the perfect note.",
    category: "Exhaust",
    date: "2026-11-05",
    readMins: 7,
    image: "/images/articles/bmw-m140i-exhaust-upgrade-uk.webp",
  },
  {
    slug: "best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk",
    title: "VW Golf GTI Mk8 Custom Stainless Steel Exhaust UK",
    excerpt:
      "A bespoke stainless cat-back with a valved rear section — loud on demand, refined for the daily commute.",
    category: "Exhaust",
    date: "2026-10-28",
    readMins: 6,
    image:
      "/images/articles/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
  },
  {
    slug: "alpina-b3-custom-stainless-steel-exhaust-uk",
    title: "Alpina B3 Custom Stainless Steel Exhaust UK",
    excerpt:
      "A refined custom stainless system for the B3 — a deeper, more purposeful tone while keeping it grand-tourer civilised.",
    category: "Exhaust",
    date: "2026-10-20",
    readMins: 6,
    image: "/images/articles/alpina-b3-custom-stainless-steel-exhaust-uk.webp",
  },
  {
    slug: "audi-s3-performance-exhaust-near-walsall",
    title: "Audi S3 Performance Exhaust Near Walsall",
    excerpt:
      "A custom stainless performance exhaust for the Audi S3, designed and built in-house at our Walsall workshop.",
    category: "Exhaust",
    date: "2026-10-12",
    readMins: 5,
    image: "/images/articles/audi-s3-performance-exhaust-near-walsall.webp",
  },
  {
    slug: "audi-rs4-b9-29-tfsi-ecu-remap-uk",
    title: "Audi RS4 B9 2.9 TFSI ECU Remap UK",
    excerpt:
      "A Stage 1 map for the twin-turbo V6 — sharper throttle, stronger mid-range and smoother part-throttle driving.",
    category: "ECU Remap",
    date: "2026-10-05",
    readMins: 6,
    image: "/images/articles/audi-rs4-b9-29-tfsi-ecu-remap-uk.webp",
  },
  {
    slug: "bmw-m3-touring-s58-xdrive-stage-1-ecu-remap-uk",
    title: "BMW M3 Touring S58 xDrive Stage 1 ECU Remap UK",
    excerpt:
      "A UK guide to Stage 1 remapping the M3 Touring S58 xDrive — expected gains, safe tuning, insurance and warranty.",
    category: "ECU Remap",
    date: "2026-09-28",
    readMins: 6,
    image:
      "/images/articles/bmw-m3-touring-s58-xdrive-stage-1-ecu-remap-uk.webp",
  },
  {
    slug: "mini-cooper-s-b46-stage-1-ecu-remap-uk",
    title: "Mini Cooper S B46 Stage 1 ECU Remap UK",
    excerpt:
      "A Stage 1 map for the Cooper S B46 — waking up the hot hatch with sharper, punchier power delivery.",
    category: "ECU Remap",
    date: "2026-09-20",
    readMins: 5,
    image: "/images/articles/mini-cooper-s-b46-stage-1-ecu-remap-uk.webp",
  },
  {
    slug: "bmw-m3-g80-ghost-immobiliser-uk",
    title: "BMW M3 G80 Ghost Immobiliser UK",
    excerpt:
      "A fully hidden Autowatch Ghost II CAN-bus immobiliser — no key cloning, no relay attack, no start without the PIN.",
    category: "Security",
    date: "2026-09-12",
    readMins: 5,
    image: "/images/articles/bmw-m3-g80-ghost-immobiliser-uk.webp",
  },
  {
    slug: "autowatch-ghost-for-bmw-m3-cs-uk",
    title: "Autowatch Ghost for BMW M3 CS UK",
    excerpt:
      "Discreet PIN-based protection for the BMW M3 CS against relay theft, key cloning and unauthorised starting.",
    category: "Security",
    date: "2026-09-05",
    readMins: 5,
    image: "/images/articles/autowatch-ghost-for-bmw-m3-cs-uk.webp",
  },
  {
    slug: "smarttrack-s5-for-audi-r8-uk",
    title: "SmartTrack S5 for Audi R8 UK – Live GPS Tracking & Recovery",
    excerpt:
      "SmartTrack S5 protects a high-value R8 with live GPS tracking, driver recognition and monitored recovery.",
    category: "Security",
    date: "2026-08-28",
    readMins: 5,
    image: "/images/articles/smarttrack-s5-for-audi-r8-uk.webp",
  },
  {
    slug: "smarttrack-s5-gps-for-amg-a45-uk",
    title: "SmartTrack S5 GPS for AMG A45 UK",
    excerpt:
      "Thatcham S5 tracking with driver-recognition tags and 24/7 monitoring for stolen-vehicle recovery.",
    category: "Security",
    date: "2026-08-20",
    readMins: 5,
    image: "/images/articles/smarttrack-s5-gps-for-amg-a45-uk.webp",
  },
  {
    slug: "smarttrack-gps-for-vw-golf-r-mk85-uk",
    title: "SmartTrack GPS for VW Golf R Mk8.5 UK",
    excerpt:
      "A Thatcham-approved SmartTrack GPS install on the Golf R Mk8.5 — live tracking and theft protection around the clock.",
    category: "Security",
    date: "2026-08-12",
    readMins: 5,
    image: "/images/articles/smarttrack-gps-for-vw-golf-r-mk85-uk.webp",
  },
];

export const partners = [
  "AUTOWATCH GHOST",
  "SMARTRACK",
  "MILTEK STYLE",
  "T304 STAINLESS",
  "BOSCH",
  "EBC BRAKES",
  "V-BAND",
];
