// Draft case studies for the 20 priority cars, built to the shared 7-part
// layout from the content brief. Everything in [square brackets] is a
// placeholder for the real job — customer brief, exact build, photos, video,
// sound and time — and each page is NOINDEX until a real build is attached.
// (See /case-studies/drafts for the review index.)
//
// Prices: the BMW ladder uses the real figures given for the M3/M4/M2/B58
// platforms; the F90 M5 and X5 M/X6 M, and every non-BMW car, carry a
// [price per car] placeholder until confirmed.

export type LadderRung = { option: string; what: string; price: string };

export const bmwLadder: LadderRung[] = [
  { option: "Back box delete with tips", what: "Rear silencer removed, larger tips fitted", price: "From £599" },
  { option: "Mid section, single pipe", what: "Single mid pipe in place of the factory centre section", price: "£1,000–£1,200" },
  { option: "Mid section, Z pipe", what: "Z pipe centre section", price: "£1,500–£1,800" },
  { option: "Cat-back, non-valved", what: "Full system from the cats back", price: "From £1,500" },
  { option: "Cat-back, valve control", what: "Valves worked from the M button or a separate button", price: "£1,800–£2,000" },
  { option: "Cat-back, smart valve", what: "App-controlled valve that opens at a set rev point or road speed", price: "£2,200–£2,500" },
  { option: "Cat-back with single mid pipe", what: "Full system built around the single mid pipe", price: "From £2,000 (non-valved), £2,400 valved, up to £3,000+ smart valve" },
  { option: "Cat-back with Z pipe", what: "Full system built around the Z pipe", price: "£3,000+" },
];

export const shortLadder: LadderRung[] = [
  { option: "Back box delete or rear section", what: "Rear silencer removed or a new rear section made, with tips", price: "[price per car]" },
  { option: "Mid section", what: "New centre section", price: "[price per car]" },
  { option: "Cat-back", what: "Full system from the cats back", price: "[price per car]" },
  { option: "Cat-back, valve control", what: "Full system with switchable valves", price: "[price per car]" },
  { option: "Cat-back, smart valve", what: "Full system with the app-controlled valve", price: "[price per car]" },
];

export type DraftCaseStudy = {
  slug: string;
  category: "BMW" | "Performance car" | "Supercar";
  car: string;
  generation: string;
  engine: string;
  ladder: "bmw" | "short";
  leadOption: string;
  secondOption?: string;
  social?: string; // where the footage was seen
  image: string;
  realPhoto?: boolean; // true = an actual DKU build photo of this exact car
  shopHref: string; // "buy it" destination
  priceFrom: string;
  // 7-part layout
  headline: string;
  theCar: string;
  theBrief: string;
  whatWeBuilt: string;
  theResult: string;
  priceTime: string;
  getThis: string;
};

const PLACEHOLDER = "/images/products/exhaust-placeholder-white.webp";
const BMW_GENERIC = "/images/products/exhaust-bmw-g-series-m-white.webp";

// Standard closing lines (varied where the brief asks for it).
const buyOrBook =
  "Buy it from the shop and we send it within 30 days, or book in and have it designed and fitted on site.";
const talkToUs =
  "Builds at this level are designed on site around your car. Book a consultation and we'll talk it through.";

export const draftCaseStudies: DraftCaseStudy[] = [
  // ───────────────────────── BMW (full ladder) ─────────────────────────
  {
    slug: "bmw-m3-g80",
    category: "BMW",
    car: "BMW M3 (G80 / G81 Touring)",
    generation: "G80 saloon & G81 Touring, 2021 on (Touring 2022 on)",
    engine: "S58 3.0 twin-turbo straight six",
    ladder: "bmw",
    leadOption: "Z pipe cat-back with smart valve",
    secondOption: "Back box delete with tips",
    social: "[video link]",
    image: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m3",
    priceFrom: "from £3,000",
    headline: "Z pipe cat-back with smart valve for the BMW G80 M3",
    theCar:
      "A [year] G80 M3 [Competition / xDrive], the current M3, with the S58 3.0 twin-turbo straight six. From the factory it is quieter than most owners expect — the centre section and rear silencer hold the S58 back behind its particulate filter.",
    theBrief:
      "The owner wanted a harder, deeper straight-six that stays civil on the motorway and only shouts when asked — [plus their tip style and finish].",
    whatWeBuilt:
      "A full cat-back made in-house in [material and pipe size], built around our Z pipe mid section and finished with [tip size, style and colour]. The smart valve is set from an app; the owner chose for it to open at [rev point or road speed].",
    theResult:
      "[Two or three sentences on the sound: cold start, low revs with the valve shut, full throttle with it open.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "Z pipe cat-backs start from £3,000. This car was with us for [time].",
    getThis: `Get this for your M3. ${buyOrBook}`,
  },
  {
    slug: "bmw-m4-g82",
    category: "BMW",
    car: "BMW M4 (G82 / G83)",
    generation: "G82 coupé & G83 convertible, 2021 on",
    engine: "S58 3.0 twin-turbo straight six",
    ladder: "bmw",
    leadOption: "Cat-back with single mid pipe and valve control",
    secondOption: "Z pipe mid section",
    social: 'YouTube: "Is This the Ultimate Exhaust Setup for the G82 M4?"',
    image: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m4",
    priceFrom: "from £2,400",
    headline: "Cat-back with single mid pipe and valve control for the BMW G82 M4",
    theCar:
      "A [year] G82 M4 [Competition / xDrive] (or G83 convertible), sharing the S58 twin-turbo straight six with the M3. Stock, the same OPF-and-silencer combination keeps the note tame.",
    theBrief:
      "The owner wanted more presence through the mid-range and a proper on/off character from the valves, without stepping up to the full Z pipe — [and their chosen finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] built around our single mid pipe, with valve control run from the M button, finished with [tips]. [Sports cat or decat choice.]",
    theResult:
      "[Two or three sentences on the sound and the valve states.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "A cat-back around the single mid pipe is from £2,000 non-valved and £2,400 with valve control. This car was with us for [time].",
    getThis: `Get this for your M4. ${buyOrBook}`,
  },
  {
    slug: "bmw-m2-g87",
    category: "BMW",
    car: "BMW M2 (G87)",
    generation: "G87, 2023 on",
    engine: "S58 3.0 twin-turbo straight six",
    ladder: "bmw",
    leadOption: "Cat-back with smart valve",
    secondOption: "Single pipe mid section",
    social: "[video link]",
    image: "/images/products/bmw/bmw-m2-g87-zandvoortblue-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m2",
    priceFrom: "£2,200–£2,500",
    headline: "Cat-back with smart valve for the BMW G87 M2",
    theCar:
      "A [year] G87 M2, the smallest S58 car. It carries the same twin-turbo straight six as the M3 and M4 in a shorter body, and leaves plenty of sound trapped behind the factory rear silencer.",
    theBrief:
      "The owner wanted the compact M2 to sound as serious as its bigger brothers — noise on demand from the app, quiet when parking up at home — [and their tip choice].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with our app-controlled smart valve and [tips]. The valve was set to open at [rev point or road speed].",
    theResult:
      "[Two or three sentences on the sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "Smart-valve cat-backs are £2,200 to £2,500. This car was with us for [time].",
    getThis: `Get this for your M2. ${buyOrBook}`,
  },
  {
    slug: "bmw-m3-m4-f8x",
    category: "BMW",
    car: "BMW M3 & M4 (F80 / F82 / F83)",
    generation: "F80 saloon, F82 coupé & F83 convertible, 2014–2020",
    engine: "S55 3.0 twin-turbo straight six",
    ladder: "bmw",
    leadOption: "Cat-back with valve control",
    secondOption: "Mid section, single or Z pipe",
    social: 'Instagram reel: "BMW M4 rear section"',
    image: "/images/products/bmw/bmw-m3-competition-f80-yasmarinablue-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m4",
    priceFrom: "£1,800–£2,000",
    headline: "Cat-back with valve control for the BMW F80 M3 / F82 M4",
    theCar:
      "A [year] F80 M3 or F82/F83 M4 with the S55 twin-turbo straight six. The S55's factory note is raspy and a little flat — owners almost always want it deepened and filled out.",
    theBrief:
      "The owner wanted to lose the thin factory rasp for a deeper, rounder six, with valves to keep it quiet when needed — [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with switchable valve control and [tips]. [Mid section — single or Z pipe — if fitted.]",
    theResult:
      "[Two or three sentences on how the tone deepened, open vs closed.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "Valve-control cat-backs are £1,800 to £2,000. This car was with us for [time].",
    getThis: `Get this for your F8x. ${buyOrBook}`,
  },
  {
    slug: "bmw-m2-f87",
    category: "BMW",
    car: "BMW M2 (F87)",
    generation: "F87, 2016–2021",
    engine: "N55 (M2), S55 (Competition & CS)",
    ladder: "bmw",
    leadOption: "Cat-back with valve control",
    secondOption: "Back box delete with tips",
    social: "[video link]",
    image: "/images/products/bmw/bmw-m2-competition-f87-hockenheimsilver-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m2",
    priceFrom: "£1,800–£2,000",
    headline: "Cat-back with valve control for the BMW F87 M2",
    theCar:
      "A [year] F87 M2. The early car runs the N55 with a softer note; the Competition and CS step up to the S55, which is raspier. Both leave sound on the table behind the stock rear silencer.",
    theBrief:
      "The owner wanted a fuller, more muscular tone with switchable volume — louder for a drive, polite for the daily — [and their tip choice].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [N55 or S55 noted, as it changes the baseline note.]",
    theResult:
      "[Two or three sentences on the sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "Valve-control cat-backs are £1,800 to £2,000. This car was with us for [time].",
    getThis: `Get this for your M2. ${buyOrBook}`,
  },
  {
    slug: "bmw-m5-f90",
    category: "BMW",
    car: "BMW M5 (F90)",
    generation: "F90, 2018–2023",
    engine: "4.4 twin-turbo V8",
    ladder: "bmw",
    leadOption: "Cat-back with valve control",
    secondOption: "Rear section",
    social: "TikTok: F90 M5 Competition (27.7K views)",
    image: BMW_GENERIC,
    shopHref: "/shop?make=BMW",
    priceFrom: "[price — F90 M5]",
    headline: "Cat-back with valve control for the BMW F90 M5",
    theCar:
      "A [year] F90 M5 [Competition], with the 4.4 twin-turbo V8. It's a muscular engine the factory muffles with particulate filters and heavy silencing, so a lot of the V8 is hidden.",
    theBrief:
      "The owner wanted the big V8 voice the M5 deserves, switchable so it stays discreet on the school run — [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [Sports cat or decat choice; rear section if that was the route.]",
    theResult:
      "[Two or three sentences on the V8 note, open vs closed.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "F90 M5 pricing is [to confirm]. This car was with us for [time].",
    getThis: `Get this for your M5. ${buyOrBook}`,
  },
  {
    slug: "bmw-b58-m340i-m240i-m140i",
    category: "BMW",
    car: "BMW M340i, M240i & M140i (B58)",
    generation: "G20/G21 from 2019, G42 from 2022, F20/F22 from 2016",
    engine: "B58 3.0 turbo straight six",
    ladder: "bmw",
    leadOption: "Cat-back with smart valve",
    secondOption: "Back box delete with tips",
    social: 'TikTok: "Why B58 is the current king" (54.8K views)',
    image: "/images/products/bmw/bmw-3series-m340i-blue.webp",
    realPhoto: true,
    shopHref: "/shop?make=BMW&model=3%20Series",
    priceFrom: "£2,200–£2,500",
    headline: "Cat-back with smart valve for the B58 — M340i, M240i & M140i",
    theCar:
      "A [year] B58 car — M340i, M240i or M140i. It's a single-turbo straight six with a smooth but muted factory note that wakes up properly once the restriction is gone.",
    theBrief:
      "The owner wanted the big-six character the B58 is known for — crackle and pop on the overrun, no drone on the motorway — [and their tip choice].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with our app-controlled smart valve and [tips], set to open at [rev point or road speed]. [Exact chassis — G20/G42/F20 — noted.]",
    theResult:
      "[Two or three sentences on the sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "Smart-valve cat-backs are £2,200 to £2,500. This car was with us for [time].",
    getThis: `Get this for your B58 car. ${buyOrBook}`,
  },
  {
    slug: "bmw-x5m-x6m",
    category: "BMW",
    car: "BMW X5 M & X6 M (F95 / F96)",
    generation: "F95 & F96, 2020 on",
    engine: "4.4 twin-turbo V8",
    ladder: "bmw",
    leadOption: "Cat-back with valve control",
    secondOption: "Rear section",
    social: "TikTok: X6 M (191.3K views)",
    image: BMW_GENERIC,
    shopHref: "/shop?make=BMW",
    priceFrom: "[price — X5 M / X6 M]",
    headline: "Cat-back with valve control for the BMW X5 M / X6 M",
    theCar:
      "A [year] F95 X5 M or F96 X6 M, the super-SUVs, both carrying the 4.4 twin-turbo V8. The factory keeps them refined and quiet, which hides a serious engine.",
    theBrief:
      "The owner wanted a deeper, more purposeful V8 note from the big SUV, with valves to keep it calm around town — [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [Sports cat or decat choice; rear section if that was the route.]",
    theResult:
      "[Two or three sentences on the V8 note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime:
      "X5 M / X6 M pricing is [to confirm]. This car was with us for [time].",
    getThis: `Get this for your X5 M or X6 M. ${buyOrBook}`,
  },

  // ─────────────────── Other performance cars (short ladder) ───────────────────
  {
    slug: "vw-golf-r",
    category: "Performance car",
    car: "Volkswagen Golf R",
    generation: "Mk7 & Mk7.5, 2014–2020; Mk8, 2021 on",
    engine: "2.0 turbo four cylinder",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    secondOption: "Back box delete or rear section",
    social: "YouTube: Golf 7 R estate (11K views)",
    image: PLACEHOLDER,
    shopHref: "/shop?make=Volkswagen",
    priceFrom: "[price per car]",
    headline: "Cat-back with valve control for the VW Golf R",
    theCar:
      "A [year] Golf R [Mk7 / Mk7.5 / Mk8], with the 2.0 turbo four. From the factory it sounds flat and a little synthetic, with most of its character trapped in the rear box.",
    theBrief:
      "The owner wanted a harder, more mechanical tone with pops on the overrun, switchable so it stays quiet on the commute — [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [Which generation — the systems differ between Mk7 and Mk8.]",
    theResult:
      "[Two or three sentences on the sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "From [price]. The car was with us for [time].",
    getThis: `Get this for your Golf R. ${buyOrBook}`,
  },
  {
    slug: "audi-rs3",
    category: "Performance car",
    car: "Audi RS3",
    generation: "8V, 2015–2020; 8Y, 2021 on",
    engine: "2.5 turbo five cylinder",
    ladder: "short",
    leadOption: "Cat-back with smart valve",
    secondOption: "Mid section",
    social: "YouTube: RS3 back box mod (13K views)",
    image: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
    shopHref: "/shop?make=Audi",
    priceFrom: "[price per car]",
    headline: "Cat-back with smart valve for the Audi RS3 [8V / 8Y]",
    theCar:
      "A [year] RS3 [Sportback / saloon] with the 2.5 turbo five cylinder — the engine owners buy the car for. The factory system keeps its 1-2-4-5-3 warble under wraps.",
    theBrief:
      "The owner wanted the five-cylinder character brought right out, with the app-controlled valve for quiet cruising and no drone — [and their tip choice].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with our smart valve and [tips], set to open at [rev point or road speed]. [8V or 8Y noted, as the layout differs.]",
    theResult:
      "[Two or three sentences on the five-cylinder sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "From [price]. The car was with us for [time].",
    getThis: `Get this for your RS3. ${buyOrBook}`,
  },
  {
    slug: "audi-rs6-avant",
    category: "Performance car",
    car: "Audi RS6 Avant",
    generation: "C7, 2013–2018; C8, 2020 on",
    engine: "4.0 twin-turbo V8",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    secondOption: "Rear section",
    social: "[video link]",
    image: PLACEHOLDER,
    shopHref: "/shop?make=Audi",
    priceFrom: "[price per car]",
    headline: "Cat-back with valve control for the Audi RS6 Avant",
    theCar:
      "A [year] RS6 Avant [C7 / C8], with the 4.0 twin-turbo V8. It's a deep, muscular engine the factory keeps civilised, so there's a lot of V8 waiting behind the silencing.",
    theBrief:
      "The owner wanted the V8 uncorked without constant motorway drone, switchable for family duty — [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [C7 or C8 noted.]",
    theResult:
      "[Two or three sentences on the V8 note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "From [price]. The car was with us for [time].",
    getThis: `Get this for your RS6. ${buyOrBook}`,
  },
  {
    slug: "mercedes-amg-c63",
    category: "Performance car",
    car: "Mercedes-AMG C63",
    generation: "W204, 2008–2014; W205, 2015–2021",
    engine: "6.2 V8 (W204), 4.0 twin-turbo V8 (W205)",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    secondOption: "Mid section",
    social: 'Instagram reel: "C63 W204 mid section"',
    image: PLACEHOLDER,
    shopHref: "/shop?make=Mercedes-Benz",
    priceFrom: "[price per car]",
    headline: "Cat-back with valve control for the Mercedes-AMG C63",
    theCar:
      "A [year] C63 [W204 / W205]. The W204's naturally aspirated 6.2 is one of the all-time great V8s muted by stock silencing; the W205's hot-vee 4.0 twin-turbo loses some bark behind its particulate filter.",
    theBrief:
      "The owner wanted the AMG V8 theatre turned up — a hard bark on start-up and overrun — with valves to keep it legal-quiet when needed [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [W204 6.2 or W205 4.0 noted — they need different wording and layout.]",
    theResult:
      "[Two or three sentences on the V8 note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "From [price]. The car was with us for [time].",
    getThis: `Get this for your C63. ${buyOrBook}`,
  },
  {
    slug: "porsche-911",
    category: "Performance car",
    car: "Porsche 911",
    generation: "991, 2012–2019; 992, 2019 on",
    engine: "Flat six",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    secondOption: "Rear section",
    social: "[video link]",
    image: "/images/products/porsche/dku-porsche-911-991-carreras-sapphireblue-xpipe-angled.webp",
    realPhoto: true,
    shopHref: "/shop/porsche/911",
    priceFrom: "[price per car]",
    headline: "Cat-back with valve control for the Porsche 911 [991 / 992]",
    theCar:
      "A [year] 911 [Carrera / S / GTS], 991 or 992. Porsche's flat six is tuneful even stock, but the factory silencing rounds off the top-end edge the engine is capable of.",
    theBrief:
      "The owner wanted a sharper, more vocal flat six without losing the 911's everyday usability — valves to drop it back for the cruise [and their finish].",
    whatWeBuilt:
      "A full cat-back in [material and pipe size] with valve control and [tips]. [991 or 992 noted, and whether the factory sports exhaust was retained.]",
    theResult:
      "[Two or three sentences on the flat-six note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "From [price]. The car was with us for [time].",
    getThis: `Get this for your 911. ${buyOrBook}`,
  },

  // ───────────────────── Supercars & super SUVs ─────────────────────
  {
    slug: "ferrari-12cilindri",
    category: "Supercar",
    car: "Ferrari 12Cilindri",
    generation: "2024 on",
    engine: "6.5 V12",
    ladder: "short",
    leadOption: "Bespoke rear section",
    social: "TikTok (125.5K views), Instagram (52.4K views)",
    image: "/images/products/supercars/dku-ferrari-812-superfast-crimson-catback-hd.webp",
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Bespoke rear section for the Ferrari 12Cilindri",
    theCar:
      "A [year] Ferrari 12Cilindri [coupé / Spider], Ferrari's front-engined V12 flagship with a 6.5-litre naturally aspirated engine. Any work keeps the factory look and reversibility front of mind.",
    theBrief:
      "The owner wanted more voice from the V12 while keeping the factory look and the ability to put it all back, and with the valves still following the car's own drive modes — [plus any other limits].",
    whatWeBuilt:
      "A rear section designed and fabricated in-house in [material and pipe size], with [valve and silencer layout] and [tips]. [Whether the factory parts were kept and can be refitted.]",
    theResult:
      "[Two or three sentences on the V12 sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your 12Cilindri. ${talkToUs}`,
  },
  {
    slug: "ferrari-purosangue",
    category: "Supercar",
    car: "Ferrari Purosangue",
    generation: "2023 on",
    engine: "6.5 V12",
    ladder: "short",
    leadOption: "Custom cat-back",
    social: "TikTok (19.7K views)",
    image: "/images/products/supercars/dku-ferrari-purosangue-white-ourcar-catback.webp",
    realPhoto: true,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Custom cat-back for the Ferrari Purosangue",
    theCar:
      "A [year] Ferrari Purosangue, the 6.5 V12 in Ferrari's first four-door. Owners want more voice from the V12 without giving up the refinement that makes it usable every day.",
    theBrief:
      "The owner wanted a fuller V12 presence, with the factory valve behaviour and drive modes left intact and the option to return it to standard — [plus any other limits].",
    whatWeBuilt:
      "A custom cat-back designed and built in-house in [material and pipe size], with [valve and silencer layout] and [tips]. [Whether the factory parts were kept and can be refitted.]",
    theResult:
      "[Two or three sentences on the V12 sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your Purosangue. ${talkToUs}`,
  },
  {
    slug: "ferrari-f8",
    category: "Supercar",
    car: "Ferrari F8 Tributo & Spider",
    generation: "2019–2023",
    engine: "3.9 twin-turbo V8",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    social: "[video link]",
    image: "/images/products/supercars/dku-ferrari-488-gtb-rossocorsa-sportscatback.webp",
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Ferrari F8 Tributo",
    theCar:
      "A [year] Ferrari F8 Tributo or Spider, with the 3.9 twin-turbo V8. Turbocharging masks some of the drama, so a freer system is about bringing back the top-end snarl.",
    theBrief:
      "The owner wanted more of the engine's top-end voice, with the factory valves still following the manettino and the system fully reversible — [plus any other limits].",
    whatWeBuilt:
      "A full cat-back designed and built in-house in [material and pipe size], with valve control that follows the car's modes and [tips]. [Whether the factory parts were kept.]",
    theResult:
      "[Two or three sentences on the V8 sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your F8. ${talkToUs}`,
  },
  {
    slug: "lamborghini-urus",
    category: "Supercar",
    car: "Lamborghini Urus",
    generation: "2018 on",
    engine: "4.0 twin-turbo V8",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    social: "[video link]",
    image: PLACEHOLDER,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Lamborghini Urus",
    theCar:
      "A [year] Lamborghini Urus [S / Performante], the super-SUV with the 4.0 twin-turbo V8. The factory keeps it restrained, so there's real V8 depth to unlock.",
    theBrief:
      "The owner wanted a harder, deeper V8 with the valves still tied to the drive modes, quiet when it needs to be — [plus any other limits].",
    whatWeBuilt:
      "A full cat-back designed and built in-house in [material and pipe size], with valve control and [tips]. [Whether the factory parts were kept.]",
    theResult:
      "[Two or three sentences on the V8 sound.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your Urus. ${talkToUs}`,
  },
  {
    slug: "lamborghini-huracan",
    category: "Supercar",
    car: "Lamborghini Huracán",
    generation: "2014–2024",
    engine: "5.2 V10",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    social: "[video link]",
    image: PLACEHOLDER,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Lamborghini Huracán",
    theCar:
      "A [year] Lamborghini Huracán, with the naturally aspirated 5.2 V10. It's all about the top-end shriek, which the factory system partly silences.",
    theBrief:
      "The owner wanted the V10 freed to sing at the top, with the valves still following the car's modes and the build reversible — [plus any other limits].",
    whatWeBuilt:
      "A full cat-back designed and built in-house in [material and pipe size], with valve control and [tips]. [Whether the factory parts were kept.]",
    theResult:
      "[Two or three sentences on the V10 scream.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your Huracán. ${talkToUs}`,
  },
  {
    slug: "rolls-royce-cullinan",
    category: "Supercar",
    car: "Rolls-Royce Cullinan",
    generation: "2018 on",
    engine: "6.75 twin-turbo V12",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    social: "[video link]",
    image: "/images/products/supercars/dku-rollsroyce-cullinan-green-catback-hd.webp",
    realPhoto: true,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Rolls-Royce Cullinan",
    theCar:
      "A [year] Rolls-Royce Cullinan, with the 6.75 twin-turbo V12. It's near-silent by design, so any change here is subtle and fully reversible to keep the Rolls character.",
    theBrief:
      "The owner wanted a little more presence on start-up and acceleration without losing the car's calm, and with everything reversible to standard — [plus any other limits].",
    whatWeBuilt:
      "A full cat-back designed and built in-house in [material and pipe size], with valve control so it stays whisper-quiet on demand, and [tips]. [Whether the factory parts were kept.]",
    theResult:
      "[Two or three sentences on the restrained V12 note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your Cullinan. ${talkToUs}`,
  },
  {
    slug: "audi-r8",
    category: "Supercar",
    car: "Audi R8",
    generation: "Second generation, 2015–2024",
    engine: "5.2 V10",
    ladder: "short",
    leadOption: "Cat-back with valve control",
    social: "[video link]",
    image: "/images/cars/smarttrack-s5-for-audi-r8-uk.webp",
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Audi R8 V10",
    theCar:
      "A [year] second-generation Audi R8, sharing the naturally aspirated 5.2 V10 with the Huracán. The top-end is the whole point, and the factory system softens it.",
    theBrief:
      "The owner wanted the V10 opened up at the top while keeping it civil at a cruise, valves following the drive modes — [plus any other limits].",
    whatWeBuilt:
      "A full cat-back designed and built in-house in [material and pipe size], with valve control and [tips]. [Whether the factory parts were kept.]",
    theResult:
      "[Two or three sentences on the V10 note.] Watch the build: [video link]. Listen: [sound clip].",
    priceTime: "[Price, or price on application]. The car was with us for [time].",
    getThis: `Talk to us about your R8. ${talkToUs}`,
  },
];

export const draftBySlug = (slug: string) =>
  draftCaseStudies.find((c) => c.slug === slug);
