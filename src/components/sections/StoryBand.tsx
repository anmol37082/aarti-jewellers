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
        <Eyebrow>LEGACY OF GENERATIONS</Eyebrow>
        <h2>Jewellery that brings generations together.</h2>
        <p>From the jewellery we admire on our mothers to the pieces we choose for our own celebrations, every design carries memories worth holding on to. At Aarti Jewellers, we celebrate these family traditions with jewellery that stays close to your heart.</p>
        <div className="story-links">
          <Link className="text-link" href="/about">DISCOVER THE AARTI LEGACY <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
