import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import styles from "./FeaturedCollections.module.css";

const collections = [
  { title: "Gold", note: "Explore the gold collection", href: "/collections/gold", image: "/images/gold.webp", alt: "Gold jewellery collection" },
  { title: "Diamond", note: "Explore the diamond collection", href: "/collections/diamond", image: "/images/diamond.webp", alt: "Diamond jewellery collection" },
  { title: "Bridal", note: "Explore bridal designs", href: "/collections/bridal", image: "/images/bridal.webp", alt: "Bridal jewellery collection" },
  { title: "Silver", note: "Explore the silver collection", href: "/collections/silver", image: "/images/silver.webp", alt: "Silver jewellery collection" },
];

export function FeaturedCollections() {
  return (
    <section className={`${styles.root} featured-collections`} aria-label="Featured collections">
      <SectionTitle kicker="THE AARTI EDIT" title="Featured collections" copy="Discover the collections currently represented in our catalogue." />
      <div className="featured-collection-grid">
        {collections.map((collection) => <Link href={collection.href} className="featured-collection-card" key={collection.title}>
          <div className="featured-collection-image"><Image src={collection.image} alt={collection.alt} fill sizes="(max-width: 700px) 84vw, 25vw" /></div>
          <div className="featured-collection-copy"><div><h3>{collection.title}</h3><p>{collection.note}</p></div><ArrowUpRight size={18} aria-hidden="true" /></div>
        </Link>)}
      </div>
    </section>
  );
}
