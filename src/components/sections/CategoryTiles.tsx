import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import styles from "./CategoryTiles.module.css";

const categories = [
  { name: "Gold", image: "/images/gold.webp", href: "/collections/gold", alt: "Gold jewellery collection" },
  { name: "Diamond", image: "/images/diamond.webp", href: "/collections/diamond", alt: "Diamond jewellery collection" },
  { name: "Bridal", image: "/images/bridal.webp", href: "/collections/bridal", alt: "Bridal jewellery collection" },
  { name: "Silver", image: "/images/silver.webp", href: "/collections/silver", alt: "Silver jewellery collection" },
];

const jewelleryTypes = [
  { label: "Rings", href: "/jewellery/rings" },
  { label: "Earrings", href: "/jewellery/earrings" },
  { label: "Necklaces", href: "/jewellery/necklaces" },
  { label: "Bangles", href: "/jewellery/bangles" },
  { label: "Bracelets", href: "/jewellery/bracelets" },
  { label: "Pendants", href: "/jewellery/pendants" },
  { label: "Mangalsutra", href: "/jewellery/mangalsutra" },
];

export function CategoryTiles() {
  return (
    <section className={`${styles.root} shop-category-section`} aria-labelledby="shop-by-category-title">
      <SectionTitle kicker="SHOP BY CATEGORY" title="Explore jewellery" copy="Browse the collections and designs represented in our catalogue." />
      <div className="shop-category-grid">
        {categories.map((category) => <Link href={category.href} className="shop-category-tile" key={category.name}>
          <div className="shop-category-image shop-category-image--labeled">
            <Image src={category.image} alt={category.alt} fill sizes="(max-width: 700px) 50vw, 25vw" />
            <div className="shop-category-label shop-category-label--overlay"><h3>{category.name}</h3><ArrowUpRight size={17} aria-hidden="true" /></div>
          </div>
        </Link>)}
      </div>
      <div className="shop-category-types-heading"><span>JEWELLERY TYPES</span></div>
      <div className="shop-category-types-list">
        {jewelleryTypes.map((item) => <Link href={item.href} key={item.label}>
          <span>{item.label}</span><ArrowUpRight size={14} aria-hidden="true" />
        </Link>)}
      </div>
    </section>
  );
}
