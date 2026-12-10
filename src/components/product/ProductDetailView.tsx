import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { Breadcrumbs } from "@/components/catalogue/Breadcrumbs";
import { ProductGallery } from "./ProductGallery";
import { ProductEnquiryCTA } from "./ProductEnquiryCTA";
import styles from "../sections/ProductDetail.module.css";

export function ProductDetailView({ product }: { product: Product }) {
  const gender = product.gender ?? (product.category === "Men's" ? "Men's" : undefined);
  const specifications = [
    ["Product code", product.id],
    ["Category", product.category],
    ["Metal", product.metal],
    ["Purity", product.purity],
    ...(product.weight ? [["Weight", product.weight]] : []),
    ...(product.gemstoneDetails ? [["Gemstone details", product.gemstoneDetails]] : []),
    ["Occasion", product.occasion],
    ...(gender ? [["Gender", gender]] : []),
  ];

  return (
    <>
      <div className={styles.breadcrumbWrap}><Breadcrumbs title={product.name} /></div>
      <section className={styles.productLayout}>
        <ProductGallery product={product} />
        <div className={styles.productInfo}>
          <p className={styles.eyebrow}>{product.category} <span aria-hidden="true">·</span> AARTI JEWELLERS</p>
          <h1>{product.name}</h1>
          <p className={styles.productCode}>Product code: <span>{product.id}</span></p>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.actions}>
            <ProductEnquiryCTA product={product} />
            <Link className={styles.secondaryAction} href="/contact">Contact Us <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <p className={styles.enquiryNote}>This is a catalogue enquiry. No purchase or payment is taken on this website.</p>
          <div className={styles.summarySpecs}>
            <div><span>Metal</span><strong>{product.metal}</strong></div>
            <div><span>Purity</span><strong>{product.purity}</strong></div>
            <div><span>Occasion</span><strong>{product.occasion}</strong></div>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.detailsInner}>
          <div className={styles.descriptionBlock}>
            <p className={styles.sectionKicker}>THE DESIGN</p>
            <h2>About this piece</h2>
            <p>{product.description}</p>
          </div>
          <div className={styles.specificationBlock}>
            <p className={styles.sectionKicker}>PRODUCT DETAILS</p>
            <h2>Specifications</h2>
            <dl>{specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </div>
      </section>
    </>
  );
}
