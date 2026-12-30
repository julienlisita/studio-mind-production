import { needs } from '@/data/contact';

/** Demande préparée sur Tarifs et reprise sur Contact. */
export const QUOTE_KEY = 'smp-devis';
export const MAX_TRACKS = 12;

const VOICE_OVER = 5;

export function quoteSentence(selected: readonly number[], tracks: number): string {
  if (selected.length === 0) return 'Choisissez au moins une prestation.';
  const labels: string[] = selected.map((i) => needs[i].value);
  const last = labels.pop();
  const list = labels.length ? `${labels.join(', ')} et ${last}` : last;
  // Une voix off seule ne compte pas en titres.
  const count =
    tracks === 1 ? 'un titre' : tracks === MAX_TRACKS ? '12 titres ou plus' : `${tracks} titres`;
  const suffix = selected.some((i) => i !== VOICE_OVER) ? ` Mon projet compte ${count}.` : '';
  return `Bonjour, je souhaite un devis pour ${list}.${suffix}`;
}
