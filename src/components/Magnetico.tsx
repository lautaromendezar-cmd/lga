'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP, menosMovimiento } from '@/lib/gsap';

/**
 * Botón magnético: el contenido sigue al puntero con un desplazamiento chico.
 *
 * Usa `gsap.quickTo`, que compila el setter una sola vez, en vez de crear un
 * tween nuevo en cada mousemove. Sólo se activa con puntero fino: en touch el
 * efecto no existe y no cuesta nada.
 */
export function Magnetico({
  children,
  intensidad = 0.28,
  className,
}: {
  children: ReactNode;
  intensidad?: number;
  className?: string;
}) {
  const caja = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = caja.current;
      if (!el) return;
      if (menosMovimiento()) return;
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

      const aX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const aY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

      const seguir = (e: PointerEvent) => {
        const caja2 = el.getBoundingClientRect();
        aX((e.clientX - (caja2.left + caja2.width / 2)) * intensidad);
        aY((e.clientY - (caja2.top + caja2.height / 2)) * intensidad);
      };
      const soltar = () => {
        aX(0);
        aY(0);
      };

      el.addEventListener('pointermove', seguir);
      el.addEventListener('pointerleave', soltar);
      return () => {
        el.removeEventListener('pointermove', seguir);
        el.removeEventListener('pointerleave', soltar);
      };
    },
    { scope: caja }
  );

  return (
    <span ref={caja} className={className} style={{ display: 'inline-block' }}>
      {children}
    </span>
  );
}
