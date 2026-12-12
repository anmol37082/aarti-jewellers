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
  {
    name: "Riya M.",
    text: "The craftsmanship is lovely, and the piece feels comfortable enough to wear all day.",
  },
  {
    name: "Anika R.",
    text: "I was looking for something timeless, and this design was exactly what I had in mind.",
  },
  {
    name: "Sana K.",
    text: "The detailing caught my eye right away. It feels elegant without being too heavy.",
  },
  {
    name: "Diya V.",
    text: "Such a thoughtful gift. The classic design made it feel extra special for the occasion.",
  },
  {
    name: "Naina J.",
    text: "The finish is beautiful and pairs effortlessly with both traditional and modern outfits.",
  },
  {
    name: "Ishita B.",
    text: "A graceful design with lovely details. I received so many compliments wearing it.",
  },
  {
    name: "Tara D.",
    text: "It has the perfect balance of sparkle and simplicity. I know I will treasure it for years.",
  },
];

function TypewriterReview({ name, text, duplicate = false }: { name: string; text: string; duplicate?: boolean }) {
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
      tabIndex={duplicate ? -1 : 0}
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
      <div className={styles.reviewsViewport}>
        <div className={styles.reviews}>
          {[false, true].map((duplicate) => (
            <div className={styles.reviewSet} aria-hidden={duplicate} key={String(duplicate)}>
              {sampleReviews.map((review) => (
                <TypewriterReview key={review.name} name={review.name} text={review.text} duplicate={duplicate} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
