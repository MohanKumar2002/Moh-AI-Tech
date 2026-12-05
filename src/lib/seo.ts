import type { Metadata } from 'next';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/**
 * Generates consistent page-level Metadata with canonical URL, OpenGraph, and Twitter cards.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/general/industrial_hero.png',
}: PageSeoOptions): Metadata {
  const url = `https://moh-ai-tech.com${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Moh-AI Tech`,
      description,
      url,
      siteName: 'Moh-AI Tech',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} — Moh-AI Tech`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Moh-AI Tech`,
      description,
      images: [image],
    },
  };
}
