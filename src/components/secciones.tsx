import type { ReactNode } from 'react';
import Image from 'next/image';
import { HeroReveal } from './HeroReveal';
import { HeroVideo } from './HeroVideo';
import { BotonWhatsapp } from './ui';
import { estudio } from '@/data/estudio';
import type { CasoReal } from '@/data/types';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/**
 * Hero común a todas las páginas: bloque negro con textura, H1 grande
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
  video,
  prioridad = false,
  urgencia,
  acciones,
  pie,
  compacto = false,
  grande = false,
}: {
  eyebrow?: string;
  h1: string;
  entrada: string;
  imagen: string | null;
  /** Video de fondo opcional. Se monta después del load y nunca es el LCP. */
  video?: string | null;
  /** `true` sólo en el hero: es el LCP y necesita cargar primero. */
  prioridad?: boolean;
  urgencia?: { titulo: string; detalle: string } | null;
  acciones?: ReactNode;
  pie?: ReactNode;
  /** Los heros internos no ocupan la pantalla entera. */
  compacto?: boolean;
  /** Sólo el home: el H1 es corto y se banca la escala display. Los H1 de las
      áreas llevan la keyword y son más largos: a esa escala se harían 4 líneas. */
  grande?: boolean;
}) {
  return (
    <HeroReveal>
      {/* `svh` y no `vh`: en mobile, `100vh` cuenta la altura SIN las barras del
          navegador, así que el hero queda más alto que la pantalla y empuja el
          contenido de abajo fuera de vista. `100svh` es la altura chica, la que
          siempre se ve. */}
      <section
        className={`on-ink relative flex flex-col justify-end overflow-hidden bg-ink ${
          compacto ? 'min-h-[74svh] pt-32' : 'min-h-svh pt-32'
        }`}
      >
        {imagen && (
          /* Sin video, el fondo sobresale un 20% y hace parallax al scrollear.
             Con video no: ese sobrante obliga a escalar la imagen y recorta los
             costados, que es justo donde está lo que se quiere ver. Y un video
             ya se mueve solo — sumarle parallax es movimiento sobre movimiento. */
          <div
            {...(video ? {} : { 'data-hero-fondo': '' })}
            className={video ? 'absolute inset-0' : 'absolute inset-0 -top-[10%] h-[120%]'}
          >
            <Image
              src={imagen}
              alt=""
              fill
              priority={prioridad}
              sizes="100vw"
              className={`object-cover ${video ? 'opacity-95' : 'opacity-70'}`}
              aria-hidden="true"
            />
            {/* El video va encima y usa esa misma imagen de póster: si no llega
                a cargar, o si el visitante pidió menos movimiento, queda la
                misma escena quieta y no hay salto. */}
            {video && (
              <div className="absolute inset-0 opacity-95">
                <HeroVideo src={video} poster={imagen} />
              </div>
            )}
          </div>
        )}
        {video ? (
          /* Capa pareja, no degradado.
             Con un degradado la mitad de abajo se iba a negro puro y se comía
             justo la parte del video que vale (el puente, los galpones, el
             agua). Una sola capa uniforme baja todo por igual: la ciudad se ve
             de punta a punta y el texto igual tiene piso.

             La opacidad no es a ojo. El texto más exigente es el eyebrow: es
             chico y va en dorado, así que necesita 4,5:1 y el fondo abajo tiene
             que quedar en torno a rgb(55) o menos. Ver la nota del README sobre
             medir el peor cuadro de TODO el loop antes de tocar este número. */
          <div aria-hidden="true" className="absolute inset-0 bg-ink/75" />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/85 to-ink/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[84%] bg-gradient-to-t from-ink via-ink/95 to-transparent"
            />
          </>
        )}
        <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

        <div className="lga-container relative pb-16 lg:pb-24">
          {eyebrow && (
            <p
              data-hero-dato
              className={`lga-index mb-7 flex items-center gap-4 ${video ? 'lga-index-blanco' : ''}`}
            >
              <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
              {eyebrow}
            </p>
          )}

          <h1
            data-hero-titulo
            className={`max-w-[18ch] text-white ${
              grande ? 'text-[length:var(--text-display)]' : 'text-[length:var(--text-h1)]'
            }`}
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
              <span className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold">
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
  items: readonly { valor: string; etiqueta: string; destacada?: boolean }[];
}) {
  return (
    <section aria-label="Datos del estudio" className="lga-trama-clara border-b border-line bg-bone">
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
              <dt className="lga-eyebrow flex items-center gap-2.5">
                {/* El rombo marca el diferencial (la guardia): cuatro columnas
                    idénticas dicen "todo pesa igual", y no es cierto. */}
                {item.destacada && (
                  <span aria-hidden="true" className="h-[5px] w-[5px] rotate-45 bg-gold" />
                )}
                {item.etiqueta}
              </dt>
              {/* Cuerpo fluido y `text-balance`: los cuatro valores tienen largos
                  muy distintos y a 1.5rem fijos uno entraba en una línea, otro en
                  dos y a "10 a 18 h" le quedaba la "h" sola abajo. Balanceado,
                  los cuatro bloques quedan parejos. */}
              <dd
                className={`mt-3 lga-display text-[clamp(1rem,0.86rem+0.48vw,1.3rem)] leading-snug text-balance ${
                  item.destacada ? 'text-gold-ink' : 'text-ink'
                }`}
              >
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
          {/* Escala h1: es el último momento de conversión de la página y tiene
              que pesar más que cualquier encabezado intermedio. */}
          <h2 data-anim="up" className="text-[length:var(--text-h1)] text-white">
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
export function BloqueCaso({ caso }: { caso: CasoReal | null }) {
  if (!caso) return null;
  return (
    <section className="lga-trama-clara border-y border-line bg-bone">
      <div className="lga-container py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
          <div>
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

/**
 * Lista vertical, no tres tarjetas en fila: los pasos son una secuencia y se
 * leen de arriba abajo. El orden lo da el propio <ol>; los títulos ya son
 * temporales ("La primera consulta", "Las primeras 48 horas"...) y no
 * necesitan numeral encima. En el home vive en la columna derecha de un
 * split con encabezado sticky; en /estudio ocupa el ancho completo.
 */
export function ComoTrabajamos() {
  return (
    <ol className="border-t border-line">
      {estudio.comoTrabajamos.map((paso) => (
        <li key={paso.titulo} data-anim="up" className="border-b border-line py-8 lg:py-9">
          <h3 className="flex items-center gap-4 text-[length:var(--text-h3)]">
            <span aria-hidden="true" className="h-[6px] w-[6px] shrink-0 rotate-45 bg-gold" />
            {paso.titulo}
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate lg:pl-[26px]">{paso.detalle}</p>
        </li>
      ))}
    </ol>
  );
}
