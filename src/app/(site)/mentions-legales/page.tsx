import { pageMetadata } from '@/lib/seo';
import LegalNoticeScreen from '@/screens/LegalNoticeScreen';

export const metadata = pageMetadata({
  title: 'Mentions légales — Studio Mind Production',
  description:
    'Éditeur, hébergement et propriété intellectuelle du site de Studio Mind Production.',
  path: '/mentions-legales',
});

export default function Page() {
  return <LegalNoticeScreen />;
}
