"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/UI";
import { Breadcrumbs } from "./Breadcrumbs";
import {
  collectionMembership,
  collections,
  getListingProducts,
  type CatalogueListing,
  type CollectionSlug,
} from "./catalogue-data";
import styles from "./Catalogue.module.css";

type FilterState = { category: string; metal: string; purity: string; occasion: string; gender: string; collection: string };
const emptyFilters: FilterState = { category: "", metal: "", purity: "", occasion: "", gender: "", collection: "" };
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));
const collectionLabels = Object.fromEntries(Object.entries(collections).map(([slug, item]) => [slug, item.title])) as Record<CollectionSlug, string>;

export function CatalogueBrowser({ listing, initialQuery = "" }: { listing: CatalogueListing; initialQuery?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState("featured");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const baseProducts = useMemo(() => getListingProducts(listing, products), [listing]);
  const filterOptions = useMemo(() => ({
    category: unique(products.map((product) => product.category)),
    metal: unique(products.map((product) => product.metal)),
    purity: unique(products.map((product) => product.purity)),
    occasion: unique(products.map((product) => product.occasion)),
  }), []);

  useEffect(() => {
    if (!drawerOpen) return;
    const returnFocusTo = filterTriggerRef.current;
    drawerCloseRef.current?.focus();
    const handleDrawerKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), select:not(:disabled), input:not(:disabled), a[href]");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleDrawerKey);
    return () => {
      window.removeEventListener("keydown", handleDrawerKey);
      returnFocusTo?.focus();
    };
  }, [drawerOpen]);

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    const result = baseProducts.filter((product) => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.metal && product.metal !== filters.metal) return false;
      if (filters.purity && product.purity !== filters.purity) return false;
      if (filters.occasion && product.occasion !== filters.occasion) return false;
      const isMen = product.category === "Men's";
      if (filters.gender === "Men's" && !isMen) return false;
      if (filters.gender === "Not specified" && isMen) return false;
      if (filters.collection && !collectionMembership(product).includes(filters.collection as CollectionSlug)) return false;
      if (term && ![product.name, product.id, product.category, product.metal, product.purity, product.occasion]
        .some((value) => value.toLocaleLowerCase().includes(term))) return false;
      return true;
    });

    if (sort === "az") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") result.sort((a, b) => b.name.localeCompare(a.name));
    return result;
  }, [baseProducts, filters, query, sort]);

  const activeFilters = Object.entries(filters).filter(([, value]) => value);
  const hasActiveFilters = activeFilters.length > 0 || Boolean(query.trim());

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

  function selectFor(key: keyof FilterState) {
    const options = key === "category" ? filterOptions.category
      : key === "metal" ? filterOptions.metal
      : key === "purity" ? filterOptions.purity
      : key === "occasion" ? filterOptions.occasion
      : key === "gender" ? ["Men's", "Not specified"]
      : (Object.keys(collections) as CollectionSlug[]).filter((slug) => slug !== "all");
    const label = key === "gender" ? "Gender classification" : key[0].toUpperCase() + key.slice(1);
    return (
      <label className={styles.filterField} key={key}>
        <span>{label}</span>
        <select value={filters[key]} onChange={(event) => setFilters((current) => ({ ...current, [key]: event.target.value }))}>
          <option value="">All {key === "collection" ? "collections" : key === "gender" ? "classifications" : `${key} options`}</option>
          {options.map((value) => {
            const optionValue = key === "collection" ? value : value;
            const optionLabel = key === "collection" ? collectionLabels[value as CollectionSlug] : value;
            return <option value={optionValue} key={optionValue}>{optionLabel}</option>;
          })}
        </select>
      </label>
    );
  }

  function removeFilter(key: keyof FilterState) {
    setFilters((current) => ({ ...current, [key]: "" }));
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
        <div className={styles.searchRow}>
          <label className={styles.searchField}>
            <span className="visually-hidden">Search this catalogue</span>
            <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search jewellery by name or detail" />
          </label>
          <label className={styles.sortField}>
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured (catalogue order)</option>
              <option value="az">Alphabetical: A–Z</option>
              <option value="za">Alphabetical: Z–A</option>
            </select>
          </label>
          <button ref={filterTriggerRef} type="button" className={styles.mobileFilterButton} onClick={() => setDrawerOpen(true)} aria-haspopup="dialog" aria-expanded={drawerOpen}>
            <SlidersHorizontal size={16} /> Filters{activeFilters.length ? ` (${activeFilters.length})` : ""}
          </button>
        </div>

        <div className={styles.filterBar} aria-label="Product filters">
          {selectFor("category")}{selectFor("metal")}{selectFor("purity")}{selectFor("occasion")}{selectFor("gender")}{selectFor("collection")}
        </div>

        {hasActiveFilters && (
          <div className={styles.activeFilters} aria-label="Active filters">
            {query.trim() && <button type="button" onClick={() => updateQuery("")}>Search: {query} <X size={13} aria-hidden="true" /></button>}
            {activeFilters.map(([key, value]) => (
              <button type="button" key={key} onClick={() => removeFilter(key as keyof FilterState)}>
                {key === "collection" ? collectionLabels[value as CollectionSlug] : value}<X size={13} aria-hidden="true" />
              </button>
            ))}
            <button className={styles.clearButton} type="button" onClick={clearAll}>Clear all</button>
          </div>
        )}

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

      {drawerOpen && (
        <div className={styles.drawerBackdrop} onClick={(event) => { if (event.target === event.currentTarget) setDrawerOpen(false); }}>
          <section ref={drawerRef} className={styles.drawer} role="dialog" aria-modal="true" aria-labelledby="mobile-filter-title">
            <div className={styles.drawerHeading}><h2 id="mobile-filter-title">Filter jewellery</h2><button ref={drawerCloseRef} type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters"><X /></button></div>
            <div className={styles.drawerFields}>{selectFor("category")}{selectFor("metal")}{selectFor("purity")}{selectFor("occasion")}{selectFor("gender")}{selectFor("collection")}</div>
            <div className={styles.drawerActions}>
              <button type="button" className={styles.clearButton} onClick={clearAll}>Clear all</button>
              <button type="button" onClick={() => setDrawerOpen(false)}>Show {visibleProducts.length} pieces</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
