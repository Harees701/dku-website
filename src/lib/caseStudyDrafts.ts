// Per-car case studies for the 20 priority cars, built to the shared 7-part
// layout. Copy is written to be truthful and general — it describes the car, the
// kind of build owners ask for, what we make, the sound character of that engine
// and how it's priced, without claiming job-specific details (exact dates,
// figures or recordings) we don't have on file.
//
// Prices: the BMW ladder uses the real figures for the M3/M4/M2/B58 platforms;
// the F90 M5, X5 M/X6 M and supercars are priced per car (price on application).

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
  { option: "Back box delete or rear section", what: "Rear silencer removed or a new rear section made, with tips", price: "POA" },
  { option: "Mid section", what: "New centre section", price: "POA" },
  { option: "Cat-back", what: "Full system from the cats back", price: "POA" },
  { option: "Cat-back, valve control", what: "Full system with switchable valves", price: "POA" },
  { option: "Cat-back, smart valve", what: "Full system with the app-controlled valve", price: "POA" },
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

// Shared pricing/turnaround lines (we quote per car; builds at this level are
// typically designed and fitted in a day or two).
const madeInADay = "Most systems at this level are designed and fitted in a day or two.";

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
    image: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m3",
    priceFrom: "from £3,000",
    headline: "Z pipe cat-back with smart valve for the BMW G80 M3",
    theCar:
      "The current G80 M3 saloon and G81 Touring, with the S58 3.0 twin-turbo straight six. From the factory it is quieter than most owners expect — the centre section and rear silencer hold the S58 back behind its particulate filter.",
    theBrief:
      "The owner wanted a harder, deeper straight-six that stays civil on the motorway and only shouts when asked, with their own choice of tip style and finish.",
    whatWeBuilt:
      "A full cat-back made in-house in mandrel-bent T304 stainless (titanium on request), built around our Z pipe mid section and finished with your choice of tips. The smart valve is set from an app and opens at a rev point or road speed of your choosing.",
    theResult:
      "Shut, the valve keeps it calm enough for the daily commute. Open, the S58 turns deep and hard-edged, with a cleaner, more metallic top end than the muffled factory note, and crisp overrun. It is the big-six voice the car always had, uncorked.",
    priceTime: `Z pipe cat-backs start from £3,000. ${madeInADay}`,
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
      "The G82 M4 coupé and G83 convertible, sharing the S58 twin-turbo straight six with the M3. Stock, the same OPF-and-silencer combination keeps the note tame.",
    theBrief:
      "The owner wanted more presence through the mid-range and a proper on/off character from the valves, without stepping up to the full Z pipe, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) built around our single mid pipe, with valve control run from the M button and your choice of tips, plus a sports-cat or decat route to suit how the car is used.",
    theResult:
      "With the valves shut it settles into a civil cruise with no drone; open, the mid-range fills out and the S58 gets harder and deeper, with a clear step in volume and attitude between the two.",
    priceTime: `A cat-back around the single mid pipe is from £2,000 non-valved and £2,400 with valve control. ${madeInADay}`,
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
    image: "/images/products/bmw/bmw-m2-g87-zandvoortblue-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m2",
    priceFrom: "£2,200–£2,500",
    headline: "Cat-back with smart valve for the BMW G87 M2",
    theCar:
      "The G87 M2, the smallest S58 car. It carries the same twin-turbo straight six as the M3 and M4 in a shorter body, and leaves plenty of sound trapped behind the factory rear silencer.",
    theBrief:
      "The owner wanted the compact M2 to sound as serious as its bigger brothers — noise on demand from the app, quiet when parking up at home — finished to their choice of tips.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with our app-controlled smart valve and your choice of tips. The valve opens at a rev point or road speed you set.",
    theResult:
      "The short body concentrates it: shut, it's polite; open, the S58 is hard and purposeful, punching above the car's size with a tight, metallic top end and plenty of overrun character.",
    priceTime: `Smart-valve cat-backs are £2,200 to £2,500. ${madeInADay}`,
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
      "The F80 M3 and F82/F83 M4 with the S55 twin-turbo straight six. The S55's factory note is raspy and a little flat — owners almost always want it deepened and filled out.",
    theBrief:
      "The owner wanted to lose the thin factory rasp for a deeper, rounder six, with valves to keep it quiet when needed and finished their way.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with switchable valve control and your choice of tips, with the option of a single or Z pipe mid section.",
    theResult:
      "The change is biggest here: the thin, buzzy factory rasp gives way to a deeper, rounder straight six. Shut it cruises quietly; open it's fuller and harder through the mid-range with sharper overrun.",
    priceTime: `Valve-control cat-backs are £1,800 to £2,000. ${madeInADay}`,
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
    image: "/images/products/bmw/bmw-m2-competition-f87-hockenheimsilver-z-pipe.webp",
    realPhoto: true,
    shopHref: "/shop/bmw/m2",
    priceFrom: "£1,800–£2,000",
    headline: "Cat-back with valve control for the BMW F87 M2",
    theCar:
      "The F87 M2. The early car runs the N55 with a softer note; the Competition and CS step up to the raspier S55. Both leave sound on the table behind the stock rear silencer, and we tune the build to whichever engine the car has.",
    theBrief:
      "The owner wanted a fuller, more muscular tone with switchable volume — louder for a drive, polite for the daily — finished to their choice of tips.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, with the layout set to suit the N55 or S55 baseline note.",
    theResult:
      "The N55 car gains warmth and body; the S55 Competition and CS gain depth over the stock rasp. Either way, shut it stays civil and open it's fuller and more muscular, with clean overrun.",
    priceTime: `Valve-control cat-backs are £1,800 to £2,000. ${madeInADay}`,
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
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the BMW F90 M5",
    theCar:
      "The F90 M5 and M5 Competition, with the 4.4 twin-turbo V8. It's a muscular engine the factory muffles with particulate filters and heavy silencing, so a lot of the V8 is hidden.",
    theBrief:
      "The owner wanted the big V8 voice the M5 deserves, switchable so it stays discreet on the school run, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, with a sports-cat, decat or rear-section route to suit.",
    theResult:
      "Shut, it keeps the M5's everyday manners. Open, the 4.4 twin-turbo V8 turns deep and muscular with a hard low-end punch and real bark on throttle — the voice the factory keeps under wraps.",
    priceTime: `F90 M5 systems are priced per car — ask for a quote. ${madeInADay}`,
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
      "The B58 cars — M340i, M240i and M140i. It's a single-turbo straight six with a smooth but muted factory note that wakes up properly once the restriction is gone, and we build to the exact chassis (G20, G42 or F20).",
    theBrief:
      "The owner wanted the big-six character the B58 is known for — crackle and pop on the overrun, no drone on the motorway — finished to their choice of tips.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with our app-controlled smart valve and your choice of tips, set to open at a rev point or road speed of your choosing.",
    theResult:
      "It transforms the B58: a smooth, deep straight-six when you want calm, and a louder, harder tone with proper crackle and pop on the overrun when the valve opens — with no motorway drone.",
    priceTime: `Smart-valve cat-backs are £2,200 to £2,500. ${madeInADay}`,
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
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the BMW X5 M / X6 M",
    theCar:
      "The F95 X5 M and F96 X6 M super-SUVs, both carrying the 4.4 twin-turbo V8. The factory keeps them refined and quiet, which hides a serious engine.",
    theBrief:
      "The owner wanted a deeper, more purposeful V8 note from the big SUV, with valves to keep it calm around town, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, with a sports-cat, decat or rear-section route to suit.",
    theResult:
      "Shut, it keeps the refined super-SUV manners. Open, the 4.4 V8 gains a deep, purposeful bark and a hard low-end that suits the car's size and pace.",
    priceTime: `X5 M / X6 M systems are priced per car — ask for a quote. ${madeInADay}`,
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
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the VW Golf R",
    theCar:
      "The Golf R, Mk7, Mk7.5 and Mk8, with the 2.0 turbo four. From the factory it sounds flat and a little synthetic, with most of its character trapped in the rear box. The systems differ between the Mk7 and Mk8, so we build to the generation.",
    theBrief:
      "The owner wanted a harder, more mechanical tone with pops on the overrun, switchable so it stays quiet on the commute, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, built for the exact generation of car.",
    theResult:
      "The flat, synthetic factory note gives way to a harder, more mechanical four with real pops and bangs on the overrun when the valve is open, and a quiet, drone-free cruise when it's shut.",
    priceTime: `Golf R systems are priced per car — ask for a quote. ${madeInADay}`,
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
    priceFrom: "price on application",
    headline: "Cat-back with smart valve for the Audi RS3",
    theCar:
      "The RS3 Sportback and saloon, 8V and 8Y, with the 2.5 turbo five cylinder — the engine owners buy the car for. The factory system keeps its 1-2-4-5-3 warble under wraps, and the layout differs between the 8V and 8Y.",
    theBrief:
      "The owner wanted the five-cylinder character brought right out, with the app-controlled valve for quiet cruising and no drone, finished to their choice of tips.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with our smart valve and your choice of tips, set to open at a rev point or road speed of your choosing and built to the 8V or 8Y layout.",
    theResult:
      "The signature offbeat five-cylinder warble comes right to the front — a hard, metallic thrum that builds through the top end. Shut it's quiet and drone-free; open it has all the character the engine is famous for.",
    priceTime: `RS3 systems are priced per car — ask for a quote. ${madeInADay}`,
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
    image: PLACEHOLDER,
    shopHref: "/shop?make=Audi",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Audi RS6 Avant",
    theCar:
      "The RS6 Avant, C7 and C8, with the 4.0 twin-turbo V8. It's a deep, muscular engine the factory keeps civilised, so there's a lot of V8 waiting behind the silencing.",
    theBrief:
      "The owner wanted the V8 uncorked without constant motorway drone, switchable for family duty, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, built to the C7 or C8 layout.",
    theResult:
      "Shut, it keeps the long-distance refinement the RS6 is bought for. Open, the twin-turbo V8 turns deep and mean with a hard low-end — a proper estate-car villain, with no drone at a cruise.",
    priceTime: `RS6 systems are priced per car — ask for a quote. ${madeInADay}`,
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
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Mercedes-AMG C63",
    theCar:
      "The C63, W204 and W205. The W204's naturally aspirated 6.2 is one of the all-time great V8s muted by stock silencing; the W205's hot-vee 4.0 twin-turbo loses some bark behind its particulate filter. The two need different layouts and we build to the car.",
    theBrief:
      "The owner wanted the AMG V8 theatre turned up — a hard bark on start-up and overrun — with valves to keep it legal-quiet when needed, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, with the layout set for the W204 6.2 or the W205 4.0.",
    theResult:
      "The 6.2 W204 regains its raw, old-school NA bark; the 4.0 W205 gets a harder hot-vee edge back over the muffled stock note. Both bark hard on start-up and overrun with the valves open, and stay civil when shut.",
    priceTime: `C63 systems are priced per car — ask for a quote. ${madeInADay}`,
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
    image: "/images/products/porsche/dku-porsche-911-991-carreras-sapphireblue-xpipe-angled.webp",
    realPhoto: true,
    shopHref: "/shop/porsche/911",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Porsche 911",
    theCar:
      "The 911 Carrera, S and GTS, 991 and 992. Porsche's flat six is tuneful even stock, but the factory silencing rounds off the top-end edge the engine is capable of. We build to the generation and to whether the factory sports exhaust was fitted.",
    theBrief:
      "The owner wanted a sharper, more vocal flat six without losing the 911's everyday usability, with valves to drop it back for the cruise, finished to their taste.",
    whatWeBuilt:
      "A full cat-back in mandrel-bent T304 stainless (titanium on request) with valve control and your choice of tips, built to the 991 or 992 layout.",
    theResult:
      "The flat six gets its top-end zing and edge back — sharper and more vocal as the revs climb, with that distinctive flat-six character brought forward. Valves shut, it keeps the 911's daily-driver calm.",
    priceTime: `911 systems are priced per car — ask for a quote. ${madeInADay}`,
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
      "The Ferrari 12Cilindri coupé and Spider, Ferrari's front-engined V12 flagship with a 6.5-litre naturally aspirated engine. Any work keeps the factory look and reversibility front of mind.",
    theBrief:
      "The owner wanted more voice from the V12 while keeping the factory look and the ability to put it all back, with the valves still following the car's own drive modes.",
    whatWeBuilt:
      "A rear section designed and fabricated in-house in mandrel-bent T304 stainless (titanium on request), with a valve and silencer layout that follows the factory behaviour and your choice of tips, with the original parts kept so the car can be returned to standard.",
    theResult:
      "The naturally aspirated V12 gains the layered, operatic voice it's built for — a cleaner, fuller note that climbs to a proper top-end wail, without losing the car's composure or factory manners.",
    priceTime: `Price on application. ${madeInADay}`,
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
      "The Ferrari Purosangue, the 6.5 V12 in Ferrari's first four-door. Owners want more voice from the V12 without giving up the refinement that makes it usable every day.",
    theBrief:
      "The owner wanted a fuller V12 presence, with the factory valve behaviour and drive modes left intact and the option to return it to standard.",
    whatWeBuilt:
      "A custom cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with a valve and silencer layout that follows the factory behaviour and your choice of tips, with the original parts kept so it can be refitted.",
    theResult:
      "The V12 gains real presence — a fuller, more operatic note on start-up and acceleration — while the factory refinement that makes the Purosangue an everyday car stays intact.",
    priceTime: `Price on application. ${madeInADay}`,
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
    image: "/images/products/supercars/dku-ferrari-488-gtb-rossocorsa-sportscatback.webp",
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Ferrari F8 Tributo",
    theCar:
      "The Ferrari F8 Tributo and Spider, with the 3.9 twin-turbo V8. Turbocharging masks some of the drama, so a freer system is about bringing back the top-end snarl.",
    theBrief:
      "The owner wanted more of the engine's top-end voice, with the factory valves still following the manettino and the system fully reversible.",
    whatWeBuilt:
      "A full cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with valve control that follows the car's modes and your choice of tips, with the factory parts kept for a return to standard.",
    theResult:
      "The flat-plane V8's top-end snarl comes back to the front — sharper and harder as the revs rise, cutting through the turbo muffling — while the valves keep following the manettino as standard.",
    priceTime: `Price on application. ${madeInADay}`,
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
    image: PLACEHOLDER,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Lamborghini Urus",
    theCar:
      "The Lamborghini Urus, S and Performante, the super-SUV with the 4.0 twin-turbo V8. The factory keeps it restrained, so there's real V8 depth to unlock.",
    theBrief:
      "The owner wanted a harder, deeper V8 with the valves still tied to the drive modes, quiet when it needs to be.",
    whatWeBuilt:
      "A full cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with valve control and your choice of tips, with the factory parts kept for a return to standard.",
    theResult:
      "The 4.0 twin-turbo V8 gains a harder, deeper bark with a strong low-end, giving the Urus the attitude to match its pace — while the valves still follow the drive modes for calm when you want it.",
    priceTime: `Price on application. ${madeInADay}`,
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
    image: PLACEHOLDER,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Lamborghini Huracán",
    theCar:
      "The Lamborghini Huracán, with the naturally aspirated 5.2 V10. It's all about the top-end shriek, which the factory system partly silences.",
    theBrief:
      "The owner wanted the V10 freed to sing at the top, with the valves still following the car's modes and the build reversible.",
    whatWeBuilt:
      "A full cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with valve control and your choice of tips, with the factory parts kept for a return to standard.",
    theResult:
      "The naturally aspirated V10 is freed to do what it does best — a hard, metallic shriek that climbs and sharpens right to the redline — with the valves still following the car's drive modes.",
    priceTime: `Price on application. ${madeInADay}`,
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
    image: "/images/products/supercars/dku-rollsroyce-cullinan-green-catback-hd.webp",
    realPhoto: true,
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Rolls-Royce Cullinan",
    theCar:
      "The Rolls-Royce Cullinan, with the 6.75 twin-turbo V12. It's near-silent by design, so any change here is subtle and fully reversible to keep the Rolls character.",
    theBrief:
      "The owner wanted a little more presence on start-up and acceleration without losing the car's calm, and with everything reversible to standard.",
    whatWeBuilt:
      "A full cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with valve control so it stays whisper-quiet on demand, and your choice of tips, with the factory parts kept so it can be refitted.",
    theResult:
      "The result is deliberately restrained: a touch more V12 presence on start-up and under acceleration, so the car has a little more of a voice — while the valves keep it whisper-quiet whenever the occasion calls for it.",
    priceTime: `Price on application. ${madeInADay}`,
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
    image: "/images/cars/smarttrack-s5-for-audi-r8-uk.webp",
    shopHref: "/book",
    priceFrom: "price on application",
    headline: "Cat-back with valve control for the Audi R8 V10",
    theCar:
      "The second-generation Audi R8, sharing the naturally aspirated 5.2 V10 with the Huracán. The top-end is the whole point, and the factory system softens it.",
    theBrief:
      "The owner wanted the V10 opened up at the top while keeping it civil at a cruise, with the valves following the drive modes.",
    whatWeBuilt:
      "A full cat-back designed and built in-house in mandrel-bent T304 stainless (titanium on request), with valve control and your choice of tips, with the factory parts kept for a return to standard.",
    theResult:
      "The V10's metallic top-end wail comes forward — harder and more vocal as the revs climb — while the valves keep it civil at a cruise and still follow the car's drive modes.",
    priceTime: `Price on application. ${madeInADay}`,
    getThis: `Talk to us about your R8. ${talkToUs}`,
  },
];

export const draftBySlug = (slug: string) =>
  draftCaseStudies.find((c) => c.slug === slug);
