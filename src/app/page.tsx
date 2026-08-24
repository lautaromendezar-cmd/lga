import Link from 'next/link';
import type { Metadata } from 'next';
import { home } from '@/data/sitio';
import { estudio, faqGeneral } from '@/data/estudio';
import { penal } from '@/data/areas';
import { faqJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import {
  Hero,
  BarraCredibilidad,
  BloqueCta,
  BloqueCaso,
  ComoTrabajamos,
} from '@/components/secciones';
import { AreasDestacadas } from '@/components/AreasDestacadas';
import { EquipoHover } from '@/components/EquipoHover';
import { BotonWhatsapp, BotonLink, EncabezadoSeccion, ListaFaq } from '@/components/ui';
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
      {/* La imagen del hero es el primer cuadro del video: si el video no llega
          a cargar (conexión lenta, ahorro de datos, reduced-motion) se ve la
          misma escena quieta, sin salto de una cosa a otra. */}
      <Hero
        eyebrow={estudio.claim}
        h1={home.hero.titulo}
        entrada={home.hero.entrada}
        imagen="/images/hero-puerto-madero.webp"
        video="/video/puerto-madero.mp4"
        prioridad
        acciones={
          <>
            <span data-hero-cta className="inline-block">
              <BotonWhatsapp
                mensaje={home.hero.mensajeWhatsapp}
                area="home"
                ubicacion="hero"
                variante="oro"
              >
                {home.hero.ctaPrimario}
              </BotonWhatsapp>
            </span>
            <span data-hero-cta className="inline-block">
              <BotonLink href="#areas" variante="contornoOscuro">
                {home.hero.ctaSecundario}
              </BotonLink>
            </span>
          </>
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

      {/* Cómo trabajamos: encabezado sticky a la izquierda, pasos a la derecha.
          Es una de las dos secciones en gris: el fondo alterna a propósito
          (blanco / gris / blanco) para que las secciones no se fundan. */}
      <section aria-labelledby="trabajo-titulo" className="lga-trama-clara border-y border-line bg-bone">
        <div className="lga-container py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <EncabezadoSeccion
                id="trabajo-titulo"
                titulo={home.trabajoSeccion.titulo}
                entrada={home.trabajoSeccion.entrada}
              />
            </div>

            <div>
              <ComoTrabajamos />

              <div data-anim="up" className="mt-10 border border-line bg-white p-7 lg:p-9">
                <p className="lga-eyebrow">Honorarios</p>
                <div className="mt-5 grid gap-4">
                  {estudio.honorarios.map((linea) => (
                    <p key={linea.slice(0, 30)} className="text-[0.95rem] leading-relaxed text-slate">
                      <span aria-hidden="true" className="mr-3 inline-block h-[6px] w-[6px] rotate-45 bg-gold align-middle" />
                      {linea}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipo: en blanco, entre las dos secciones grises */}
      <section aria-labelledby="equipo-titulo">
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

          <EquipoHover />
        </div>
      </section>

      {/* Caso real de penal */}
      <BloqueCaso caso={penal.caso} />

      <div className="lga-container -mt-10 pb-14 lg:pb-16">
        <p data-anim="up" className="text-sm text-slate">
          Este caso corresponde al área penal.{' '}
          <Link href="/penal" className="border-b border-gold/60 text-gold-ink hover:border-gold-ink">
            Ver cómo trabajamos en penal
          </Link>
          .
        </p>
      </div>

      {/* FAQ transversal. Sin border-t: el borde inferior del bloque del caso
          ya separa, y una línea suelta flotando entre dos paddings parecía
          un error (lo era). */}
      <section aria-labelledby="faq-titulo">
        <div className="lga-container pb-24 pt-8 lg:pb-32 lg:pt-10">
          <EncabezadoSeccion
            id="faq-titulo"
            titulo={home.faqSeccion.titulo}
            entrada={home.faqSeccion.entrada}
            className="mb-14"
          />
          {/* La lista corre desplazada a la derecha: el hueco a la izquierda es
              a propósito, rompe la columna única que venía repitiéndose. */}
          <div className="lg:ml-[38%]">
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
