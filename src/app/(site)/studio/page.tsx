import { pageMetadata } from '@/lib/seo';
import StudioScreen from '@/screens/StudioScreen';

export const metadata = pageMetadata({
  title: 'Le studio d’enregistrement à Villegouge — Studio Mind Production',
  description:
    'Découvrez le lieu, le matériel, Matyeux Mind et les sessions de Studio Mind Production, près de Libourne.',
  path: '/studio',
});

export default function StudioPage() {
  return <StudioScreen />;
}
