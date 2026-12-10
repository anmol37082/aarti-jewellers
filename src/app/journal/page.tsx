import Link from "next/link";
import Image from "next/image";
import styles from "./journal.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewellery Style Journal",
  description: "Read AARTI style notes on choosing jewellery and noticing design details in the catalogue.",
  path: "/journal",
  image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
  imageAlt: "Gold jewellery styled for everyday wear",
});

const stories = [
  {
    title: "Making everyday gold feel like your own",
    tag: "STYLE NOTES",
    description:
      "A simple starting point for choosing gold pieces that fit your daily routine and personal style.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Gold jewellery styled for everyday wear",
    link: "/collections/gold",
    linkText: "Explore gold jewellery",
  },
  {
    title: "What to notice in the details",
    tag: "CRAFT & DETAIL",
    description:
      "Look closely at shape, finish and small design choices when you find a piece you love.",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Close detail of a jewellery design",
    link: "/craftsmanship",
    linkText: "Explore craftsmanship",
  },
];

export default function Journal() {
  return (
    <div className={styles.page}>
      <div className="page-hero">
        <p className="eyebrow">STYLE &amp; DETAIL</p>
        <h1>Ideas to wear your way</h1>
        <p>
          Notes on choosing jewellery, finding your style and appreciating the
          details.
        </p>
      </div>
      <section className="page-body">
        <div className="journal-grid">
          {stories.map((story) => (
            <article className="journal-card" key={story.title}>
              <div className="journal-image">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <small>{story.tag}</small>
              <h3>{story.title}</h3>
              <p className="muted">{story.description}</p>
              <Link href={story.link} className="text-link">
                {story.linkText}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
