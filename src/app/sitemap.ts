import type { MetadataRoute } from "next";
import { categories, collections } from "@/components/catalogue/catalogue-data";
import { products } from "@/data/products";
import { absoluteSiteUrl, siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = [
    "/",
    "/about",
    "/craftsmanship",
    "/contact",
    "/design-your-jewellery",
    "/faqs",
    "/journal",
    "/privacy",
    "/terms",
    ...Object.keys(categories).map((slug) => `/jewellery/${slug}`),
    ...Object.keys(collections).map((slug) => `/collections/${slug}`),
    ...products.map((product) => `/product/${product.id}`),
  ];

  return paths.flatMap((path) => {
    const url = absoluteSiteUrl(path);
    return url ? [{ url }] : [];
  });
}
