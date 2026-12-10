"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import styles from "../sections/ProductDetail.module.css";

export function ProductEnquiryCTA({ product }: { product: Product }) {
  const router = useRouter();

  function startEnquiry() {
    const params = new URLSearchParams({
      product: product.name,
      code: product.id,
      url: new URL(window.location.pathname, window.location.origin).toString(),
    });
    router.push(`/contact?${params.toString()}`);
  }

  return (
    <button className={`${styles.primaryAction} button button-dark`} type="button" onClick={startEnquiry}>
      Enquire About This Jewellery <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}
