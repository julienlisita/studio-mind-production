import LegalPage from '@/components/legal/LegalPage';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <LegalPage title="Page non trouvée">
      <p className="mb-8 mt-6">La page que vous cherchez n’existe pas ou a été déplacée.</p>
      <Button href="/">Retour à l’accueil</Button>
    </LegalPage>
  );
}
