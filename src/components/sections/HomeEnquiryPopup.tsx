"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import styles from "./HomeEnquiryPopup.module.css";

const dismissedKey = "aarti-home-enquiry-dismissed";
const whatsappNumber = "917851037082";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I would like to enquire about AARTI jewellery.")}`;

export function HomeEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(dismissedKey)) return;

    let ticking = false;
    const checkScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        if (progress >= 0.5) {
          setIsOpen(true);
          window.removeEventListener("scroll", checkScroll);
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const dismiss = () => {
    window.sessionStorage.setItem(dismissedKey, "1");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <aside className={styles.popup} aria-labelledby="home-enquiry-title" role="dialog">
      <button className={styles.close} type="button" onClick={dismiss} aria-label="Close enquiry popup">
        <X size={18} aria-hidden="true" />
      </button>
      <div className={styles.icon}><MessageCircle size={21} aria-hidden="true" /></div>
      <p className={styles.eyebrow}>HERE WHEN YOU NEED US</p>
      <h2 id="home-enquiry-title">Found something you love?</h2>
      <p className={styles.copy}>Send us an enquiry and we’ll be happy to help.</p>
      <a className={styles.action} href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={dismiss}>
        Send enquiry on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </aside>
  );
}
