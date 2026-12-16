"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Product } from "@/data/products";
import { SectionTitle } from "./SectionTitle";
import styles from "./GiftingSwiper.module.css";

type SliderState = {
  active: number;
  previous: number | null;
  direction: 1 | -1;
};

const bridalQuotes = [
  {
    title: "A Beautiful Look for Your Big Day",
    copy: "Find the jewellery that completes your bridal look and adds to the beauty of your wedding celebrations.",
  },
  {
    title: "Jewellery for Moments Worth Celebrating",
    copy: "Elegant designs to make family gatherings, weddings and festivities even more memorable.",
  },
  {
    title: "Jewellery That Feels Like Her",
    copy: "From everyday favourites to statement pieces, find designs that reflect her taste and complement her wardrobe.",
  },
  {
    title: "Made for Days Filled with Happiness",
    copy: "Beautiful jewellery to wear while celebrating life's happiest occasions with family and loved ones.",
  },
  {
    title: "Jewellery for Moments Worth Celebrating",
    copy: "Beautiful designs to complement your favourite outfits and make family gatherings, weddings and festive celebrations even more special.",
  },
];

export function GiftingSwiper({ items }: { items: Product[] }) {
  const [slider, setSlider] = useState<SliderState>({ active: 0, previous: null, direction: 1 });
  const pointerStart = useRef<number | null>(null);
  const product = items.length ? items[slider.active % items.length] : null;
  const quote = bridalQuotes[slider.active % bridalQuotes.length];

  useEffect(() => {
    if (items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setSlider((current) => ({
        active: (current.active + 1) % items.length,
        previous: current.active,
        direction: 1,
      }));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const moveTo = (index: number) => {
    if (!items.length) return;
    setSlider((current) => {
      const active = (index + items.length) % items.length;
      if (active === current.active) return current;
      return { active, previous: current.active, direction: active > current.active ? 1 : -1 };
    });
  };

  const moveBy = (amount: 1 | -1) => {
    setSlider((current) => ({
      active: (current.active + amount + items.length) % items.length,
      previous: current.active,
      direction: amount,
    }));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") moveBy(-1);
    if (event.key === "ArrowRight") moveBy(1);
  };

  return (
    <section className={styles.section} aria-label="Bridal collection">
      <SectionTitle kicker="MADE FOR YOUR WEDDING MOMENTS" title="Bridal Collection" copy="From your first ceremony to the wedding celebrations, find jewellery that makes every bridal look feel special." />
      {product && (
        <div className={styles.showcase}>
          <blockquote className={styles.quote} key={slider.active} aria-live="polite">
            <span className={styles.quoteMark} aria-hidden="true">“</span>
            <h3>{quote.title}</h3>
            <p>{quote.copy}</p>
          </blockquote>
          <div className={styles.carousel}>
            <div
              className={styles.photo}
              role="region"
              aria-label="Jewellery inspiration carousel"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={(event) => { pointerStart.current = event.clientX; }}
              onPointerUp={(event) => {
                if (pointerStart.current === null) return;
                const distance = event.clientX - pointerStart.current;
                pointerStart.current = null;
                if (Math.abs(distance) > 40) moveBy(distance < 0 ? 1 : -1);
              }}
              onPointerCancel={() => { pointerStart.current = null; }}
            >
              <div className={styles.window}>
                {items.map((item, index) => {
                  const slideClass = index === slider.active
                    ? styles.slideActive
                    : index === slider.previous
                      ? slider.direction > 0 ? styles.slideExitLeft : styles.slideExitRight
                      : slider.direction > 0 ? styles.slideRight : styles.slideLeft;

                  return (
                    <Link
                      className={`${styles.slide} ${slideClass}`}
                      href="/collections/bridal"
                      aria-label={`Explore ${item.name} in the bridal collection`}
                      aria-hidden={index !== slider.active}
                      tabIndex={index === slider.active ? 0 : -1}
                      key={item.id}
                    >
                      <Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 85vw, 420px" />
                    </Link>
                  );
                })}
              </div>
              <Image className={styles.fixedFrame} src="/images/gifting-arch-frame.webp" alt="" aria-hidden="true" fill sizes="(max-width: 700px) 85vw, 420px" />
            </div>
            <div className={styles.dots} aria-label="Choose a jewellery piece">
              {items.map((item, index) => (
                <button
                  className={`${styles.dot} ${index === slider.active ? styles.dotActive : ""}`}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  aria-current={index === slider.active ? "true" : undefined}
                  onClick={() => moveTo(index)}
                  key={item.id}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
