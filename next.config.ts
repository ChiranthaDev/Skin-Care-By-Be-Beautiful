import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  images: { formats: ["image/avif", "image/webp"] },
  // Old WordPress addresses keep working after the switch.
  async redirects() {
    return [
      { source: "/product-category/cream", destination: "/shop?category=creams", permanent: true },
      { source: "/product-category/serum", destination: "/shop?category=serums", permanent: true },
      { source: "/product-category/all-product", destination: "/shop", permanent: true },
      { source: "/product-category/:category", destination: "/shop?category=:category", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/cart", destination: "/checkout", permanent: false },
    ];
  },
};

export default config;
