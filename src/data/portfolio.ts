// src/data/portfolio.ts
// Contenus repris de la maquette finale.

import type { ImageName } from './images';
import { pending } from './types';
import { sessionFilter } from './filters';

/* ---------- Réalisations ---------- */
export const catalogFilters = [
  'Tous',
  'Enregistrement',
  'Mixage',
  'Mastering',
  'Production',
] as const;
export type Credit = Exclude<(typeof catalogFilters)[number], 'Tous'>;

/** Forme attendue d’un projet. Aucun projet réel n’est fourni : la maquette en montre neuf fictifs. */
export type Project = {
  title: string;
  artist: string;
  credits: readonly Credit[];
  cover: { src: string; width: number; height: number; alt: string };
  spotify?: string;
  youtube?: string;
};
export const catalog: readonly Project[] = [];

export const featuredArtists = [
  {
    instrument: 'Guitare électrique',
    image: 'sessionGuitareElectriqueNb01',
    alt: 'Guitariste au casque, guitare électrique en main',
    position: '50% 22%',
    filter: sessionFilter,
  },
  {
    instrument: 'Voix',
    image: 'sessionChant02',
    alt: 'Artiste au casque devant un micro',
    position: '50% 22%',
    mobilePosition: '50% 11%',
    filter: sessionFilter,
  },
  {
    instrument: 'Batterie',
    image: 'sessionBatterieNb01',
    alt: 'Batteur en session au studio',
    position: '92% 30%',
    filter: sessionFilter,
  },
  {
    instrument: 'Violon',
    image: 'sessionViolon01',
    alt: 'Violoniste en session au studio',
    position: '50% 18%',
    filter: sessionFilter,
  },
].map((a) => ({
  ...a,
  image: a.image as ImageName,
  name: pending('Nom de l’artiste'),
  bio: pending('Quelques mots sur l’artiste et sur le projet mené au studio.'),
}));

/** Mosaïque d’ouverture : quatre rangées, chacune répétée deux fois dans le DOM pour boucler. */
export const mosaicRows = [
  [
    'sessionPhotoGroupe01',
    'studioMaterielRackAnalogique',
    'coverCetAstreNoir',
    'sessionViolon01',
    'studioInstrumentBatterie2',
    'sessionChant02',
    'studioMaterielAmplis',
    'matyeuxSessionChantNb',
    'coverGardonsEspoir',
    'sessionBatterieNb01',
    'matyeuxChantGuitareAcoustiqueNb',
    'studioMaterielMicrophones',
    'sessionTrompetteNb01',
    'sessionGuitareElectriqueNb01',
  ],
  [
    'studioMaterielMicrophones',
    'sessionViolon01',
    'studioMaterielRackAnalogique',
    'studioInstrumentBatterie2',
    'coverCetAstreNoir',
    'sessionChant02',
    'studioMaterielAmplis',
    'matyeuxChantGuitareAcoustiqueNb',
    'sessionGuitareElectriqueNb01',
    'matyeuxSessionChantNb',
    'coverGardonsEspoir',
    'sessionBatterieNb01',
    'sessionTrompetteNb01',
    'sessionPhotoGroupe01',
  ],
  [
    'coverCetAstreNoir',
    'studioInstrumentBatterie2',
    'matyeuxChantGuitareAcoustiqueNb',
    'sessionGuitareElectriqueNb01',
    'matyeuxSessionChantNb',
    'sessionViolon01',
    'coverGardonsEspoir',
    'sessionPhotoGroupe01',
    'sessionBatterieNb01',
    'sessionTrompetteNb01',
    'studioMaterielMicrophones',
    'sessionChant02',
    'studioMaterielAmplis',
    'studioMaterielRackAnalogique',
  ],
  [
    'sessionViolon01',
    'coverGardonsEspoir',
    'sessionBatterieNb01',
    'studioMaterielAmplis',
    'sessionChant02',
    'studioInstrumentBatterie2',
    'sessionPhotoGroupe01',
    'studioMaterielRackAnalogique',
    'studioMaterielMicrophones',
    'coverCetAstreNoir',
    'sessionTrompetteNb01',
    'matyeuxChantGuitareAcoustiqueNb',
    'sessionGuitareElectriqueNb01',
    'matyeuxSessionChantNb',
  ],
] as const satisfies readonly (readonly ImageName[])[];
