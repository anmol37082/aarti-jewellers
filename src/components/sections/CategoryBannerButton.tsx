"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./CategoryBanner.module.css";

export function CategoryBannerButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const reset = () => {
      button.classList.remove(styles.near);
      button.style.transform = "";
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) reset();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      const rect = button.getBoundingClientRect();
      const padding = 60;
      const inside = event.clientX > rect.left - padding && event.clientX < rect.right + padding
        && event.clientY > rect.top - padding && event.clientY < rect.bottom + padding;

      if (!inside) {
        reset();
        return;
      }

      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      button.style.setProperty("--mx", `${x * 100}%`);
      button.style.setProperty("--my", `${y * 100}%`);
      button.style.transform = `perspective(500px) translate(${(event.clientX - centerX) * .18}px, ${(event.clientY - centerY) * .25}px) rotateX(${(.5 - y) * 20}deg) rotateY(${(x - .5) * 24}deg) scale(1.06)`;
      button.classList.add(styles.near);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
    };
  }, []);

  return (
    <Link ref={buttonRef} className={`${styles.mag} button button-gold`} href="/collections/all">
      <span>Explore the collection</span><ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}
