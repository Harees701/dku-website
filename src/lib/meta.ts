import type { Metadata } from "next";
import { site } from "./site";

// Builds consistent, SEO-complete metadata for a page:
// canonical URL + Open Graph + Twitter card, on top of title/description.
export function pageMeta({
  title,
  description,
  keywords,
  path,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  keywords?: string[];
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${site.url}${path}`;
  const img = image || site.ogImage;
  const ogTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [img],
    },
  };
}
