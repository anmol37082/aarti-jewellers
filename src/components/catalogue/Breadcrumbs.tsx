import Link from "next/link";
import styles from "./Catalogue.module.css";

export function Breadcrumbs({ title, category = false }: { title: string; category?: boolean }) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {category ? (
          <><li><Link href="/collections/all">Jewellery</Link></li><li aria-current="page">{title}</li></>
        ) : (
          <><li><Link href="/collections/all">Collections</Link></li><li aria-current="page">{title}</li></>
        )}
      </ol>
    </nav>
  );
}
