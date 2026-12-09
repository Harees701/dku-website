import type { MetadataRoute } from "next";
import { primaryNav, posts, site } from "@/lib/site";
import { vehiclePages, toSlug } from "@/lib/vehiclePages";
import { branches } from "@/lib/branches";
import { draftCaseStudies } from "@/lib/caseStudyDrafts";

export default function sitemap(): MetadataRoute.Sitemap {
  const navHrefs = primaryNav.flatMap((n) => [
    n.href,
    ...(n.children?.map((c) => c.href) ?? []),
  ]);
  const routes = [
    ...new Set(
      [
        "",
        ...navHrefs,
        "/case-studies",
        "/privacy-policy",
        "/terms",
        "/delivery-returns",
      ].filter((p): p is string => typeof p === "string")
    ),
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  // Per-vehicle exhaust pages — the high-intent "money" pages.
  const vehicles = vehiclePages.map((v) => ({
    url: `${site.url}/shop/${toSlug(v.make)}/${toSlug(v.model)}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Location landing pages — our core local-SEO pages (one per workshop).
  const locationPages = branches.map((b) => ({
    url: `${site.url}/locations/${b.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const articles = posts.map((p) => ({
    url: `${site.url}/news/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  // Per-build case-study pages.
  const caseStudyPages = draftCaseStudies.map((c) => ({
    url: `${site.url}/case-studies/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...locationPages, ...vehicles, ...articles, ...caseStudyPages];
}
