import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website Terms Information",
  description: "Read the draft terms information for using the AARTI JEWELLERS jewellery catalogue website.",
  path: "/terms",
});

export default function Terms() {
  return <>
      <div className="page-hero hero-image-4"><p className="eyebrow">WEBSITE INFORMATION</p><h1>Terms &amp; conditions</h1><p>Information about using the AARTI JEWELLERS catalogue website.</p></div>
    <section className="page-body"><article className={`${styles.section} ${styles.prose}`}>
      <div className={styles.legalNotice}><strong>Draft notice:</strong> These prototype terms are not legal advice or business-approved terms. Review and approval are required before publication.</div>
      <section className={styles.legalSection}><h2>Catalogue information</h2><p>This website presents jewellery designs for browsing and enquiry. Product information is limited to the details shown on each page and may require confirmation by the business.</p></section>
      <section className={styles.legalSection}><h2>Enquiries</h2><p>The website does not take orders or payments. Enquiry and design forms prepare drafts in the browser; they do not confirm that a message has been received or that a design, price or service is available.</p></section>
      <section className={styles.legalSection}><h2>Business review required</h2><p>The business must supply and approve the terms governing catalogue accuracy, enquiries, intellectual property, liability and any other conditions that apply to the live website.</p></section>
    </article></section>
  </>;
}
