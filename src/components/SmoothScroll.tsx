'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { menosMovimiento } from '@/lib/gsap';

/**
 * Lenis + ScrollTrigger.
 *
 * Los dos tienen que compartir el mismo reloj: Lenis manda su progreso a
 * ScrollTrigger.update() y el ticker de GSAP maneja el RAF. Si cada uno corre
 * su propio loop, los pins quedan medio frame atrás y se ve el temblor.
 *
 * Con prefers-reduced-motion no se instancia Lenis: scroll nativo y listo.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (menosMovimiento()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // En touch el scroll nativo se siente mejor y no pelea con el navegador.
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (tiempo: number) => lenis.raf(tiempo * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Los anchors internos pasan por Lenis para que el scroll sea el mismo.
    const irA = (evento: MouseEvent) => {
      const link = (evento.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      const destino = document.querySelector(link.getAttribute('href') ?? '');
      if (!destino) return;
      evento.preventDefault();
      lenis.scrollTo(destino as HTMLElement, { offset: -72 });
    };
    document.addEventListener('click', irA);

    return () => {
      document.removeEventListener('click', irA);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  /**
   * Las imágenes cambian la altura del documento cuando entran. Sin este
   * refresh los ScrollTrigger quedan calculados sobre un layout que ya no existe
   * y los pins arrancan en el lugar equivocado.
   */
  useEffect(() => {
    const refrescar = () => ScrollTrigger.refresh();
    window.addEventListener('load', refrescar);
    const id = window.setTimeout(refrescar, 600);
    return () => {
      window.removeEventListener('load', refrescar);
      window.clearTimeout(id);
    };
  }, []);

  return null;
}
