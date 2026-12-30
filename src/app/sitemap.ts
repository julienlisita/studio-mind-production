// src/app/sitemap.ts

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

// Public static pages.
const entries: Entry[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1.0 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/legal/imprint', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/legal/privacy', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
