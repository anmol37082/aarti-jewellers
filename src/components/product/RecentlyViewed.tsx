"use client";

import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/UI";
import styles from "../sections/ProductDetail.module.css";

const storageKey = "aarti-recently-viewed-v1";

export function RecentlyViewed({ currentProductId }: { currentProductId: string }) {
  const [recentProducts, setRecentProducts] = useState<typeof products>([]);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
      const ids = Array.isArray(stored) ? stored.filter((id): id is string => typeof id === "string") : [];
      const previous = ids
        .filter((id) => id !== currentProductId)
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is (typeof products)[number] => Boolean(product));
      setRecentProducts(previous.slice(0, 4));
      window.localStorage.setItem(storageKey, JSON.stringify([currentProductId, ...ids.filter((id) => id !== currentProductId)].slice(0, 8)));
    } catch {
      setRecentProducts([]);
    }
  }, [currentProductId]);

  if (recentProducts.length === 0) return null;
  return (
    <section className={styles.recommendationSection} aria-labelledby="recently-viewed-title">
      <p className={styles.sectionKicker}>YOUR RECENTLY VIEWED</p>
      <h2 id="recently-viewed-title">Recently viewed</h2>
      <div className={styles.productGrid}>{recentProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  );
}
