// src/data/pricing.ts
// Contenus repris de la maquette finale.

import { pending, type Pending } from './types';

/* ---------- Tarifs ---------- */
export type PriceRow = { label: string; price: string | Pending };
export type PriceCard = {
  title: string;
  text: string;
  accent?: boolean;
  groups: readonly { title?: string; rows: readonly PriceRow[] }[];
};
const price = pending('Prix');
export const priceCards: readonly PriceCard[] = [
  {
    title: 'Enregistrement',
    text: 'Voix et instruments, avec Mathieu pendant toute la session.',
    accent: true,
    groups: [
      {
        rows: [
          { label: 'À l’heure', price },
          { label: 'À la session', price },
          { label: 'Au forfait', price },
        ],
      },
    ],
  },
  {
    title: 'Mixage et mastering',
    text: 'Équilibre, profondeur et cohérence de vos pistes, puis finalisation avant la diffusion.',
    groups: [
      {
        title: 'Mixage',
        rows: [
          { label: 'Par titre', price },
          { label: 'Par projet', price },
        ],
      },
      {
        title: 'Mastering',
        rows: [
          { label: 'Par titre', price },
          { label: 'Par projet', price },
        ],
      },
    ],
  },
  {
    title: 'Production et accompagnement',
    text: 'Composition, arrangements, conseils : le travail dépend de votre projet.',
    groups: [{ rows: [{ label: 'Tarif', price: 'Sur devis' }] }],
  },
  {
    title: 'Voix off',
    text: 'Voix parlée pour la vidéo et l’audio.',
    groups: [{ rows: [{ label: 'Prestation', price }] }],
  },
];

export const priceFactors = [
  {
    title: 'Le nombre de titres',
    text: 'Un single, un EP et un album ne demandent pas le même temps.',
  },
  {
    title: 'Le nombre d’instruments',
    text: 'Une guitare et une voix s’enregistrent plus vite qu’un groupe complet.',
  },
  {
    title: 'L’état de vos pistes',
    text: 'Des pistes bien préparées permettent d’aller droit au mixage.',
  },
  {
    title: 'Le temps passé ensemble',
    text: 'Un morceau déjà arrangé avance plus vite qu’une idée à construire.',
  },
] as const;

export const questions = [
  'Comment réserver une session\u00a0?',
  'Faut-il verser un acompte\u00a0?',
  'Combien de retouches sont comprises\u00a0?',
  'Comment recevoir les fichiers\u00a0?',
  'Que se passe-t-il en cas d’annulation\u00a0?',
].map((question) => ({ question, answer: pending('Réponse à compléter') }));
