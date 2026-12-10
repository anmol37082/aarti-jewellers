"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./ReviewInvitation.module.css";

const sampleReviews = [
  {
    name: "Aanya S.",
    text: "The design feels so elegant and special. It was a lovely finishing touch for my celebration.",
  },
  {
    name: "Meera I.",
    text: "I loved the thoughtful detailing. It has a timeless look that feels perfect for festive moments.",
  },
  {
    name: "Kavya P.",
    text: "A beautiful design and such a meaningful gift. The piece felt personal from the moment I saw it.",
  },
];

function TypewriterReview({ name, text }: { name: string; text: string }) {
  const [active, setActive] = useState(false);
  const [visibleText, setVisibleText] = useState(text);

  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      setVisibleText((current) => {
        const next = text.slice(0, current.length + 1);
        if (next.length === text.length) window.clearInterval(timer);
        return next;
      });
    }, 24);

    return () => window.clearInterval(timer);
  }, [active, text]);

  const startTyping = () => {
    setVisibleText("");
    setActive(true);
  };

  const stopTyping = () => {
    setActive(false);
    setVisibleText(text);
  };

  return (
    <article
      className={`${styles.review} ${active ? styles.typing : ""}`}
      tabIndex={0}
      onMouseEnter={startTyping}
      onMouseLeave={stopTyping}
      onFocus={startTyping}
      onBlur={stopTyping}
    >
      <div className={styles.stars} role="img" aria-label="Sample five-star rating">
        {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
      </div>
      <blockquote aria-label={text}>
        “{visibleText}<span className={styles.cursor} aria-hidden="true" />”
        <span className={styles.screenReaderOnly}>{text}</span>
      </blockquote>
      <p className={styles.name}>{name}</p>
    </article>
  );
}

export function ReviewInvitation() {
  return (
    <section className={styles.root} aria-labelledby="review-invitation-title">
      <div className={styles.content}>
        <p className="eyebrow">SAMPLE REVIEWS</p>
        <h2 id="review-invitation-title">A little love for the details.</h2>
        <p className={styles.disclaimer}>These fictional sample reviews are for preview only and are not verified customer feedback.</p>
      </div>
      <div className={styles.reviews}>
        {sampleReviews.map((review) => (
          <TypewriterReview key={review.name} name={review.name} text={review.text} />
        ))}
      </div>
    </section>
  );
}
