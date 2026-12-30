// src/data/home.ts
// Contenus repris de la maquette finale.

import type { ImageName } from './images';
import { pending } from './types';
import { links } from './site';

/* ---------- Accueil ---------- */
export const heroSlides = [
  {
    label: 'La régie',
    image: 'studioRegiePanoramiqueNb',
    position: '50% 40%',
    mobilePosition: '63% 50%',
    brightness: 0.72,
  },
  {
    label: 'La prise de voix',
    image: 'studioMaterielMicrophones',
    position: '50% 45%',
    mobilePosition: '36% 50%',
    brightness: 0.72,
  },
  {
    label: 'En session',
    image: 'sessionGuitareElectriqueNb01',
    position: '50% 38%',
    mobilePosition: '60% 30%',
    brightness: 0.5,
  },
] as const satisfies readonly { image: ImageName; [cle: string]: unknown }[]; // filter: grayscale(1) contrast(1.05) brightness(luminosite)

export const servicePanels = [
  {
    title: 'Enregistrement',
    anchor: 'enregistrement',
    image: 'matyeuxSessionChantNb',
    position: '50% 22%',
    text: 'Voix et instruments, captés dans des conditions adaptées à votre projet. Vous êtes accompagné pendant toute la session.',
  },
  {
    title: 'Mixage',
    anchor: 'mixage',
    image: 'studioRegiePanoramiqueCouleur',
    position: '0% 50%',
    text: 'Équilibre, profondeur, dynamique : chaque piste trouve sa place, et votre intention reste au centre.',
  },
  // Mastering : transform scale(1.5), transform-origin 100% 78%
  {
    title: 'Mastering',
    anchor: 'mastering',
    image: 'studioRegiePanoramiqueNb',
    position: '100% 60%',
    text: 'La dernière étape avant la diffusion : une écoute d’ensemble pour finaliser votre production.',
  },
  {
    title: 'Production musicale',
    anchor: 'production',
    image: 'studioMaterielPedalesEffets',
    position: '60% 50%',
    text: 'Composition, arrangements, construction du morceau : votre idée prend forme et devient un titre.',
  },
] as const satisfies readonly { image: ImageName; [cle: string]: unknown }[]; // filter: grayscale(1) contrast(1.08) brightness(.8)

export const personalTracks = [
  {
    title: 'Cet astre noir',
    type: 'Album',
    homeDetail: 'Album · Matyeux Mind · chanson rock française',
    action: 'Écouter sur Spotify',
    href: links.spotify.cetAstreNoir,
    image: 'coverCetAstreNoir',
    thumbPosition: '50% 50%',
  },
  {
    title: 'Gardons espoir',
    type: 'Single',
    homeDetail: 'Single · Matyeux Mind',
    action: 'Écouter sur Spotify',
    href: links.spotify.gardonsEspoir,
    image: 'coverGardonsEspoir',
    thumbPosition: '50% 50%',
  },
  {
    title: 'Fragile',
    type: 'Clip',
    homeDetail: 'Matyeux Mind · clip',
    action: 'Voir le clip',
    href: links.youtube.fragile,
    image: 'clipFragile',
    thumbPosition: '52% 50%',
  },
  {
    title: 'Extra',
    type: 'Clip',
    homeDetail: 'Matyeux Mind · clip',
    action: 'Voir le clip',
    href: links.youtube.extra,
    image: 'clipExtra',
    thumbPosition: '77% 50%',
  },
] as const satisfies readonly { image: ImageName; [cle: string]: unknown }[];

/** Carrousel « Ils sont passés derrière le micro ». Largeur en px sur ordinateur, 292 px sur mobile. */
const sessions: { title: string; image: ImageName; position: string; width: number }[] = [
  { title: 'Voix', image: 'sessionChant02', position: '50% 30%', width: 420 },
  { title: 'Trompette', image: 'sessionTrompetteNb01', position: '30% 30%', width: 500 },
  { title: 'Chant', image: 'sessionChant01', position: '60% 50%', width: 420 },
  { title: 'Violon', image: 'sessionViolon01', position: '50% 20%', width: 420 },
  { title: 'Batterie', image: 'sessionBatterieNb01', position: '80% 40%', width: 520 },
  {
    title: 'Guitare acoustique',
    image: 'sessionGuitareAcoustique03',
    position: '60% 50%',
    width: 420,
  },
];

export const carouselSessions = sessions.map((s) => ({
  ...s,
  artist: pending('Nom de l’artiste'),
}));
