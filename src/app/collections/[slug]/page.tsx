import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { collections, type CollectionSlug } from "@/components/catalogue/catalogue-data";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(collections).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(collections, slug)) return {};
  const listing = collections[slug as CollectionSlug];
  return createPageMetadata({
    title: listing.seoTitle,
    description: listing.seoDescription,
    path: `/collections/${slug}`,
    image: listing.image,
    imageAlt: listing.imageAlt,
  });
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  if (!Object.hasOwn(collections, slug)) notFound();
  const initialQuery = Array.isArray(query.q) ? query.q[0] : query.q ?? "";
  return <CatalogueBrowser listing={collections[slug as CollectionSlug]} initialQuery={initialQuery} />;
}
