import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // The old multi-page site's URLs now live as sections of the home page
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/education", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
