import type { Metadata } from "next";
import { Figtree, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import { locations, site } from "@/lib/site";
import { branches } from "@/lib/branches";

// One clean LocalBusiness/AutoRepair entry per branch — consistent NAP + hours
// + service area + (where it's a branch's own listing) its real Google rating,
// so Google has unambiguous local trust signals for each shop.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": locations.map((l) => {
    const b = branches.find((x) => x.locationKey === l.key);
    const node: Record<string, unknown> = {
      "@type": "AutoRepair",
      "@id": `${site.url}/#${l.key}`,
      name: `${site.name} — ${b?.name ?? l.key}`,
      description: site.description,
      url: b ? `${site.url}/locations/${b.slug}` : site.url,
      email: site.email,
      telephone: l.phone,
      priceRange: "££",
      image: `${site.url}${site.ogImage}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: l.address.slice(0, -2).join(", "),
        addressLocality: b?.city ?? "",
        addressRegion: l.key === "walsall" ? "West Midlands" : "Cardiff",
        postalCode: l.address[l.address.length - 1],
        addressCountry: "GB",
      },
      areaServed: b
        ? [b.city, ...b.nearbyTowns, b.region.replace(/^the /, ""), "United Kingdom"]
        : ["United Kingdom"],
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapQuery)}`,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "17:00",
        },
      ],
      sameAs: Object.values(site.socials),
    };
    // Only attach a rating where it's genuinely this branch's own Google listing.
    if (b?.ratingIsBranchSpecific) {
      node.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: b.rating.toFixed(1),
        reviewCount: b.reviewCount,
      };
    }
    return node;
  }),
};

// area-normal (the live site's licensed font) isn't on Google Fonts; Figtree is
// the closest free geometric sans and is used for both body and headings.
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

// Script face for the signature flourish on the "about us" story.
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.metaTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "performance exhaust",
    "custom exhaust",
    "ECU remapping",
    "car tuning",
    "DPF cleaning",
    "Autowatch Ghost",
    "vehicle security",
    "Walsall",
    "Cardiff",
    "chip tuning",
  ],
  openGraph: {
    title: site.metaTitle,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.metaTitle,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "bB4eOUSz0psCUa1qTkitZbywoN50Y8tzu-Qworyicdg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${figtree.variable} ${dancingScript.variable}`}>
      <body
        className="min-h-screen bg-background antialiased"
        suppressHydrationWarning
      >
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <FloatingButtons />
        <CookieConsent />
      </body>
    </html>
  );
}
