import Link from "next/link";
import Image from "next/image";
import styles from "./journal.module.css";
import { createPageMetadata } from "@/lib/seo";
import { journalArticles } from "@/data/journal";

export const metadata = createPageMetadata({
  title: "Jewellery Style Journal",
  description: "Read AARTI style notes on choosing jewellery and noticing design details in the catalogue.",
  path: "/journal",
  image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
  imageAlt: "Gold jewellery styled for everyday wear",
});

export default function Journal() {
  return (
    <div className={styles.page}>
      <div className="page-hero hero-image-2">
        <p className="eyebrow">STYLE &amp; DETAIL</p>
        <h1>Ideas to wear your way</h1>
        <p>
          Notes on choosing jewellery, finding your style and appreciating the
          details.
        </p>
      </div>
      <section className="page-body">
        <div className="journal-grid">
          {journalArticles.map((story) => (
            <article className="journal-card" key={story.slug}>
              <div className="journal-image">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <small>{story.category}</small>
              <h3>{story.title}</h3>
              <p className="muted">{story.excerpt}</p>
              <Link href={`/journal/${story.slug}`} className="text-link">
                Read article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
