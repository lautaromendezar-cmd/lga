'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, menosMovimiento } from '@/lib/gsap';
import { equipo } from '@/data/equipo';

/**
 * Equipo con revelado por hover.
 *
 * En desktop es una lista de nombres en cuerpo grande; al pasar el mouse por uno,
 * su foto se descubre con una máscara de clip-path en el panel de la derecha.
 * En mobile no hay hover, así que la misma lista se convierte en una grilla de
 * fotos con reveal por scroll: el markup es el mismo, cambia el layout.
 *
 * La Dra. Barraza todavía no mandó foto: en su lugar va un bloque con las
 * iniciales, que es honesto y no rompe la grilla.
 */
export function EquipoHover() {
  const raiz = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  // Cambia al cruzar el breakpoint, para reevaluar si las fotos van apiladas.
  const [enEscritorio, setEnEscritorio] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sincronizar = () => setEnEscritorio(mq.matches);
    sincronizar();
    mq.addEventListener('change', sincronizar);
    return () => mq.removeEventListener('change', sincronizar);
  }, []);

  useGSAP(
    () => {
      const fotos = gsap.utils.toArray<HTMLElement>('[data-foto]', raiz.current);

      // Debajo de lg las fotos son una grilla, no una pila: ahí el clip-path
      // escondería tres de las cuatro. Se limpia lo que haya dejado el desktop.
      const enPila = window.matchMedia('(min-width: 1024px)').matches;
      if (!enPila || menosMovimiento()) {
        gsap.set(fotos, { clearProps: 'clipPath' });
        gsap.set(
          fotos.map((f) => f.querySelector('[data-foto-interior]')),
          { clearProps: 'scale' }
        );
        return;
      }

      fotos.forEach((foto, i) => {
        gsap.to(foto, {
          clipPath: i === activo ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          duration: 0.75,
          ease: 'expo.out',
          overwrite: 'auto',
        });
        gsap.to(foto.querySelector('[data-foto-interior]'), {
          scale: i === activo ? 1 : 1.12,
          duration: 0.9,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      });
    },
    { dependencies: [activo, enEscritorio], scope: raiz }
  );

  return (
    <div ref={raiz} className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-20">
      {/* Lista de nombres — es la navegación en desktop */}
      <ul className="order-2 lg:order-1">
        {equipo.map((p, i) => (
          <li key={p.slug} className="border-b border-line first:border-t">
            <a
              href={`/estudio#${p.slug}`}
              onMouseEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              className="group flex items-baseline gap-5 py-6 transition-colors lg:py-7"
            >
              <span
                aria-hidden="true"
                className={`h-[6px] w-[6px] shrink-0 rotate-45 self-center transition-colors ${
                  i === activo ? 'bg-gold' : 'bg-line'
                }`}
              />
              <span className="flex-1">
                <span
                  className={`block lga-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight transition-colors ${
                    i === activo ? 'text-gold-ink' : 'text-ink'
                  } group-hover:text-gold-ink`}
                >
                  {p.nombre}
                </span>
                <span className="mt-1 block text-sm text-slate">{p.rol}</span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 self-center text-gold-ink opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              >
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* Panel de fotos — apiladas en desktop, grilla en mobile.
          `relative` es obligatorio: las fotos son `absolute inset-0` en lg y sin
          un ancestro posicionado se anclan al viewport y tapan la página entera.
          El marco dorado desfasado va detrás y sólo en desktop: es lo que hace
          que el panel se lea como pieza compuesta y no como imagen apoyada. */}
      <div className="relative order-1 grid grid-cols-2 gap-3 sm:gap-4 lg:order-2 lg:block lg:aspect-[4/5] lg:gap-0">
        <div
          aria-hidden="true"
          className="absolute -right-3.5 -top-3.5 hidden h-full w-full border border-gold/40 lg:block"
        />
        {equipo.map((p, i) => (
          <figure
            key={p.slug}
            data-foto
            style={{ clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : undefined }}
            className="relative aspect-[4/5] overflow-hidden bg-bone lg:absolute lg:inset-0 lg:aspect-auto"
            data-anim="up"
          >
            <div data-foto-interior className="absolute inset-0">
              {p.foto ? (
                <Image
                  src={p.foto}
                  alt={p.fotoAlt}
                  fill
                  sizes="(max-width: 1024px) 45vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center border border-line bg-bone">
                  <span
                    aria-hidden="true"
                    className="lga-display text-[clamp(2.5rem,7vw,5rem)] text-gold-ink/40"
                  >
                    {p.nombre
                      .replace(/^Dra?\.\s*/, '')
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </span>
                  <span className="sr-only">
                    Foto pendiente de {p.nombre}
                  </span>
                </div>
              )}
            </div>
            {/* El degradado tiene que ser opaco abajo: el epígrafe va en dorado
                sobre una foto, y sobre una zona clara no llegaría a AA. */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent p-4 pt-14 lg:p-6 lg:pt-20">
              <span className="block lga-display text-lg text-white lg:text-2xl">{p.nombre}</span>
              <span className="mt-0.5 block text-[0.7rem] uppercase tracking-[0.16em] text-gold">
                {p.rol}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
