import { SHOW_PENDING } from '@/components/ui/Pending';
import type { CatalogEntry } from '@/components/portfolio/Catalog';
import { catalog, type Credit } from '@/data/portfolio';

// Neuf emplacements fictifs, comme la maquette, pour travailler le catalogue en développement.
const PLACEHOLDERS: [Credit[], boolean, boolean][] = [
  [['Enregistrement', 'Mixage', 'Mastering'], true, true],
  [['Mixage'], true, false],
  [['Enregistrement', 'Mixage'], false, true],
  [['Enregistrement'], false, false],
  [['Mastering'], true, false],
  [['Enregistrement', 'Production'], false, false],
  [['Enregistrement', 'Mixage', 'Production'], false, false],
  [['Mixage', 'Mastering'], true, true],
  [['Enregistrement'], false, true],
];

/** Projets réels, ou emplacements visibles uniquement en développement. */
export function getCatalog(): readonly CatalogEntry[] {
  if (catalog.length > 0 || !SHOW_PENDING) return catalog;
  return PLACEHOLDERS.map(([credits, spotify, youtube], i) => ({
    title: `Titre du projet ${i + 1}`,
    artist: 'Nom de l’artiste',
    credits,
    spotify: spotify ? 'https://open.spotify.com/' : undefined,
    youtube: youtube ? 'https://www.youtube.com/' : undefined,
  }));
}
