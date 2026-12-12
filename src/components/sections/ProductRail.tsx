"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products, type Product } from "@/data/products";
import { ProductCard } from "@/components/UI";
import { SectionTitle } from "./SectionTitle";
import styles from "./ProductRail.module.css";

export function ProductRail({
  title = "Pieces to discover",
  kicker = "AARTI JEWELLERS",
  items,
  copy = "Explore jewellery for everyday wear and special occasions.",
  href = "/collections/all",
}: {
  title?: string;
  kicker?: string;
  items?: Product[];
  copy?: string;
  href?: string;
}) {
  const isCloserLook = kicker === "A CLOSER LOOK" || kicker === "JUST ADDED";
  const showProductDetails = !["FOR A MEANINGFUL MOMENT", "A CLOSER LOOK"].includes(kicker);
  const splitCardImages = kicker === "FOR A MEANINGFUL MOMENT";
  const isEditorialCollection = ["FOR THE CELEBRATION", "GOLD COLLECTION", "DIAMOND COLLECTION", "FOR A MEANINGFUL MOMENT"].includes(kicker);
  const featuredProducts = items ?? products.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElementTagNameMap["section"]>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCloserLook || !sectionRef.current || !shellRef.current || !carouselRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const shell = shellRef.current;
    const track = carouselRef.current;
    const media = gsap.matchMedia();

    media.add("(min-width: 781px) and (prefers-reduced-motion: no-preference)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      if (getDistance() === 0) return;
      shell.style.height = `${section.offsetHeight + getDistance() * 2}px`;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: shell,
          start: "top top",
          end: () => {
            const distance = getDistance();
            shell.style.height = `${section.offsetHeight + distance * 2}px`;
            return `+=${distance * 2}`;
          },
          scrub: 1.6,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
        shell.style.height = "";
      };
    });

    return () => media.revert();
  }, [isCloserLook]);

  const scrollToCard = (index: number) => {
    const card = carouselRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div ref={shellRef} className={isCloserLook ? "closer-look-shell" : undefined}>
      <section
        ref={sectionRef}
        className={`${styles.root} section${isCloserLook || isEditorialCollection ? "" : " container"}${isCloserLook ? " closer-look-section" : isEditorialCollection ? " editorial-product-section" : ""}`}
      >
        <SectionTitle
          kicker={kicker}
          title={title}
          copy={copy}
        />
        {isCloserLook ? (
          <>
            <div
              className="closer-look-carousel"
              ref={carouselRef}
              onScroll={(event) => {
                const track = event.currentTarget;
                const center = track.scrollLeft + track.clientWidth / 2;
                let nearestIndex = 0;
                let nearestDistance = Number.POSITIVE_INFINITY;

                Array.from(track.children).forEach((child, index) => {
                  const card = child as HTMLElement;
                  const distance = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
                  if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestIndex = index;
                  }
                });
                setActiveIndex(nearestIndex);
              }}
            >
              {featuredProducts.map((product) => (
                <div className="closer-look-slide" key={product.id}>
                  <ProductCard product={product} showDetails={showProductDetails} splitHover={splitCardImages} />
                </div>
              ))}
            </div>
            <div className="closer-look-controls" aria-label="Product carousel controls">
              <button
                type="button"
                onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
                aria-label="Previous product"
                disabled={activeIndex === 0}
              >
                <ArrowLeft size={17} />
              </button>
              <div className="closer-look-dots">
                {featuredProducts.map((product, index) => (
                  <button
                    type="button"
                    key={product.id}
                    className={activeIndex === index ? "is-active" : ""}
                    onClick={() => scrollToCard(index)}
                    aria-label={`Show ${product.name}`}
                    aria-current={activeIndex === index}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollToCard(Math.min(featuredProducts.length - 1, activeIndex + 1))}
                aria-label="Next product"
                disabled={activeIndex === featuredProducts.length - 1}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} showDetails={showProductDetails} splitHover={splitCardImages} />
            ))}
          </div>
        )}
        <div className="center-link">
          <Link href={href}>
            View all jewellery <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
