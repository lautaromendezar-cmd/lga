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
import { AreasPin } from '@/components/AreasPin';
import { EquipoHover } from '@/components/EquipoHover';
import { BotonWhatsapp, BotonLink, EncabezadoSeccion, ListaFaq, MarqueeFueros } from '@/components/ui';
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
        imagen="/images/generated/hero-puerto-madero.webp"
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

      {/* 01 · Áreas, con pin y scroll horizontal en desktop */}
      <section id="areas" aria-labelledby="areas-titulo">
        <div className="lga-container pb-14 pt-24 lg:pb-20 lg:pt-32">
          <EncabezadoSeccion
            id="areas-titulo"
            indice={home.areasSeccion.indice}
            titulo={home.areasSeccion.titulo}
            entrada={home.areasSeccion.entrada}
          />
        </div>
        <AreasPin />
      </section>

      <MarqueeFueros />

      {/* 02 · Cómo trabajamos */}
      <section aria-labelledby="trabajo-titulo" className="lga-container py-24 lg:py-32">
        <EncabezadoSeccion
          id="trabajo-titulo"
          indice={home.trabajoSeccion.indice}
          titulo={home.trabajoSeccion.titulo}
          entrada={home.trabajoSeccion.entrada}
          className="mb-14"
        />

        <ComoTrabajamos />

        <div data-anim="up" className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-3">
          {estudio.honorarios.map((linea) => (
            <p key={linea.slice(0, 30)} className="text-[0.95rem] leading-relaxed text-slate">
              <span aria-hidden="true" className="mr-3 inline-block h-[6px] w-[6px] rotate-45 bg-gold align-middle" />
              {linea}
            </p>
          ))}
        </div>
      </section>

      {/* 03 · Equipo */}
      <section aria-labelledby="equipo-titulo" className="border-t border-line bg-bone">
        <div className="lga-container py-24 lg:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <EncabezadoSeccion
              id="equipo-titulo"
              indice={home.equipoSeccion.indice}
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

      {/* 04 · Caso real de penal */}
      <BloqueCaso caso={penal.caso} indice={home.casoSeccion.indice} />

      <div className="lga-container -mt-10 pb-24 lg:pb-32">
        <p data-anim="up" className="text-sm text-slate">
          Este caso corresponde al área penal.{' '}
          <Link href="/penal" className="border-b border-gold/60 text-gold-ink hover:border-gold-ink">
            Ver cómo trabajamos en penal
          </Link>
          .
        </p>
      </div>

      {/* 05 · FAQ transversal */}
      <section aria-labelledby="faq-titulo" className="border-t border-line">
        <div className="lga-container py-24 lg:py-32">
          <EncabezadoSeccion
            id="faq-titulo"
            indice={home.faqSeccion.indice}
            titulo={home.faqSeccion.titulo}
            entrada={home.faqSeccion.entrada}
            className="mb-14"
          />
          <ListaFaq items={faqGeneral} />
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
