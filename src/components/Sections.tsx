"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./UI";

export function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionTitle({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-title">
      <Eyebrow>{kicker}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function ProductRail({
  title = "Pieces to discover",
  kicker = "AARTI JEWELLERS",
}: {
  title?: string;
  kicker?: string;
}) {
  const isCloserLook = kicker === "A CLOSER LOOK";
  const featuredProducts = products.slice(0, 4);
  const carouselProducts = isCloserLook
    ? [...featuredProducts, ...featuredProducts, ...featuredProducts]
    : featuredProducts;
  const [physicalIndex, setPhysicalIndex] = useState(featuredProducts.length);
  const activeIndex = physicalIndex % featuredProducts.length;
  const carouselRef = useRef<HTMLDivElement>(null);
  const programmaticScrollRef = useRef(false);
  const programmaticScrollTimerRef = useRef<number | null>(null);
  const instantScrollIndexRef = useRef<number | null>(null);
  const drag = useRef<{
    startX: number;
    startY: number;
    startScrollLeft: number;
    startIndex: number;
    horizontal: boolean;
  } | null>(null);

  useEffect(() => {
    if (!isCloserLook) return;
    const timer = window.setInterval(() => {
      setPhysicalIndex((index) => index + 1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isCloserLook]);

  useEffect(() => {
    if (!isCloserLook || !carouselRef.current) return;
    const slide = carouselRef.current.children[physicalIndex] as HTMLElement | undefined;
    if (!slide) return;
    const isInstantScroll = instantScrollIndexRef.current === physicalIndex;
    if (isInstantScroll) instantScrollIndexRef.current = null;
    programmaticScrollRef.current = true;
    carouselRef.current.scrollTo({
      left: slide.offsetLeft - (carouselRef.current.clientWidth - slide.clientWidth) / 2,
      behavior: isInstantScroll ? "auto" : "smooth",
    });
    if (programmaticScrollTimerRef.current !== null) {
      window.clearTimeout(programmaticScrollTimerRef.current);
    }
    programmaticScrollTimerRef.current = window.setTimeout(() => {
      programmaticScrollRef.current = false;
      programmaticScrollTimerRef.current = null;
      const middleSetStart = featuredProducts.length;
      const thirdSetStart = middleSetStart * 2;
      if (physicalIndex < middleSetStart || physicalIndex >= thirdSetStart) {
        const normalizedIndex = physicalIndex < middleSetStart
          ? physicalIndex + middleSetStart
          : physicalIndex - middleSetStart;
        instantScrollIndexRef.current = normalizedIndex;
        setPhysicalIndex(normalizedIndex);
      }
    }, 1000);
    return () => {
      if (programmaticScrollTimerRef.current !== null) {
        window.clearTimeout(programmaticScrollTimerRef.current);
        programmaticScrollTimerRef.current = null;
      }
    };
  }, [featuredProducts.length, isCloserLook, physicalIndex]);

  const moveCarousel = (direction: number) => {
    setPhysicalIndex((index) => index + direction);
  };

  return (
    <section className={`section container${isCloserLook ? " closer-look-section" : ""}`}>
      <SectionTitle
        kicker={kicker}
        title={title}
        copy="Explore gold and diamond designs for everyday wear and special occasions."
      />
      {isCloserLook ? (
        <>
          <div
            className="closer-look-carousel"
            ref={carouselRef}
            onPointerDown={(event) => {
              if (!carouselRef.current) return;
              drag.current = {
                startX: event.clientX,
                startY: event.clientY,
                startScrollLeft: carouselRef.current.scrollLeft,
                startIndex: physicalIndex,
                horizontal: false,
              };
              carouselRef.current.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!drag.current || !carouselRef.current) return;
              const deltaX = event.clientX - drag.current.startX;
              const deltaY = event.clientY - drag.current.startY;
              if (Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) drag.current.horizontal = true;
              if (drag.current.horizontal) {
                event.preventDefault();
                carouselRef.current.scrollLeft = drag.current.startScrollLeft - deltaX;
              }
            }}
            onPointerUp={(event) => {
              const start = drag.current;
              if (start?.horizontal) {
                const deltaX = event.clientX - start.startX;
                if (Math.abs(deltaX) > 36) {
                  setPhysicalIndex(start.startIndex + (deltaX < 0 ? 1 : -1));
                }
              }
              drag.current = null;
            }}
            onPointerCancel={() => { drag.current = null; }}
            onDragStart={(event) => event.preventDefault()}
            onScroll={(event) => {
              if (drag.current?.horizontal || programmaticScrollRef.current) return;
              const track = event.currentTarget;
              const center = track.scrollLeft + track.clientWidth / 2;
              let closestIndex = 0;
              let closestDistance = Number.POSITIVE_INFINITY;
              Array.from(track.children).forEach((child, index) => {
                const element = child as HTMLElement;
                const distance = Math.abs(element.offsetLeft + element.clientWidth / 2 - center);
                if (distance < closestDistance) {
                  closestDistance = distance;
                  closestIndex = index;
                }
              });
              setPhysicalIndex((index) => index === closestIndex ? index : closestIndex);
            }}
          >
            {carouselProducts.map((product, index) => (
              <div
                className={`closer-look-slide${activeIndex === index % featuredProducts.length ? " is-active" : ""}`}
                key={`${product.id}-${index}`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div className="closer-look-controls" aria-label="Product carousel controls">
            <button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous product"><ArrowLeft size={17} /></button>
            <div className="closer-look-dots">
              {featuredProducts.map((product, index) => (
                <button
                  type="button"
                  key={product.id}
                  className={activeIndex === index ? "is-active" : ""}
                  onClick={() => setPhysicalIndex(featuredProducts.length + index)}
                  aria-label={`Show ${product.name}`}
                  aria-current={activeIndex === index}
                />
              ))}
            </div>
            <button type="button" onClick={() => moveCarousel(1)} aria-label="Next product"><ArrowRight size={17} /></button>
          </div>
        </>
      ) : (
        <div className="product-grid">
          {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
      <div className="center-link">
        <Link href="/collections/all">
          View all jewellery <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}

export function StoryBand() {
  return (
    <section className="story-band">
      <div
        className="story-image"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1600&q=85)",
        }}
      />
      <div className="story-copy">
        <Eyebrow>CRAFT &amp; DETAIL</Eyebrow>
        <h2>
          Look closer.
          <br />
          Find your <em>favourite.</em>
        </h2>
        <p>
          Explore the details, materials and finishes that make each design
          feel personal.
        </p>
        <Link className="text-link" href="/craftsmanship">
          Explore craftsmanship <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export function CategoryTiles() {
  const categories = [
    {
      name: "Gold",
      image: "/images/gold.webp",
      href: "/collections/gold",
    },
    {
      name: "Diamond",
      image: "/images/diamond.webp",
      href: "/collections/diamond",
    },
    {
      name: "Bridal",
      image: "/images/bridal.webp",
      href: "/collections/bridal",
    },
    {
      name: "Silver",
      image: "/images/silver.webp",
      href: "/collections/silver",
    },
  ];

  return (
    <section className="section container category-section">
      <SectionTitle
        kicker="SHOP BY CATEGORY"
        title="Explore jewellery"
      />
      <div className="category-grid">
        {categories.map((category) => (
          <Link
            href={category.href}
            className="category-tile"
            key={category.name}
          >
            <div className="category-image category-image--labeled">
              <Image
                src={category.image}
                alt={
                  category.name === "Gold"
                    ? "Ornate gold and black bead necklace"
                    : category.name === "Silver"
                      ? "Ornate silver necklace with red stones"
                      : category.name === "Diamond"
                        ? "Diamond necklace with a pear-shaped centerpiece"
                        : category.name === "Bridal"
                          ? "Statement bridal diamond necklace"
                          : `${category.name} jewellery`
                }
                fill
                sizes="(max-width: 700px) 50vw, 25vw"
              />
              <div className="category-label category-label--overlay">
                <h3>{category.name}</h3>
                <ArrowUpRight size={17} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
