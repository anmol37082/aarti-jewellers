import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  CategoryTiles,
  Eyebrow,
  ProductRail,
  SectionTitle,
  StoryBand,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image
            src="/images/hero.webp"
            alt="Woman wearing Himachali traditional attire and gold jewellery"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-content">
          <Eyebrow>GOLD · DIAMOND · SILVER</Eyebrow>
          <h1>
            Jewellery for
            <br />
            every <em>occasion.</em>
          </h1>
          <p>
            Explore jewellery for everyday wear, celebrations and everything
            in between.
          </p>
          <Link className="button button-gold" href="/collections/all">
            Shop all jewellery <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <CategoryTiles />
      <section className="category-banner" aria-label="AARTI jewellery showcase">
        <Image
          src="/images/banner.webp"
          alt="AARTI jewellery collection"
          fill
          sizes="100vw"
        />
      </section>
      <ProductRail title="Pieces to discover" kicker="A CLOSER LOOK" />
      <StoryBand />
      <section className="journal-teaser container">
        <SectionTitle
          kicker="STYLE & DETAIL"
          title="From the journal"
          copy="Ideas on choosing jewellery and noticing the details."
        />
        <div className="journal-grid">
          <Link href="/journal" className="journal-card">
            <div className="journal-image">
              <Image
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"
                alt="Gold jewellery styled for everyday wear"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <small>STYLE NOTES</small>
            <h3>Making everyday gold feel like your own</h3>
            <span>
              Read the journal <ArrowUpRight size={14} />
            </span>
          </Link>
          <Link href="/craftsmanship" className="journal-card">
            <div className="journal-image">
              <Image
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85"
                alt="Close detail of a jewellery design"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <small>CRAFT &amp; DETAIL</small>
            <h3>What to notice in the details</h3>
            <span>
              Explore craftsmanship <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
