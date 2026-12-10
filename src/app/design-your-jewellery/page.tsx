import Image from "next/image";
import Link from "next/link";
import { DesignBriefForm } from "@/components/brand/DesignBriefForm";
import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Design Your Jewellery",
  description: "Prepare a local custom jewellery design brief with your type, style, material and enquiry preferences.",
  path: "/design-your-jewellery",
  image: "/images/gold.webp",
  imageAlt: "Gold jewellery imagery from the AARTI catalogue",
});

export default function DesignStudio() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}>YOUR IDEA, YOUR SIGNATURE</p>
          <h1>Design your jewellery</h1>
          <p>Gather your preferences into a simple design brief. It can help you describe the piece you have in mind.</p>
          <Link className={styles.textLink} href="/contact">Contact information</Link>
        </div>
        <div className={styles.image}><Image src="/images/gold.webp" alt="Gold jewellery imagery from the AARTI catalogue" fill priority sizes="(max-width: 780px) 88vw, 44vw" /></div>
      </section>
      <section className={styles.section}>
        <div className={styles.formLayout}>
          <DesignBriefForm />
          <aside className={styles.noteCard}>
            <p className={styles.eyebrow}>A FIRST THOUGHT</p>
            <h2>Your brief stays yours</h2>
            <p className={styles.note}>The selections below are preferences, not a confirmed specification or quote. Preparing a brief does not place an order or send a request.</p>
            <p className={styles.note}>When verified contact details are available, you can share the copied brief with the business.</p>
            <Link className={styles.textLink} href="/faqs">Read frequently asked questions</Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
