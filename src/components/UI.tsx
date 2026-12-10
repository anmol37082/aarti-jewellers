"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`${styles.anchor} product-card`}>
      <div className="product-photo">
        <Link className="product-image-link" href={`/product/${product.id}`} draggable={false}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width:700px) 50vw, 25vw"
            draggable={false}
          />
        </Link>
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>
      <div className="product-meta">
        <span>{product.category} · {product.metal} · {product.purity}</span>
        <Link href={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <Link href={`/product/${product.id}`} className={styles.detailsLink}>
          View details <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
