import { Star } from "lucide-react";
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
          <article className={styles.review} key={review.name}>
            <div className={styles.stars} role="img" aria-label="Sample five-star rating">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
            </div>
            <blockquote>“{review.text}”</blockquote>
            <p className={styles.name}>{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
