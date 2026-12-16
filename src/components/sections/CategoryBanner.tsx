import Image from "next/image";
import { CategoryBannerButton } from "./CategoryBannerButton";
import styles from "./CategoryBanner.module.css";

export function CategoryBanner() {
  return (
    <section className={`${styles.root} category-banner`} aria-label="Discover AARTI jewellery">
      <Image src="/images/banner1.webp" alt="" fill sizes="100vw" />
      <div className="category-banner-copy">
        <p className="eyebrow">AARTI JEWELLERS</p>
        <h2>A beautiful choice for every special occasion.</h2>
        <p>Whether it's a wedding, a family gathering or a celebration, find jewellery that makes you feel special.</p>
        <CategoryBannerButton />
      </div>
    </section>
  );
}
