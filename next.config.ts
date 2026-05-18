import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /** Avoid /_next/image fetch+optimize for remotes — common failure on Windows / strict networks. */
    unoptimized: true,
    qualities: [75, 80, 85, 90, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
