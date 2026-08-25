import type { ReactNode } from 'react';
import Link from 'next/link';
import { Magnetico } from './Magnetico';
import { WhatsappLink } from './ContactoLinks';
import type { Faq as FaqItem } from '@/data/types';

/* ------------------------------------------------------------------ */
/* Botones                                                             */
/* ------------------------------------------------------------------ */

const BASE_BOTON =
  'group relative inline-flex items-center gap-3 px-8 py-[1.1rem] font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 rounded-xs active:translate-y-[1px]';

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
  titulo,
  entrada,
  className = '',
}: {
  /** Se usa como destino de aria-labelledby de la sección que lo contiene. */
  id?: string;
  titulo: string;
  entrada?: string;
  className?: string;
}) {
  return (
    <header className={`max-w-3xl ${className}`}>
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
    /* `divide-y` y NO `border-y`: las líneas que separan una pregunta de otra
       se quedan, pero la de arriba de la primera se va. Abajo, la lista la
       cierra la tira de dorados en vez de un border gris: es el detalle de
       color de las secciones claras (ver `.lga-tira-oro` en globals.css).
       Vale para el home y para la FAQ de las páginas de área, que usan este
       mismo componente. */
    <div>
      <div className="divide-y divide-[--color-line]">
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
      <div aria-hidden="true" className="lga-tira-oro" />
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
