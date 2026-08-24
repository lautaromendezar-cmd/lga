import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { areas, areasPublicadas, getArea } from '@/data/areas';
import { estudio } from '@/data/estudio';

import { faqJsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Hero, BloqueCta, BloqueCaso } from '@/components/secciones';
import {
  BotonWhatsapp,
  BotonLink,
  EncabezadoSeccion,
  ListaFaq,
  Pendiente,
  esPendiente,
} from '@/components/ui';
import { CtaSticky } from '@/components/CtaSticky';
import { Footer } from '@/components/Footer';

/**
 * Plantilla de las páginas de área.
 *
 * Las cuatro áreas comparten esta página y se diferencian por su archivo de
 * datos: agregar un área nueva es agregar `src/data/areas/loquesea.ts` y sumarlo
 * al registro. La estructura es siempre la misma porque es la que convierte:
 * hero con la keyword y el CTA sobre el pliegue → qué casos tomamos (long tail)
 * → cómo llega el cliente → las primeras 48 horas → diferencial → caso real →
 * FAQ con schema → CTA final → barra sticky en mobile.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  // Se prerenderizan las cuatro, publicadas o no: previsional existe como ruta
  // pero queda fuera del menú y del sitemap, y va noindex.
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  return {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    alternates: { canonical: `/${area.slug}` },
    // Sin contenido confirmado no se indexa: una landing vacía en el índice
    // hace más daño que no estar.
    robots: area.publicada ? undefined : { index: false, follow: false },
    openGraph: {
      title: area.title,
      description: area.description,
      url: `/${area.slug}`,
      images: [
        {
          url: `/images/og/og-${area.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${area.nombre} · ${estudio.nombre}`,
        },
      ],
    },
  };
}

export default async function PaginaArea({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const otras = areasPublicadas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <Hero
        eyebrow="Área de práctica"
        h1={area.h1}
        entrada={area.entrada}
        imagen={area.imagen}
        prioridad
        urgencia={area.urgencia}
        acciones={
          <>
            <span data-hero-cta className="inline-block">
              <BotonWhatsapp
                mensaje={area.whatsappMensaje}
                area={area.slug}
                ubicacion="hero"
                variante="oro"
              >
                {area.cta.boton}
              </BotonWhatsapp>
            </span>
            <span data-hero-cta className="inline-block">
              <BotonLink href="#casos" variante="contornoOscuro">
                Qué casos tomamos
              </BotonLink>
            </span>
          </>
        }
        pie={
          <p data-hero-dato className="mt-10 text-sm text-[#a5a5aa]">
            {estudio.cobertura.titulo} · {estudio.modalidad}
          </p>
        }
      />

      {/* Qué casos tomamos: el bloque que capta las búsquedas long tail */}
      <section id="casos" aria-labelledby="casos-titulo" className="border-b border-line bg-bone">
        <div className="lga-container py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
            <EncabezadoSeccion
              id="casos-titulo"
              titulo={`Qué casos tomamos en ${area.nombre.toLowerCase()}`}
              entrada={area.casosNota}
            />

            <ul className="grid gap-px self-start border border-line bg-[--color-line] sm:grid-cols-2">
              {area.casos.map((caso, i) => (
                <li
                  key={i}
                  data-anim="up"
                  className="flex items-baseline gap-4 bg-bone px-6 py-5"
                >
                  <span className="lga-display text-[1.35rem] leading-tight text-ink">
                    {esPendiente(caso) ? <Pendiente>{caso}</Pendiente> : caso}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cómo llega la mayoría de nuestros clientes */}
      {area.comoLlega && (
        <section aria-labelledby="llega-titulo" className="lga-container py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
            <EncabezadoSeccion id="llega-titulo" titulo={area.comoLlega.titulo} />
            <div data-anim="up" className="lga-prose">
              {area.comoLlega.parrafos.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Las primeras 48 horas: el bloque que muestra acción */}
      <section
        aria-labelledby="horas-titulo"
        className={`border-y border-line ${area.comoLlega ? 'bg-bone' : ''}`}
      >
        <div className="lga-container py-24 lg:py-32">
          {/* Mismo patrón que "Cómo trabajamos" en el home: encabezado sticky
              a la izquierda, pasos en lista vertical a la derecha. Los pasos
              son una secuencia, no tres tarjetas equivalentes. */}
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <EncabezadoSeccion
                id="horas-titulo"
                titulo="Las primeras 48 horas"
                entrada={`Lo que pasa apenas tomamos un caso de ${area.nombre.toLowerCase()}. No es un plan a futuro: es lo que se hace el primer día.`}
              />
            </div>

            <ol className="border-t border-line">
              {area.primeras48.map((paso) => (
                <li key={paso.titulo} data-anim="up" className="border-b border-line py-8 lg:py-9">
                  <h3 className="text-[length:var(--text-h3)]">{paso.titulo}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-slate">{paso.detalle}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Diferencial del área. Columna angosta a propósito: es la tercera
          sección con split de la página y necesitaba otro ancho. */}
      <section aria-labelledby="dif-titulo">
        <div className="lga-container-narrow py-24 lg:py-32">
          <EncabezadoSeccion id="dif-titulo" titulo={area.diferencial.titulo} />
          <div data-anim="up" className="lga-prose mt-10 border-l border-gold/40 pl-8 lg:pl-12">
            {area.diferencial.parrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Caso real. Si el área no tiene, el bloque no se renderiza. */}
      <BloqueCaso caso={area.caso} />

      {/* FAQ del área, con las palabras del cliente */}
      {area.faq.length > 0 && (
        /* El borde superior sólo hace falta cuando no hay bloque de caso antes:
           el bloque de caso ya trae su propio borde inferior. */
        <section
          aria-labelledby="faq-titulo"
          className={area.caso ? '' : 'border-t border-line'}
        >
          <div className="lga-container py-24 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-20">
              <EncabezadoSeccion
                id="faq-titulo"
                titulo={`Preguntas frecuentes de ${area.nombre.toLowerCase()}`}
                entrada="Las que más se repiten en la primera consulta, contestadas como te las contestaríamos del otro lado del escritorio."
              />
              <ListaFaq items={area.faq} />
            </div>
          </div>
        </section>
      )}

      <BloqueCta
        titulo={area.cta.titulo}
        texto={area.cta.texto}
        boton={area.cta.boton}
        mensaje={area.whatsappMensaje}
        area={area.slug}
      />

      {/* Enlazado interno hacia las otras áreas */}
      {otras.length > 0 && (
        <nav aria-label="Otras áreas" className="lga-container py-16 lg:py-20">
          <p className="lga-eyebrow mb-6">Otras áreas del estudio</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {otras.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  className="group inline-flex items-baseline gap-3 lga-display text-[clamp(1.5rem,3vw,2.25rem)] transition-colors hover:text-gold-ink"
                >
                  {o.nombre}
                  <span
                    aria-hidden="true"
                    className="text-base text-gold-ink transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <Footer area={area.slug} />
      <CtaSticky mensaje={area.whatsappMensaje} area={area.slug} />

      {area.faq.length > 0 && <JsonLd data={faqJsonLd(area.faq)} />}
      <JsonLd data={breadcrumbJsonLd([{ nombre: area.nombre, href: `/${area.slug}` }])} />
    </>
  );
}
