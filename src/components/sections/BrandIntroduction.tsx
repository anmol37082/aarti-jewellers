"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import styles from "./BrandIntroduction.module.css";

export function BrandIntroduction() {
  const trackRef = useRef<HTMLElement>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  const updateZoomLens = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const imageBox = imageBoxRef.current;
    const imageTrack = imageBox?.querySelector<HTMLElement>("[data-image-track]");
    const lens = lensRef.current;
    if (!imageBox || !imageTrack || !lens) return;

    const trackRect = imageTrack.getBoundingClientRect();
    const boxRect = imageBox.getBoundingClientRect();
    const lensSize = 150;
    const zoom = 2.6;
    const imageX = event.clientX - trackRect.left;
    const imageY = event.clientY - trackRect.top;

    lens.style.left = `${event.clientX - boxRect.left - lensSize / 2}px`;
    lens.style.top = `${event.clientY - boxRect.top - lensSize / 2}px`;
    lens.style.backgroundSize = `${imageTrack.offsetWidth * zoom}px ${imageTrack.offsetHeight * zoom}px`;
    lens.style.backgroundPosition = `${lensSize / 2 - imageX * zoom}px ${lensSize / 2 - imageY * zoom}px`;
    lens.classList.add(styles.lensOn);
  };

  const hideZoomLens = () => lensRef.current?.classList.remove(styles.lensOn);

  useEffect(() => {
    if (window.matchMedia("(max-width: 700px), (prefers-reduced-motion: reduce)").matches) return;
    const track = trackRef.current;
    const imageBox = imageBoxRef.current;
    const imageTrack = imageBox?.querySelector<HTMLElement>(`[data-image-track]`);
    if (!track || !imageBox || !imageTrack) return;

    let frame = 0;
    const updateImagePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stickyStage = imageBox.parentElement;
        const scrollable = Math.max(1, track.offsetHeight - (stickyStage?.offsetHeight ?? window.innerHeight));
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const progress = Math.min(1, Math.max(0, (window.scrollY - trackTop) / scrollable));
        const maxMove = Math.max(0, imageTrack.offsetHeight - imageBox.clientHeight);
        imageTrack.style.transform = `translate3d(0, ${-progress * maxMove}px, 0)`;
      });
    };

    updateImagePosition();
    window.addEventListener("scroll", updateImagePosition, { passive: true });
    window.addEventListener("resize", updateImagePosition);
    const image = imageTrack.querySelector("img");
    image?.addEventListener("load", updateImagePosition);
    const resizeObserver = new ResizeObserver(updateImagePosition);
    resizeObserver.observe(track);
    resizeObserver.observe(imageBox);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateImagePosition);
      window.removeEventListener("resize", updateImagePosition);
      image?.removeEventListener("load", updateImagePosition);
      resizeObserver.disconnect();
      imageTrack.style.transform = "";
    };
  }, []);

  return (
    <section ref={trackRef} className={styles.section} aria-labelledby="brand-introduction-title">
      <div className={styles.inner}>
        <div
          className={styles.image}
          ref={imageBoxRef}
          onPointerEnter={updateZoomLens}
          onPointerMove={updateZoomLens}
          onPointerLeave={hideZoomLens}
        >
          <div className={styles.imageTrack} data-image-track>
            <Image src="/images/aboutimg.webp" alt="AARTI jewellery featured in the brand introduction" fill sizes="(max-width: 700px) 100vw, 42vw" />
          </div>
          <div ref={lensRef} className={styles.lens} aria-hidden="true" />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>ABOUT AARTI</p>
          <h2 id="brand-introduction-title">A touch of beauty for every big moment.</h2>
          <div className={styles.details}>
            <p>From everyday moments to life's biggest celebrations, jewellery has a special place in our stories. At Aarti Jewellers, we celebrate this connection with designs that bring joy to every occasion and memories that stay for years.</p>
            <Link href="/about" className={styles.link}>EXPLORE THE AARTI LEGACY <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

