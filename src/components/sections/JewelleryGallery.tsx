"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { SectionTitle } from "./SectionTitle";
import styles from "./CategoryTiles.module.css";

const jewelleryTypes = [
  { label: "Rings", match: /ring/i },
  { label: "Earrings", match: /earring|jhumka/i },
  { label: "Necklaces", match: /necklace|choker/i },
  { label: "Bangles", match: /bangle/i },
  { label: "Bracelets", match: /bracelet|kada/i },
  { label: "Pendants", match: /pendant/i },
  { label: "Mangalsutra", match: /mangalsutra/i },
];

export function JewelleryGallery() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const selectedCategory = jewelleryTypes.find((item) => item.label === selectedType);
  const galleryProducts = selectedCategory
    ? products.filter((product) => selectedCategory.match.test(product.name))
    : products.slice(0, 8);

  return (
    <section className={`${styles.root} shop-category-section`} aria-label="Jewellery gallery">
      <SectionTitle
        kicker="THE AARTI EDIT"
        title="Discover your style"
        copy="Explore thoughtfully crafted pieces for everyday elegance and life’s special moments."
      />
      <div className="shop-category-types-list">
        {jewelleryTypes.map((item) => <button
          type="button"
          key={item.label}
          className={selectedType === item.label ? styles.selectedType : undefined}
          onClick={() => setSelectedType((current) => current === item.label ? null : item.label)}
          aria-pressed={selectedType === item.label}
        >
          <span>{item.label}</span><ArrowUpRight size={14} aria-hidden="true" />
        </button>)}
      </div>
      <div className={styles.gallery} aria-label={selectedType ? `${selectedType} designs` : "Featured jewellery designs"} aria-live="polite">
        {galleryProducts.map((product) => (
          <Link href={`/product/${product.id}`} className={styles.galleryItem} key={product.id} aria-label={`View ${product.name}`}>
            <span className={styles.galleryFlip}>
              <span className={styles.galleryFront}>
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 25vw, 12.5vw" />
              </span>
              <span className={styles.galleryBack} aria-hidden="true">
                <Image src="/brand/logo.webp" alt="" fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 25vw, 12.5vw" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      {galleryProducts.length === 0 && <p className={styles.emptyGallery}>Is type ke designs abhi catalogue mein available nahi hain.</p>}
    </section>
  );
}
