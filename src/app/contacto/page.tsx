import type { Metadata } from 'next';
import { contacto } from '@/data/sitio';
import { estudio } from '@/data/estudio';
import { areasPublicadas } from '@/data/areas';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Hero } from '@/components/secciones';
import { BotonWhatsapp, EncabezadoSeccion, Pendiente, esPendiente } from '@/components/ui';
import { TelLink, MailLink, InstagramLink, WhatsappLink } from '@/components/ContactoLinks';
import { CtaSticky } from '@/components/CtaSticky';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: contacto.title,
  description: contacto.description,
  alternates: { canonical: '/contacto' },
  openGraph: {
    title: contacto.title,
    description: contacto.description,
    url: '/contacto',
    images: [{ url: '/images/og/og-contacto.png', width: 1200, height: 630, alt: estudio.nombre }],
  },
};

export default function PaginaContacto() {
  const mail = estudio.contacto.mail;

  return (
    <>
      <Hero
        eyebrow="Contacto"
        h1={contacto.h1}
        entrada={contacto.entrada}
        imagen="/images/generated/contacto-textura.webp"
        prioridad
        compacto
        acciones={
          <span data-hero-cta className="inline-block">
            <BotonWhatsapp
              mensaje={contacto.mensajeWhatsapp}
              area="contacto"
              ubicacion="hero"
              variante="oro"
            >
              Escribir por WhatsApp
            </BotonWhatsapp>
          </span>
        }
      />

      <section aria-labelledby="datos-titulo" className="lga-container py-24 lg:py-32">
        <EncabezadoSeccion
          id="datos-titulo"
          indice="01"
          titulo="Dónde estamos y cuándo atendemos"
          className="mb-16"
        />

        <div className="grid gap-px border border-line bg-[--color-line] lg:grid-cols-3">
          {/* Canales */}
          <div data-anim="up" className="bg-white p-8 lg:p-11">
            <p className="lga-eyebrow">Canales</p>

            <p className="mt-6">
              <WhatsappLink
                mensaje={contacto.mensajeWhatsapp}
                area="contacto"
                ubicacion="bloque-datos"
                className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight text-ink transition-colors hover:text-gold-ink"
              >
                {estudio.contacto.whatsapp}
              </WhatsappLink>
            </p>
            <p className="mt-1 text-sm text-slate">WhatsApp — el que preferimos</p>

            <p className="mt-6">
              <TelLink
                area="contacto"
                ubicacion="bloque-datos"
                className="border-b border-line text-slate transition-colors hover:border-gold-ink hover:text-gold-ink"
              >
                Llamar al {estudio.contacto.whatsapp}
              </TelLink>
            </p>

            <p className="mt-4 text-slate">
              {esPendiente(mail) ? (
                <>
                  Mail: <Pendiente>{mail}</Pendiente>
                </>
              ) : (
                <MailLink
                  area="contacto"
                  ubicacion="bloque-datos"
                  className="border-b border-line transition-colors hover:border-gold-ink hover:text-gold-ink"
                >
                  {mail}
                </MailLink>
              )}
            </p>

            <p className="mt-4">
              <InstagramLink
                area="contacto"
                ubicacion="bloque-datos"
                className="inline-flex items-center gap-2 text-slate transition-colors hover:text-gold-ink"
              >
                <span aria-hidden="true" className="h-[6px] w-[6px] rotate-45 bg-gold" />
                {estudio.contacto.instagram}
              </InstagramLink>
            </p>
          </div>

          {/* Estudio */}
          <div data-anim="up" className="bg-white p-8 lg:p-11">
            <p className="lga-eyebrow">El estudio</p>
            <address className="mt-6 not-italic">
              <span className="block font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">
                {estudio.direccion.calle}
              </span>
              <span className="mt-2 block text-slate">{estudio.direccion.localidad}</span>
            </address>

            <p className="mt-6 text-slate">{estudio.modalidad}</p>
            <p className="mt-4 text-sm text-slate">
              Si querés venir, avisanos antes por WhatsApp así coordinamos el horario y no hacés el
              viaje de gusto.
            </p>

            {/* Sin ficha de Google Business no hay mapa: mejor nada que un embed roto. */}
            <div className="mt-8 border border-dashed border-line px-5 py-6 text-sm text-slate">
              <p className="lga-eyebrow mb-2">Mapa</p>
              <p>
                El estudio todavía no tiene ficha de Google Business.{' '}
                <Pendiente>{'{{FALTA: ficha de Google Business}}'}</Pendiente>
              </p>
            </div>
          </div>

          {/* Horarios y cobertura */}
          <div data-anim="up" className="bg-white p-8 lg:p-11">
            <p className="lga-eyebrow">Horarios</p>
            <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">
              {estudio.horario.texto}
            </p>
            <p className="mt-3 inline-block border-l-2 border-gold py-1 pl-4 text-slate">
              {estudio.horario.guardia}
            </p>

            <p className="lga-eyebrow mt-10">Dónde litigamos</p>
            <ul className="mt-4 space-y-2 text-slate">
              {estudio.cobertura.fueros.map((f) => (
                <li key={f} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="h-[6px] w-[6px] shrink-0 rotate-45 bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              {estudio.cobertura.otrasProvincias}
            </p>
          </div>
        </div>
      </section>

      {/* Atajo por área: cada uno abre WhatsApp con su mensaje */}
      <section aria-labelledby="areas-titulo" className="border-y border-line bg-bone">
        <div className="lga-container py-20 lg:py-24">
          <EncabezadoSeccion
            id="areas-titulo"
            indice="02"
            titulo="Escribinos por tu tema"
            entrada="Si ya sabés de qué se trata, elegí el área: el mensaje va prellenado y nos ahorramos una vuelta."
            className="mb-12"
          />

          <ul className="grid gap-px border border-line bg-[--color-line] lg:grid-cols-3">
            {areasPublicadas.map((a) => (
              <li key={a.slug} data-anim="up" className="bg-bone">
                <WhatsappLink
                  mensaje={a.whatsappMensaje}
                  area={a.slug}
                  ubicacion="contacto-por-area"
                  className="group flex h-full flex-col gap-3 p-8 transition-colors hover:bg-white lg:p-11"
                >
                  <span className="lga-index">{a.indice}</span>
                  <span className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight transition-colors group-hover:text-gold-ink">
                    {a.nombre}
                  </span>
                  <span className="text-sm leading-relaxed text-slate">{a.resumen}</span>
                  <span
                    aria-hidden="true"
                    className="mt-auto pt-6 text-gold-ink transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </WhatsappLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer area="contacto" />
      <CtaSticky mensaje={contacto.mensajeWhatsapp} area="contacto" />
      <JsonLd data={breadcrumbJsonLd([{ nombre: 'Contacto', href: '/contacto' }])} />
    </>
  );
}
