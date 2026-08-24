import Image from 'next/image';
import Link from 'next/link';
import { areasPublicadas } from '@/data/areas';
import type { Area } from '@/data/types';

/**
 * Grilla de áreas del home. Reemplaza al pin con scroll horizontal (AreasPin):
 * tres pantallas negras enteras eran demasiado recorrido, demasiado negro y
 * muy pocas palabras por pantalla. Acá las tres áreas entran en una vista,
 * con la textura contenida en paneles sobre fondo claro.
 *
 * Es asimétrica a propósito: penal lleva el panel grande porque es el área
 * con guardia fuera de horario y caso real publicado. Si algún día se
 * enciende una cuarta área, el panel extra fluye a una fila nueva.
 *
 * Es Server Component: todo el texto (nombres, resúmenes, casos long tail)
 * queda en el HTML del servidor, que es lo que necesita una landing de Ads.
 */
export function AreasDestacadas() {
  const [principal, ...resto] = areasPublicadas;
  if (!principal) return null;
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Panel area={principal} grande />
      {resto.map((area) => (
        <Panel key={area.slug} area={area} />
      ))}
    </div>
  );
}

function Panel({ area, grande = false }: { area: Area; grande?: boolean }) {
  return (
    <Link
      href={`/${area.slug}`}
      data-anim="up"
      className={`group on-ink relative flex flex-col justify-end overflow-hidden rounded-xs bg-ink p-7 lg:p-9 ${
        grande
          ? 'min-h-[440px] lg:col-span-2 lg:row-span-2 lg:min-h-[560px] lg:p-12'
          : 'min-h-[340px] lg:min-h-[272px]'
      }`}
    >
      {area.imagen && (
        <Image
          src={area.imagen}
          alt=""
          fill
          sizes={grande ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
          className="object-cover opacity-60 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          aria-hidden="true"
        />
      )}
      {/* La capa afloja arriba a propósito: la textura tiene que verse como
          imagen, no como negro apenas manchado. Abajo sigue opaca porque ahí
          apoya el texto. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10"
      />
      <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

      <div className="relative flex flex-col items-start gap-4">
        <span aria-hidden="true" className="h-[7px] w-[7px] rotate-45 bg-gold" />

        <h3
          className={`text-white ${
            grande
              ? 'text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.95]'
              : 'text-[clamp(1.6rem,2.2vw,2.1rem)]'
          }`}
        >
          {area.nombre}
        </h3>

        <p
          className={`leading-relaxed text-[#c4c4c9] ${
            grande ? 'max-w-xl text-[length:var(--text-lead)]' : 'max-w-md text-[0.95rem]'
          }`}
        >
          {area.resumen}
        </p>

        {/* Los casos concretos captan las búsquedas long tail y le dan
            palabras al panel: era la queja del pin, mucho negro y poco texto. */}
        <ul className="flex flex-wrap gap-x-2.5 gap-y-2">
          {area.casos.slice(0, grande ? 4 : 3).map((caso) => (
            <li
              key={caso}
              className="border border-line-dark px-3 py-1 text-[0.72rem] text-[#a5a5aa]"
            >
              {caso}
            </li>
          ))}
        </ul>

        <span className="mt-1 inline-flex items-center gap-3 border-b border-gold/50 pb-1.5 font-display text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:border-gold group-hover:text-gold">
          Ver {area.nombre.toLowerCase()}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
