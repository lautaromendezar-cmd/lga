import type { ReactNode } from 'react';
import Image from 'next/image';
import { HeroReveal } from './HeroReveal';
import { BotonWhatsapp } from './ui';
import { estudio } from '@/data/estudio';
import type { CasoReal } from '@/data/types';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/**
 * Hero común a todas las páginas: bloque negro con textura, H1 en serif grande
 * y CTA sobre el pliegue.
 *
 * Es Server Component. `HeroReveal` es el único cliente y sólo anima lo que
 * encuentra marcado con `data-hero-*`: el H1 sale renderizado en el servidor,
 * como texto, que es lo que necesita el crawler de una landing de Ads.
 */
export function Hero({
  eyebrow,
  h1,
  entrada,
  imagen,
  prioridad = false,
  urgencia,
  acciones,
  pie,
  compacto = false,
}: {
  eyebrow?: string;
  h1: string;
  entrada: string;
  imagen: string | null;
  /** `true` sólo en el hero: es el LCP y necesita cargar primero. */
  prioridad?: boolean;
  urgencia?: { titulo: string; detalle: string } | null;
  acciones?: ReactNode;
  pie?: ReactNode;
  /** Los heros internos no ocupan la pantalla entera. */
  compacto?: boolean;
}) {
  return (
    <HeroReveal>
      <section
        className={`on-ink relative flex flex-col justify-end overflow-hidden bg-ink ${
          compacto ? 'min-h-[74svh] pt-32' : 'min-h-[92svh] pt-32'
        }`}
      >
        {imagen && (
          <div data-hero-fondo className="absolute inset-0 -top-[10%] h-[120%]">
            <Image
              src={imagen}
              alt=""
              fill
              priority={prioridad}
              sizes="100vw"
              className="object-cover opacity-70"
              aria-hidden="true"
            />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/85 to-ink/35"
        />
        <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

        <div className="lga-container relative pb-16 lg:pb-24">
          {eyebrow && (
            <p data-hero-dato className="lga-index mb-7 flex items-center gap-4">
              <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
              {eyebrow}
            </p>
          )}

          <h1
            data-hero-titulo
            className="max-w-[18ch] text-[length:var(--text-h1)] text-white"
          >
            {h1}
          </h1>

          <p
            data-hero-sub
            className="mt-8 max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-[#c4c4c9]"
          >
            {entrada}
          </p>

          {urgencia && (
            <div
              data-hero-dato
              className="mt-10 inline-flex max-w-xl flex-col gap-1 border-l-2 border-gold py-2 pl-5"
            >
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold">
                {urgencia.titulo}
              </span>
              <span className="text-[0.95rem] leading-relaxed text-[#c4c4c9]">
                {urgencia.detalle}
              </span>
            </div>
          )}

          {acciones && (
            <div className="mt-11 flex flex-wrap items-center gap-4">{acciones}</div>
          )}

          {pie}
        </div>
      </section>
    </HeroReveal>
  );
}

/* ------------------------------------------------------------------ */
/* Barra de credibilidad                                               */
/* ------------------------------------------------------------------ */

export function BarraCredibilidad({
  items,
}: {
  items: readonly { valor: string; etiqueta: string }[];
}) {
  return (
    <section aria-label="Datos del estudio" className="border-b border-line bg-bone">
      <div className="lga-container">
        <dl className="grid divide-y divide-[--color-line] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.etiqueta}
              data-anim="up"
              className={`py-8 lg:py-10 ${
                i > 0 ? 'sm:border-l sm:border-[--color-line] sm:pl-8' : ''
              } ${i === 2 ? 'lg:border-l lg:border-[--color-line] lg:pl-8' : ''}`}
            >
              <dt className="lga-eyebrow">{item.etiqueta}</dt>
              <dd className="mt-3 font-display text-[1.5rem] leading-tight text-ink">
                {item.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bloque de CTA en negro                                              */
/* ------------------------------------------------------------------ */

export function BloqueCta({
  titulo,
  texto,
  boton,
  mensaje,
  area,
  ubicacion = 'cta-final',
}: {
  titulo: string;
  texto: string;
  boton: string;
  mensaje: string;
  area: string;
  ubicacion?: string;
}) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink">
      <Image
        src="/images/generated/bloque-cta.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-55"
        aria-hidden="true"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/55" />

      <div className="lga-container relative py-24 lg:py-32">
        <div className="max-w-3xl">
          <h2 data-anim="up" className="text-[length:var(--text-h2)] text-white">
            {titulo}
          </h2>
          <p
            data-anim="up"
            className="mt-7 max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-[#c4c4c9]"
          >
            {texto}
          </p>

          <div data-anim="up" className="mt-11 flex flex-wrap items-center gap-5">
            <BotonWhatsapp mensaje={mensaje} area={area} ubicacion={ubicacion} variante="oro">
              {boton}
            </BotonWhatsapp>
            <span className="text-sm text-[#a5a5aa]">
              {estudio.horario.texto} · {estudio.horario.guardia}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Caso real                                                           */
/* ------------------------------------------------------------------ */

/**
 * Bloque de caso real. Devuelve `null` si el área todavía no tiene uno: es la
 * regla del proyecto, antes que inventar un caso de éxito.
 */
export function BloqueCaso({ caso, indice }: { caso: CasoReal | null; indice?: string }) {
  if (!caso) return null;
  return (
    <section className="border-y border-line bg-bone">
      <div className="lga-container py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
          <div>
            {indice && (
              <p data-anim="up" className="lga-index mb-6 flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-70" />
                {indice}
              </p>
            )}
            <h2 data-anim="up" className="text-[length:var(--text-h2)]">
              {caso.epigrafe}
            </h2>
          </div>

          <div data-anim="up" className="lga-prose border-l border-gold/40 pl-8 lg:pl-12">
            {caso.parrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cómo trabajamos                                                     */
/* ------------------------------------------------------------------ */

export function ComoTrabajamos() {
  return (
    <ol className="grid gap-px border border-line bg-[--color-line] lg:grid-cols-3">
      {estudio.comoTrabajamos.map((paso) => (
        <li key={paso.indice} data-anim="up" className="bg-white p-8 lg:p-11">
          <span className="lga-index">{paso.indice}</span>
          <h3 className="mt-6 text-[length:var(--text-h3)]">{paso.titulo}</h3>
          <p className="mt-4 leading-relaxed text-slate">{paso.detalle}</p>
        </li>
      ))}
    </ol>
  );
}
