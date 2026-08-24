'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { areasPublicadas } from '@/data/areas';

/**
 * Sección de áreas con pin. Es la pieza central del home.
 *
 * En desktop la sección se fija y el track de paneles se desplaza en horizontal
 * mientras el scroll avanza: cada área ocupa la pantalla entera, con su número,
 * su nombre y su textura. En mobile no hay pin ni scroll horizontal — se
 * apilan las tres tarjetas — porque un pin en touch pelea con el scroll nativo
 * y con la barra de direcciones que aparece y desaparece.
 *
 * El markup es el mismo en los dos casos: lo que cambia es la animación, que se
 * monta y desmonta con `gsap.matchMedia`.
 */
export function AreasPin() {
  const raiz = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const areas = areasPublicadas;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          escritorio: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          reducido: '(max-width: 1023px), (prefers-reduced-motion: reduce)',
        },
        (contexto) => {
          const { escritorio } = contexto.conditions as { escritorio: boolean };
          if (!escritorio) return;

          const el = raiz.current;
          const tr = track.current;
          if (!el || !tr) return;

          const paneles = gsap.utils.toArray<HTMLElement>('[data-panel]', tr);
          const recorrido = () => tr.scrollWidth - window.innerWidth;

          const tl = gsap.to(tr, {
            x: () => -recorrido(),
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              // El largo del scroll es el ancho que hay que recorrer: así la
              // velocidad horizontal iguala a la del scroll y no se siente lento.
              end: () => `+=${recorrido()}`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Cada panel entra con su número y su imagen desfasados: da profundidad
          // sin que parezca una sola lámina moviéndose.
          paneles.forEach((panel, i) => {
            if (i === 0) return;
            gsap.from(panel.querySelectorAll('[data-panel-texto] > *'), {
              y: 40,
              opacity: 0,
              stagger: 0.08,
              duration: 0.8,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tl,
                start: 'left 70%',
                toggleActions: 'play none none reverse',
              },
            });
          });

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: raiz }
  );

  return (
    <div ref={raiz} className="on-ink relative bg-ink lg:overflow-hidden">
      <div
        ref={track}
        className="flex flex-col lg:h-screen lg:w-max lg:flex-row lg:flex-nowrap"
      >
        {areas.map((area) => (
          <article
            key={area.slug}
            data-panel
            className="relative flex min-h-[80vh] flex-col justify-end border-b border-line-dark px-[clamp(1.25rem,5vw,5rem)] py-16 last:border-b-0 lg:h-screen lg:w-screen lg:border-b-0 lg:border-r lg:last:border-r-0 lg:py-24"
          >
            {/* Textura de fondo del panel */}
            {area.imagen && (
              <Image
                src={area.imagen}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-45"
                aria-hidden="true"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/25"
            />

            <div
              data-panel-texto
              className="relative flex max-w-2xl flex-col items-start gap-6 lg:gap-8"
            >
              <p className="lga-index flex items-center gap-4">
                <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
                {area.indice} — Área
              </p>

              <h3 className="text-[clamp(3rem,9vw,7rem)] leading-[0.92] text-white">
                {area.nombre}
              </h3>

              <p className="max-w-xl text-[length:var(--text-lead)] leading-relaxed text-[#c4c4c9]">
                {area.resumen}
              </p>

              {/* Los casos concretos son lo que capta las búsquedas long tail */}
              <ul className="flex flex-wrap gap-x-3 gap-y-2">
                {area.casos.slice(0, 6).map((caso) => (
                  <li
                    key={caso}
                    className="border border-line-dark px-3 py-1.5 text-[0.78rem] text-[#a5a5aa]"
                  >
                    {caso}
                  </li>
                ))}
                {area.casos.length > 6 && (
                  <li className="px-3 py-1.5 text-[0.78rem] text-gold">
                    +{area.casos.length - 6} más
                  </li>
                )}
              </ul>

              <Link
                href={`/${area.slug}`}
                className="group mt-2 inline-flex items-center gap-3 border-b border-gold/50 pb-2 font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-gold hover:text-gold"
              >
                Ver {area.nombre.toLowerCase()}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
