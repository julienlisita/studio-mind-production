import Link from 'next/link';
import LegalPage from '@/components/legal/LegalPage';
import Pending from '@/components/ui/Pending';
import { links, site } from '@/data/site';

export default function LegalNoticeScreen() {
  return (
    <LegalPage title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        {site.name}
        <br />
        {site.address.street}, {site.address.postalCode} {site.address.city}
        <br />
        Téléphone : <a href={site.phone.href}>{site.phone.label}</a>
        <br />
        E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <Pending label="Forme juridique, SIRET et responsable de la publication à compléter" />

      <h2>Hébergement</h2>
      <Pending label="Nom, adresse et téléphone de l’hébergeur à compléter" />

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, photographies, visuels et morceaux présentés sur ce site sont protégés. Toute
        reproduction demande un accord écrit préalable.
      </p>
      <Pending label="Crédits photographiques à compléter" />

      <h2>Plan d’accès</h2>
      <p>
        <a href={links.maps.attribution}>Plan © les contributeurs d’OpenStreetMap</a>
      </p>

      <h2>Conception</h2>
      <p>Design et développement : Julien Lisita</p>

      <h2>Données personnelles</h2>
      <p>
        Leur traitement est décrit dans la{' '}
        <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}
