import styles from "./SectionTitle.module.css";

export function Eyebrow({ children }: { children: string }) {
  return <p className={`${styles.eyebrow} eyebrow`}>{children}</p>;
}

export function SectionTitle({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <div className={`${styles.anchor} ${styles.title} section-title`}>
      <Eyebrow>{kicker}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
