// Limite en mémoire : propre à chaque instance du serveur. Sur un hébergement
// « serverless », elle freine les envois répétés sans les garantir.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  for (const [id, times] of hits) {
    if (times.every((t) => now - t >= WINDOW)) hits.delete(id);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(key, [...recent, now]);
  return false;
}
