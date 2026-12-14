import Image from "next/image";
import styles from "./HomeBenefits.module.css";

const benefits = [
  { label: "GIA-Graded Diamonds", icon: "/images/benefits-icons/diamond.svg" },
  { label: "Bespoke Jewellery, No Repeats", icon: "/images/benefits-icons/bespoke.svg" },
  { label: "Trusted Legacy of 75+ Years", icon: "/images/benefits-icons/legacy.svg" },
  { label: "Lifetime Buyback", icon: "/images/benefits-icons/lifetime.svg" },
  { label: "Hallmarked Gold", icon: "/images/benefits-icons/hallmark.svg" },
];

export function HomeBenefits() {
  return (
    <section className={`${styles.root} home-benefits`} aria-label="AARTI jewellery assurances">
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul className={styles.list} key={copy} aria-hidden={copy === 1}>
              {benefits.map(({ label, icon }) => (
                <li className={styles.item} key={label}>
                  <Image className={styles.icon} src={icon} alt="" width={64} height={64} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
