import Link from 'next/link';
import { equipo } from '@/data/equipo';

/**
 * Los cuatro, en una tira de nombres.
 *
 * Reemplaza a `EquipoHover` en el home. Aquel mostraba los nombres en cuerpo
 * grande y descubría la foto con una máscara al pasar el mouse: estaba bien
 * hecho pero ocupaba 1120px en desktop y 1417 en mobile para decir algo que
 * `/estudio` ya cuenta entero, con foto, matrícula, especialidades y bio. El
 * home medía 7,8 pantallas y había que acortarlo.
 *
 * No se eliminó del todo por una razón concreta: el H1 del home dice "Cuatro
 * abogados trabajan tu causa. No uno". Si no se ve un solo nombre, esa frase
 * queda apoyada en sí misma. Con la tira, el home nombra a los cuatro y el
 * detalle vive donde corresponde.
 *
 * Cada nombre entra directo a SU ficha (`/estudio#slug`), que en esa página
 * tiene `id` y `scroll-mt-28` para que el header fijo no la tape.
 *
 * Es Server Component. El anterior era cliente y arrastraba GSAP para una
 * sección secundaria del home.
 */
export function EquipoTira() {
  return (
    <ul className="grid gap-px border border-line bg-[--color-line] sm:grid-cols-2 lg:grid-cols-4">
      {equipo.map((p) => (
        <li key={p.slug} data-anim="up" className="bg-white">
          <Link
            href={`/estudio#${p.slug}`}
            className="group flex h-full flex-col gap-2 p-6 transition-colors hover:bg-bone lg:p-7"
          >
            <span className="lga-display text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-gold-ink">
              {p.nombre}
            </span>
            <span className="text-[0.8rem] leading-relaxed text-slate">{p.rol}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
