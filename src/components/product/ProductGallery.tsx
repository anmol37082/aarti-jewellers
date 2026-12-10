"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import styles from "./ProductGallery.module.css";

export function ProductGallery({ product }: { product: Product }) {
  const images = [
    { src: product.image, alt: product.name },
    ...(product.gallery ?? []),
  ].filter((image, index, all) => all.findIndex((entry) => entry.src === image.src) === index);
  const [activeIndex, setActiveIndex] = useState(0);
  const image = images[activeIndex];
  const multiple = images.length > 1;

  const showImage = (index: number) => setActiveIndex((index + images.length) % images.length);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        {multiple && <>
          <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => showImage(activeIndex - 1)} aria-label="Previous product image"><ArrowLeft size={18} /></button>
          <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => showImage(activeIndex + 1)} aria-label="Next product image"><ArrowRight size={18} /></button>
        </>}
        <Image src={image.src} alt={image.alt || product.name} fill priority sizes="(max-width: 780px) 100vw, 55vw" />
        {multiple && <span className={styles.counter} aria-live="polite">{activeIndex + 1} / {images.length}</span>}
      </div>
      {multiple && <div className={styles.thumbnails} aria-label="Product images">
        {images.map((item, index) => <button
          key={item.src}
          type="button"
          className={index === activeIndex ? styles.activeThumbnail : undefined}
          onClick={() => showImage(index)}
          aria-label={`Show image ${index + 1} of ${images.length}`}
          aria-current={index === activeIndex}
        ><Image src={item.src} alt="" fill sizes="92px" /></button>)}
      </div>}
    </div>
  );
}
