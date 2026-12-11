import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import styles from "./JournalTeaser.module.css";
import { journalArticles } from "@/data/journal";

export function JournalTeaser() {
  return (
    <section className={`${styles.root} journal-teaser container`}>
      <SectionTitle kicker="STYLE & DETAIL" title="From the journal" copy="Ideas on choosing jewellery and noticing the details." />
      <div className="journal-grid">
        {journalArticles.map((story) => (
          <Link href={`/journal/${story.slug}`} className="journal-card" key={story.slug} aria-label={story.action}>
            <div className="journal-image">
              <Image src={story.image} alt={story.imageAlt} fill sizes="(max-width: 700px) 78vw, 380px" />
              <span className="journal-pill">{story.category}</span>
            </div>
            <div className="journal-body">
              <div className="journal-meta"><span>{story.category}</span><span>{story.meta}</span></div>
              <h3>{story.title}</h3>
              <p className="journal-excerpt">{story.excerpt}</p>
              <span className="journal-go">{story.action}<ArrowUpRight size={16} aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="journal-all-link">
        <Link href="/journal">Explore the journal <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}
