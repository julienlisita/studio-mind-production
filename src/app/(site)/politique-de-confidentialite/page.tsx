import { pageMetadata } from '@/lib/seo';
import PrivacyScreen from '@/screens/PrivacyScreen';

export const metadata = pageMetadata({
  title: 'Politique de confidentialité — Studio Mind Production',
  description:
    'Données recueillies par le formulaire de contact de Studio Mind Production et vos droits.',
  path: '/politique-de-confidentialite',
});

export default function Page() {
  return <PrivacyScreen />;
}
