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
      // ECU remapping
      { source: "/pages/ecu-remapping", destination: "/ecu-remapping", permanent: true },
      { source: "/pages/remapping", destination: "/ecu-remapping", permanent: true },
      { source: "/pages/ecu-remap", destination: "/ecu-remapping", permanent: true },
      // DPF / carbon cleaning
      { source: "/pages/dpf-cleaning", destination: "/dpf-cleaning", permanent: true },
      { source: "/pages/dpf", destination: "/dpf-cleaning", permanent: true },
      { source: "/pages/hydrocarbon-cleaning", destination: "/dpf-cleaning", permanent: true },
      { source: "/pages/carbon-cleaning", destination: "/dpf-cleaning", permanent: true },
    ];
  },
};

export default nextConfig;
