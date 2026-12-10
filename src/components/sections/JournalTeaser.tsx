import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import styles from "./JournalTeaser.module.css";

const stories = [
  { href: "/journal", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85", alt: "Gold jewellery styled for everyday wear", label: "Style notes", date: "Jewellery & style", title: "Making everyday gold feel like your own", excerpt: "Simple ideas for choosing gold pieces that feel personal, comfortable and easy to wear.", action: "Read article" },
  { href: "/craftsmanship", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85", alt: "Close detail of a jewellery design", label: "Craft & detail", date: "Design details", title: "What to notice in the details", excerpt: "A closer look at the small choices in shape, finish and setting that give a piece its character.", action: "Read article" },
  { href: "/journal", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85", alt: "A fine gold ring chosen as a thoughtful gift", label: "The gift edit", date: "Gifting guide", title: "A keepsake for every occasion", excerpt: "Find a thoughtful jewellery gift by starting with the person, the moment and what they love.", action: "Read article" },
];

export function JournalTeaser() {
  return (
    <section className={`${styles.root} journal-teaser container`}>
      <SectionTitle kicker="STYLE & DETAIL" title="From the journal" copy="Ideas on choosing jewellery and noticing the details." />
      <div className="journal-grid">
        {stories.map((story) => (
          <Link href={story.href} className="journal-card" key={story.title} aria-label={story.action}>
            <div className="journal-image">
              <Image src={story.image} alt={story.alt} fill sizes="(max-width: 700px) 78vw, 380px" />
              <span className="journal-pill">{story.label}</span>
            </div>
            <div className="journal-body">
              <div className="journal-meta"><span>{story.label}</span><span>{story.date}</span></div>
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
