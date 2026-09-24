import Image from "next/image";
import Link from "next/link";
import { equipo } from "@/data/equipo";

/**
 * Los cuatro, en una tira de nombres con foto chica.
 *
 * Reemplaza a `EquipoHover` en el home. Aquel mostraba los nombres en cuerpo
 * grande y descubría la foto con una máscara al pasar el mouse: estaba bien
 * hecho pero ocupaba 1120px en desktop y 1417 en mobile para decir algo que
 * `/estudio` ya cuenta entero, con foto, matrícula, especialidades y bio. El
 * home medía 7,8 pantallas y había que acortarlo.
 *
 * No se eliminó del todo por una razón concreta: el home hablaba de cuatro
 * abogados por causa (lo decían el H1 y la bajada de áreas hasta el
 * 24/9/2026; hoy sólo lo dicen la meta description y /estudio). Sin un solo
 * nombre a la vista, la tira es lo único del home que muestra que son
 * cuatro. Con ella, el home los nombra y el detalle vive donde corresponde.
 *
 * La foto va chica a la izquierda del nombre (pedido de Lautaro, 25/8): son
 * las caras reales del estudio y la tira sin ellas era puro texto. Quien no
 * tiene foto todavía lleva un monograma sobre gris, nunca una cara inventada:
 * las únicas caras del sitio son las fotos reales del equipo.
 *
 * Cada nombre entra directo a SU ficha (`/estudio#slug`), que en esa página
 * tiene `id` y `scroll-mt-28` para que el header fijo no la tape.
 *
 * Es Server Component. El anterior era cliente y arrastraba GSAP para una
 * sección secundaria del home.
 */
export function EquipoTira() {
  return (
    <div>
      <ul className="grid gap-px border border-line bg-[--color-line] sm:grid-cols-2 lg:grid-cols-4">
        {equipo.map((p) => (
          <li key={p.slug} data-anim="up" className="bg-white">
            <Link
              href={`/estudio#${p.slug}`}
              className="group flex h-full items-start gap-4 p-6 transition-colors hover:bg-bone lg:p-7"
            >
              {p.foto ? (
                <Image
                  src={p.foto}
                  alt={p.fotoAlt}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="h-14 w-14 shrink-0 rounded-xs object-cover object-top"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xs bg-bone font-display text-sm font-semibold tracking-[0.08em] text-slate"
                >
                  {p.nombre
                    .replace(/^Dra?\.\s*/, "")
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              )}
              <span className="flex flex-col gap-1">
                <span className="lga-display text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-gold-ink">
                  {p.nombre}
                </span>
                <span className="text-[0.8rem] leading-relaxed text-slate">
                  {p.rol}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* El detalle de la tira dorada, pegado al recuadro (ver globals.css). */}
      <div aria-hidden="true" className="lga-tira-oro" />
    </div>
  );
}
