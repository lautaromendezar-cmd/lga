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

/** Los casos que van como chips. Ver el comentario sobre la lista. */
function chipsDelPanel(area: Area): readonly string[] {
  const texto = area.resumen.toLowerCase();
  // Palabra entera, sin distinguir mayúsculas: "ART" no puede matchear
  // "parte". Letra = tiene mayúscula y minúscula distintas (cubre acentos).
  const esLetra = (c: string | undefined) => !!c && c.toLowerCase() !== c.toUpperCase();
  const nombrado = (caso: string) => {
    const buscado = caso.toLowerCase();
    for (let i = texto.indexOf(buscado); i !== -1; i = texto.indexOf(buscado, i + 1)) {
      if (!esLetra(texto[i - 1]) && !esLetra(texto[i + buscado.length])) return true;
    }
    return false;
  };
  const nombrados = area.casos.filter(nombrado);
  if (nombrados.length < 2) return area.casos;
  return area.casos.filter((caso) => !nombrados.includes(caso));
}

function Panel({ area, grande = false }: { area: Area; grande?: boolean }) {
  return (
    <Link
      href={`/${area.slug}`}
      data-anim="up"
      className={`group on-ink relative flex flex-col justify-end overflow-hidden rounded-xs bg-ink p-7 lg:p-9 ${
        /* El `min-h` del panel GRANDE no manda nada: con `row-span-2` su alto
           sale de los dos chicos más el gap, y los chicos salen de su propio
           contenido (274px de texto + padding). Medido, quedaban en 346px con
           72px libres, o sea que la foto no llegaba a verse. El único resorte
           real es subirle el mínimo a los CHICOS por encima de su alto natural:
           a 380 la banda libre pasa de 72 a 106px y el grande acompaña solo. */
        grande
          ? 'min-h-[440px] lg:col-span-2 lg:row-span-2 lg:min-h-[560px] lg:p-12'
          : 'min-h-[340px] lg:min-h-[380px]'
      }`}
    >
      {area.imagen && (
        <Image
          src={area.imagen}
          alt=""
          fill
          sizes={grande ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          aria-hidden="true"
        />
      )}
      {/* La imagen va a opacidad plena: antes iba a 60 y eso, sobre texturas
          que ya eran casi negras, dejaba el panel en negro apenas manchado.
          El velo tapa abajo, que es donde apoya el texto, y afloja arriba a la
          derecha para que se vea el expediente. */}
      <div
        aria-hidden="true"
        className={`${grande ? 'lga-velo' : 'lga-velo-denso'} absolute inset-0`}
      />
      <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

      <div className="relative flex flex-col items-start gap-4">
        <span aria-hidden="true" className="h-px w-10 bg-gold" />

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
            palabras al panel: era la queja del pin, mucho negro y poco texto.
            Cuando el resumen es una enumeración de casos (familia nombra
            cinco por pedido de la clienta, 24/9/2026), los chips repetían lo
            recién leído: ahí muestran los que el texto no nombra. Un solo
            caso mencionado de pasada no cambia nada — civil dice
            "Sucesiones" y sigue mostrándolo, que es lo que pidió Lautaro:
            sólo lo que pidió ella. */}
        <ul className="flex flex-wrap gap-x-2.5 gap-y-2">
          {chipsDelPanel(area)
            .slice(0, grande ? 4 : 3)
            .map((caso) => (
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
