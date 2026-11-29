import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The moment of this build, shown in the footer as "Last Updated"
  env: { LAST_UPDATED: new Date().toISOString() },
  experimental: {
    agentFeedback: true,
  },
  images: { qualities: [75, 90] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
