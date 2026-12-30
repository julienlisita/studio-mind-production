import { pageMetadata } from '@/lib/seo';
import PricingScreen from '@/screens/PricingScreen';

export const metadata = pageMetadata({
  title: 'Tarifs et devis — Studio Mind Production',
  description:
    'Comment se calcule le prix d’un enregistrement, d’un mixage ou d’un mastering, et préparation de votre demande de devis.',
  path: '/tarifs',
});

export default function PricingPage() {
  return <PricingScreen />;
}
