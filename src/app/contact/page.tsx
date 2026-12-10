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
      <section className={`page-hero ${styles.contactHero}`}>
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>A conversation begins here</h1>
        <p>Prepare an enquiry about a design or share a question with the AARTI team.</p>
      </section>
      <section className="page-body">
        {hasProductEnquiry && <div className={styles.productDraft}><EnquiryDraft product={product!} code={code!} url={url!} /></div>}
        <div className={styles.formLayout}>
          <ContactEnquiryForm />
          <aside className={styles.noteCard}>
            <p className={styles.eyebrow}>AARTI JEWELLERS · HERE TO HELP</p>
            <h2>Let’s find the right piece for you.</h2>
            <p className={styles.note}>Share what you have in mind and prepare a personal enquiry draft. You can include a product question, a design idea or anything else you would like to ask.</p>
            <div className={styles.contactTopics}>
              <div><Gem size={19} aria-hidden="true" /><span><strong>Product details</strong><small>Ask about a piece in the catalogue</small></span></div>
              <div><Sparkles size={19} aria-hidden="true" /><span><strong>Design inspiration</strong><small>Share an idea or occasion</small></span></div>
              <div><MessageCircle size={19} aria-hidden="true" /><span><strong>General questions</strong><small>Tell us what you would like to know</small></span></div>
            </div>
            <p className={styles.contactNotice}>Your details stay in this browser until you choose to copy the prepared draft. Nothing is sent from this form.</p>
            <Link className={styles.textLink} href="/collections/all">Explore the collections <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
