// src/data/site.ts
// Contenus repris de la maquette finale.

// Coordonnées, navigation et liens externes, relevés dans la maquette finale.
export const site = {
  name: 'Studio Mind Production',
  tagline: 'Donnez vie à votre son',
  email: 'studiomindprod@outlook.com',
  phone: { label: '07 82 78 11 84', href: 'tel:+33782781184' },
  address: { street: '7 route de Laroucaud', postalCode: '33141', city: 'Villegouge' },
} as const;

export const navigation = [
  { label: 'Le studio', href: '/studio' },
  { label: 'Prestations', href: '/prestations' },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Tarifs', href: '/tarifs' },
  { label: 'Contact', href: '/contact' }, // bouton bleu dans l’en-tête
] as const;

export const legalPages = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Politique de confidentialité', href: '/politique-de-confidentialite' },
] as const;

export const links = {
  studio: {
    instagram: 'https://www.instagram.com/studiomindproduction/',
    facebook: 'https://www.facebook.com/studiomindproduction',
  },
  matyeux: {
    instagram: 'https://www.instagram.com/matyeuxpnr/',
    facebook: 'https://www.facebook.com/matyeux.panier',
    youtube: 'https://www.youtube.com/@matyeuxmind2699',
  },
  spotify: {
    cetAstreNoir: 'https://open.spotify.com/intl-fr/album/3zHM5kDjJobIG9bz5WHJZE',
    gardonsEspoir: 'https://open.spotify.com/intl-fr/album/2iQYYZ3tjSr6s9RFsD3DBp',
  },
  youtube: {
    fragile: 'https://www.youtube.com/watch?v=8Nunyqegkt0',
    extra: 'https://www.youtube.com/watch?v=Wb_WVklFKhQ',
    sessionGuitarSolo: 'https://www.youtube.com/watch?v=IG2VslIZ0NA',
    sessionDrums: 'https://www.youtube.com/watch?v=TuKG7SKHEzU',
  },
  maps: {
    place:
      'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd554b6f9a96e875:0xe78c637e688e0afd',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Studio+Mind+Production%2C+7+route+de+Laroucaud%2C+33141+Villegouge',
    attribution: 'https://www.openstreetmap.org/copyright',
  },
} as const;
