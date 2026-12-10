import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, type Product } from "@/data/products";
import { collectionMembership } from "@/components/catalogue/catalogue-data";
import { ProductCard } from "@/components/UI";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import styles from "@/components/sections/ProductDetail.module.css";
import { absoluteSiteUrl } from "@/lib/seo";

function recommendationsFor(product: Product) {
  const candidates = products
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate, index) => {
      const sharedCollections = collectionMembership(product).filter((slug) => collectionMembership(candidate).includes(slug)).length;
      const sameCategory = product.category === candidate.category;
      const sameMetal = product.metal === candidate.metal;
      const sameOccasion = product.occasion === candidate.occasion;
      return { candidate, index, sharedCollections, sameCategory, sameMetal, sameOccasion };
    });
  const related = candidates
    .filter(({ sameCategory, sharedCollections }) => sameCategory || sharedCollections > 0)
    .sort((a, b) => (Number(b.sameCategory) * 5 + b.sharedCollections * 3) - (Number(a.sameCategory) * 5 + a.sharedCollections * 3) || a.index - b.index)
    .slice(0, 4)
    .map(({ candidate }) => candidate);
  const relatedIds = new Set(related.map((candidate) => candidate.id));
  const youMayAlsoLike = candidates
    .filter(({ candidate, sameMetal, sameOccasion }) => !relatedIds.has(candidate.id) && (sameMetal || sameOccasion))
    .sort((a, b) => (Number(b.sameMetal) * 2 + Number(b.sameOccasion)) - (Number(a.sameMetal) * 2 + Number(a.sameOccasion)) || a.index - b.index)
    .slice(0, 4)
    .map(({ candidate }) => candidate);
  return { related, youMayAlsoLike };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) return {};
  const canonical = absoluteSiteUrl(`/product/${product.id}`);
  return {
    title: product.name,
    description: product.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      ...(canonical ? { url: canonical } : {}),
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();
  const { related, youMayAlsoLike } = recommendationsFor(product);
  const canonical = absoluteSiteUrl(`/product/${product.id}`);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.image, ...(product.gallery ?? []).map((image) => image.src)],
    category: product.category,
    material: product.metal,
    brand: { "@type": "Brand", name: "AARTI JEWELLERS" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Purity", value: product.purity },
      { "@type": "PropertyValue", name: "Occasion", value: product.occasion },
      ...(product.weight ? [{ "@type": "PropertyValue", name: "Weight", value: product.weight }] : []),
      ...(product.gemstoneDetails ? [{ "@type": "PropertyValue", name: "Gemstone details", value: product.gemstoneDetails }] : []),
    ],
    ...(canonical ? { url: canonical } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }} />
      <ProductDetailView product={product} />
      {related.length > 0 && <section className={styles.recommendationSection} aria-labelledby="related-products-title">
        <p className={styles.sectionKicker}>CONSIDERED PAIRINGS</p>
        <h2 id="related-products-title">Related products</h2>
        <div className={styles.productGrid}>{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>}
      {youMayAlsoLike.length > 0 && <section className={styles.recommendationSection} aria-labelledby="you-may-also-like-title">
        <p className={styles.sectionKicker}>THE AARTI EDIT</p>
        <h2 id="you-may-also-like-title">You May Also Like</h2>
        <div className={styles.productGrid}>{youMayAlsoLike.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>}
      <RecentlyViewed currentProductId={product.id} />
    </>
  );
}
