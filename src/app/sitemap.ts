import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';
import { areasPublicadas } from '@/data/areas';

/**
 * Sitemap.
 *
 * Sólo entra lo que queremos en el índice: quedan afuera `/previsional` (no
 * tiene contenido confirmado) y `/aviso-legal` (es una página legal, no aporta
 * nada a la búsqueda). Las áreas salen del registro: si mañana se publica
 * previsional cambiando su flag, aparece acá sola.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified: ahora, changeFrequency: 'monthly', priority: 1 },
    ...areasPublicadas.map((a) => ({
      url: `${SITE_URL}/${a.slug}`,
      lastModified: ahora,
      changeFrequency: 'monthly' as const,
      // Penal es el área fuerte del estudio y la que más peso tiene en campañas.
      priority: a.slug === 'penal' ? 0.9 : 0.8,
    })),
    { url: `${SITE_URL}/estudio`, lastModified: ahora, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/contacto`, lastModified: ahora, changeFrequency: 'yearly', priority: 0.7 },
  ];
}
