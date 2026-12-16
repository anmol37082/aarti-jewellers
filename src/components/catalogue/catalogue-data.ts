import type { Product } from "@/data/products";

export type CollectionSlug =
  | "all"
  | "gold"
  | "diamond"
  | "silver"
  | "bridal"
  | "men"
  | "daily"
  | "new-arrivals"
  | "best-sellers"
  | "festive";

export type CatalogueListing = {
  kind: "collection" | "category";
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  introLabel: string;
  seoTitle: string;
  seoDescription: string;
};

export const collections: Record<CollectionSlug, CatalogueListing> = {
  all: { kind: "collection", slug: "all", title: "All Jewellery", description: "Discover the jewellery designs currently represented in the AARTI catalogue.", image: "/images/hero.webp", imageAlt: "AARTI jewellery collection", introLabel: "THE AARTI COLLECTIONS", seoTitle: "All Jewellery", seoDescription: "Explore the jewellery designs currently represented in the AARTI Jewellers catalogue." },
  gold: { kind: "collection", slug: "gold", title: "Gold Jewellery", description: "Explore gold designs included in the current AARTI catalogue.", image: "/images/allpageshero.webp", imageAlt: "Gold jewellery collection", introLabel: "GOLD COLLECTION", seoTitle: "Gold Jewellery", seoDescription: "Browse gold jewellery designs currently listed in the AARTI Jewellers catalogue." },
  diamond: { kind: "collection", slug: "diamond", title: "Diamond Jewellery", description: "Explore diamond designs included in the current AARTI catalogue.", image: "/images/hero.webp", imageAlt: "Diamond jewellery collection", introLabel: "DIAMOND COLLECTION", seoTitle: "Diamond Jewellery", seoDescription: "Browse diamond jewellery designs currently listed in the AARTI Jewellers catalogue." },
  silver: { kind: "collection", slug: "silver", title: "Silver Jewellery", description: "Explore silver designs included in the current AARTI catalogue.", image: "/images/allpageshero.webp", imageAlt: "Silver jewellery collection", introLabel: "SILVER COLLECTION", seoTitle: "Silver Jewellery", seoDescription: "Browse silver jewellery designs currently listed in the AARTI Jewellers catalogue." },
  bridal: { kind: "collection", slug: "bridal", title: "For All Your Wedding Moments", description: "Explore gold jewellery that you would love to wear on your wedding day and at the celebrations around it.", image: "/images/hero.webp", imageAlt: "Bridal jewellery collection", introLabel: "BRIDAL COLLECTION", seoTitle: "Bridal Collection", seoDescription: "Explore gold jewellery that you would love to wear on your wedding day and at the celebrations around it." },
  men: { kind: "collection", slug: "men", title: "Men's Jewellery", description: "Explore jewellery categorized for men in the current catalogue.", image: "/images/allpageshero.webp", imageAlt: "Jewellery collection banner", introLabel: "MEN'S COLLECTION", seoTitle: "Men's Jewellery", seoDescription: "Browse products categorized for men in the AARTI Jewellers catalogue." },
  daily: { kind: "collection", slug: "daily", title: "Daily Wear Jewellery", description: "Explore designs marked for everyday wear in the current catalogue.", image: "/images/hero.webp", imageAlt: "Jewellery collection banner", introLabel: "EVERYDAY DESIGNS", seoTitle: "Daily Wear Jewellery", seoDescription: "Browse jewellery marked for everyday wear in the AARTI Jewellers catalogue." },
  "new-arrivals": { kind: "collection", slug: "new-arrivals", title: "New Arrivals", description: "Products appear here only when they are explicitly marked as new arrivals.", image: "/images/allpageshero.webp", imageAlt: "AARTI jewellery collection", introLabel: "NEW ARRIVALS", seoTitle: "New Arrivals", seoDescription: "See jewellery explicitly marked as new arrivals in the AARTI Jewellers catalogue." },
  "best-sellers": { kind: "collection", slug: "best-sellers", title: "Best Sellers", description: "Products appear here only when they are explicitly marked as best sellers.", image: "/images/hero.webp", imageAlt: "Gold jewellery collection", introLabel: "BEST SELLERS", seoTitle: "Best Sellers", seoDescription: "Browse jewellery explicitly marked as best sellers in the AARTI Jewellers catalogue." },
  festive: { kind: "collection", slug: "festive", title: "Festive Collection", description: "Explore products marked for festive occasions in the current catalogue.", image: "/images/allpageshero.webp", imageAlt: "Jewellery collection banner", introLabel: "FESTIVE COLLECTION", seoTitle: "Festive Jewellery", seoDescription: "Browse jewellery marked for festive occasions in the AARTI Jewellers catalogue." },
};

export type CategorySlug = "rings" | "earrings" | "necklaces" | "bangles" | "bracelets" | "pendants" | "mangalsutra";

export const categories: Record<CategorySlug, CatalogueListing> = {
  rings: { kind: "category", slug: "rings", title: "Rings", description: "Explore ring designs represented in the AARTI catalogue.", image: "/images/hero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Rings", seoDescription: "Browse ring designs currently represented in the AARTI Jewellers catalogue." },
  earrings: { kind: "category", slug: "earrings", title: "Earrings", description: "Explore earring designs represented in the AARTI catalogue.", image: "/images/allpageshero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Earrings", seoDescription: "Browse earring designs currently represented in the AARTI Jewellers catalogue." },
  necklaces: { kind: "category", slug: "necklaces", title: "Necklaces", description: "Explore necklace designs represented in the AARTI catalogue.", image: "/images/hero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Necklaces", seoDescription: "Browse necklace designs currently represented in the AARTI Jewellers catalogue." },
  bangles: { kind: "category", slug: "bangles", title: "Bangles", description: "Explore bangle designs represented in the AARTI catalogue.", image: "/images/allpageshero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Bangles", seoDescription: "Browse bangle designs currently represented in the AARTI Jewellers catalogue." },
  bracelets: { kind: "category", slug: "bracelets", title: "Bracelets", description: "Browse the catalogue for bracelet designs.", image: "/images/hero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Bracelets", seoDescription: "Browse bracelet designs in the AARTI Jewellers catalogue." },
  pendants: { kind: "category", slug: "pendants", title: "Pendants", description: "Explore pendant designs represented in the AARTI catalogue.", image: "/images/allpageshero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Pendants", seoDescription: "Browse pendant designs currently represented in the AARTI Jewellers catalogue." },
  mangalsutra: { kind: "category", slug: "mangalsutra", title: "Mangalsutra", description: "Browse the catalogue for mangalsutra designs.", image: "/images/hero.webp", imageAlt: "Jewellery category banner", introLabel: "JEWELLERY TYPE", seoTitle: "Mangalsutra", seoDescription: "Browse mangalsutra designs in the AARTI Jewellers catalogue." },
};

export function belongsToCollection(slug: CollectionSlug, product: Product): boolean {
  switch (slug) {
    case "all": return true;
    case "gold": return product.category === "Gold";
    case "diamond": return product.category === "Diamond";
    case "silver": return product.category === "Silver";
    case "bridal": return product.category === "Bridal" || product.occasion === "Bridal";
    case "men": return product.category === "Men's";
    case "daily": return product.occasion === "Everyday";
    case "new-arrivals": return product.isNewArrival === true;
    case "best-sellers": return product.isBestSeller === true;
    case "festive": return product.occasion === "Festive";
  }
}

export function belongsToCategory(slug: CategorySlug, product: Product): boolean {
  const name = product.name.toLocaleLowerCase();
  switch (slug) {
    case "rings": return name.includes("ring");
    case "earrings": return name.includes("earring") || name.includes("jhumka");
    case "necklaces": return name.includes("necklace") || name.includes("choker");
    case "bangles": return name.includes("bangle");
    case "bracelets": return name.includes("bracelet");
    case "pendants": return name.includes("pendant");
    case "mangalsutra": return name.includes("mangalsutra");
  }
}

export function collectionMembership(product: Product): CollectionSlug[] {
  return (Object.keys(collections) as CollectionSlug[]).filter((slug) => slug !== "all" && belongsToCollection(slug, product));
}

export function getListingProducts(listing: CatalogueListing, products: Product[]): Product[] {
  if (listing.kind === "category") return products.filter((product) => belongsToCategory(listing.slug as CategorySlug, product));
  return products.filter((product) => belongsToCollection(listing.slug as CollectionSlug, product));
}
