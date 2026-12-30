// src/app/metadata.ts

import { SITE_URL } from '@/config/site';

export const metadata = {
  title: 'Studio Mind Production',
  description: 'Donnez vie à votre son. Studio d’enregistrement à Villegouge.',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Studio Mind Production',
    description: 'Donnez vie à votre son. Studio d’enregistrement à Villegouge.',
    url: '/',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Studio Mind Production',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Mind Production',
    description: 'Donnez vie à votre son. Studio d’enregistrement à Villegouge.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
  },
};
