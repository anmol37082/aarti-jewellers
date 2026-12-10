import type { Metadata } from "next";

function configuredOrigin(): string | undefined {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return undefined;
  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteOrigin = configuredOrigin();

export function absoluteSiteUrl(path: string): string | undefined {
  if (!siteOrigin) return undefined;
  return new URL(path.startsWith("/") ? path : `/${path}`, siteOrigin).toString();
}

function resolveImage(image?: string): string | undefined {
  if (!image) return undefined;
  if (/^https?:\/\//i.test(image)) return image;
  return absoluteSiteUrl(image);
}

export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const canonical = absoluteSiteUrl(path);
  const imageUrl = resolveImage(image);
  const socialImage = imageUrl ? [{ url: imageUrl, ...(imageAlt ? { alt: imageAlt } : {}) }] : undefined;

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(socialImage ? { images: socialImage } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: socialImage } : {}),
    },
  };
}
