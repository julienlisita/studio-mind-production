import type { Metadata } from 'next';
import { SITE_URL } from '@/config/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: 'Studio Mind Production — Studio d’enregistrement en Gironde',
    description:
      'Enregistrement, mixage, mastering et production musicale à Villegouge, près de Libourne. Studio Mind Production : donnez vie à votre son.',
    path: '/',
  }),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
};
