import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shop", "/ritual", "/about", "/contact", "/terms", "/privacy", ...products.map((p) => `/product/${p.slug}`)].map((u) => ({ url: site.url + u }));
}
