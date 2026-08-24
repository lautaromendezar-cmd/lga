import type { ReactNode } from 'react';
import Link from 'next/link';
import { Magnetico } from './Magnetico';
import { WhatsappLink } from './ContactoLinks';
import { estudio } from '@/data/estudio';
import type { Faq as FaqItem } from '@/data/types';

/* ------------------------------------------------------------------ */
/* Botones                                                             */
/* ------------------------------------------------------------------ */

const BASE_BOTON =
  'group relative inline-flex items-center gap-3 px-8 py-[1.1rem] font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 rounded-xs';

const VARIANTES = {
  /** CTA principal sobre fondo claro. */
  solido: 'bg-ink text-white hover:bg-gold-ink',
  /** CTA principal sobre bloque negro. El dorado es borde, no relleno. */
  oro: 'bg-gold text-ink hover:bg-white',
  /** CTA secundario: sólo contorno. */
  contorno: 'border border-line text-ink hover:border-ink',
  /** CTA secundario sobre negro. */
  contornoOscuro: 'border border-line-dark text-white hover:border-gold',
} as const;

export type VarianteBoton = keyof typeof VARIANTES;

function Flecha() {
  return (
    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

/**
 * CTA a WhatsApp. Es Server Component: compone el link cliente (que mide y
 * arrastra los UTM) con el envoltorio magnético, sin volver cliente a la página.
 */
export function BotonWhatsapp({
  mensaje,
  area,
  ubicacion,
  children,
  variante = 'solido',
  magnetico = true,
}: {
  mensaje: string;
  area: string;
  ubicacion: string;
  children: ReactNode;
  variante?: VarianteBoton;
  magnetico?: boolean;
}) {
  const link = (
    <WhatsappLink
      mensaje={mensaje}
      area={area}
      ubicacion={ubicacion}
      className={`${BASE_BOTON} ${VARIANTES[variante]}`}
    >
      {children}
      <Flecha />
    </WhatsappLink>
  );
  return magnetico ? <Magnetico>{link}</Magnetico> : link;
}

export function BotonLink({
  href,
  children,
  variante = 'contorno',
}: {
  href: string;
  children: ReactNode;
  variante?: VarianteBoton;
}) {
  return (
    <Link href={href} className={`${BASE_BOTON} ${VARIANTES[variante]}`}>
      {children}
      <Flecha />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Encabezado de sección                                               */
/* ------------------------------------------------------------------ */

export function EncabezadoSeccion({
  id,
  indice,
  titulo,
  entrada,
  className = '',
}: {
  /** Se usa como destino de aria-labelledby de la sección que lo contiene. */
  id?: string;
  indice?: string;
  titulo: string;
  entrada?: string;
  className?: string;
}) {
  return (
    <header className={`max-w-3xl ${className}`}>
      {indice && (
        <p className="lga-index mb-6 flex items-center gap-3" data-anim="up">
          <span className="inline-block h-px w-8 bg-current opacity-70" aria-hidden="true" />
          {indice}
        </p>
      )}
      <h2 id={id} className="text-[length:var(--text-h2)]" data-anim="up">
        {titulo}
      </h2>
      {entrada && (
        <p className="lga-prose mt-6" data-anim="up">
          {entrada}
        </p>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

/**
 * Acordeón con <details>/<summary> nativos: accesible por teclado de fábrica,
 * abre sin JS y el contenido está siempre en el HTML (lo necesita el rich result
 * de FAQPage). La animación de apertura es grid-template-rows en CSS.
 */
export function ListaFaq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  return (
    <div className="divide-y divide-[--color-line] border-y border-[--color-line]">
      {items.map((f) => (
        <details key={f.pregunta} className="lga-faq group" data-anim="up">
          <summary className="flex items-start justify-between gap-8 py-7">
            <h3 className="text-[length:var(--text-h3)] leading-tight transition-colors group-hover:text-gold-ink">
              {f.pregunta}
            </h3>
            <span
              aria-hidden="true"
              className="lga-faq-cruz mt-2 shrink-0 text-xl leading-none text-gold-ink"
            >
              +
            </span>
          </summary>
          <div className="lga-faq-cuerpo">
            <div>
              <p className="max-w-2xl pb-8 pr-10 text-[1.0625rem] leading-relaxed text-slate">
                {f.respuesta}
              </p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee de fueros                                                   */
/* ------------------------------------------------------------------ */

/**
 * Cinta con los fueros donde litiga el estudio. El contenido se duplica y la
 * animación corre hasta -50%: así el loop no tiene costura. La segunda copia es
 * aria-hidden para que el lector de pantalla no lea todo dos veces.
 */
export function MarqueeFueros() {
  const items = estudio.cobertura.fuerosCorto;
  const fila = (oculto: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={oculto || undefined}>
      {[0, 1, 2, 3].flatMap((rep) =>
        items.map((f) => (
          <span key={`${rep}-${f}`} className="flex items-center whitespace-nowrap">
            <span className="px-8 lga-display text-[clamp(1.5rem,3.2vw,2.75rem)] text-white">
              {f}
            </span>
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rotate-45 bg-gold"
              style={{ borderRadius: '1px' }}
            />
          </span>
        ))
      )}
    </div>
  );

  return (
    <div className="on-ink overflow-hidden border-y border-line-dark bg-ink py-8">
      <div className="lga-marquee">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Aviso de dato pendiente                                             */
/* ------------------------------------------------------------------ */

/**
 * Marca visible para los datos que el cliente todavía no pasó. Se ve en
 * desarrollo y en el preview para que no se escapen; en producción queda como
 * un guion discreto en vez de un `{{FALTA}}` en la cara del visitante.
 */
export function Pendiente({ children }: { children: string }) {
  if (process.env.NODE_ENV === 'production') {
    return <span className="text-slate/60">—</span>;
  }
  return (
    <mark className="bg-gold/25 px-1.5 py-0.5 font-display text-[0.8em] text-gold-ink">
      {children}
    </mark>
  );
}

/** `true` si el valor es un marcador de dato pendiente. */
export function esPendiente(valor: string): boolean {
  return valor.trimStart().startsWith('{{FALTA');
}
