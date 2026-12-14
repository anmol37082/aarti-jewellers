import Link from "next/link";
import styles from "@/components/brand/BrandPages.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewellery Catalogue FAQs",
  description: "Answers about browsing the AARTI jewellery catalogue, preparing enquiries and the current custom design brief experience.",
  path: "/faqs",
});

const groups = [
  {
    id: "browsing",
    title: "Browsing the catalogue",
    items: [
      ["Can I enquire about a specific design?", "Yes. Open a product page and choose Enquire About This Jewellery to prepare a draft with the product name, code and page URL. It is not sent automatically."],
      ["Is this an online store?", "No. This is a jewellery catalogue and enquiry website. It does not process purchases or payments."],
    ],
  },
  {
    id: "design",
    title: "Design ideas",
    items: [
      ["Can I describe a custom jewellery idea?", "The Design Your Jewellery page lets you prepare and copy a brief with your preferences. It does not send a request or create a production-ready design."],
    ],
  },
  {
    id: "policies",
    title: "Policies and contact",
    items: [
      ["Where can I find contact details?", "Official phone, email, showroom and opening-hour details have not yet been confirmed by the business. The Contact page identifies these items as awaiting confirmation."],
      ["Where can I read delivery, returns or warranty information?", "Verified delivery, returns and warranty policies have not been provided. Please wait for business-approved information before relying on those details."],
    ],
  },
];

export default function FAQs() {
  return (
    <>
      <div className="page-hero hero-image-1"><p className="eyebrow">HERE TO HELP</p><h1>Frequently asked questions</h1><p>Helpful details about exploring AARTI jewellery and using this catalogue.</p></div>
      <section className="page-body">
        <div className={styles.section} style={{ paddingTop: 0 }}>
          <p className={styles.note}>Open a question to read its answer. Use Tab to reach each question and Enter or Space to expand it.</p>
          {groups.map((group) => <section className={styles.faqGroup} key={group.id} aria-labelledby={`faq-${group.id}`}>
            <h2 id={`faq-${group.id}`}>{group.title}</h2>
            {group.items.map(([question, answer]) => <details className={styles.faqItem} key={question}>
              <summary className={styles.summary}>{question}</summary>
              <p className={styles.answer}>{answer}</p>
            </details>)}
          </section>)}
          <Link className={styles.textLink} href="/contact">Visit Contact</Link>
        </div>
      </section>
    </>
  );
}
