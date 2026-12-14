"use client";
import Image from "next/image";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

export function ProductCard({ product, splitHover = false }: { product: Product; splitHover?: boolean }) {
  return (
    <article className={`${styles.anchor} ${splitHover ? styles.splitHover : ""} product-card`}>
      <div className="product-photo">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:700px) 50vw, 25vw"
          draggable={false}
        />
        {splitHover && (
          <div className={styles.splitReveal} aria-hidden="true">
              <Image src={product.image} alt="" fill sizes="(max-width:700px) 50vw, 25vw" className={styles.splitImage} draggable={false} />
            <Image src="/brand/logo.webp" alt="" width={140} height={220} className={styles.splitLogo} />
          </div>
        )}
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>
      <div className="product-meta">
        <span>{product.category} · {product.metal} · {product.purity}</span>
        <span className="product-name">
          {product.name}
        </span>
      </div>
    </article>
  );
}
