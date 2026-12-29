// Hand-authored editorial content for the per-vehicle exhaust pages. The
// catalogue (prices/products) is data; THIS is the sell — the spec summary the
// owner asked for (make/model/variant/year/engine/power) plus a punchy blurb,
// the real DKU lift photos, and the generation breakdown. Add a new entry here
// (and real photos in /public/images/products/<make>) to light up another car.

export type VehicleGeneration = {
  code: string; // e.g. "G80"
  years: string; // e.g. "2021–2025"
  engine: string; // e.g. "3.0L S58 twin-turbo straight-six"
  power: string; // e.g. "510 PS (503 bhp)"
  note?: string; // OPF/GPF, drivetrain etc.
};

export type VehiclePage = {
  make: string; // must match catalogue make
  model: string; // must match catalogue model
  name: string; // display, e.g. "BMW M3"
  // Spotlight spec block (the current / most-searched generation)
  spec: {
    variant: string; // e.g. "Competition (G80)"
    years: string;
    engine: string;
    power: string;
    torque: string;
    zeroToSixty: string;
    drivetrain: string;
    summary: string; // 2–3 sentence sell paragraph
  };
  generations: VehicleGeneration[];
  heroImage: string;
  gallery: { src: string; alt: string }[];
  seo: { title: string; description: string; keywords: string[] };
  /** Show the Gold/Black/Chrome tip-finish picker on the hero. Only true where
   *  we have recoloured tip variants (the BMW M photos). */
  tipFinishes?: boolean;
};

const BMW_M3: VehiclePage = {
  make: "BMW",
  model: "M3",
  name: "BMW M3",
  tipFinishes: true,
  spec: {
    variant: "Competition (G80)",
    years: "2021–2025",
    engine: "3.0L S58 twin-turbo straight-six",
    power: "510 PS (503 bhp)",
    torque: "650 Nm (479 lb-ft)",
    zeroToSixty: "3.9s (xDrive 3.4s)",
    drivetrain: "RWD / M xDrive",
    summary:
      "The G80 M3 Competition's S58 twin-turbo straight-six is one of the most tuneable engines BMW has ever built — but the factory OPF exhaust muffles its best work. A DKU system transforms the sound, frees trapped flow and, with a remap, unlocks serious power. Every system is hand-built in mandrel-bent stainless or titanium and finished with our signature satin-gold tips.",
  },
  generations: [
    {
      code: "G80 / G81",
      years: "2021–2025",
      engine: "3.0L S58 twin-turbo I6",
      power: "480–543 PS",
      note: "Saloon & Touring · RWD / xDrive · OPF/GPF models",
    },
    {
      code: "F80",
      years: "2014–2018",
      engine: "3.0L S55 twin-turbo I6",
      power: "431–460 PS",
      note: "Saloon · incl. Competition & CS",
    },
    {
      code: "E90 / E92 / E93",
      years: "2007–2013",
      engine: "4.0L S65 V8",
      power: "420 PS",
      note: "Saloon · Coupé · Convertible",
    },
    {
      code: "E46",
      years: "2000–2006",
      engine: "3.2L S54 straight-six",
      power: "343 PS",
      note: "Coupé · Convertible · CSL",
    },
    {
      code: "E30",
      years: "1986–1991",
      engine: "2.3–2.5L S14 four",
      power: "200–238 PS",
      note: "The original homologation icon",
    },
  ],
  heroImage: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
  gallery: [
    {
      src: "/images/products/bmw/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp",
      alt: "BMW M3 Competition G80 in Skyscraper Grey with a DKU stainless exhaust and satin-gold tips",
    },
    {
      src: "/images/products/bmw/bmw-m3-cs-g80-sapphireblack-z-pipe.webp",
      alt: "BMW M3 CS G80 in Black Sapphire with a DKU Z-pipe exhaust system",
    },
    {
      src: "/images/products/bmw/bmw-m3-competition-touring-g81-isleofmangreen-z-pipe.webp",
      alt: "BMW M3 Competition Touring G81 in Isle of Man Green with a DKU exhaust",
    },
    {
      src: "/images/products/bmw/bmw-m3-cs-touring-g81-grey-z-pipe.webp",
      alt: "BMW M3 CS Touring G81 in grey with a DKU stainless exhaust and satin-gold tips",
    },
    {
      src: "/images/products/bmw/bmw-m3-competition-f80-yasmarinablue-z-pipe.webp",
      alt: "BMW M3 Competition F80 in Yas Marina Blue with a DKU exhaust system",
    },
    {
      src: "/images/products/bmw/bmw-m3-cs-f80-darkblue-z-pipe.webp",
      alt: "BMW M3 CS F80 in dark blue with a DKU Z-pipe and satin-gold tips",
    },
  ],
  seo: {
    title: "BMW M3 Performance Exhaust Systems (E30–G80)",
    description:
      "Custom BMW M3 exhaust systems — sports cats, decats, cat-backs, valve-control systems & Z-pipes for the G80, F80, E92, E46 & E30. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "BMW M3 exhaust",
      "BMW M3 G80 exhaust",
      "BMW M3 F80 exhaust",
      "G80 M3 Z-pipe",
      "BMW M3 decat",
      "BMW M3 sports cat",
      "BMW M3 valve control exhaust",
      "BMW M3 titanium exhaust",
      "DKU Performance",
    ],
  },
};

const BMW_M2: VehiclePage = {
  make: "BMW",
  model: "M2",
  name: "BMW M2",
  tipFinishes: true,
  spec: {
    variant: "G87 3.0 S58",
    years: "2023–present",
    engine: "3.0L S58 twin-turbo straight-six",
    power: "460 PS (453 bhp)",
    torque: "550 Nm (406 lb-ft)",
    zeroToSixty: "4.1s (auto 4.0s)",
    drivetrain: "RWD",
    summary:
      "The G87 M2 runs a detuned version of the M3/M4's S58 twin-turbo six — but the factory OPF exhaust keeps it muted and restricted. A DKU system wakes it up: a proper hard-edged straight-six soundtrack, freer flow and, with a remap, a serious hike in power. Hand-built in mandrel-bent stainless or titanium with our signature satin-gold tips.",
  },
  generations: [
    {
      code: "G87",
      years: "2023–present",
      engine: "3.0L S58 twin-turbo I6",
      power: "460–480 PS",
      note: "Coupé · RWD · OPF/GPF",
    },
    {
      code: "F87",
      years: "2016–2021",
      engine: "3.0L N55 / S55 twin-turbo I6",
      power: "370–450 PS",
      note: "incl. M2 Competition & CS",
    },
  ],
  heroImage: "/images/products/bmw/bmw-m2-g87-zandvoortblue-z-pipe.webp",
  gallery: [
    { src: "/images/products/bmw/bmw-m2-g87-zandvoortblue-z-pipe.webp", alt: "BMW M2 G87 in Zandvoort Blue with a DKU stainless exhaust and satin-gold tips" },
    { src: "/images/products/bmw/bmw-m2-cs-g87-grey-z-pipe.webp", alt: "BMW M2 CS G87 in grey with a DKU Z-pipe exhaust system" },
    { src: "/images/products/bmw/bmw-m2-cs-f87-misanoblue-z-pipe.webp", alt: "BMW M2 CS F87 in Misano Blue with a DKU exhaust and satin-gold tips" },
    { src: "/images/products/bmw/bmw-m2-competition-f87-hockenheimsilver-z-pipe.webp", alt: "BMW M2 Competition F87 in Hockenheim Silver with a DKU exhaust" },
    { src: "/images/products/bmw/bmw-m2-f87-lci-alpinewhite-z-pipe.webp", alt: "BMW M2 F87 in Alpine White with a DKU stainless cat-back" },
  ],
  seo: {
    title: "BMW M2 Performance Exhaust Systems (F87–G87)",
    description:
      "Custom BMW M2 exhaust systems — sports cats, decats, cat-backs, valve-control systems & Z-pipes for the G87 & F87 (incl. Competition & CS). Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "BMW M2 exhaust",
      "BMW M2 G87 exhaust",
      "BMW M2 F87 exhaust",
      "G87 M2 Z-pipe",
      "BMW M2 decat",
      "BMW M2 sports cat",
      "BMW M2 valve control exhaust",
      "BMW M2 Competition exhaust",
      "DKU Performance",
    ],
  },
};

const BMW_M4: VehiclePage = {
  make: "BMW",
  model: "M4",
  name: "BMW M4",
  tipFinishes: true,
  spec: {
    variant: "Competition (G82)",
    years: "2021–present",
    engine: "3.0L S58 twin-turbo straight-six",
    power: "510 PS (503 bhp)",
    torque: "650 Nm (479 lb-ft)",
    zeroToSixty: "3.9s (xDrive 3.5s)",
    drivetrain: "RWD / M xDrive",
    summary:
      "The G82 M4 Competition's S58 twin-turbo six is one of the most tuneable engines BMW builds — but the factory OPF exhaust muffles its best work. A DKU system transforms the sound, frees trapped flow and, with a remap, unlocks serious power. Every system is hand-built in mandrel-bent stainless or titanium and finished with our signature satin-gold tips.",
  },
  generations: [
    {
      code: "G82 / G83",
      years: "2021–present",
      engine: "3.0L S58 twin-turbo I6",
      power: "480–543 PS",
      note: "Coupé & Convertible · RWD / xDrive · OPF/GPF",
    },
    {
      code: "F82 / F83",
      years: "2014–2020",
      engine: "3.0L S55 twin-turbo I6",
      power: "431–460 PS",
      note: "Coupé & Convertible · incl. Competition & CS",
    },
  ],
  heroImage: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp",
  gallery: [
    { src: "/images/products/bmw/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp", alt: "BMW M4 Competition G82 in Isle of Man Green with a DKU exhaust and satin-gold tips" },
    { src: "/images/products/bmw/bmw-m4-competition-convertible-g83-blue-z-pipe.webp", alt: "BMW M4 Competition Convertible G83 in blue with a DKU Z-pipe exhaust" },
    { src: "/images/products/bmw/bmw-m4-competition-f82-blacksapphire-z-pipe.webp", alt: "BMW M4 Competition F82 in Black Sapphire with a DKU stainless exhaust" },
    { src: "/images/products/bmw/bmw-m4-competition-f82-alpinewhite-z-pipe.webp", alt: "BMW M4 Competition F82 in Alpine White with a DKU exhaust and satin-gold tips" },
  ],
  seo: {
    title: "BMW M4 Performance Exhaust Systems (F82–G82)",
    description:
      "Custom BMW M4 exhaust systems — sports cats, decats, cat-backs, valve-control systems & Z-pipes for the G82, G83 & F82/F83 (incl. Competition & CS). Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "BMW M4 exhaust",
      "BMW M4 G82 exhaust",
      "BMW M4 F82 exhaust",
      "G82 M4 Z-pipe",
      "BMW M4 decat",
      "BMW M4 sports cat",
      "BMW M4 valve control exhaust",
      "BMW M4 Competition exhaust",
      "DKU Performance",
    ],
  },
};

const POR = "/images/products/porsche";

const PORSCHE_911: VehiclePage = {
  make: "Porsche",
  model: "911",
  name: "Porsche 911",
  spec: {
    variant: "GT3 (992)",
    years: "2019–present",
    engine: "4.0L naturally-aspirated flat-six",
    power: "510 PS (503 bhp)",
    torque: "470 Nm (347 lb-ft)",
    zeroToSixty: "3.4s",
    drivetrain: "RWD",
    summary:
      "Few engines deserve a proper exhaust like the 911's flat-six. Whether it's a turbocharged Carrera or a screaming 4.0 GT3, the factory system holds back both sound and flow. A DKU system — sports cat, decat, race cat-back or valve-control — frees the noise and the power, hand-built in mandrel-bent stainless or titanium and finished with our signature tips.",
  },
  generations: [
    { code: "992", years: "2019–present", engine: "3.0 TT flat-six / 4.0 NA (GT3)", power: "385–650 PS", note: "Carrera · Targa · Turbo · GT3" },
    { code: "991", years: "2011–2019", engine: "3.0 / 3.4 / 3.8 flat-six", power: "350–607 PS", note: "Carrera · Turbo · GT3" },
    { code: "996", years: "1997–2005", engine: "3.4 / 3.6 flat-six", power: "300–450 PS", note: "Carrera · Turbo" },
  ],
  heroImage: `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`,
  gallery: [
    { src: `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`, alt: "Porsche 911 GT3 992 in Shark Blue with a DKU race exhaust" },
    { src: `${POR}/dku-porsche-911-992-gt3rs-guardsred-raceexhaust-angled.webp`, alt: "Porsche 911 GT3 RS 992 in Guards Red with a DKU race exhaust" },
    { src: `${POR}/dku-porsche-911-992-turbos-matteblack-chrome-angled.webp`, alt: "Porsche 911 Turbo S 992 in matte black with a DKU exhaust and chrome tips" },
    { src: `${POR}/dku-porsche-911-991-carreras-sapphireblue-xpipe-angled.webp`, alt: "Porsche 911 Carrera S 991 in Sapphire Blue with a DKU X-pipe exhaust" },
    { src: `${POR}/dku-porsche-911-991-turbos-lavaorange-chrome-angled.webp`, alt: "Porsche 911 Turbo S 991 in Lava Orange with a DKU exhaust and chrome tips" },
    { src: `${POR}/dku-porsche-911-996-carrera4s-arcticsilver-xpipe-angled.webp`, alt: "Porsche 911 Carrera 4S 996 in Arctic Silver with a DKU X-pipe exhaust" },
  ],
  seo: {
    title: "Porsche 911 Performance Exhaust Systems (996–992)",
    description:
      "Custom Porsche 911 exhaust systems — sports cats, decats, race cat-backs, valve-control & X-pipes for the 992, 991 & 996 (Carrera, Turbo, GT3). Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Porsche 911 exhaust",
      "911 992 exhaust",
      "911 991 exhaust",
      "991 GT3 exhaust",
      "Porsche 911 sports cat",
      "Porsche 911 decat",
      "Porsche 911 valve exhaust",
      "DKU Performance",
    ],
  },
};

const PORSCHE_718_CAYMAN: VehiclePage = {
  make: "Porsche",
  model: "718 Cayman",
  name: "Porsche 718 Cayman",
  spec: {
    variant: "GT4 RS (982)",
    years: "2016–present",
    engine: "4.0L naturally-aspirated flat-six",
    power: "500 PS (493 bhp)",
    torque: "450 Nm (331 lb-ft)",
    zeroToSixty: "3.4s",
    drivetrain: "RWD",
    summary:
      "The 718 Cayman is one of the best-handling cars Porsche makes — and the 4.0 flat-six GT4 and GTS beg to be heard. A DKU system strips out the restriction for a harder, louder, more exotic note and freer flow, hand-built in stainless or titanium to suit everything from the 2.0T to the GT4 RS.",
  },
  generations: [
    { code: "982 · 4.0 NA", years: "2016–present", engine: "4.0L flat-six", power: "400–500 PS", note: "GTS 4.0 · GT4 · GT4 RS" },
    { code: "982 · 2.0 / 2.5T", years: "2016–present", engine: "2.0 / 2.5L turbo flat-four", power: "300–365 PS", note: "718 Cayman · S · GTS" },
  ],
  heroImage: `${POR}/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp`,
  gallery: [
    { src: `${POR}/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp`, alt: "Porsche 718 Cayman GT4 RS in matte black with a DKU exhaust" },
    { src: `${POR}/dku-porsche-718-cayman-gt4-982-matteblack-catback.webp`, alt: "Porsche 718 Cayman GT4 982 in matte black with a DKU cat-back exhaust" },
    { src: `${POR}/dku-porsche-718-cayman-guardsred-sportscatback.webp`, alt: "Porsche 718 Cayman in Guards Red with a DKU sports cat-back exhaust" },
    { src: `${POR}/dku-porsche-718-cayman-guardsred-angled.webp`, alt: "Porsche 718 Cayman in Guards Red with a DKU exhaust system" },
  ],
  seo: {
    title: "Porsche 718 Cayman Performance Exhaust Systems (982)",
    description:
      "Custom Porsche 718 Cayman exhaust systems — sports cats, decats, cat-backs & valve-control for the 982 (2.0T, 2.5T, GTS 4.0, GT4, GT4 RS). Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Porsche 718 Cayman exhaust",
      "718 Cayman GT4 exhaust",
      "718 Cayman GTS 4.0 exhaust",
      "982 Cayman exhaust",
      "Porsche 718 sports cat",
      "Porsche 718 valve exhaust",
      "DKU Performance",
    ],
  },
};

const SUP = "/images/products/supercars";

const PORSCHE_CAYMAN: VehiclePage = {
  make: "Porsche",
  model: "Cayman",
  name: "Porsche Cayman",
  spec: {
    variant: "GT4 (981)",
    years: "2015–2016",
    engine: "3.8L naturally-aspirated flat-six",
    power: "385 PS (380 bhp)",
    torque: "420 Nm (310 lb-ft)",
    zeroToSixty: "4.4s",
    drivetrain: "RWD",
    summary:
      "The naturally-aspirated 987 and 981 Cayman are among the purest driver's cars Porsche ever built — and the flat-six behind your head deserves to be heard. A DKU sports cat-back or decat strips out the factory restriction for a harder, more exotic note and freer flow, hand-built in mandrel-bent stainless to suit everything from the 2.7 to the 3.8 GT4.",
  },
  generations: [
    { code: "981", years: "2012–2016", engine: "2.7 / 3.4 / 3.8 flat-six", power: "275–385 PS", note: "Cayman · S · GTS · GT4" },
    { code: "987", years: "2005–2012", engine: "2.7 / 3.4 flat-six", power: "245–330 PS", note: "Cayman · S · R" },
  ],
  heroImage: `${POR}/dku-porsche-cayman-gt4-981-guardsred-catback.webp`,
  gallery: [
    { src: `${POR}/dku-porsche-cayman-gt4-981-guardsred-catback.webp`, alt: "Porsche Cayman GT4 981 in Guards Red with a DKU cat-back exhaust" },
    { src: `${POR}/dku-porsche-cayman-gt4-981-matteblack-sportscatback.webp`, alt: "Porsche Cayman GT4 981 in matte black with a DKU sports cat-back exhaust" },
    { src: `${POR}/dku-porsche-cayman-s-981-sapphireblue-sportscatback.webp`, alt: "Porsche Cayman S 981 in Sapphire Blue with a DKU sports cat-back exhaust" },
    { src: `${POR}/dku-porsche-cayman-s-987-basaltblack-sportscatback.webp`, alt: "Porsche Cayman S 987 in Basalt Black with a DKU sports cat-back exhaust" },
  ],
  seo: {
    title: "Porsche Cayman Performance Exhaust Systems (987 & 981)",
    description:
      "Custom Porsche Cayman exhaust systems — sports cats, decats, cat-backs & valve-control for the 987 & 981 (Cayman, S, GTS, GT4). Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Porsche Cayman exhaust",
      "Cayman 981 exhaust",
      "Cayman 987 exhaust",
      "Cayman GT4 exhaust",
      "Porsche Cayman sports cat",
      "Porsche Cayman decat",
      "Porsche Cayman cat-back",
      "DKU Performance",
    ],
  },
};

const PORSCHE_BOXSTER: VehiclePage = {
  make: "Porsche",
  model: "Boxster",
  name: "Porsche Boxster",
  spec: {
    variant: "Boxster S (986)",
    years: "1999–2004",
    engine: "3.2L naturally-aspirated flat-six",
    power: "252 PS (248 bhp)",
    torque: "310 Nm (229 lb-ft)",
    zeroToSixty: "5.9s",
    drivetrain: "RWD",
    summary:
      "The original 986 Boxster and its 987/981 successors hide a sweet flat-six under a conservative factory exhaust. A DKU sports cat-back or sports rear box opens it right up — a deeper, harder, more characterful note and freer flow — hand-built in mandrel-bent stainless to lift the drop-top without losing day-to-day manners.",
  },
  generations: [
    { code: "981", years: "2012–2016", engine: "2.7 / 3.4 flat-six", power: "265–330 PS", note: "Boxster · S · GTS · Spyder" },
    { code: "987", years: "2004–2012", engine: "2.7 / 3.4 flat-six", power: "240–320 PS", note: "Boxster · S · Spyder" },
    { code: "986", years: "1996–2004", engine: "2.5 / 2.7 / 3.2 flat-six", power: "204–260 PS", note: "Boxster · S" },
  ],
  heroImage: `${POR}/dku-porsche-boxster-986-guardsred-sportscatback.webp`,
  gallery: [
    { src: `${POR}/dku-porsche-boxster-986-guardsred-sportscatback.webp`, alt: "Porsche Boxster 986 in Guards Red with a DKU sports cat-back exhaust" },
    { src: `${POR}/dku-porsche-boxster-986-guardsred-rearbox.webp`, alt: "Porsche Boxster 986 in Guards Red with a DKU sports rear box" },
    { src: `${POR}/dku-porsche-boxster-986-black-sportscatback.webp`, alt: "Porsche Boxster 986 in black with a DKU sports cat-back exhaust" },
    { src: `${POR}/dku-porsche-boxster-986-black-rearbox.webp`, alt: "Porsche Boxster 986 in black with a DKU sports rear box" },
  ],
  seo: {
    title: "Porsche Boxster Performance Exhaust Systems (986–981)",
    description:
      "Custom Porsche Boxster exhaust systems — sports cats, decats, cat-backs & sports rear boxes for the 986, 987 & 981 (Boxster, S, GTS, Spyder). Hand-built stainless, supplied & fitted. Get a quote today.",
    keywords: [
      "Porsche Boxster exhaust",
      "Boxster 986 exhaust",
      "Boxster 987 exhaust",
      "Boxster S exhaust",
      "Porsche Boxster sports cat",
      "Porsche Boxster cat-back",
      "DKU Performance",
    ],
  },
};

const PORSCHE_MACAN: VehiclePage = {
  make: "Porsche",
  model: "Macan",
  name: "Porsche Macan",
  spec: {
    variant: "GTS (95B facelift)",
    years: "2020–present",
    engine: "2.9L twin-turbo V6",
    power: "440 PS (434 bhp)",
    torque: "550 Nm (406 lb-ft)",
    zeroToSixty: "4.3s",
    drivetrain: "AWD",
    summary:
      "The Macan is Porsche's best-selling SUV, and the GTS and Turbo pack serious performance that the factory exhaust keeps polite. A DKU valve-control cat-back or sports system gives it a genuine V6 bark on demand, freer flow and a cleaner finish — hand-built to suit everything from the 2.0T to the 2.9 GTS.",
  },
  generations: [
    { code: "95B", years: "2014–present", engine: "2.0T four / 3.0 & 2.9 V6", power: "245–440 PS", note: "Macan · S · GTS · Turbo" },
  ],
  heroImage: `${POR}/dku-porsche-macan-gts-fl-blue-a-hd.webp`,
  gallery: [
    { src: `${POR}/dku-porsche-macan-gts-fl-blue-a-hd.webp`, alt: "Porsche Macan GTS facelift in blue with a DKU exhaust system" },
    { src: `${POR}/dku-porsche-macan-gts-fl-blue-b-hd.webp`, alt: "Porsche Macan GTS facelift in blue with a DKU valve-control exhaust" },
    { src: `${POR}/dku-porsche-macan-s-95b-red-a-hd.webp`, alt: "Porsche Macan S 95B in red with a DKU exhaust system" },
    { src: `${POR}/dku-porsche-macan-s-95b-red-b-hd.webp`, alt: "Porsche Macan S 95B in red with a DKU cat-back exhaust" },
    { src: `${POR}/dku-porsche-macan-gts-black-a.webp`, alt: "Porsche Macan GTS in black with a DKU exhaust system" },
    { src: `${POR}/dku-porsche-macan-gts-black-b.webp`, alt: "Porsche Macan GTS in black with a DKU valve-control exhaust" },
  ],
  seo: {
    title: "Porsche Macan Performance Exhaust Systems (95B)",
    description:
      "Custom Porsche Macan exhaust systems — sports cats, cat-backs & valve-control for the 95B (Macan, S, GTS, Turbo). Hand-built stainless, supplied & fitted at Walsall & Cardiff. Get a quote today.",
    keywords: [
      "Porsche Macan exhaust",
      "Macan GTS exhaust",
      "Macan Turbo exhaust",
      "Macan 95B exhaust",
      "Porsche Macan valve exhaust",
      "Porsche Macan cat-back",
      "DKU Performance",
    ],
  },
};

const LOTUS_EMIRA: VehiclePage = {
  make: "Lotus",
  model: "Emira",
  name: "Lotus Emira",
  spec: {
    variant: "V6 First Edition",
    years: "2022–present",
    engine: "3.5L supercharged V6",
    power: "400 PS (394 bhp)",
    torque: "420 Nm (310 lb-ft)",
    zeroToSixty: "4.3s",
    drivetrain: "RWD",
    summary:
      "The Emira is Lotus's last petrol sports car, and the supercharged V6 is crying out for a proper exhaust. A DKU non-resonated cat-back transforms it — a louder, harder-edged supercharged howl, freer flow and the signature DKU finish — hand-built in mandrel-bent stainless for both the V6 and the AMG-powered i4.",
  },
  generations: [
    { code: "Type 131 · V6", years: "2022–present", engine: "3.5L supercharged V6", power: "400 PS", note: "Toyota-sourced 2GR · manual & auto" },
    { code: "Type 131 · i4", years: "2023–present", engine: "2.0L turbo four (AMG M139)", power: "360–400 PS", note: "DCT only" },
  ],
  heroImage: `${SUP}/dku-lotus-emira-v6-dkublue-nonres-catback.webp`,
  gallery: [
    { src: `${SUP}/dku-lotus-emira-v6-dkublue-nonres-catback.webp`, alt: "Lotus Emira V6 in DKU Blue with a DKU non-resonated cat-back exhaust" },
    { src: `${SUP}/dku-lotus-emira-dkublue-angled.webp`, alt: "Lotus Emira in DKU Blue with a DKU exhaust system" },
    { src: `${SUP}/dku-lotus-emira-2.0-i4-dkublue-nonres-catback.webp`, alt: "Lotus Emira 2.0 i4 in DKU Blue with a DKU non-resonated cat-back exhaust" },
  ],
  seo: {
    title: "Lotus Emira Performance Exhaust Systems (V6 & i4)",
    description:
      "Custom Lotus Emira exhaust systems — non-resonated cat-backs, sports cats & valve-control for the supercharged V6 and AMG i4. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Lotus Emira exhaust",
      "Emira V6 exhaust",
      "Emira i4 exhaust",
      "Lotus Emira cat-back",
      "Lotus Emira decat",
      "Lotus Emira sports exhaust",
      "DKU Performance",
    ],
  },
};

const MCLAREN_720S: VehiclePage = {
  make: "McLaren",
  model: "720S",
  name: "McLaren 720S",
  spec: {
    variant: "720S Coupé",
    years: "2017–2022",
    engine: "4.0L twin-turbo V8",
    power: "720 PS (710 bhp)",
    torque: "770 Nm (568 lb-ft)",
    zeroToSixty: "2.9s",
    drivetrain: "RWD",
    summary:
      "The 720S is one of the great modern supercars, but its twin-turbo V8 is muffled from the factory. A DKU sports cat-back or titanium system unleashes the noise the M840T engine always deserved — harder, louder, with freer flow — hand-built in mandrel-bent stainless or lightweight titanium and finished to concours standard.",
  },
  generations: [
    { code: "720S / 765LT", years: "2017–2022", engine: "4.0L twin-turbo V8 (M840T)", power: "720–765 PS", note: "Coupé · Spider · 765LT" },
  ],
  heroImage: `${SUP}/dku-mclaren-720s-papayaspark-titanium-topview.webp`,
  gallery: [
    { src: `${SUP}/dku-mclaren-720s-papayaspark-titanium-topview.webp`, alt: "McLaren 720S in Papaya Spark with a DKU titanium exhaust" },
    { src: `${SUP}/dku-mclaren-720s-papayaorange-catback.webp`, alt: "McLaren 720S in papaya orange with a DKU cat-back exhaust" },
    { src: `${SUP}/dku-mclaren-720s-stormgrey-chrome-topview.webp`, alt: "McLaren 720S in Storm Grey with a DKU exhaust and chrome tips" },
  ],
  seo: {
    title: "McLaren 720S Performance Exhaust Systems",
    description:
      "Custom McLaren 720S exhaust systems — sports cats, cat-backs & titanium valve-control for the 720S & 765LT. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "McLaren 720S exhaust",
      "720S titanium exhaust",
      "McLaren 720S sports cat",
      "McLaren 720S cat-back",
      "765LT exhaust",
      "McLaren 720S valve exhaust",
      "DKU Performance",
    ],
  },
};

const MCLAREN_570S: VehiclePage = {
  make: "McLaren",
  model: "570S",
  name: "McLaren 570S",
  spec: {
    variant: "570S Coupé",
    years: "2015–2021",
    engine: "3.8L twin-turbo V8",
    power: "570 PS (562 bhp)",
    torque: "600 Nm (443 lb-ft)",
    zeroToSixty: "3.2s",
    drivetrain: "RWD",
    summary:
      "The Sports Series 570S is McLaren's most usable supercar, but the factory exhaust keeps its twin-turbo V8 restrained. A DKU sports cat-back, titanium or chrome-tipped system frees the sound and the flow for a far more aggressive character — hand-built in mandrel-bent stainless or titanium to suit the 540C, 570S, 570GT and 600LT.",
  },
  generations: [
    { code: "Sports Series", years: "2015–2021", engine: "3.8L twin-turbo V8 (M838TE)", power: "540–600 PS", note: "540C · 570S · 570GT · 600LT" },
  ],
  heroImage: `${SUP}/dku-mclaren-570s-venturaorange-sportscatback.webp`,
  gallery: [
    { src: `${SUP}/dku-mclaren-570s-venturaorange-sportscatback.webp`, alt: "McLaren 570S in Ventura Orange with a DKU sports cat-back exhaust" },
    { src: `${SUP}/dku-mclaren-570s-venturaorange-chrome-topview.webp`, alt: "McLaren 570S in Ventura Orange with a DKU exhaust and chrome tips" },
    { src: `${SUP}/dku-mclaren-570s-onyxblack-titanium-topview.webp`, alt: "McLaren 570S in Onyx Black with a DKU titanium exhaust" },
  ],
  seo: {
    title: "McLaren 570S Performance Exhaust Systems",
    description:
      "Custom McLaren 570S exhaust systems — sports cats, cat-backs & titanium for the 540C, 570S, 570GT & 600LT. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "McLaren 570S exhaust",
      "570S titanium exhaust",
      "McLaren 570S sports cat",
      "McLaren 570S cat-back",
      "600LT exhaust",
      "McLaren Sports Series exhaust",
      "DKU Performance",
    ],
  },
};

const ASTON_VANTAGE: VehiclePage = {
  make: "Aston Martin",
  model: "Vantage",
  name: "Aston Martin Vantage",
  spec: {
    variant: "V8 (2018–)",
    years: "2018–present",
    engine: "4.0L twin-turbo V8 (AMG)",
    power: "510 PS (503 bhp)",
    torque: "685 Nm (505 lb-ft)",
    zeroToSixty: "3.6s",
    drivetrain: "RWD",
    summary:
      "The current Vantage pairs an AMG-sourced twin-turbo V8 with Aston's most aggressive body yet — but the factory exhaust is deliberately restrained. A DKU valve-control cat-back lets it switch from GT-civil to full bark on demand, freeing the flow and the sound, hand-built in mandrel-bent stainless and finished to match the car.",
  },
  generations: [
    { code: "2018–present", years: "2018–present", engine: "4.0L twin-turbo V8 (AMG)", power: "510–665 PS", note: "Coupé · Roadster · F1 Edition" },
    { code: "VH (2005–2017)", years: "2005–2017", engine: "4.3 / 4.7 V8 · 5.9 / 6.0 V12", power: "385–603 PS", note: "V8 Vantage · V12 Vantage · S · GT" },
  ],
  heroImage: `${SUP}/dku-astonmartin-vantage-mattegrey-catback-hd.webp`,
  gallery: [
    { src: `${SUP}/dku-astonmartin-vantage-mattegrey-catback-hd.webp`, alt: "Aston Martin Vantage in matte grey with a DKU cat-back exhaust" },
    { src: `${SUP}/dku-astonmartin-vantage-lime-catback-hd.webp`, alt: "Aston Martin Vantage in lime green with a DKU cat-back exhaust" },
    { src: `${SUP}/dku-astonmartin-vantage-matteblack-catback-valvecontrol-hd.webp`, alt: "Aston Martin Vantage in matte black with a DKU valve-control cat-back exhaust" },
  ],
  seo: {
    title: "Aston Martin Vantage Performance Exhaust Systems",
    description:
      "Custom Aston Martin Vantage exhaust systems — valve-control cat-backs, sports cats & decats for the AMG V8 and earlier V8/V12. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Aston Martin Vantage exhaust",
      "Vantage V8 exhaust",
      "Vantage valve control exhaust",
      "Aston Vantage cat-back",
      "Aston Martin Vantage sports cat",
      "V12 Vantage exhaust",
      "DKU Performance",
    ],
  },
};

const FERRARI_812_SUPERFAST: VehiclePage = {
  make: "Ferrari",
  model: "812 Superfast",
  name: "Ferrari 812 Superfast",
  spec: {
    variant: "812 Superfast",
    years: "2017–2024",
    engine: "6.5L naturally-aspirated V12 (F140 GA)",
    power: "800 PS (789 bhp)",
    torque: "718 Nm (530 lb-ft)",
    zeroToSixty: "2.9s",
    drivetrain: "RWD",
    summary:
      "The 812 Superfast's 6.5-litre naturally-aspirated V12 is the most powerful series-production NA engine Ferrari has ever built — and from the factory, the exhaust doesn't do it justice. A DKU system unlocks the full V12 scream: a louder, harder, more visceral soundtrack with freer flow, hand-built in mandrel-bent stainless or titanium and finished to match a car that deserves nothing less.",
  },
  generations: [
    {
      code: "812 Competizione",
      years: "2021–2023",
      engine: "6.5L NA V12 (F140 HC)",
      power: "830 PS",
      note: "Track-focused · Competizione & Competizione A (targa)",
    },
    {
      code: "812 GTS",
      years: "2019–2024",
      engine: "6.5L NA V12 (F140 GA)",
      power: "800 PS",
      note: "Retractable hardtop · same powertrain as Superfast",
    },
    {
      code: "812 Superfast",
      years: "2017–2024",
      engine: "6.5L NA V12 (F140 GA)",
      power: "800 PS",
      note: "Successor to the F12 · RWD · 7-speed DCT",
    },
  ],
  heroImage: `${SUP}/dku-ferrari-812-superfast-crimson-catback-hd.webp`,
  gallery: [
    {
      src: `${SUP}/dku-ferrari-812-superfast-crimson-catback-hd.webp`,
      alt: "Ferrari 812 Superfast in crimson with a DKU cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-812-superfast-crimson-catback-valvecontrol-hd.webp`,
      alt: "Ferrari 812 Superfast in crimson with a DKU valve-control cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-812-superfast-matteblack-catback-hd.webp`,
      alt: "Ferrari 812 Superfast in matte black with a DKU cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-812-superfast-matteblack-catback-valvecontrol-hd.webp`,
      alt: "Ferrari 812 Superfast in matte black with a DKU valve-control cat-back exhaust",
    },
  ],
  seo: {
    title: "Ferrari 812 Superfast Performance Exhaust Systems",
    description:
      "Custom Ferrari 812 Superfast exhaust systems — cat-backs, valve-control, sports cats & decats for the 812 Superfast, GTS & Competizione. Hand-built stainless or titanium, supplied & fitted. Get a quote today.",
    keywords: [
      "Ferrari 812 exhaust",
      "Ferrari 812 Superfast exhaust",
      "812 Superfast cat-back",
      "Ferrari 812 valve control exhaust",
      "Ferrari 812 GTS exhaust",
      "812 Competizione exhaust",
      "Ferrari V12 exhaust",
      "Ferrari 812 sports cat",
      "DKU Performance",
    ],
  },
};

const FERRARI_ROMA: VehiclePage = {
  make: "Ferrari",
  model: "Roma",
  name: "Ferrari Roma",
  spec: {
    variant: "Roma (F169)",
    years: "2020–present",
    engine: "3.9L twin-turbo V8 (F154 CD)",
    power: "620 PS (612 bhp)",
    torque: "760 Nm (561 lb-ft)",
    zeroToSixty: "3.4s",
    drivetrain: "RWD",
    summary:
      "The Roma is Ferrari's elegant front-engine V8 GT — but its twin-turbo 3.9 is held back by a factory exhaust tuned for refinement over drama. A DKU system changes the character entirely: a harder, deeper V8 bark with freer flow, whether you go for a sports cat-back, OPF delete or our valve-control system. Every system is hand-built in mandrel-bent stainless and finished to match a car this beautiful.",
  },
  generations: [
    {
      code: "Roma Spider",
      years: "2023–present",
      engine: "3.9L twin-turbo V8 (F154 CD)",
      power: "620 PS",
      note: "Soft-top spider variant · same powertrain as coupé",
    },
    {
      code: "Roma (F169)",
      years: "2020–present",
      engine: "3.9L twin-turbo V8 (F154 CD)",
      power: "620 PS",
      note: "Front-engine GT · 8-speed DCT · OPF-equipped",
    },
  ],
  heroImage: `${SUP}/dku-ferrari-roma-nerodaytona-catback-hd.webp`,
  gallery: [
    {
      src: `${SUP}/dku-ferrari-roma-nerodaytona-catback-hd.webp`,
      alt: "Ferrari Roma in Nero Daytona with a DKU cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-roma-nerodaytona-catback-valvecontrol-hd.webp`,
      alt: "Ferrari Roma in Nero Daytona with a DKU valve-control cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-roma-purple-catback-hd.webp`,
      alt: "Ferrari Roma in purple with a DKU cat-back exhaust",
    },
    {
      src: `${SUP}/dku-ferrari-roma-purple-catback-valvecontrol-hd.webp`,
      alt: "Ferrari Roma in purple with a DKU valve-control cat-back exhaust",
    },
  ],
  seo: {
    title: "Ferrari Roma Performance Exhaust Systems",
    description:
      "Custom Ferrari Roma exhaust systems — cat-backs, valve-control, sports cats, OPF deletes & decats for the Roma coupé & Spider. Hand-built stainless, supplied & fitted. Get a quote today.",
    keywords: [
      "Ferrari Roma exhaust",
      "Ferrari Roma cat-back",
      "Ferrari Roma valve control exhaust",
      "Ferrari Roma sports cat",
      "Ferrari Roma OPF delete",
      "Ferrari Roma decat",
      "Ferrari Roma Spider exhaust",
      "Ferrari Roma performance exhaust",
      "DKU Performance",
    ],
  },
};

export const vehiclePages: VehiclePage[] = [
  BMW_M3,
  BMW_M2,
  BMW_M4,
  PORSCHE_911,
  PORSCHE_718_CAYMAN,
  PORSCHE_CAYMAN,
  PORSCHE_BOXSTER,
  PORSCHE_MACAN,
  LOTUS_EMIRA,
  MCLAREN_720S,
  MCLAREN_570S,
  ASTON_VANTAGE,
  FERRARI_812_SUPERFAST,
  FERRARI_ROMA,
];

export function getVehiclePage(
  make: string,
  model: string
): VehiclePage | undefined {
  // Compare via slug so multi-word models (e.g. "718 Cayman" → "718-cayman")
  // match their URL params.
  return vehiclePages.find(
    (v) => toSlug(v.make) === toSlug(make) && toSlug(v.model) === toSlug(model)
  );
}

// URL slug <-> value helpers (make/model can contain spaces, e.g. "Golf R").
export const toSlug = (s: string) =>
  s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
