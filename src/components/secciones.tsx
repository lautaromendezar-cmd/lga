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
 * Hero común a todas las páginas: fotografía de fondo, H1 grande y CTA sobre
 * el pliegue.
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
  veloSuave = false,
}: {
  eyebrow?: string;
  h1: string;
  /** Uno o varios párrafos; ver `Area.entrada`. */
  entrada: string | readonly string[];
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
  /** Velo mucho más liviano, SÓLO para el hero del home: su escena del
      atardecer es oscura de por sí y aguanta (peor cuadro medido, no
      estimado). Los heros internos comparten fotos más claras y el H1 de
      /penal queda a 3,29:1 con el velo estándar: NO usar esto ahí. */
  veloSuave?: boolean;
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
              className={`object-cover ${video ? 'opacity-95' : ''}`}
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
        {/* Velo direccional para todos los heros, con o sin video.

            El video real anterior exigía capa pareja (64%): su encuadre bajo
            dejaba el puente y los galpones en la mitad de abajo, y el
            degradado se los comía. El video actual es la animación de
            `home-atardecer.webp` y comparte su composición, ciudad arriba y
            agua abajo: el texto apoya sobre el agua, que es sacrificable, y
            la ciudad queda a la vista. Los stops y sus mínimos están en
            `.lga-velo` de globals.css.

            Un video cambia de luz solo: si se toca el video o el velo hay
            que volver a medir el PEOR cuadro del loop entero con
            `tools/contraste.mjs`, no un cuadro cualquiera. Con el video
            anterior un cuadro daba 4,62:1 y otro del mismo loop 4,45:1. */}
        <div
          aria-hidden="true"
          className={`${veloSuave ? 'lga-velo-suave' : 'lga-velo'} absolute inset-0`}
        />
        {/* Acá iba la trama de puntos. Se fue del hero por pedido de Lautaro:
            sobre el video se veía la cuadrícula y no el agua. Tenía sentido
            cuando el hero era negro plano y el punteado le daba materia; con
            fotografía debajo compite con ella y no aporta. Sigue en el bloque
            de CTA, en los paneles de áreas, en el 404 y en el footer. */}

        <div className="lga-container relative pb-16 lg:pb-24">
          {eyebrow && (
            <p
              data-hero-dato
              className={`lga-index mb-7 flex items-center gap-4 ${imagen ? 'lga-index-blanco' : ''}`}
            >
              <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
              {eyebrow}
            </p>
          )}

          {/* 20ch y no 18: General Sans es más ancha que Satoshi y con 18ch el
              H1 del home pasaba de dos líneas a tres. */}
          <h1
            data-hero-titulo
            className="max-w-[20ch] text-[length:var(--text-h1)] text-white"
          >
            {h1}
          </h1>

          {/* El pie del hero, en dos columnas: la bajada a la izquierda y las
              acciones lejos, a la derecha, apoyadas en la misma línea de base
              (`items-end`). Antes iba todo apilado en una columna angosta a la
              izquierda y la mitad derecha quedaba muerta. Así la fila usa el
              ancho entero y la foto respira en el medio.

              Se parte recién en `xl` y no en `lg`, y no es capricho: los dos
              botones de las páginas de área miden ~570px juntos. El contenedor
              da 1200px de contenido a 1440 —84rem menos el padding de 5vw— así
              que a 1280 le quedan 534 a la bajada, que es un ancho de lectura
              decente. A 1024 le quedarían 300 y el párrafo se haría una
              columna de fideos. Debajo de 1280 sigue apilado, como estaba. */}
          <div className="mt-8 xl:mt-12 xl:flex xl:items-end xl:justify-between xl:gap-12">
            <div className="xl:max-w-xl">
              {/* Cada párrafo lleva su propio data-hero-sub: el reveal los toma
                  a todos con q() y el CSS de js-anim también. */}
              {(typeof entrada === 'string' ? [entrada] : entrada).map((parrafo, i) => (
                <p
                  key={parrafo}
                  data-hero-sub
                  className={`max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-[#c4c4c9] xl:max-w-none${
                    i > 0 ? ' mt-5' : ''
                  }`}
                >
                  {parrafo}
                </p>
              ))}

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

            </div>

            {acciones && (
              <div className="mt-11 flex flex-wrap items-center gap-4 xl:mt-0 xl:shrink-0 xl:justify-end">
                {acciones}
              </div>
            )}
          </div>

          {/* El pie queda FUERA de la fila, y esto no es indistinto. Metido en
              la columna izquierda alineaba lindo con los botones en desktop,
              pero abajo de 1280 —donde no hay dos columnas— los empujaba
              debajo de él: en 390x844 el CTA de /penal se iba de 790 a 870 y
              quedaba cortado bajo el pliegue. Medido. Afuera, el orden
              apilado es el mismo de siempre y los botones no se mueven. */}
          {pie}
        </div>
      </section>
    </HeroReveal>
  );
}

/* ------------------------------------------------------------------ */
/* Barra de credibilidad                                               */
/* ------------------------------------------------------------------ */

/**
 * Tira fina de datos duros bajo el hero. Antes eran cuatro tarjetas en
 * columnas con etiqueta arriba y valor abajo; a Lautaro le parecían feas y
 * tenían razón de parecerlo: ocupaban una franja entera para decir cuatro
 * cosas cortas. Ahora es una sola línea con los valores separados por rombos.
 * Las etiquetas quedan para lectores de pantalla (sr-only): a la vista, los
 * valores se explican solos.
 */
export function BarraCredibilidad({
  items,
}: {
  items: readonly { valor: string; etiqueta: string; destacada?: boolean }[];
}) {
  return (
    <section aria-label="Datos del estudio" className="bg-white">
      <div className="lga-container">
        <dl className="flex flex-wrap items-center gap-x-10 gap-y-2.5 py-5 lg:py-6">
          {items.map((item) => (
            <div key={item.etiqueta} data-anim="up" className="flex items-center">
              <dt className="sr-only">{item.etiqueta}</dt>
              <dd
                className={`font-display text-[0.92rem] font-semibold ${
                  item.destacada ? 'text-gold-ink' : 'text-ink'
                }`}
              >
                {item.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {/* La tira de dorados reemplaza al border-b: cierra la barra de punta a
          punta y separa el bloque del hero del resto de la página. */}
      <div aria-hidden="true" className="lga-tira-oro" />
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
      {/* El texto de este bloque ocupa la izquierda de punta a punta en alto,
          así que el velo es lateral: el pliego y la lapicera quedan enteros a
          la derecha. Antes la imagen iba a opacidad 55 con una capa de ink/55
          encima, sobre una textura de mármol de luminancia media 0,011 — o sea
          negro sobre negro sobre negro. */}
      <Image
        src="/images/generated/cta-pliego.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-left lg:object-center"
        aria-hidden="true"
      />
      <div aria-hidden="true" className="lga-velo-lateral absolute inset-0" />
      <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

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
 *
 * Oscuro y con fotografía (pedido de Lautaro, 25/8): antes era gris y en el
 * home quedaba pegado a la FAQ con la misma anatomía de dos columnas. Ahora
 * intercala con las secciones blancas, igual que el bloque de CTA: texto a la
 * izquierda, sujeto de la foto a la derecha, velo lateral. El epígrafe se
 * parte en dos colores, blanco y dorado (`epigrafeAcento` en los datos).
 *
 * `pie` cierra la columna de prosa. Lo usa el home para decir de qué área es
 * el caso y enlazarla; en la página del área sobra, ahí ya estás en penal.
 */
export function BloqueCaso({
  caso,
  imagen = '/images/generated/caso-legajo.webp',
  pie,
}: {
  caso: CasoReal | null;
  imagen?: string;
  pie?: ReactNode;
}) {
  if (!caso) return null;
  return (
    <section className="on-ink relative overflow-hidden bg-ink">
      <Image
        src={imagen}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-left lg:object-center"
        aria-hidden="true"
      />
      <div aria-hidden="true" className="lga-velo-lateral absolute inset-0" />
      <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

      <div className="lga-container relative py-24 lg:py-32">
        <div className="max-w-3xl">
          <h2 data-anim="up" className="text-[length:var(--text-h2)] text-white">
            {caso.epigrafe}
            {caso.epigrafeAcento && (
              <>
                {' '}
                <span className="text-gold">{caso.epigrafeAcento}</span>
              </>
            )}
          </h2>

          <div data-anim="up" className="lga-prose mt-10 border-l border-gold/40 pl-8 lg:pl-12">
            {caso.parrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {pie && <div className="mt-8 text-sm text-[#a5a5aa]">{pie}</div>}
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
          <h3 className="text-[length:var(--text-h3)]">{paso.titulo}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate">{paso.detalle}</p>
        </li>
      ))}
    </ol>
  );
}
