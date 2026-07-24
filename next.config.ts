import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uncomment the line below to enable static export for Capacitor packaging:
  // output: "export",

  images: {
    // Required when output: "export" is active — Capacitor builds are fully static
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "covers.openlibrary.org" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
