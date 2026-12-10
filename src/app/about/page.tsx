import Image from "next/image";
import Link from "next/link";
import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About AARTI JEWELLERS",
  description: "Learn about the AARTI JEWELLERS visual identity and explore the jewellery designs represented in the current catalogue.",
  path: "/about",
  image: "/images/hero.webp",
  imageAlt: "Jewellery imagery from the AARTI catalogue",
});

export default function About() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}>THE HEART OF AARTI</p>
          <h1>A story shaped by light</h1>
          <p>Jewellery is more than adornment. It can carry memory, meaning and a sense of personal style.</p>
          <Link className={styles.textLink} href="/collections/all">Explore the collections</Link>
        </div>
        <div>
          <div className={styles.image}><Image src="/images/hero.webp" alt="Jewellery imagery from the AARTI catalogue" fill priority sizes="(max-width: 780px) 88vw, 44vw" /></div>
          <p className={styles.imageCaption}>A selection of designs represented in the current catalogue.</p>
        </div>
      </section>
      <section className={styles.story}>
        <div className={styles.storyLogo}><Image src="/brand/logo.webp" alt="AARTI Jewellers logo" width={210} height={150} /></div>
        <div className={styles.prose}>
          <p className={styles.eyebrow}>A VISUAL LANGUAGE</p>
          <h2>An expression of considered elegance</h2>
          <p>The AARTI identity pairs deep green, warm gold and an ornamental mark. The catalogue presents jewellery through its visible design, material and occasion details where those details are available.</p>
          <h2>Designed around your moments</h2>
          <p>From everyday expressions to meaningful celebrations, explore the pieces currently shown and choose the designs that feel personal to you.</p>
          <p>Further brand history and business-approved philosophy can be added when supplied.</p>
          <Link className={styles.textLink} href="/contact">Begin an enquiry</Link>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>DESIGN &amp; DETAIL</p>
          <h2>Look closely, find your point of view</h2>
          <p>Explore the collection, learn how to notice design details, or prepare a custom design brief.</p>
        </div>
        <Link className={styles.textLink} href="/craftsmanship">Explore craftsmanship</Link>
        <Link className={styles.textLink} href="/design-your-jewellery">Design your jewellery</Link>
      </section>
    </div>
  );
}
