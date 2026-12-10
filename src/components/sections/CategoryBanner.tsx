import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./CategoryBanner.module.css";

export function CategoryBanner() {
  return (
    <section className={`${styles.root} category-banner`} aria-label="Discover AARTI jewellery">
      <Image src="/images/banner1.webp" alt="" fill sizes="100vw" />
      <div className="category-banner-copy">
        <p className="eyebrow">AARTI JEWELLERS</p>
        <h2>Find a piece for your next moment.</h2>
        <Link className="button button-gold" href="/collections/all">Explore the collection <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}
