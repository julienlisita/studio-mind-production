export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Tous les liens externes s'ouvrent dans un nouvel onglet. */
export const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;
