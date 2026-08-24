import type { Area } from '../types';
import { penal } from './penal';
import { familia } from './familia';
import { civil } from './civil';
import { previsional } from './previsional';

/**
 * Registro de áreas. Agregar un área nueva es agregar un archivo acá y sumarlo
 * a esta lista: la ruta, el sitemap, el menú y el JSON-LD salen solos.
 */
export const areas: Area[] = [penal, familia, civil, previsional];

/** Las que se muestran en el menú, el sitemap y los listados. */
export const areasPublicadas = areas.filter((a) => a.publicada);

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

export { penal, familia, civil, previsional };
