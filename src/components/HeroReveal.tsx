'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP, esperarPreloader, menosMovimiento, partirEnPalabras } from '@/lib/gsap';

/**
 * Animación de entrada del hero.
 *
 * Es un envoltorio: el markup del hero lo escribe el Server Component de cada
 * página y acá sólo se anima lo que esté marcado con `data-hero-*`. Así la
 * página no se vuelve cliente y el H1 sale en el HTML del servidor tal cual,
 * que es lo que necesita el crawler.
 *
 * El reveal arranca en el handoff del preloader: `esperarPreloader()` resuelve
 * cuando el overlay ya empezó a irse, no cuando terminó. Si no hay preloader en
 * esta carga (segunda visita, navegación interna), resuelve de inmediato.
 */
export function HeroReveal({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;

      const q = gsap.utils.selector(el);

      if (menosMovimiento()) {
        gsap.set(q('[data-hero-titulo], [data-hero-sub], [data-hero-cta], [data-hero-dato]'), {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // Estado inicial antes del handoff, para que no haya un salto al arrancar.
      const titulo = q('[data-hero-titulo]')[0] as HTMLElement | undefined;
      const palabras = titulo ? partirEnPalabras(titulo) : [];
      gsap.set(palabras, { yPercent: 108 });
      gsap.set(titulo ?? [], { opacity: 1 });

      // Nada de opacidad acá: estos elementos ya están pintados desde el CSS y
      // sólo se desplazan. Es lo que mantiene el LCP en ~0,5 s en vez de
      // atarlo a que termine el preloader. El desplazamiento inicial también
      // lo pone el CSS, así que no hay salto entre el primer paint y el tween.
      gsap.set(q('[data-hero-sub], [data-hero-cta], [data-hero-dato]'), { y: 26 });

      let tl: gsap.core.Timeline | null = null;

      esperarPreloader().then(() => {
        tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.to(palabras, { yPercent: 0, duration: 1.15, stagger: 0.055 })
          .to(q('[data-hero-sub]'), { y: 0, duration: 0.9 }, 0.35)
          .to(q('[data-hero-cta]'), { y: 0, duration: 0.8, stagger: 0.08 }, 0.5)
          .to(q('[data-hero-dato]'), { y: 0, duration: 0.8, stagger: 0.06 }, 0.62);
      });

      // Parallax del fondo: se mueve la mitad que el scroll.
      const fondos = q('[data-hero-fondo]');
      if (fondos.length) {
        gsap.to(fondos, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      return () => {
        tl?.kill();
        ScrollTrigger.getAll()
          .filter((st) => st.trigger === el)
          .forEach((st) => st.kill());
      };
    },
    { scope: raiz }
  );

  return (
    <div ref={raiz} className="contents">
      {children}
    </div>
  );
}
