"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/UI";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const p = products.find((x) => x.id === params.slug) || products[0];

  return (
    <>
      <section className="product-detail">
        <div className="detail-image">
          <Image src={p.image} alt={p.name} fill priority sizes="55vw" />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{p.category.toUpperCase()} · AARTI SIGNATURE</p>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <p className="detail-meta">
            <strong>Metal:</strong> {p.metal}<br />
            <strong>Purity:</strong> {p.purity}<br />
            <strong>Occasion:</strong> {p.occasion}
          </p>
          <div className="detail-actions">
            <Link className="button button-dark full" href="/contact">
              Enquire about this piece <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <h2 className="section-title">You may also love</h2>
        <div className="product-grid">
          {products.filter((x) => x.id !== p.id).slice(0, 4).map((x) => (
            <ProductCard key={x.id} product={x} />
          ))}
        </div>
      </section>
    </>
  );
}
