import LegalPage from '@/components/legal/LegalPage';
import Pending from '@/components/ui/Pending';
import { site } from '@/data/site';

export default function PrivacyScreen() {
  return (
    <LegalPage title="Politique de confidentialité">
      <h2>Données collectées</h2>
      <p>
        Le formulaire de contact recueille les informations que vous saisissez : nom et prénom,
        prestation recherchée, description de votre projet, adresse e-mail et, si vous le souhaitez,
        un lien d’écoute et un numéro de téléphone.
      </p>

      <h2>Utilisation</h2>
      <p>
        Ces informations servent à répondre à votre demande. Elles sont transmises au studio par
        e-mail, au moyen du service d’envoi Brevo. Le site ne les enregistre dans aucune base de
        données.
      </p>
      <Pending label="Base légale et durée de conservation à compléter" />

      <h2>Cookies et stockage local</h2>
      <p>
        Le site n’utilise ni cookie publicitaire ni outil de mesure d’audience. Une demande de devis
        préparée sur la page Tarifs est gardée dans votre navigateur le temps de l’afficher sur la
        page Contact, puis effacée.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la
        limitation de leur traitement ou vous y opposer, en écrivant à{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi saisir la CNIL.
      </p>
      <Pending label="Identité du responsable du traitement à compléter" />
    </LegalPage>
  );
}
