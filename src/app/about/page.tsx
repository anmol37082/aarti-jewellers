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
          <p className={styles.eyebrow}>THE AARTI EXPERIENCE</p>
          <h1>Jewellery that feels personal</h1>
          <p>The pieces we choose often reflect who we are, what we love and the moments we want to remember.</p>
          <Link className={styles.textLink} href="/collections/all">DISCOVER OUR COLLECTION</Link>
        </div>
        <div>
          <div className={styles.image}><Image src="/images/hero.webp" alt="AARTI Jewellers featured collection" fill priority sizes="(max-width: 780px) 88vw, 44vw" /></div>
          <p className={styles.imageCaption}>A selection of designs represented in the current catalogue.</p>
        </div>
      </section>
      <section className={styles.storyProfile}>
        <div className={styles.profileLogo}><Image src="/brand/logo.webp" alt="AARTI Jewellers logo" width={210} height={150} /></div>
        <div className={styles.profileCopy}>
          <p className={styles.eyebrow}>THE AARTI IDENTITY</p>
          <h2>A look that speaks for Aarti</h2>
          <p>The AARTI identity brings together deep green, warm gold and a distinctive ornamental design. The catalogue showcases each jewellery piece through its design, materials and details suited to different occasions.</p>
        </div>
      </section>
      <section className={styles.moments}>
        <div className={styles.momentsIntro}>
          <p className={styles.eyebrow}>MADE FOR EVERY OCCASION</p>
          <h2>Jewellery that feels Perfect for you</h2>
          <p>From everyday designs to pieces for weddings, celebrations and special moments, find jewellery that suits your style and the occasions you love.</p>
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
          <p className={styles.eyebrow}>HAVE A DESIGN IN MIND?</p>
          <h2>We’d love to hear your ideas.</h2>
          <p>Tell us what kind of jewellery you’re looking for, and let’s discuss a design that suits your taste.</p>
        </div>
        <div className={styles.storyNextLinks}>
          <Link className={styles.textLink} href="/design-your-jewellery">Design your jewellery</Link>
          <Link className={styles.textLink} href="/contact">Get in touch</Link>
        </div>
      </section>
    </div>
  );
}
