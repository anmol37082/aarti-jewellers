import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { categories, type CategorySlug } from "@/components/catalogue/catalogue-data";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) return {};
  const listing = categories[category as CategorySlug];
  return createPageMetadata({
    title: listing.seoTitle,
    description: listing.seoDescription,
    path: `/jewellery/${category}`,
    image: listing.image,
    imageAlt: listing.imageAlt,
  });
}

export default async function JewelleryCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const [{ category }, query] = await Promise.all([params, searchParams]);
  if (!Object.hasOwn(categories, category)) notFound();
  const initialQuery = Array.isArray(query.q) ? query.q[0] : query.q ?? "";
  return <CatalogueBrowser listing={categories[category as CategorySlug]} initialQuery={initialQuery} />;
}
