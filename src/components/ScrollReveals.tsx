'use client';

import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, useGSAP, menosMovimiento } from '@/lib/gsap';

/**
 * Reveals por scroll para todo el sitio.
 *
 * Un único componente cliente montado en el layout recorre los `[data-anim]`
 * que dejaron los Server Components y los anima con ScrollTrigger.batch(). Así
 * las páginas siguen siendo 100% server: para que un bloque aparezca alcanza
 * con escribirle `data-anim="up"`, sin convertir la página en 'use client'.
 *
 * `once: true` porque son reveals de entrada: una vez que el bloque se vio, el
 * trigger se mata y deja de costar nada en el scroll.
 */
export function ScrollReveals() {
  const pathname = usePathname();

  useGSAP(
    () => {
      // Le avisa al script del <head> que la app montó, para que no dispare
      // el respaldo que apaga las clases de animación a los 3,5 s.
      document.documentElement.dataset.appLista = 'si';

      if (menosMovimiento()) {
        document.documentElement.classList.remove('js-anim');
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Bloques que suben y aparecen.
        const subir = gsap.utils.toArray<HTMLElement>(
          '[data-anim="up"]:not([data-anim-manual])'
        );
        ScrollTrigger.batch(subir, {
          start: 'top 88%',
          once: true,
          batchMax: 8,
          onEnter: (lote) =>
            gsap.to(lote, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'expo.out',
              stagger: 0.08,
              overwrite: true,
            }),
        });

        // Reveal por máscara: el hijo sube desde abajo de un contenedor oculto.
        const enmascarar = gsap.utils.toArray<HTMLElement>(
          '[data-anim="mask"]:not([data-anim-manual])'
        );
        ScrollTrigger.batch(enmascarar, {
          start: 'top 90%',
          once: true,
          onEnter: (lote) => {
            gsap.set(lote, { opacity: 1 });
            gsap.to(
              lote.flatMap((el) => Array.from(el.children)),
              { yPercent: 0, duration: 1.05, ease: 'expo.out', stagger: 0.06, overwrite: true }
            );
          },
        });

        // Cualquier otro data-anim: fade simple.
        const otros = gsap.utils.toArray<HTMLElement>(
          '[data-anim=""]:not([data-anim-manual]), [data-anim="fade"]:not([data-anim-manual])'
        );
        ScrollTrigger.batch(otros, {
          start: 'top 92%',
          once: true,
          onEnter: (lote) =>
            gsap.to(lote, { opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.07 }),
        });
      });

      return () => mm.revert();
    },
    { dependencies: [pathname] }
  );

  return null;
}
