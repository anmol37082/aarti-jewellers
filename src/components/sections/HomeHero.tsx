"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./SectionTitle";
import styles from "./HomeHero.module.css";

const slides = [
  {
    image: "/images/hero.webp",
    alt: "AARTI jewellery campaign image",
    eyebrow: "GOLD · DIAMOND · SILVER",
    title: <>Jewellery for<br />every <em>occasion.</em></>,
    copy: "Explore jewellery for everyday wear, celebrations and everything in between.",
    action: "Shop all jewellery",
    href: "/collections/all",
  },
  {
    image: "/images/gold.webp",
    alt: "Gold jewellery collection image",
    eyebrow: "THE GOLD COLLECTION",
    title: <>A little <em>gold,</em><br />a lot of meaning.</>,
    copy: "Discover the gold designs currently featured in the AARTI collection.",
    action: "Explore gold jewellery",
    href: "/collections/gold",
  },
  {
    image: "/images/bridal.webp",
    alt: "Bridal jewellery collection image",
    eyebrow: "FOR YOUR WEDDING MOMENTS",
    title: <>Made for your<br /><em>meaningful</em> moments.</>,
    copy: "Explore bridal designs in the AARTI collection.",
    action: "Discover bridal jewellery",
    href: "/collections/bridal",
  },
];

export function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[activeSlide];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const showSlide = (index: number) => setActiveSlide((index + slides.length) % slides.length);

  return (
    <section
      className={`${styles.root} hero`}
      aria-label="AARTI Jewellers featured collections"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="hero-photo" key={slide.image}>
        <Image src={slide.image} alt={slide.alt} fill priority={activeSlide === 0} sizes="100vw" />
      </div>
      <div className="hero-content" aria-live="polite" aria-atomic="true">
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <h1>{slide.title}</h1>
        <p>{slide.copy}</p>
        <Link className="button button-gold" href={slide.href}>
          {slide.action} <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="hero-slider-controls" aria-label="Hero slides">
        <button type="button" onClick={() => showSlide(activeSlide - 1)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
        <div className="hero-slider-dots">
          {slides.map((item, index) => <button key={item.eyebrow} type="button" onClick={() => showSlide(index)} aria-label={`Show slide ${index + 1}: ${item.eyebrow}`} aria-current={activeSlide === index} />)}
        </div>
        <button type="button" onClick={() => showSlide(activeSlide + 1)} aria-label="Next slide"><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}
