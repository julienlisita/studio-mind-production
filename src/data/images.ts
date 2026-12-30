// src/data/images.ts

export const images = {
  panneauRoutierStudio: {
    src: '/images/contact/panneau-routier-studio.jpg',
    width: 1440,
    height: 1440,
  },
  planAcces: { src: '/images/contact/plan-acces.svg', width: 1440, height: 640 },
  logoStudioMind: { src: '/images/logo/logo-studio-mind.png', width: 1280, height: 853 },
  logoStudioMindSmall: { src: '/images/logo/logo-studio-mind_small.png', width: 1144, height: 431 },
  matyeuxChantGuitareAcoustiqueNb: {
    src: '/images/matyeux/matyeux-chant-guitare-acoustique-nb.jpeg',
    width: 800,
    height: 400,
  },
  matyeuxConcertGuitareBleu: {
    src: '/images/matyeux/matyeux-concert-guitare-bleu.jpeg',
    width: 792,
    height: 901,
  },
  matyeuxConcertMicroNb: {
    src: '/images/matyeux/matyeux-concert-micro-nb.jpeg',
    width: 549,
    height: 610,
  },
  matyeuxPortraitNb01: {
    src: '/images/matyeux/matyeux-portrait-nb-01.jpeg',
    width: 470,
    height: 588,
  },
  matyeuxPortraitStudioNb: {
    src: '/images/matyeux/matyeux-portrait-studio-nb.jpeg',
    width: 800,
    height: 400,
  },
  matyeuxSessionChantNb: {
    src: '/images/matyeux/matyeux-session-chant-nb.jpg',
    width: 1020,
    height: 1020,
  },
  matyeuxSessionGuitareAcoustiqueNb02: {
    src: '/images/matyeux/matyeux-session-guitare-acoustique-nb-02.jpeg',
    width: 800,
    height: 400,
  },
  coverCetAstreNoir: {
    src: '/images/realisations/cover-cet-astre-noir.jpeg',
    width: 480,
    height: 359,
  },
  coverGardonsEspoir: {
    src: '/images/realisations/cover-gardons-espoir.jpeg',
    width: 225,
    height: 225,
  },
  sessionBatterieNb01: {
    src: '/images/sessions/session-batterie-nb-01.jpeg',
    width: 1440,
    height: 1440,
  },
  sessionChant01: { src: '/images/sessions/session-chant-01.jpeg', width: 414, height: 414 },
  sessionChant02: { src: '/images/sessions/session-chant-02.jpeg', width: 1536, height: 2048 },
  sessionGuitareAcoustique02: {
    src: '/images/sessions/session-guitare-acoustique-02.jpeg',
    width: 1440,
    height: 1440,
  },
  sessionGuitareAcoustique03: {
    src: '/images/sessions/session-guitare-acoustique-03.jpeg',
    width: 414,
    height: 414,
  },
  sessionGuitareElectriqueNb01: {
    src: '/images/sessions/session-guitare-electrique-nb-01.jpeg',
    width: 1440,
    height: 1440,
  },
  sessionPhotoGroupe01: {
    src: '/images/sessions/session-photo-groupe-01.jpeg',
    width: 1440,
    height: 1440,
  },
  sessionTrompetteNb01: {
    src: '/images/sessions/session-trompette-nb-01.jpeg',
    width: 1440,
    height: 1440,
  },
  sessionViolon01: { src: '/images/sessions/session-violon-01.jpeg', width: 1440, height: 1800 },
  studioInstrumentBatterie: {
    src: '/images/studio/studio-instrument-batterie.jpeg',
    width: 1440,
    height: 1440,
  },
  studioInstrumentBatterie2: {
    src: '/images/studio/studio-instrument-batterie_2.jpeg',
    width: 1440,
    height: 1440,
  },
  studioMaterielAmplis: {
    src: '/images/studio/studio-materiel-amplis.jpeg',
    width: 414,
    height: 414,
  },
  studioMaterielMicrophones: {
    src: '/images/studio/studio-materiel-microphones.jpeg',
    width: 2048,
    height: 1536,
  },
  studioMaterielMonitoring: {
    src: '/images/studio/studio-materiel-monitoring.jpeg',
    width: 414,
    height: 414,
  },
  studioMaterielPedalesEffets: {
    src: '/images/studio/studio-materiel-pedales-effets.jpg',
    width: 1360,
    height: 1020,
  },
  studioMaterielRackAnalogique: {
    src: '/images/studio/studio-materiel-rack-analogique.jpeg',
    width: 414,
    height: 414,
  },
  studioRegiePanoramiqueCouleur: {
    src: '/images/studio/studio-regie-panoramique-couleur.jpeg',
    width: 2048,
    height: 1018,
  },
  studioRegiePanoramiqueNb: {
    src: '/images/studio/studio-regie-panoramique-nb.jpeg',
    width: 2048,
    height: 922,
  },
  clipExtra: { src: '/images/videos/clip-extra.jpg', width: 1280, height: 720 },
  clipFragile: { src: '/images/videos/clip-fragile.jpg', width: 1274, height: 584 },
  sessionBatterie: { src: '/images/videos/session-batterie.jpg', width: 980, height: 612 },
  sessionSoloGuitare: { src: '/images/videos/session-solo-guitare.jpg', width: 718, height: 450 },
} as const;

export type ImageName = keyof typeof images;
