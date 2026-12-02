// Rich content for each service detail page.

export type ServiceDetail = {
  slug: string;
  eyebrow: string;
  title: string;
  lede: string;
  intro: string;
  accent: string;
  image: string;
  video: string;
  stats: { value: string; label: string }[];
  features: { title: string; text: string }[];
  process: { step: string; title: string; text: string }[];
  packages?: { name: string; price: string; desc: string; items: string[]; featured?: boolean }[];
  faq: { q: string; a: string }[];
  cta: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "exhaust-systems": {
    slug: "exhaust-systems",
    eyebrow: "Performance Exhausts",
    title: "Bespoke Exhaust Systems",
    lede: "Hand-built in T304 stainless or titanium — designed around your car for the perfect note, flow and fit.",
    intro:
      "Every DKU exhaust is fabricated in-house from scratch. We mandrel-bend each pipe, TIG-weld every joint and build the system around your exact car — no off-the-shelf kits, no compromises. Whether you want a subtle refined tone or a full-on race bark, we tune the sound and the flow to exactly what you're after.",
    accent: "from-orange-600/40 via-red-700/20 to-transparent",
    image: "/images/cars/bmw-m140i-exhaust-upgrade-uk.webp",
    video: "/video/exhaust.mp4",
    stats: [
      { value: "T304", label: "Stainless Steel" },
      { value: "TIG", label: "Welded Throughout" },
      { value: "100%", label: "Custom Built" },
    ],
    features: [
      { title: "Cat-Back Systems", text: "Free-flowing cat-back systems that wake up the sound and shed weight without touching emissions hardware." },
      { title: "Turbo-Back & Downpipes", text: "Sports-cat or decat downpipes and full turbo-back systems to unlock serious flow on turbo cars." },
      { title: "Valved Exhausts", text: "Loud on demand, quiet for the neighbours — remote or vacuum valves for the best of both worlds." },
      { title: "Custom Tips & Finishes", text: "Polished, black ceramic or burnt titanium tips in any size and style to finish the look." },
      { title: "De-Res & Sound Design", text: "We tune resonators and silencers to dial in exactly the tone and volume you want." },
      { title: "Titanium Builds", text: "Ultra-light titanium systems with that unmistakable blue-tipped finish for the ultimate build." },
    ],
    process: [
      { step: "01", title: "Consultation", text: "We discuss your car, your goals and the sound you're chasing." },
      { step: "02", title: "Fabrication", text: "Your system is mandrel-bent and TIG-welded to measure in our workshop." },
      { step: "03", title: "Fit & Tune", text: "We fit, align and sound-check the system on the car." },
      { step: "04", title: "Sign-Off", text: "Final inspection and a walk-around so you're 100% happy." },
    ],
    faq: [
      { q: "Will it fail my MOT?", a: "We build systems to suit your needs — road-legal resonated setups for daily cars, or louder motorsport builds where appropriate. We'll always advise on what's road-legal." },
      { q: "How long does it take?", a: "A bespoke cat-back is typically a day in the workshop. More complex turbo-back and valved builds can take longer — we'll confirm when you book." },
      { q: "Do you offer mail order?", a: "Yes — we ship nationwide. For fully bespoke systems we'd usually need the car, but many popular fitments can be posted." },
    ],
    cta: "Design your exhaust",
  },

  "ecu-remapping": {
    slug: "ecu-remapping",
    eyebrow: "ECU Remapping",
    title: "Custom ECU Remapping",
    lede: "Dyno-proven Stage 1–3 maps for more power, sharper throttle and better economy — dialled in for your exact car.",
    intro:
      "We don't just flash a generic file and send you on your way. Every map is custom-developed and verified on our rolling road, so you get safe, reliable gains tailored to your engine, fuel and modifications. From a daily-economy tune to a full Stage 3 build, the power is real and it's backed by data.",
    accent: "from-sky-500/40 via-blue-700/20 to-transparent",
    image: "/images/cars/best-audi-rs3-8y-stage-1-ecu-remap-uk.webp",
    video: "/video/ecu.mp4",
    stats: [
      { value: "+30%", label: "Typical Power Gain" },
      { value: "Dyno", label: "Verified" },
      { value: "Safe", label: "Reliable Maps" },
    ],
    features: [
      { title: "Stage 1", text: "Software-only gains on a standard car — more power and torque with no hardware changes." },
      { title: "Stage 2", text: "Maps to suit a decat/sports-cat downpipe and induction for bigger, usable gains." },
      { title: "Stage 3", text: "Hybrid turbo and hardware builds mapped for maximum performance." },
      { title: "Economy Maps", text: "Optimised for MPG — ideal for diesels and high-mileage drivers." },
      { title: "DPF / EGR Solutions", text: "Diagnostics and software solutions where legally permitted for off-road vehicles." },
      { title: "Pops & Bangs", text: "Overrun and crackle maps to add character (motorsport / off-road use)." },
    ],
    process: [
      { step: "01", title: "Health Check", text: "We read fault codes and check the car is healthy before any work." },
      { step: "02", title: "Read & Develop", text: "We read the original file and develop a custom map for your setup." },
      { step: "03", title: "Dyno & Road", text: "Gains are verified on the rolling road and road-tested." },
      { step: "04", title: "Backup & Deliver", text: "Your original file is saved and the new map is written in." },
    ],
    faq: [
      { q: "Is remapping safe for my engine?", a: "Yes — our maps stay within safe limits for your engine and components. We always health-check the car first and won't map a car that isn't fit for it." },
      { q: "Will it affect my warranty?", a: "A remap can affect manufacturer warranty. We'll talk you through the implications so you can make an informed choice." },
      { q: "Can you revert it?", a: "Absolutely. We back up your original file and can return the car to stock at any time." },
    ],
    cta: "Book a remap",
  },

  "dpf-cleaning": {
    slug: "dpf-cleaning",
    eyebrow: "DPF & Hydrocarbon",
    title: "DPF & Hydrocarbon Cleaning",
    lede: "Machine DPF cleaning and hydrocarbon decarbonising to clear blockages, cut emissions and restore lost performance.",
    intro:
      "A blocked DPF or carbon-choked engine kills performance, economy and can trigger limp mode. Before you spend four figures on a replacement, our machine cleaning process flushes the filter back to health, while hydrocarbon decarbonising cleans out the build-up inside the engine itself — restoring flow, power and MPG.",
    accent: "from-emerald-500/40 via-green-700/20 to-transparent",
    image: "/images/cars/audi-rs4-b9-29-tfsi-ecu-remap-uk.webp",
    video: "/video/dpf.mp4",
    stats: [
      { value: "No", label: "Costly Replacement" },
      { value: "↓", label: "Lower Emissions" },
      { value: "↑", label: "Restored MPG" },
    ],
    features: [
      { title: "Machine DPF Clean", text: "A professional flush-and-dry cycle that removes soot and ash the car's own regen can't." },
      { title: "Hydrocarbon Decarbon", text: "A controlled hydrogen process that cleans carbon from valves, injectors and chambers." },
      { title: "Diesel Specialists", text: "We work on diesels day in, day out — DPFs, EGRs and the common failure points." },
      { title: "Pre-MOT Service", text: "Clean up emissions before your MOT and avoid a nasty failure." },
      { title: "Smoke Reduction", text: "Cut diesel smoke and that tell-tale blue haze on start-up." },
      { title: "Diagnostics Included", text: "We scan for the root cause so the problem doesn't just come straight back." },
    ],
    process: [
      { step: "01", title: "Diagnose", text: "We read codes and assess the DPF/engine condition." },
      { step: "02", title: "Clean", text: "Machine DPF flush and/or hydrocarbon decarbon as needed." },
      { step: "03", title: "Regenerate", text: "Forced regen and checks to confirm the filter is flowing." },
      { step: "04", title: "Report", text: "We advise on what caused it and how to keep it clear." },
    ],
    faq: [
      { q: "Is DPF cleaning better than replacing?", a: "In most cases, yes — a machine clean costs a fraction of a new DPF and restores it to near-new flow, provided the filter isn't physically damaged." },
      { q: "Note: DPF work is diesel-only", a: "DPF cleaning and related services apply to diesel vehicles only. For petrol and EV performance work, see our other services." },
      { q: "How long does it take?", a: "Most cleans are completed the same day. We'll confirm timing when we assess the vehicle." },
    ],
    cta: "Book a DPF clean",
  },

  "vehicle-security": {
    slug: "vehicle-security",
    eyebrow: "Vehicle Security",
    title: "Autowatch Ghost II & GPS Tracking",
    lede: "Thatcham-recognised CAN-bus immobilisers and SmartTrack GPS tracking — protection against theft and key cloning.",
    intro:
      "Keyless theft and key cloning are at record highs. The Autowatch Ghost II is a CAN-bus immobiliser with no key fobs or LEDs to find or hack — the car won't start until your secret PIN sequence is entered. Pair it with SmartTrack GPS tracking and your car is protected around the clock, with insurer-recognised, professionally hidden installs.",
    accent: "from-violet-500/40 via-purple-700/20 to-transparent",
    image: "/images/cars/bmw-m3-g80-ghost-immobiliser-uk.webp",
    video: "/video/security.mp4",
    stats: [
      { value: "Ghost II", label: "CAN-Bus Immobiliser" },
      { value: "24/7", label: "GPS Tracking" },
      { value: "TASSA", label: "Verified Installers" },
    ],
    features: [
      { title: "Autowatch Ghost II", text: "The car won't start until your unique PIN sequence is entered — no fobs, no cut-wire bypass." },
      { title: "SmartTrack GPS", text: "Thatcham-approved tracking with 24/7 monitoring and smartphone alerts." },
      { title: "Key-Clone Proof", text: "Even with a cloned key or relay attack, the car stays immobilised." },
      { title: "Insurance Approved", text: "Recognised by insurers and often reduces premiums on high-value cars." },
      { title: "Hidden Installs", text: "No visible components for a thief to find, disable or rip out." },
      { title: "Service Mode", text: "A valet/service mode lets garages move the car without your PIN." },
    ],
    process: [
      { step: "01", title: "Consultation", text: "We assess your car and recommend the right protection level." },
      { step: "02", title: "Professional Install", text: "Hidden, hard-wired installation by trained installers." },
      { step: "03", title: "Setup", text: "We program your PIN sequence and register the tracker." },
      { step: "04", title: "Handover", text: "Full walkthrough so you know exactly how it works." },
    ],
    faq: [
      { q: "Does it drain my battery?", a: "No — the Ghost II draws negligible power and is designed to sit on the car's CAN-bus without affecting the battery." },
      { q: "What if I forget my PIN?", a: "There's an emergency override process, and a service mode for garages. We set everything up and walk you through it." },
      { q: "Will my insurer recognise it?", a: "Yes — Ghost II and SmartTrack are widely recognised. We can provide install certificates for your insurer." },
    ],
    cta: "Protect your car",
  },

  dashcams: {
    slug: "dashcams",
    eyebrow: "Dash Cams",
    title: "Professional Dash Cam Installation",
    lede: "Hard-wired front, rear and parking-mode dash cams — tidy installs, no dangling wires, full protection on and off the road.",
    intro:
      "A dash cam is the cheapest insurance you'll ever buy — crystal-clear evidence if someone hits you, and parking mode that keeps watching while you're away. We supply and professionally hard-wire leading dash cam systems so there are no messy cables and no drain on your battery.",
    accent: "from-amber-500/40 via-orange-700/20 to-transparent",
    image: "/images/cars/smarttrack-gps-for-vw-golf-r-mk85-uk.webp",
    video: "/video/dashcam.mp4",
    stats: [
      { value: "4K", label: "Front + Rear" },
      { value: "Parking", label: "Mode Protection" },
      { value: "Hidden", label: "Hard-Wired" },
    ],
    features: [
      { title: "Front & Rear 4K", text: "Dual-channel systems capturing sharp footage front and back, day and night." },
      { title: "Parking Mode", text: "Motion and impact detection records incidents even when you're parked up." },
      { title: "Hard-Wired Installs", text: "Powered cleanly from the fuse box — no cigarette-lighter cables on show." },
      { title: "Battery-Safe", text: "Voltage cut-off protects your car battery during parking mode." },
      { title: "Discreet Fitment", text: "Cameras tucked behind the mirror and wiring hidden in the trim." },
      { title: "App Connected", text: "View and download footage straight to your phone over WiFi." },
    ],
    process: [
      { step: "01", title: "Choose", text: "We recommend the right camera for your car and budget." },
      { step: "02", title: "Install", text: "Clean hard-wired fitment with hidden cable runs." },
      { step: "03", title: "Configure", text: "Parking mode, loop recording and app set up for you." },
      { step: "04", title: "Demo", text: "We show you how to pull footage when you need it." },
    ],
    faq: [
      { q: "Will it drain my battery in parking mode?", a: "No — we fit a voltage cut-off that shuts the camera down before your battery gets low." },
      { q: "Can you hide the wiring completely?", a: "Yes — we route cables behind the headlining and trim so nothing is visible." },
      { q: "Can you supply the camera?", a: "We supply and fit leading dash cam brands, or we can install a unit you already own." },
    ],
    cta: "Book an install",
  },
};
