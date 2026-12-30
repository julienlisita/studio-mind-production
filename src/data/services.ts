// src/data/services.ts
// Contenus repris de la maquette finale.

import { pending, type Pending, type Photo } from './types';
import { gearFilter, sessionFilter } from './filters';

/* ---------- Prestations ---------- */
export const services = [
  {
    anchor: 'enregistrement',
    title: 'Enregistrement',
    text: 'Voix et instruments sont captés dans des conditions adaptées à votre projet. Mathieu vous accompagne pendant toute la session, du placement des micros au choix des prises.',
    audience: 'Pour vous si vos morceaux sont prêts, seul ou en groupe.',
    photo: {
      image: 'sessionChant02',
      alt: 'Un artiste au casque chante devant un micro',
      position: '50% 24%',
      filter: sessionFilter,
    },
  },
  {
    anchor: 'mixage',
    title: 'Mixage',
    text: 'Chaque piste trouve sa place. Le travail porte sur l’équilibre, la profondeur et la dynamique, sans perdre l’intention de départ.',
    audience:
      'Pour vous si vos pistes sont enregistrées et qu’il reste à les faire vivre ensemble.',
    photo: {
      image: 'studioRegiePanoramiqueNb',
      alt: 'Les écrans et les enceintes de la régie',
      position: '37% 50%',
      filter: gearFilter,
    },
  },
  {
    anchor: 'mastering',
    title: 'Mastering',
    text: 'C’est la dernière étape avant la diffusion. Une écoute d’ensemble permet de finaliser le morceau et de donner une cohérence à tout le projet.',
    audience: 'Pour vous si votre mixage est terminé et validé.',
    photo: {
      image: 'studioRegiePanoramiqueCouleur',
      alt: 'Les appareils en rack de la régie',
      position: '84% 50%',
      filter: gearFilter,
    },
    missing: pending('Formats de livraison à compléter'),
  },
  {
    anchor: 'production',
    title: 'Production musicale',
    text: 'Composition, arrangements, choix des sons : votre idée se construit étape par étape, jusqu’à devenir un titre.',
    audience: 'Pour vous si vous avez un texte, une mélodie ou une maquette à développer.',
    photo: {
      image: 'studioMaterielPedalesEffets',
      alt: 'Un ampli, un micro et des pédales d’effets dans la pièce de prise de son',
      position: '62% 60%',
      filter: gearFilter,
    },
  },
  {
    anchor: 'voix-off',
    title: 'Voix off',
    text: 'Enregistrement de voix parlée pour une vidéo, un podcast ou un projet audiovisuel.',
    audience: 'Pour vous si votre projet se raconte plus qu’il ne se chante.',
    photo: {
      image: 'matyeuxSessionChantNb',
      alt: 'Une voix devant un micro et son filtre anti-pop',
      position: '55% 30%',
      filter: sessionFilter,
    },
  },
  {
    anchor: 'accompagnement',
    title: 'Accompagnement artistique',
    text: 'Une écoute extérieure, des conseils et un regard de musicien, selon vos besoins et le stade de votre projet.',
    audience: 'Pour vous si vous débutez, ou si vous avez besoin de recul.',
    photo: {
      image: 'sessionPhotoGroupe01',
      alt: 'Trois personnes souriantes dans la régie du studio',
      position: '50% 30%',
      filter: sessionFilter,
    },
  },
] as const satisfies readonly {
  anchor: string;
  title: string;
  text: string;
  audience: string;
  photo: Photo;
  missing?: Pending;
}[];

export type ServiceAnchor = (typeof services)[number]['anchor'];

export const orientations: readonly { phrase: string; target: ServiceAnchor; label: string }[] = [
  {
    phrase: 'J’ai une idée, pas encore un morceau.',
    target: 'production',
    label: 'Production musicale',
  },
  {
    phrase: 'Mes morceaux sont prêts à être joués.',
    target: 'enregistrement',
    label: 'Enregistrement',
  },
  { phrase: 'Mes pistes sont déjà enregistrées.', target: 'mixage', label: 'Mixage' },
  { phrase: 'Mon mixage est terminé.', target: 'mastering', label: 'Mastering' },
  { phrase: 'Je ne sais pas trop.', target: 'accompagnement', label: 'Accompagnement artistique' },
];

/** Même ordre que processWaves dans ondes.ts. */
export const processSteps = [
  {
    title: 'Échange',
    text: 'Vous présentez votre projet, vos envies et les morceaux qui vous inspirent.',
  },
  {
    title: 'Préparation',
    text: 'Vous choisissez ensemble l’accompagnement et la façon d’organiser la session.',
  },
  {
    title: 'Création',
    text: 'On enregistre, on arrange ou on mixe, selon ce dont votre musique a besoin.',
  },
  {
    title: 'Finalisation',
    text: 'Vous réécoutez, vous validez, puis vous repartez avec votre morceau.',
  },
] as const;
