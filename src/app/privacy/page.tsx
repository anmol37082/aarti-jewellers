import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Information",
  description: "Read the current draft privacy information for the AARTI JEWELLERS catalogue and enquiry experience.",
  path: "/privacy",
});

export default function Privacy() {
  return <>
    <div className="page-hero hero-image-3"><p className="eyebrow">YOUR TRUST MATTERS</p><h1>Privacy policy</h1><p>Privacy information for the AARTI JEWELLERS website.</p></div>
    <section className="page-body"><article className={`${styles.section} ${styles.prose}`}>
      <div className={styles.legalNotice}><strong>Draft notice:</strong> This prototype notice is not a legally reviewed privacy policy. Business and legal review is required before publication.</div>
      <section className={styles.legalSection}><h2>Current enquiry experience</h2><p>The general contact form and design brief are prepared in the visitor’s browser and are not posted as form submissions. The product enquiry action navigates to the Contact page with the product name, code and page URL in query parameters. Those values are part of the page request and may appear in browser history or server logs. Copying a draft uses the browser clipboard only when the visitor chooses that action.</p></section>
      <section className={styles.legalSection}><h2>Information requiring review</h2><p>The business must confirm whether analytics, hosting logs, embedded services or other data processing apply in the deployed website, then replace this draft with a policy that accurately describes those practices and applicable rights.</p></section>
      <section className={styles.legalSection}><h2>Before publication</h2><p>Have the final policy reviewed by the business and its legal adviser after the live site’s data flows and services are confirmed.</p></section>
    </article></section>
  </>;
}
