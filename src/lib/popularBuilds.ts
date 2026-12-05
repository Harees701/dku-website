// Curated "Most Popular" builds — shown prominently so visitors see familiar,
// desirable DKU builds the moment they land. The BMW M2/M3/M4 entries use our
// REAL lift photos in /public/images/products/bmw. `make`/`model` deep-link into
// the shop (/shop?make=&model=) for real pricing; `pageHref` overrides that with
// a dedicated per-vehicle page where one exists (currently the BMW M3).
//
// NOTE: this list is hand-ordered for now. Once analytics are wired, reorder by
// real popularity so in-demand cars rise to the top automatically.

export type PopularBuild = {
  car: string; // display name (must be unique — used as React key)
  tag: string; // short label (the work / why it's notable)
  image: string;
  make: string; // must match a catalogue make for the shop deep-link
  model: string; // catalogue model (best-effort; shop falls back to make)
  pageHref?: string; // dedicated per-vehicle page, if one exists (preferred link)
};

const BMW = "/images/products/bmw";
const POR = "/images/products/porsche";
const SUP = "/images/products/supercars";

export const popularBuilds: PopularBuild[] = [
  // ---- Real DKU BMW M builds (lift photos, satin-gold Z-pipe systems) ----
  {
    car: "BMW M3 Competition G80",
    tag: "S58 · Z-Pipe",
    image: `${BMW}/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M3 CS G80",
    tag: "S58 · Full System",
    image: `${BMW}/bmw-m3-cs-g80-sapphireblack-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M3 Competition Touring G81",
    tag: "Wagon · Valved",
    image: `${BMW}/bmw-m3-competition-touring-g81-isleofmangreen-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M3 CS Touring G81",
    tag: "S58 · Z-Pipe",
    image: `${BMW}/bmw-m3-cs-touring-g81-grey-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M3 Competition F80",
    tag: "S55 · Full System",
    image: `${BMW}/bmw-m3-competition-f80-yasmarinablue-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M3 CS F80",
    tag: "S55 · Z-Pipe",
    image: `${BMW}/bmw-m3-cs-f80-darkblue-z-pipe.webp`,
    make: "BMW",
    model: "M3",
    pageHref: "/shop/bmw/m3",
  },
  {
    car: "BMW M4 Competition G82",
    tag: "S58 · Valved",
    image: `${BMW}/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp`,
    make: "BMW",
    model: "M4",
    pageHref: "/shop/bmw/m4",
  },
  {
    car: "BMW M4 Competition F82 (Black)",
    tag: "S55 · Full System",
    image: `${BMW}/bmw-m4-competition-f82-blacksapphire-z-pipe.webp`,
    make: "BMW",
    model: "M4",
    pageHref: "/shop/bmw/m4",
  },
  {
    car: "BMW M4 Competition F82 (White)",
    tag: "S55 · Cat-Back",
    image: `${BMW}/bmw-m4-competition-f82-alpinewhite-z-pipe.webp`,
    make: "BMW",
    model: "M4",
    pageHref: "/shop/bmw/m4",
  },
  {
    car: "BMW M4 Convertible G83",
    tag: "Drop-top · Z-Pipe",
    image: `${BMW}/bmw-m4-competition-convertible-g83-blue-z-pipe.webp`,
    make: "BMW",
    model: "M4",
    pageHref: "/shop/bmw/m4",
  },
  {
    car: "BMW M2 CS G87",
    tag: "S58 · Z-Pipe",
    image: `${BMW}/bmw-m2-cs-g87-grey-z-pipe.webp`,
    make: "BMW",
    model: "M2",
    pageHref: "/shop/bmw/m2",
  },
  {
    car: "BMW M2 G87",
    tag: "S58 · Full System",
    image: `${BMW}/bmw-m2-g87-zandvoortblue-z-pipe.webp`,
    make: "BMW",
    model: "M2",
    pageHref: "/shop/bmw/m2",
  },
  {
    car: "BMW M2 CS F87",
    tag: "S55 · Z-Pipe",
    image: `${BMW}/bmw-m2-cs-f87-misanoblue-z-pipe.webp`,
    make: "BMW",
    model: "M2",
    pageHref: "/shop/bmw/m2",
  },
  {
    car: "BMW M2 Competition F87",
    tag: "S55 · Full System",
    image: `${BMW}/bmw-m2-competition-f87-hockenheimsilver-z-pipe.webp`,
    make: "BMW",
    model: "M2",
    pageHref: "/shop/bmw/m2",
  },
  {
    car: "BMW M2 F87 (White)",
    tag: "S55 · Cat-Back",
    image: `${BMW}/bmw-m2-f87-lci-alpinewhite-z-pipe.webp`,
    make: "BMW",
    model: "M2",
    pageHref: "/shop/bmw/m2",
  },

  // ---- Real DKU supercar / luxury builds ----
  {
    car: "Ferrari 812 Superfast",
    tag: "6.5 V12 · Cat-Back",
    image: `${SUP}/dku-ferrari-812-superfast-crimson-catback-hd.webp`,
    make: "Ferrari",
    model: "812 Superfast",
  },
  {
    car: "McLaren 720S",
    // (orange angled cat-back shot — not the top-view)
    tag: "4.0 V8 TT · Cat-Back",
    image: `${SUP}/dku-mclaren-720s-papayaorange-catback.webp`,
    make: "McLaren",
    model: "720S",
  },
  {
    car: "McLaren 650S",
    tag: "3.8 V8 TT · Sports Cat-Back",
    image: `${SUP}/dku-mclaren-650s-volcanoyellow-chrome-topview.webp`,
    make: "McLaren",
    model: "650S",
    pageHref: "/shop?make=McLaren",
  },
  {
    car: "Aston Martin Vantage",
    tag: "4.0 V8 · Valved Cat-Back",
    image: `${SUP}/dku-astonmartin-vantage-mattegrey-catback-hd.webp`,
    make: "Aston Martin",
    model: "Vantage",
  },
  {
    car: "Bentley Continental GT",
    tag: "W12 · Cat-Back",
    image: `${SUP}/dku-bentley-continentalgt-supersports-orange-catback-hd.webp`,
    make: "Bentley",
    model: "Continental GT",
  },
  {
    car: "Rolls-Royce Cullinan",
    tag: "6.75 V12 · Cat-Back",
    image: `${SUP}/dku-rollsroyce-cullinan-green-catback-hd.webp`,
    make: "Rolls-Royce",
    model: "Cullinan",
  },
  {
    car: "Ferrari Purosangue",
    tag: "6.5 V12 · Cat-Back",
    image: `${SUP}/dku-ferrari-purosangue-white-ourcar-catback.webp`,
    make: "Ferrari",
    model: "Purosangue",
  },
  {
    car: "Ferrari Roma",
    tag: "3.9 V8 TT · Cat-Back",
    image: `${SUP}/dku-ferrari-roma-nerodaytona-catback-hd.webp`,
    make: "Ferrari",
    model: "Roma",
  },
  {
    car: "Lotus Emira",
    tag: "V6 · Cat-Back",
    image: `${SUP}/dku-lotus-emira-v6-dkublue-nonres-catback.webp`,
    make: "Lotus",
    model: "Emira",
  },
  {
    car: "McLaren 570S",
    tag: "3.8 V8 TT · Sports Cat-Back",
    image: `${SUP}/dku-mclaren-570s-venturaorange-sportscatback.webp`,
    make: "McLaren",
    model: "570S",
  },
  {
    car: "Aston Martin DBX",
    tag: "4.0 V8 TT · Cat-Back",
    image: `${SUP}/dku-astonmartin-dbx-britishracinggreen-catback-hd.webp`,
    make: "Aston Martin",
    model: "DBX",
  },

  // ---- Real DKU Porsche builds ----
  {
    car: "Porsche 911 GT3 (992)",
    tag: "4.0 NA · Race Exhaust",
    image: `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`,
    make: "Porsche",
    model: "911",
    pageHref: "/shop/porsche/911",
  },
  {
    car: "Porsche 911 GT3 RS (992)",
    tag: "4.0 NA · Race Exhaust",
    image: `${POR}/dku-porsche-911-992-gt3rs-guardsred-raceexhaust-angled.webp`,
    make: "Porsche",
    model: "911",
    pageHref: "/shop/porsche/911",
  },
  {
    car: "Porsche 911 Turbo S (992)",
    tag: "3.8 TT · Chrome Tips",
    image: `${POR}/dku-porsche-911-992-turbos-matteblack-chrome-angled.webp`,
    make: "Porsche",
    model: "911",
    pageHref: "/shop/porsche/911",
  },
  {
    car: "Porsche 911 Carrera S (991)",
    tag: "3.8 · X-Pipe",
    image: `${POR}/dku-porsche-911-991-carreras-sapphireblue-xpipe-angled.webp`,
    make: "Porsche",
    model: "911",
    pageHref: "/shop/porsche/911",
  },
  {
    car: "Porsche 718 Cayman GT4 RS",
    tag: "4.0 NA · Cat-Back",
    image: `${POR}/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp`,
    make: "Porsche",
    model: "718 Cayman",
    pageHref: "/shop/porsche/718-cayman",
  },
  {
    car: "Porsche Cayman GT4 (981)",
    tag: "3.8 · Cat-Back",
    image: `${POR}/dku-porsche-cayman-gt4-981-guardsred-catback.webp`,
    make: "Porsche",
    model: "Cayman",
  },
  {
    car: "Porsche Boxster 986",
    tag: "Flat-six · Sports Cat-Back",
    image: `${POR}/dku-porsche-boxster-986-guardsred-sportscatback.webp`,
    make: "Porsche",
    model: "Boxster",
  },
  {
    car: "Porsche Macan GTS",
    tag: "V6 TT · Cat-Back",
    image: `${POR}/dku-porsche-macan-gts-black-b.webp`,
    make: "Porsche",
    model: "Macan",
  },

  // ---- Other fan-favourite builds ----
  {
    car: "Mercedes-AMG A45",
    tag: "Hot Hatch · Full System",
    image: "/images/cars/smarttrack-s5-gps-for-amg-a45-uk.webp",
    make: "Mercedes",
    model: "A45",
  },
  {
    car: "VW Golf R Mk8",
    tag: "Valved Cat-Back",
    image: "/images/cars/smarttrack-gps-for-vw-golf-r-mk85-uk.webp",
    make: "Volkswagen",
    model: "Golf R",
  },
  {
    car: "BMW M140i",
    tag: "B58 · Muffler Delete",
    image: "/images/cars/bmw-m140i-exhaust-upgrade-uk.webp",
    make: "BMW",
    model: "M140i",
  },
  {
    car: "Audi RS4 B9",
    tag: "2.9 TFSI · Custom Build",
    image: "/images/cars/audi-rs4-b9-29-tfsi-ecu-remap-uk.webp",
    make: "Audi",
    model: "RS4",
  },
  {
    car: "VW Golf GTI Mk8",
    tag: "Stainless Cat-Back",
    image: "/images/cars/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
    make: "Volkswagen",
    model: "Golf GTI",
  },
  {
    car: "Audi RS3 8Y",
    tag: "5-Cylinder · Stage Build",
    image: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
    make: "Audi",
    model: "RS3",
  },
];
