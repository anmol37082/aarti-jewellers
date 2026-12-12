"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { products } from "@/data/products";
import { ProductCard } from "@/components/UI";
import { Breadcrumbs } from "./Breadcrumbs";
import {
  belongsToCategory,
  categories,
  getListingProducts,
  type CategorySlug,
  type CatalogueListing,
} from "./catalogue-data";
import styles from "./Catalogue.module.css";

type FilterState = { category: string; type: CategorySlug | "" };
const emptyFilters: FilterState = { category: "", type: "" };
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

export function CatalogueBrowser({ listing, initialQuery = "" }: { listing: CatalogueListing; initialQuery?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState("featured");
  const baseProducts = useMemo(() => getListingProducts(listing, products), [listing]);
  const categoryOptions = useMemo(() => unique(baseProducts.map((product) => product.category)), [baseProducts]);
  const typeOptions = useMemo(() => {
    const productsInCategory = filters.category
      ? baseProducts.filter((product) => product.category === filters.category)
      : baseProducts;
    return (Object.keys(categories) as CategorySlug[]).filter((type) =>
      productsInCategory.some((product) => belongsToCategory(type, product)),
    );
  }, [baseProducts, filters.category]);

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    const result = baseProducts.filter((product) => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.type && !belongsToCategory(filters.type, product)) return false;
      if (listing.slug !== "new-arrivals" && term && ![product.name, product.id, product.category, product.metal, product.purity, product.occasion]
        .some((value) => value.toLocaleLowerCase().includes(term))) return false;
      return true;
    });

    if (sort === "az") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") result.sort((a, b) => b.name.localeCompare(a.name));
    return result;
  }, [baseProducts, filters, listing.slug, query, sort]);

  const hasActiveFilters = listing.slug !== "new-arrivals" && Boolean(filters.category || filters.type || query.trim());

  function updateQuery(value: string) {
    setQuery(value);
    const params = new URLSearchParams(window.location.search);
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    const suffix = params.size ? `?${params.toString()}` : "";
    router.replace(`${window.location.pathname}${suffix}`, { scroll: false });
  }

  function clearAll() {
    setFilters(emptyFilters);
    setSort("featured");
    updateQuery("");
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="catalogue-title">
        <Image src={listing.image} alt={listing.imageAlt} fill priority sizes="100vw" />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <Breadcrumbs title={listing.title} category={listing.kind === "category"} />
          <p className={styles.kicker}>{listing.introLabel}</p>
          <h1 id="catalogue-title">{listing.title}</h1>
          <p className={styles.description}>{listing.description}</p>
        </div>
      </section>
      <section className={styles.catalogue} aria-label={`${listing.title} catalogue`}>
        {listing.slug !== "new-arrivals" && <>
        <div className={styles.categoryBar} aria-label="Filter by material">
          <span className={styles.filterGroupLabel}>Collection</span>
          <button type="button" className={!filters.category ? styles.activeCategory : undefined} aria-pressed={!filters.category} onClick={() => setFilters((current) => ({ ...current, category: "", type: "" }))}>All materials</button>
          {categoryOptions.map((category) => <button type="button" key={category} className={filters.category === category ? styles.activeCategory : undefined} aria-pressed={filters.category === category} onClick={() => setFilters({ category, type: "" })}>{category}</button>)}
        </div>
        <div className={styles.searchRow}>
          {listing.kind === "collection" ? (
            <div className={styles.typeBar} aria-label="Filter by jewellery type">
              <span className={styles.filterGroupLabel}>{filters.category ? `${filters.category} styles` : "Jewellery type"}</span>
              <button type="button" className={!filters.type ? styles.activeCategory : undefined} aria-pressed={!filters.type} onClick={() => setFilters((current) => ({ ...current, type: "" }))}>All types</button>
              {typeOptions.map((type) => <button type="button" key={type} className={filters.type === type ? styles.activeCategory : undefined} aria-pressed={filters.type === type} onClick={() => setFilters((current) => ({ ...current, type }))}>{categories[type].title}</button>)}
            </div>
          ) : (
            <label className={styles.searchField}>
              <span className="visually-hidden">Search this catalogue</span>
              <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search jewellery by name or detail" />
            </label>
          )}
          <label className={styles.sortField}>
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured (catalogue order)</option>
              <option value="az">Alphabetical: A–Z</option>
              <option value="za">Alphabetical: Z–A</option>
            </select>
          </label>
        </div>
        </>}

        <div className={styles.resultHeading}>
          <p aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</p>
          <span>{listing.title}</span>
        </div>

        {visibleProducts.length ? (
          <div className={styles.productGrid}>
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.kicker}>AARTI JEWELLERS</p>
            <h2>{hasActiveFilters ? "No pieces match these filters" : "No pieces listed yet"}</h2>
            <p>{hasActiveFilters ? "Adjust or clear your filters to explore this catalogue." : "There are no matching products in the current catalogue. This page will show pieces when verified catalogue data is available."}</p>
            {hasActiveFilters && <button type="button" onClick={clearAll}>Clear all filters</button>}
            {listing.kind === "category" && <Link href="/collections/all">Explore all jewellery</Link>}
          </div>
        )}
      </section>

    </>
  );
}
