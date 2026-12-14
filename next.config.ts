import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Lets you paste Unsplash or Pexels image URLs into `image` in lib/products.ts
    // while you wait for your own photos. Local files in /public/images need nothing here.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "cdn.pixabay.com" },
      { protocol: "https", hostname: "pd.w.org" },
    ],
  },
};

export default nextConfig;
