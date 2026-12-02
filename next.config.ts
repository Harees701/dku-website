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
      {
        source: "/:path*",
        has: [{ type: "host", value: "dkuperformance.com" }],
        destination: "https://www.dkuperformance.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
