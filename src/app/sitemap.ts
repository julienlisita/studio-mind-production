import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { legalPages, navigation } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...navigation.map((page) => ({ url: `${SITE_URL}${page.href}`, priority: 0.8 })),
    ...legalPages.map((page) => ({ url: `${SITE_URL}${page.href}`, priority: 0.2 })),
  ];
}
