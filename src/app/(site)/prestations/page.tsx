import { pageMetadata } from '@/lib/seo';
import ServicesScreen from '@/screens/ServicesScreen';

export const metadata = pageMetadata({
  title: 'Enregistrement, mixage et mastering — Studio Mind Production',
  description:
    'Enregistrement, mixage, mastering, production musicale, voix off et accompagnement artistique en Gironde, pour une étape ou pour tout le projet.',
  path: '/prestations',
});

export default function ServicesPage() {
  return <ServicesScreen />;
}
