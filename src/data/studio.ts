// src/data/studio.ts
// Contenus repris de la maquette finale.

import type { ImageName } from './images';
import { links } from './site';
import { pending, type Photo } from './types';
import { gearFilter, sessionFilter } from './filters';

/* ---------- Le studio ---------- */
export const equipment = [
  {
    title: 'Microphones',
    text: 'Pour la voix, les instruments et les amplis. Le choix se fait à l’oreille, selon ce que vous jouez.',
    photo: {
      image: 'studioMaterielMicrophones',
      alt: 'Un micro au premier plan, la batterie du studio derrière',
      position: '50% 50%',
      filter: gearFilter,
    },
  },
  {
    title: 'Ordinateur et écoute',
    text: 'Les pistes sont enregistrées, montées et mixées sur ordinateur, puis écoutées sur les enceintes de la régie.',
    photo: {
      image: 'studioMaterielMonitoring',
      alt: 'Écran de travail pendant un mixage',
      position: '50% 40%',
      filter: gearFilter,
    },
  },
  {
    title: 'Traitement analogique',
    text: 'Des appareils en rack pour travailler le niveau, le timbre et la dynamique du son.',
    photo: {
      image: 'studioMaterielRackAnalogique',
      alt: 'Appareils de traitement en rack',
      position: '50% 50%',
      filter: gearFilter,
    },
  },
  {
    title: 'Instruments',
    text: 'Une batterie est installée dans la pièce. Vous pouvez aussi venir avec votre propre instrument.',
    photo: {
      image: 'studioInstrumentBatterie2',
      alt: 'Batterie sur un tapis, dans la pièce de prise de son',
      position: '50% 40%',
      filter: gearFilter,
    },
  },
  {
    title: 'Amplis et effets',
    text: 'Des amplis et des pédales pour chercher le son en jouant, avant même d’enregistrer.',
    photo: {
      image: 'studioMaterielAmplis',
      alt: 'Micro placé devant un ampli',
      position: '50% 50%',
      filter: gearFilter,
    },
  },
].map((m) => ({ ...m, photo: m.photo as Photo, models: pending('Modèles à compléter') }));

/** colonnes et rangee : grille de 12 colonnes au-dessus de 1080 px. */
export const gallery: readonly (Photo & { caption: string; columns: string; row: 1 | 2 })[] = [
  {
    image: 'sessionGuitareElectriqueNb01',
    alt: 'Guitariste au casque, guitare électrique en main',
    caption: 'Session de guitare électrique',
    position: '50% 22%',
    filter: sessionFilter,
    columns: '1/6',
    row: 1,
  },
  {
    image: 'sessionChant02',
    alt: 'Artiste au casque devant un micro',
    caption: 'Prise de voix',
    position: '50% 30%',
    filter: sessionFilter,
    columns: '6/9',
    row: 1,
  },
  {
    image: 'sessionBatterieNb01',
    alt: 'Batteur en session au studio',
    caption: 'Prise de batterie',
    position: '50% 40%',
    filter: sessionFilter,
    columns: '9/13',
    row: 1,
  },
  {
    image: 'sessionViolon01',
    alt: 'Violoniste en session au studio',
    caption: 'Prise de violon',
    position: '50% 25%',
    filter: sessionFilter,
    columns: '1/4',
    row: 2,
  },
  {
    image: 'sessionTrompetteNb01',
    alt: 'Trompettiste devant les micros',
    caption: 'Prise de trompette',
    position: '35% 25%',
    filter: sessionFilter,
    columns: '4/8',
    row: 2,
  },
  {
    image: 'sessionChant01',
    alt: 'Chanteuse en session au studio, devant le micro',
    caption: 'Prise de chant',
    position: '50% 30%',
    filter: sessionFilter,
    columns: '8/13',
    row: 2,
  },
];

export const filmedSessions = [
  {
    title: 'Solo de guitare',
    detail: 'Ballade rock, 1 min 03',
    href: links.youtube.sessionGuitarSolo,
    image: 'sessionSoloGuitare',
    accessibleName: 'Voir sur YouTube : solo de guitare, ballade rock, 1 minute 03',
  },
  {
    title: 'Batterie',
    detail: 'Ballade rock, 52 s',
    href: links.youtube.sessionDrums,
    image: 'sessionBatterie',
    accessibleName: 'Voir sur YouTube : batterie, ballade rock, 52 secondes',
  },
] as const satisfies readonly { image: ImageName; [cle: string]: unknown }[]; // sur Réalisations : « Ballade rock, prise filmée au studio, 1 min 03 » et « … 52 s »
