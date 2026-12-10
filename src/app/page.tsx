import { products } from "@/data/products";
import { CategoryTiles, ProductRail, StoryBand } from "@/components/Sections";
import { HomeHero } from "@/components/sections/HomeHero";
import { CategoryBanner } from "@/components/sections/CategoryBanner";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { JournalTeaser } from "@/components/sections/JournalTeaser";
import { ReviewInvitation } from "@/components/sections/ReviewInvitation";
import { createPageMetadata, siteOrigin } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewellery for your moments",
  description: "Explore the gold, diamond, silver and bridal jewellery designs currently represented in the AARTI JEWELLERS catalogue.",
  path: "/",
  image: "/images/hero.webp",
  imageAlt: "AARTI jewellery campaign image",
});

const newArrivals = products.filter((product) => product.isNewArrival === true);
const trendingProducts = products.filter((product) => product.isTrending === true);
const bestSellers = products.filter((product) => product.isBestSeller === true);
const giftingProducts = products.filter((product) => ["Wedding", "Bridal", "Engagement", "Celebration"].includes(product.occasion));

export default function Home() {
  const websiteSchema = siteOrigin ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AARTI JEWELLERS",
    url: siteOrigin,
  } : null;

  return (
    <>
      {websiteSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />}
      <HomeHero />
      <BrandIntroduction />
      <CategoryTiles />
      <ProductRail title="Pieces to discover" kicker="A CLOSER LOOK" />
      {newArrivals.length > 0 && <ProductRail title="New arrivals" kicker="JUST ADDED" items={newArrivals} copy="Recently added pieces from the AARTI catalogue." href="/collections/new-arrivals" />}
      {trendingProducts.length > 0 && <ProductRail title="Trending jewellery" kicker="IN FOCUS" items={trendingProducts} copy="Pieces marked as trending in the AARTI catalogue." />}
      <CategoryBanner />
      {bestSellers.length > 0 && <ProductRail title="Best sellers" kicker="AARTI FAVOURITES" items={bestSellers} copy="Products marked as best sellers in the AARTI catalogue." href="/collections/best-sellers" />}
      <ProductRail title="Gifting inspiration" kicker="FOR A MEANINGFUL MOMENT" items={giftingProducts} copy="Explore pieces associated with celebration, wedding, bridal, and engagement occasions in the catalogue." />
      <StoryBand />
      <ReviewInvitation />
      <JournalTeaser />
    </>
  );
}
