// src/data/contact.ts
// Contenus repris de la maquette finale.

/* ---------- Devis (Tarifs) et formulaire (Contact) ---------- */
/** label : libellé sur Tarifs. value : tournure employée dans la phrase et dans la liste de Contact. */
export const needs = [
  { label: 'Enregistrement', value: 'un enregistrement' },
  { label: 'Mixage', value: 'un mixage' },
  { label: 'Mastering', value: 'un mastering' },
  { label: 'Production musicale', value: 'une production musicale' },
  { label: 'Accompagnement', value: 'un accompagnement artistique' },
  { label: 'Voix off', value: 'une voix off' },
] as const;
export const extraNeeds = ['autre chose', 'je ne sais pas encore'] as const;

export const contactErrors = {
  name: 'Indiquez votre nom et prénom.',
  need: 'Choisissez une ligne, même « je ne sais pas encore ».',
  project: 'Dites-nous quelques mots de votre projet.',
  emailMissing: 'Indiquez votre e-mail pour recevoir une réponse.',
  emailInvalid: 'Vérifiez l’adresse : il manque peut-être un @ ou un point.',
} as const;

/** Lieux posés sur le plan, en % du dessin. secondaire : masqué jusqu’à 700 px. */
export const mapPlaces = [
  { name: 'Libourne', left: 59.25, top: 87.72, main: true },
  { name: 'Villegouge', left: 36.4, top: 31.9 },
  { name: 'Galgon', left: 49.21, top: 4.6 },
  { name: 'Saillans', left: 47.77, top: 36.5 },
  { name: 'Fronsac', left: 48.61, top: 77.44 },
  { name: 'Pomerol', left: 73.75, top: 68.6, secondary: true },
  { name: 'Lugon', left: 25.03, top: 40.78, secondary: true },
  { name: 'Izon', left: 18.45, top: 80.43, secondary: true },
  { name: 'Les Billaux', left: 61.14, top: 46.41, secondary: true },
  { name: 'Cadillac-en-Fronsadais', left: 14.28, top: 31.19, secondary: true },
] as const;
export const studioOnMap = { name: 'Studio Mind', left: 41.06, top: 24.3 } as const;
