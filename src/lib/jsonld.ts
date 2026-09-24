import { estudio } from '@/data/estudio';
import { equipo } from '@/data/equipo';
import { areasPublicadas } from '@/data/areas';
import { SITE_URL } from '@/lib/site-url';
import type { Faq, Profesional } from '@/data/types';

const esFalta = (v: string) => v.startsWith('{{FALTA');

/** Ficha del estudio. Va en el layout raíz, una sola vez en todo el sitio. */
export function legalServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE_URL}/#estudio`,
    name: estudio.nombre,
    alternateName: estudio.nombreCorto,
    url: SITE_URL,
    telephone: estudio.contacto.telefonoLink,
    image: `${SITE_URL}/opengraph-image`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${estudio.direccion.calle}, ${estudio.direccion.piso}`,
      addressLocality: estudio.direccion.localidad,
      addressRegion: estudio.direccion.provincia,
      addressCountry: estudio.direccion.pais,
    },
    openingHours: estudio.horario.schema,
    areaServed: [
      { '@type': 'City', name: 'Ciudad Autónoma de Buenos Aires' },
      { '@type': 'State', name: 'Provincia de Buenos Aires' },
    ],
    knowsLanguage: 'es-AR',
    sameAs: [estudio.contacto.instagramUrl],
    /** Sólo las áreas publicadas: previsional no tiene contenido confirmado. */
    serviceType: areasPublicadas.map((a) => a.nombre),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Áreas de litigio',
      itemListElement: areasPublicadas.map((a) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: a.nombre, url: `${SITE_URL}/${a.slug}` },
      })),
    },
    employee: equipo.map((p) => ({ '@type': 'Person', name: p.nombre })),
  };
}

/** FAQPage. Una por área y una en el home. */
export function faqJsonLd(faq: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
    })),
  };
}

/** Miga de pan de las páginas internas. */
export function breadcrumbJsonLd(items: { nombre: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      ...items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: it.nombre,
        item: `${SITE_URL}${it.href}`,
      })),
    ],
  };
}

/** Person por cada integrante, en /estudio. Los {{FALTA}} no se emiten al schema. */
export function personaJsonLd(p: Profesional) {
  const bio = p.bio.filter((t) => !esFalta(t)).join(' ');
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/estudio#${p.slug}`,
    name: p.nombre,
    jobTitle: p.rol,
    worksFor: { '@id': `${SITE_URL}/#estudio` },
    ...(bio ? { description: bio } : {}),
    ...(p.foto ? { image: `${SITE_URL}${p.foto}` } : {}),
    ...(p.especialidades.length ? { knowsAbout: p.especialidades } : {}),
  };
}
