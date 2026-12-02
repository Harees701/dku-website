// Shared image resolver so the shop + projects gallery show the right car.
// For cars we have real DKU build photos of (BMW M2/M3/M4, Porsche range),
// matched by chassis code in the variant, we return the real photo; otherwise
// we fall back to a per-make photo, then a product-type image.

const BMW = "/images/products/bmw";
const POR = "/images/products/porsche";
const SUP = "/images/products/supercars";

// Real DKU photos per make → model, chosen by chassis code found in the variant.
// `default` is used when no chassis matches (e.g. the projects gallery, which
// groups by model and has no variant). Chassis are checked in array order.
type ModelPhotos = { chassis: [string, string][]; default: string };

const BUILD_PHOTOS: Record<string, Record<string, ModelPhotos>> = {
  BMW: {
    M2: {
      chassis: [
        ["G87", `${BMW}/bmw-m2-g87-zandvoortblue-z-pipe.webp`],
        ["F87", `${BMW}/bmw-m2-cs-f87-misanoblue-z-pipe.webp`],
      ],
      default: `${BMW}/bmw-m2-cs-f87-misanoblue-z-pipe.webp`,
    },
    M3: {
      chassis: [
        ["G80", `${BMW}/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp`],
        ["G81", `${BMW}/bmw-m3-competition-touring-g81-isleofmangreen-z-pipe.webp`],
        ["F80", `${BMW}/bmw-m3-competition-f80-yasmarinablue-z-pipe.webp`],
      ],
      default: `${BMW}/bmw-m3-competition-g80-skyscrapergrey-z-pipe.webp`,
    },
    M4: {
      chassis: [
        ["G83", `${BMW}/bmw-m4-competition-convertible-g83-blue-z-pipe.webp`],
        ["G82", `${BMW}/bmw-m4-competition-g82-isleofmangreen-z-pipe.webp`],
        ["F82", `${BMW}/bmw-m4-competition-f82-blacksapphire-z-pipe.webp`],
      ],
      default: `${BMW}/bmw-m4-competition-f82-blacksapphire-z-pipe.webp`,
    },
    // 3 & 4 Series are one catalogue model each with the trim in the variant,
    // so match on the trim token (M340i / 320i / 420d) rather than a chassis.
    "3 Series": {
      chassis: [
        ["M340I", `${BMW}/bmw-3series-m340i-blue.webp`],
        ["320I", `${BMW}/bmw-3series-320i-white.webp`],
      ],
      default: `${BMW}/bmw-3series-m340i-blue.webp`,
    },
    "4 Series": {
      chassis: [["420D", `${BMW}/bmw-4series-420d-blue.webp`]],
      default: `${BMW}/bmw-4series-420d-blue.webp`,
    },
  },
  Porsche: {
    "911": {
      chassis: [
        ["992", `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`],
        ["991", `${POR}/dku-porsche-911-991-carreras-sapphireblue-xpipe-angled.webp`],
        ["996", `${POR}/dku-porsche-911-996-carrera4s-arcticsilver-xpipe-angled.webp`],
      ],
      default: `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`,
    },
    "718 Cayman": {
      chassis: [["982", `${POR}/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp`]],
      default: `${POR}/dku-porsche-718-cayman-gt4rs-matteblack-angled.webp`,
    },
    "718 Boxster": {
      chassis: [["982", `${POR}/dku-porsche-718-boxster-crayon-sportscatback.webp`]],
      default: `${POR}/dku-porsche-718-boxster-crayon-sportscatback.webp`,
    },
    Cayman: {
      chassis: [
        ["981", `${POR}/dku-porsche-cayman-gt4-981-guardsred-catback.webp`],
        ["987", `${POR}/dku-porsche-cayman-s-987-basaltblack-sportscatback.webp`],
      ],
      default: `${POR}/dku-porsche-cayman-gt4-981-guardsred-catback.webp`,
    },
    Boxster: {
      chassis: [["986", `${POR}/dku-porsche-boxster-986-guardsred-sportscatback.webp`]],
      default: `${POR}/dku-porsche-boxster-986-guardsred-sportscatback.webp`,
    },
    Macan: {
      chassis: [["95B", `${POR}/dku-porsche-macan-gts-black-b.webp`]],
      default: `${POR}/dku-porsche-macan-gts-black-b.webp`,
    },
    Cayenne: {
      chassis: [],
      default: `${POR}/dku-porsche-cayenne-ehybrid-lime-catback-hd.webp`,
    },
  },
  "Aston Martin": {
    DBX: { chassis: [], default: `${SUP}/dku-astonmartin-dbx-britishracinggreen-catback-hd.webp` },
    Vantage: { chassis: [], default: `${SUP}/dku-astonmartin-vantage-mattegrey-catback-hd.webp` },
  },
  Bentley: {
    Bentayga: { chassis: [], default: `${SUP}/dku-bentley-bentayga-v8-rosebronze-catback-hd.webp` },
    "Continental GT": { chassis: [], default: `${SUP}/dku-bentley-continentalgt-supersports-orange-catback-hd.webp` },
    "Flying Spur": { chassis: [], default: `${SUP}/dku-bentley-flyingspur-w12-champagne-catback-hd.webp` },
  },
  Ferrari: {
    "458": { chassis: [], default: `${SUP}/dku-ferrari-458-italia-rossocorsa-sportscatback.webp` },
    "488": { chassis: [], default: `${SUP}/dku-ferrari-488-gtb-rossocorsa-sportscatback.webp` },
    "812 Superfast": { chassis: [], default: `${SUP}/dku-ferrari-812-superfast-crimson-catback-hd.webp` },
    California: { chassis: [], default: `${SUP}/dku-ferrari-californiat-rossocorsa-catback-hd.webp` },
    "F12 Berlinetta": { chassis: [], default: `${SUP}/dku-ferrari-f12-berlinetta-rossocorsa-catback-hd.webp` },
    Purosangue: { chassis: [], default: `${SUP}/dku-ferrari-purosangue-white-ourcar-catback.webp` },
    Roma: { chassis: [], default: `${SUP}/dku-ferrari-roma-nerodaytona-catback-hd.webp` },
  },
  Lotus: {
    Emira: { chassis: [], default: `${SUP}/dku-lotus-emira-v6-dkublue-nonres-catback.webp` },
  },
  McLaren: {
    "570S": { chassis: [], default: `${SUP}/dku-mclaren-570s-venturaorange-chrome-topview.webp` },
    "720S": { chassis: [], default: `${SUP}/dku-mclaren-720s-papayaspark-titanium-topview.webp` },
  },
  "Rolls-Royce": {
    Cullinan: { chassis: [], default: `${SUP}/dku-rollsroyce-cullinan-green-catback-hd.webp` },
    Wraith: { chassis: [], default: `${SUP}/dku-rollsroyce-wraith-sapphire-catback-hd.webp` },
  },
};

const MAKE_IMAGE: Record<string, string> = {
  BMW: "/images/cars/bmw-m140i-exhaust-upgrade-uk.webp",
  Audi: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
  Volkswagen:
    "/images/cars/best-vw-golf-gti-mk8-custom-stainless-steel-exhaust-uk.webp",
  Lotus: `${SUP}/dku-lotus-emira-v6-dkublue-nonres-catback.webp`,
  Porsche: `${POR}/dku-porsche-911-992-gt3-sharkblue-raceexhaust-angled.webp`,
  Mercedes: "/images/cars/smarttrack-s5-gps-for-amg-a45-uk.webp",
  MINI: "/images/cars/mini-cooper-s-b46-stage-1-ecu-remap-uk.webp",
  "Aston Martin": `${SUP}/dku-astonmartin-vantage-mattegrey-catback-hd.webp`,
  Bentley: `${SUP}/dku-bentley-continentalgt-supersports-orange-catback-hd.webp`,
  Ferrari: `${SUP}/dku-ferrari-812-superfast-crimson-catback-hd.webp`,
  McLaren: `${SUP}/dku-mclaren-720s-papayaspark-titanium-topview.webp`,
  "Rolls-Royce": `${SUP}/dku-rollsroyce-cullinan-green-catback-hd.webp`,
};

function categoryImage(product: string): string {
  const p = (product || "").toLowerCase();
  if (
    p.includes("decat") ||
    p.includes("downpipe") ||
    p.includes("sports cat") ||
    p.includes("front pipe")
  )
    return "/images/ui/services-img-2.jpg";
  if (p.includes("z pipe") || p.includes("z-pipe"))
    return "/images/ui/services-img-3.jpg";
  return "/images/ui/services-img-1.jpg";
}

// The "exhaust system on a white background" image a shop card cross-fades to on
// hover. Real studio shots where we have them (BMW G-series M cars share the S58
// X-pipe + valved cat-back), else the generic placeholder render.
const EXHAUST_WHITE_PLACEHOLDER = "/images/products/exhaust-placeholder-white.webp";
export function exhaustWhiteImage(
  make: string,
  model?: string,
  variant?: string
): string {
  if (make === "BMW" && model && ["M2", "M3", "M4"].includes(model.toUpperCase())) {
    if (/G8[0-7]/.test((variant || "").toUpperCase()))
      return "/images/products/exhaust-bmw-g-series-m-white.webp";
  }
  return EXHAUST_WHITE_PLACEHOLDER;
}

// Prefer a real DKU photo of that exact car (by make → model → chassis), then a
// per-make photo, then a product-type image.
export function vehicleImage(
  make: string,
  product?: string,
  model?: string,
  variant?: string
): string {
  const makeMap = BUILD_PHOTOS[make];
  if (makeMap && model) {
    const key = Object.keys(makeMap).find(
      (k) => k.toLowerCase() === model.toLowerCase()
    );
    if (key) {
      const m = makeMap[key];
      const v = (variant || "").toUpperCase();
      for (const [code, src] of m.chassis) {
        if (v.includes(code.toUpperCase())) return src;
      }
      return m.default;
    }
  }
  return MAKE_IMAGE[make] || categoryImage(product || "");
}
