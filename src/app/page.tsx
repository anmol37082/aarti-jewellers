import { products } from "@/data/products";
import { CategoryTiles, ProductRail, StoryBand } from "@/components/Sections";
import { JewelleryGallery } from "@/components/sections/JewelleryGallery";
import { GiftingSwiper } from "@/components/sections/GiftingSwiper";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeBenefits } from "@/components/sections/HomeBenefits";
import { CategoryBanner } from "@/components/sections/CategoryBanner";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { JournalTeaser } from "@/components/sections/JournalTeaser";
import { ReviewInvitation } from "@/components/sections/ReviewInvitation";
import { HomeEnquiryPopup } from "@/components/sections/HomeEnquiryPopup";
import { createPageMetadata, siteOrigin } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewellery for your moments",
  description: "Explore the gold, diamond, silver and bridal jewellery designs currently represented in the AARTI JEWELLERS catalogue.",
  path: "/",
  image: "/images/hero1.webp",
  imageAlt: "AARTI jewellery campaign image",
});

const newArrivals = products.filter((product) => product.isNewArrival === true);
const trendingProducts = products.filter((product) => product.isTrending === true);
const bestSellers = products.filter((product) => product.isBestSeller === true);
const bridalProduct = products.find((product) => product.category === "Bridal" || product.occasion === "Bridal");
const bridalProducts = bridalProduct
  ? [1, 2, 3, 4, 5].map((number) => ({
      ...bridalProduct,
      id: `bridal-look-${number}`,
      name: `Bridal look ${number}`,
      image: `/images/bridal/bridal${number}.webp`,
    }))
  : [];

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
      <HomeBenefits />
      <CategoryTiles />
      <ProductRail title="New arrivals" kicker="JUST ADDED" items={newArrivals.length ? newArrivals : products.slice(0, 4)} copy="Recently added pieces from the AARTI catalogue." href="/collections/new-arrivals" />
      {trendingProducts.length > 0 && <ProductRail title="Trending jewellery" kicker="IN FOCUS" items={trendingProducts} copy="Pieces marked as trending in the AARTI catalogue." />}
      <CategoryBanner />
      {bestSellers.length > 0 && <ProductRail title="Best sellers" kicker="AARTI FAVOURITES" items={bestSellers} copy="Products marked as best sellers in the AARTI catalogue." href="/collections/best-sellers" />}
      <JewelleryGallery />
      <StoryBand />
      <GiftingSwiper items={bridalProducts} />
      <ReviewInvitation />
      <JournalTeaser />
      <HomeEnquiryPopup />
    </>
  );
}
