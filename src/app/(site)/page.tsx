// src/app/(site)/page.tsx

import HomeScreen from '@/screens/HomeScreen';

export const metadata = {
  title: 'Studio Mind Production',
  description:
    'Studio Mind Production, studio d’enregistrement à Villegouge. Donnez vie à votre son.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <HomeScreen />;
}
