import { pageMetadata } from '@/lib/seo';
import ContactScreen from '@/screens/ContactScreen';

export const metadata = pageMetadata({
  title: 'Contact et accès à Villegouge — Studio Mind Production',
  description:
    'Écrivez au studio, appelez, ou venez : 7 route de Laroucaud, 33141 Villegouge, à proximité de Libourne.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactScreen />;
}
