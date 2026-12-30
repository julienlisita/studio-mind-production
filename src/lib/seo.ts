import type { Metadata } from 'next';
import { site } from '@/data/site';

const shareImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'La régie de Studio Mind Production',
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: 'fr_FR',
      type: 'website',
      images: [shareImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
  };
}
