import Image from "next/image";
import Link from "next/link";
import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewellery Craftsmanship & Design Details",
  description: "Explore a visual guide to noticing silhouette, proportion, material and occasion in the AARTI jewellery catalogue.",
  path: "/craftsmanship",
  image: "/images/allpageshero.webp",
  imageAlt: "Jewellery detail imagery from the AARTI catalogue",
});

export default function Craftsmanship() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}>THE ART OF DETAIL</p>
          <h1>Craftsmanship, considered</h1>
          <p>A visual guide to noticing form, proportion and finish in the jewellery designs shown in the AARTI catalogue.</p>
          <Link className={styles.textLink} href="/collections/all">Discover jewellery</Link>
        </div>
        <div>
          <div className={styles.image}><Image src="/images/allpageshero.webp" alt="AARTI Jewellers jewellery detail imagery" fill priority sizes="(max-width: 780px) 88vw, 44vw" /></div>
          <p className={styles.imageCaption}>Design imagery from the current catalogue.</p>
        </div>
      </section>
      <section className={styles.story}>
        <div className={styles.prose}>
          <p className={styles.eyebrow}>A CLOSER LOOK</p>
          <h2>Every detail shapes the design</h2>
          <p>Silhouette, proportion, surface and the way a piece catches light all contribute to how its design is experienced.</p>
          <p>The available product descriptions provide a starting point for exploring each piece. Specific workshop methods, sourcing practices and certifications have not been supplied for verification, so this page does not make claims about them.</p>
        </div>
        <div className={styles.prose}>
          <h2>Explore at your own pace</h2>
          <p>Compare the designs in the catalogue and note the details that speak to your own style or occasion.</p>
          <Link className={styles.textLink} href="/contact">Ask about a design</Link>
        </div>
      </section>
      <section className={styles.section}>
        <p className={styles.eyebrow}>DETAILS TO NOTICE</p>
        <h2>A considered way to explore a piece</h2>
        <div className={styles.craftGrid}>
          <article className={styles.craftCard}><h3>Silhouette</h3><p>Notice the overall shape and how its proportions come together.</p></article>
          <article className={styles.craftCard}><h3>Material</h3><p>Review the metal and purity information shown on each product page.</p></article>
          <article className={styles.craftCard}><h3>Occasion</h3><p>Use the occasion details where available as one way to browse the collection.</p></article>
        </div>
      </section>
    </div>
  );
}
