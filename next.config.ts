import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      ...["s1.anilist.co", "s2.anilist.co", "s3.anilist.co", "s4.anilist.co"].map(
        (hostname) => ({
          protocol: "https" as const,
          hostname,
          pathname: "/file/anilistcdn/**",
        }),
      ),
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
};

export default nextConfig;
