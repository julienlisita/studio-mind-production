import { pageMetadata } from '@/lib/seo';
import PortfolioScreen from '@/screens/PortfolioScreen';
import { getCatalog } from '@/server/services/projects.server';

export const metadata = pageMetadata({
  title: 'Réalisations et artistes — Studio Mind Production',
  description:
    'Écoutez et regardez : les artistes passés par le studio, les titres de Matyeux Mind, les clips et les sessions filmées.',
  path: '/realisations',
});

export default function PortfolioPage() {
  return <PortfolioScreen projects={getCatalog()} />;
}
