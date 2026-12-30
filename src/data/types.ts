// src/data/types.ts

import type { ImageName } from './images';

export type Photo = {
  image: ImageName;
  alt: string;
  position: string; // object-position
  filter: string; // filter CSS
};

/** Valeur encore à fournir : visible en développement, jamais en production. */
export type Pending = { pending: string };
export const pending = (label: string): Pending => ({ pending: label });
