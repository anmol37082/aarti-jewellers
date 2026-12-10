import Image from "next/image";
import { CategoryBannerButton } from "./CategoryBannerButton";
import styles from "./CategoryBanner.module.css";

export function CategoryBanner() {
  return (
    <section className={`${styles.root} category-banner`} aria-label="Discover AARTI jewellery">
      <Image src="/images/banner1.webp" alt="" fill sizes="100vw" />
      <div className="category-banner-copy">
        <p className="eyebrow">AARTI JEWELLERS</p>
        <h2>Find a piece for your next moment.</h2>
        <CategoryBannerButton />
      </div>
    </section>
  );
}
