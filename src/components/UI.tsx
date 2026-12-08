"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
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
        <Link className="quick-view" href={`/product/${product.id}`}>
          Discover piece <ArrowUpRight size={14} />
        </Link>
      </div>
      <div className="product-meta">
        <span>{product.category} · {product.metal}</span>
        <Link href={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
      </div>
    </article>
  );
}
