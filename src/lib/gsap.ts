'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

/**
 * Registro único de plugins. Cualquier componente que anime importa desde acá
 * y no desde 'gsap' directamente, así el register corre una sola vez.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Menos trabajo de layout en el scroll: ScrollTrigger cachea las medidas.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, useGSAP };

/** Nombre del evento con el que el preloader le pasa la posta al hero. */
export const EVENTO_PRELOADER = 'lga:preloader-listo';

/** Clave de sesión: el preloader se muestra una sola vez por sesión. */
export const CLAVE_PRELOADER = 'lga-preloader-visto';

/**
 * Resuelve cuando el preloader terminó (o de una si no hay preloader en esta
 * carga). El hero la usa para arrancar su reveal en el handoff.
 */
export function esperarPreloader(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  const raiz = document.documentElement;
  if (!raiz.classList.contains('preloader-on')) return Promise.resolve();
  if (raiz.dataset.preloaderListo === 'si') return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener(EVENTO_PRELOADER, () => resolve(), { once: true });
  });
}

/** `true` si el visitante pidió menos movimiento. */
export function menosMovimiento(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Parte un texto en spans por palabra, cada palabra dentro de un contenedor con
 * overflow hidden, para poder hacer el reveal por máscara.
 *
 * No usamos SplitText del paquete de GSAP a propósito: esto son 15 líneas, no
 * depende de que el plugin esté disponible en el build, y deja el texto original
 * intacto en el HTML del servidor (importa para el crawler).
 */
export function partirEnPalabras(el: HTMLElement): HTMLElement[] {
  const texto = el.textContent ?? '';
  if (!texto.trim()) return [];
  const frag = document.createDocumentFragment();
  const lineas: HTMLElement[] = [];

  for (const palabra of texto.split(/(\s+)/)) {
    if (!palabra.trim()) {
      frag.appendChild(document.createTextNode(' '));
      continue;
    }
    const caja = document.createElement('span');
    caja.style.display = 'inline-block';
    caja.style.overflow = 'hidden';
    caja.style.verticalAlign = 'top';
    caja.style.paddingBottom = '0.06em';

    const interior = document.createElement('span');
    interior.style.display = 'inline-block';
    interior.style.willChange = 'transform';
    interior.textContent = palabra;

    caja.appendChild(interior);
    frag.appendChild(caja);
    lineas.push(interior);
  }

  el.textContent = '';
  el.appendChild(frag);
  return lineas;
}
