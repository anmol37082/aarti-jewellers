import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./BrandIntroduction.module.css";

export function BrandIntroduction() {
  return (
    <section className={styles.section} aria-labelledby="brand-introduction-title">
      <div className={styles.inner}>
        <div className={styles.image}>
          <Image src="/images/gold.webp" alt="Gold jewellery from the AARTI collection" fill sizes="(max-width: 700px) 100vw, 42vw" />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>ABOUT AARTI</p>
          <h2 id="brand-introduction-title">Jewellery that feels like your own.</h2>
          <div className={styles.details}>
            <p>Some pieces become part of the everyday. Others mark a moment you'll always remember. Explore jewellery chosen for the way it lets you express your own style.</p>
            <Link href="/about" className={styles.link}>Discover the AARTI story <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
