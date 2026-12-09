import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "dkuperformance.co.uk" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Canonical host: permanently redirect the bare apex to www so Google only
  // indexes one version of every page.
  async redirects() {
    return [
      // Canonical host is www.dkuperformance.co.uk. Send both .com hosts and the
      // bare .co.uk apex there so Google only indexes one version of every page.
      {
        source: "/:path*",
        has: [{ type: "host", value: "dkuperformance.com" }],
        destination: "https://www.dkuperformance.co.uk/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dkuperformance.com" }],
        destination: "https://www.dkuperformance.co.uk/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "dkuperformance.co.uk" }],
        destination: "https://www.dkuperformance.co.uk/:path*",
        permanent: true,
      },
      // Legacy .co.uk (Shopify) URL map → keep old links & SEO equity alive so
      // nothing 404s after the switch. All permanent (301).
      { source: "/pages/exhaust-systems", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/exhausts", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/exhausts/:path*", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/get-a-quote", destination: "/contact", permanent: true },
      { source: "/pages/get-a-quote", destination: "/contact", permanent: true },
      // Consolidate the duplicate Cardiff page into the canonical, schema-rich
      // location URL so Cardiff local-SEO authority isn't split across two pages.
      { source: "/cardiff", destination: "/locations/cardiff", permanent: true },
      // Blog posts moved from Shopify /blogs/news/* to /news/*
      { source: "/blogs/news/:slug", destination: "/news/:slug", permanent: true },
      { source: "/blogs/:blog/:slug", destination: "/news/:slug", permanent: true },
      // Removed services (ECU remapping, DPF/carbon cleaning, vehicle security /
      // Ghost / SmarTrack) → homepage, so old links, bookmarks and any ad landings
      // don't 404.
      { source: "/ecu-remapping", destination: "/", permanent: true },
      { source: "/pages/ecu-remapping", destination: "/", permanent: true },
      { source: "/pages/remapping", destination: "/", permanent: true },
      { source: "/pages/ecu-remap", destination: "/", permanent: true },
      { source: "/dpf-cleaning", destination: "/", permanent: true },
      { source: "/pages/dpf-cleaning", destination: "/", permanent: true },
      { source: "/pages/dpf", destination: "/", permanent: true },
      { source: "/pages/hydrocarbon-cleaning", destination: "/", permanent: true },
      { source: "/pages/carbon-cleaning", destination: "/", permanent: true },
      { source: "/vehicle-security", destination: "/", permanent: true },
      { source: "/ghost-immobiliser", destination: "/", permanent: true },
      { source: "/smart-track", destination: "/", permanent: true },
      { source: "/pages/vehicle-security", destination: "/", permanent: true },
      { source: "/pages/ghost-immobiliser", destination: "/", permanent: true },
      { source: "/pages/smartrack", destination: "/", permanent: true },
      // Dead legacy URLs (old FAQ page + old WooCommerce category paths) → closest
      // live page, so they 301 instead of 404ing.
      { source: "/faqs", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/faqs/:path*", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/product-category/exhaust-systems", destination: "/performance-exhausts-systems", permanent: true },
      { source: "/product-category/:path*", destination: "/shop", permanent: true },
    ];
  },
  // Baseline security headers (the site has a login + cart). A full
  // Content-Security-Policy is intentionally deferred — it needs per-source
  // allow-listing for gtag/GTM, YouTube/Instagram/TikTok embeds and the Shopify
  // CDN, which must be tested carefully so it doesn't break tracking or embeds.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
    ];
  },
};

export default nextConfig;
