import Link from 'next/link';
import type { Metadata } from 'next';
import { home } from '@/data/sitio';
import { estudio, faqGeneral } from '@/data/estudio';
import { penal } from '@/data/areas';
import { faqJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Hero, BarraCredibilidad, BloqueCta, BloqueCaso } from '@/components/secciones';
import { AreasDestacadas } from '@/components/AreasDestacadas';
import { EquipoTira } from '@/components/EquipoTira';
import { BotonLink, EncabezadoSeccion, ListaFaq } from '@/components/ui';
import { CtaSticky } from '@/components/CtaSticky';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: home.title,
  description: home.description,
  keywords: home.keywords,
  alternates: { canonical: '/' },
  openGraph: {
    title: home.title,
    description: home.description,
    url: '/',
    images: [{ url: '/images/og/og-home.png', width: 1200, height: 630, alt: estudio.nombre }],
  },
};

export default function Home() {
  return (
    <>
      {/* El fondo es una imagen generada del skyline de Puerto Madero al
          atardecer (ver MANIFEST.md). Reemplaza al video real: el video
          necesitaba una capa pareja al 64% que lo apagaba y a Lautaro no le
          impactaba. La imagen fija usa el velo direccional, así que se ve a
          opacidad plena, y de paso resuelve el pendiente de mobile (del video
          panorámico se veía sólo el 21% central). El video y su póster siguen
          en /public por si se vuelve. */}
      <Hero
        eyebrow={home.hero.eyebrow}
        h1={home.hero.titulo}
        entrada={home.hero.entrada}
        imagen="/images/generated/home-atardecer.webp"
        prioridad
        /* Un solo CTA, y va el de áreas en dorado. El de WhatsApp se sacó por
           redundante: el header ya lleva uno fijo, visible en todo momento y a
           dos centímetros de acá. En el home eso no cuesta nada —la home no es
           la landing de Ads— y el hero gana una sola llamada clara: mirá lo
           que hacemos. En las páginas de área NO se toca, ahí el WhatsApp
           sobre el pliegue es el negocio entero de la campaña. */
        acciones={
          <span data-hero-cta className="inline-block">
            <BotonLink href="#areas" variante="oro">
              {home.hero.ctaSecundario}
            </BotonLink>
          </span>
        }
      />

      <BarraCredibilidad items={home.credibilidad} />

      {/* Áreas: grilla asimétrica con penal como panel principal */}
      <section id="areas" aria-labelledby="areas-titulo">
        <div className="lga-container pb-24 pt-24 lg:pb-32 lg:pt-32">
          <EncabezadoSeccion
            id="areas-titulo"
            titulo={home.areasSeccion.titulo}
            entrada={home.areasSeccion.entrada}
            className="mb-12 lg:mb-14"
          />
          <AreasDestacadas />
        </div>
      </section>

      {/* Acá vivía "Cómo trabajamos" con el panel de honorarios. Se eliminó al
          acortar el home (medía 7,8 pantallas en desktop y 10,7 en mobile) y
          era el recorte más claro de todos: la sección estaba IDÉNTICA en
          /estudio —mismo componente, mismo copy, o sea contenido duplicado de
          verdad— y encima el propio home ya la contesta más abajo, en la FAQ:
          "¿La primera consulta se cobra?", "¿Cómo se pagan los honorarios?" y
          "¿Cada cuánto me van a decir cómo va mi causa?" son exactamente los
          tres pasos y el panel de precios. Se decía tres veces en una página.
          El argumento de honorarios no se perdió: sigue en la FAQ y entero en
          /estudio. */}

      {/* Equipo, en tira compacta */}
      {/* En blanco y con filete arriba, NO en gris. Con "Cómo trabajamos"
          afuera el home dejó de alternar solo: el bloque del caso que sigue ya
          es gris, así que dos secciones grises pegadas se fundían en una sola
          mancha. El filete hace de separador y el gris queda para el caso. */}
      <section aria-labelledby="equipo-titulo" className="border-t border-line">
        <div className="lga-container py-24 lg:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <EncabezadoSeccion
              id="equipo-titulo"
              titulo={home.equipoSeccion.titulo}
              entrada={home.equipoSeccion.entrada}
            />
            <div data-anim="up">
              <BotonLink href="/estudio">{home.equipoSeccion.cta}</BotonLink>
            </div>
          </div>

          <EquipoTira />
        </div>
      </section>

      {/* Caso real de penal. La aclaración de área va DENTRO del bloque, como
          cierre de la prosa: suelta entre el gris y la FAQ leía como nota al
          pie perdida de otra sección. */}
      <BloqueCaso
        caso={penal.caso}
        pie={
          <>
            Este caso corresponde al área penal.{' '}
            <Link
              href="/penal"
              className="border-b border-gold/60 text-gold-ink hover:border-gold-ink"
            >
              Ver cómo trabajamos en penal
            </Link>
            .
          </>
        }
      />

      {/* FAQ transversal. Sin border-t: el borde inferior del bloque del caso
          ya separa, y una línea suelta flotando entre dos paddings parecía
          un error (lo era). */}
      <section aria-labelledby="faq-titulo">
        <div className="lga-container py-24 lg:py-32">
          {/* Dos columnas alineadas arriba: el título acompaña a las preguntas
              en vez de flotar suelto encima de ellas. */}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-20">
            <EncabezadoSeccion
              id="faq-titulo"
              titulo={home.faqSeccion.titulo}
              entrada={home.faqSeccion.entrada}
            />
            <ListaFaq items={faqGeneral} />
          </div>
        </div>
      </section>

      <BloqueCta
        titulo={home.ctaFinal.titulo}
        texto={home.ctaFinal.texto}
        boton={home.ctaFinal.boton}
        mensaje={home.hero.mensajeWhatsapp}
        area="home"
      />

      <Footer area="home" />
      <CtaSticky mensaje={home.hero.mensajeWhatsapp} area="home" />
      <JsonLd data={faqJsonLd(faqGeneral)} />
    </>
  );
}
