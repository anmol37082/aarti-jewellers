"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./HomeHero.module.css";

const slides = [
  { image: "/images/hero1.webp", mobileImage: "/images/hero1mob.webp", alt: "AARTI Jewellers featured campaign image one" },
  { image: "/images/hero2.webp", mobileImage: "/images/hero2mob.webp", alt: "AARTI Jewellers featured campaign image two" },
  { image: "/images/hero3.webp", mobileImage: "/images/hero3mob.webp", alt: "AARTI Jewellers featured campaign image three" },
  { image: "/images/hero4.webp", alt: "AARTI Jewellers featured campaign image four" },
];

export function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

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
      aria-label="AARTI Jewellers featured images"
      aria-roledescription="carousel"
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {slides.map((item, index) => (
        <div
          className={`${styles.slide} ${index === activeSlide ? styles.activeSlide : ""}`}
          key={item.image}
          aria-hidden={index !== activeSlide}
        >
          <picture>
            {item.mobileImage && <source media="(max-width: 780px)" srcSet={item.mobileImage} />}
            <Image src={item.image} alt={index === activeSlide ? item.alt : ""} fill priority={index === 0} sizes="100vw" />
          </picture>
        </div>
      ))}
      <div className="hero-slider-controls" aria-label="Hero slides">
        <button type="button" onClick={() => showSlide(activeSlide - 1)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
        <div className="hero-slider-dots">
          {slides.map((item, index) => <button key={item.image} type="button" onClick={() => showSlide(index)} aria-label={`Show hero image ${index + 1}`} aria-current={activeSlide === index} />)}
        </div>
        <button type="button" onClick={() => showSlide(activeSlide + 1)} aria-label="Next slide"><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}
