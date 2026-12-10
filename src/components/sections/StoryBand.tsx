import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./SectionTitle";
import styles from "./StoryBand.module.css";

export function StoryBand() {
  return (
    <section className={`${styles.root} story-band`} aria-label="AARTI brand story and craftsmanship">
      <div className="story-image">
        <Image src="/images/ourstory.webp" alt="" fill sizes="(max-width: 780px) 100vw, 55vw" />
      </div>
      <div className="story-copy">
        <Eyebrow>CRAFT &amp; DETAIL</Eyebrow>
        <h2>An expression of<br /><em>timeless elegance.</em></h2>
        <p>AARTI brings Indian design heritage into jewellery made for modern expression.</p>
        <div className="story-links">
          <Link className="text-link" href="/about">Discover our story <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
