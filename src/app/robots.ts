import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';
import { areas } from '@/data/areas';

/**
 * robots.txt.
 *
 * Las áreas sin publicar se bloquean por ruta además de llevar `noindex` en su
 * metadata: el `noindex` es el que manda, esto es el cinturón de seguridad para
 * que no se gaste crawl budget en una página vacía.
 */
export default function robots(): MetadataRoute.Robots {
  const sinPublicar = areas.filter((a) => !a.publicada).map((a) => `/${a.slug}`);

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...sinPublicar, '/aviso-legal'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
