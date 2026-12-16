import Link from "next/link";
import { ArrowUpRight, Gem, MessageCircle, Sparkles } from "lucide-react";
import { ContactEnquiryForm } from "@/components/brand/ContactEnquiryForm";
import styles from "@/components/brand/BrandPages.module.css";
import { EnquiryDraft } from "@/components/product/EnquiryDraft";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact AARTI JEWELLERS",
  description: "Prepare a jewellery enquiry draft for AARTI JEWELLERS. Official business contact details are awaiting confirmation.",
  path: "/contact",
});

type ContactQuery = { product?: string | string[]; code?: string | string[]; url?: string | string[] };

export default async function Contact({ searchParams }: { searchParams: Promise<ContactQuery> }) {
  const query = await searchParams;
  const first = (value?: string | string[]) => Array.isArray(value) ? value[0] : value;
  const product = first(query.product);
  const code = first(query.code);
  const url = first(query.url);
  const hasProductEnquiry = Boolean(product && code && url);

  return (
    <div className={styles.page}>
      <section className={`page-hero hero-image-4 ${styles.contactHero}`}>
        <p className="eyebrow">LET’S TALK ABOUT YOUR IDEAS</p>
        <h1>Have a design in mind?</h1>
        <p>Tell us what you're looking for. It could be a design you love, a special occasion or a piece of jewellery you'd like to make your own.</p>
      </section>
      <section className={`page-body ${styles.contactBody}`}>
        {hasProductEnquiry && <div className={styles.productDraft}><EnquiryDraft product={product!} code={code!} url={url!} /></div>}
        <div className={styles.contactLayout}>
          <ContactEnquiryForm />
          <aside className={styles.contactInfo}>
            <p className={styles.eyebrow}>AARTI JEWELLERS · HERE TO HELP</p>
            <h2>A note, an idea, or a question.</h2>
            <div className={styles.contactTopics}>
              <div><Gem size={19} aria-hidden="true" /><span><strong>Product details</strong><small>Ask about a piece in the catalogue</small></span></div>
              <div><Sparkles size={19} aria-hidden="true" /><span><strong>Design inspiration</strong><small>Share an idea or occasion</small></span></div>
              <div><MessageCircle size={19} aria-hidden="true" /><span><strong>General questions</strong><small>Tell us what you would like to know</small></span></div>
            </div>
            <p className={styles.contactNotice}>Your details stay in this browser. The form prepares a draft; it does not send it.</p>
            <Link className={styles.textLink} href="/collections/all">Browse collections <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
