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
          <div className={styles.image}><Image src="/images/hero.webp" alt="AARTI Jewellers featured collection" fill priority sizes="(max-width: 780px) 88vw, 44vw" /></div>
          <p className={styles.imageCaption}>A selection of designs represented in the current catalogue.</p>
        </div>
      </section>
      <section className={styles.storyProfile}>
        <div className={styles.profileLogo}><Image src="/brand/logo.webp" alt="AARTI Jewellers logo" width={210} height={150} /></div>
        <div className={styles.profileCopy}>
          <p className={styles.eyebrow}>A VISUAL LANGUAGE</p>
          <h2>An expression of considered elegance</h2>
          <p>The AARTI identity pairs deep green, warm gold and an ornamental mark. The catalogue presents jewellery through its visible design, material and occasion details where those details are available.</p>
        </div>
      </section>
      <section className={styles.moments}>
        <div className={styles.momentsIntro}>
          <p className={styles.eyebrow}>MADE FOR YOUR MOMENTS</p>
          <h2>Find the pieces that feel like you</h2>
          <p>Browse the catalogue at your own pace, whether you are looking for an everyday favourite or something for a special occasion.</p>
        </div>
        <div className={styles.momentGrid}>
          <article className={styles.momentCard}>
            <span>01</span>
            <h3>Everyday style</h3>
            <p>Discover designs to bring a personal touch to the moments that make up your day.</p>
            <Link className={styles.textLink} href="/collections/all">Browse the collection</Link>
          </article>
          <article className={styles.momentCard}>
            <span>02</span>
            <h3>Special occasions</h3>
            <p>Explore pieces shown for celebrations and meaningful moments in the catalogue.</p>
            <Link className={styles.textLink} href="/collections/bridal">Explore occasion wear</Link>
          </article>
          <article className={styles.momentCard}>
            <span>03</span>
            <h3>Your own point of view</h3>
            <p>Notice the details, compare styles and choose what feels most personal to you.</p>
            <Link className={styles.textLink} href="/craftsmanship">Explore design details</Link>
          </article>
        </div>
      </section>
      <section className={styles.storyNext}>
        <div>
          <p className={styles.eyebrow}>A LITTLE MORE TO EXPLORE</p>
          <h2>Have an idea in mind?</h2>
          <p>Learn more about jewellery design or prepare a brief for a piece of your own.</p>
        </div>
        <div className={styles.storyNextLinks}>
          <Link className={styles.textLink} href="/design-your-jewellery">Design your jewellery</Link>
          <Link className={styles.textLink} href="/contact">Get in touch</Link>
        </div>
      </section>
    </div>
  );
}
