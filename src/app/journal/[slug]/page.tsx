import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { journalArticles } from "@/data/journal";
import { absoluteSiteUrl } from "@/lib/seo";
import styles from "./article.module.css";

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);
  if (!article) return {};

  const canonical = absoluteSiteUrl(`/journal/${article.slug}`);
  return {
    title: `${article.title} | AARTI Journal`,
    description: article.excerpt,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      ...(canonical ? { url: canonical } : {}),
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = journalArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <Link href="/journal" className={styles.backLink}><ArrowLeft size={15} aria-hidden="true" /> Journal</Link>
        <p className={styles.category}>{article.category}</p>
        <h1>{article.title}</h1>
        <p className={styles.dek}>{article.excerpt}</p>
        <div className={styles.meta}><span>AARTI JOURNAL</span><span className={styles.metaDivider} aria-hidden="true">·</span><span>{article.meta}</span><span className={styles.readTime}><Clock3 size={14} aria-hidden="true" /> {article.readTime}</span></div>
      </header>

      <figure className={styles.heroImage}>
        <Image src={article.image} alt={article.imageAlt} fill priority sizes="(max-width: 780px) 100vw, 88vw" />
      </figure>

      <div className={styles.articleLayout}>
        <article className={styles.articleBody}>
          <p className={styles.lead}>{article.excerpt}</p>
          {article.sections.map((section) => (
            <section className={styles.articleSection} key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <div className={styles.collectionCallout}>
            <p className={styles.calloutKicker}>THE AARTI COLLECTION</p>
            <h2>Find a piece that feels like yours.</h2>
            <Link href="/collections/all">Explore the collection <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </article>
      </div>

      <section className={styles.related} aria-labelledby="related-reading-title">
        <div className={styles.relatedHeading}>
          <p>CONTINUE READING</p>
          <h2 id="related-reading-title">More from the journal</h2>
        </div>
        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <Link href={`/journal/${item.slug}`} className={styles.relatedCard} key={item.slug}>
              <div className={styles.relatedImage}><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 700px) 90vw, 40vw" /></div>
              <div className={styles.relatedCopy}>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <span className={styles.relatedAction}>Read article <ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
