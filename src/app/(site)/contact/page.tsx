// src/app/(site)/contact/page.tsx

import ContactScreen from '@/screens/ContactScreen';

export const metadata = {
  title: 'Contact – Studio Mind Production',
  description: 'Contactez Studio Mind Production pour parler de votre projet.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactScreen />;
}
