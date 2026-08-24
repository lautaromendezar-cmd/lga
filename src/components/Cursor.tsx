'use client';

import { useRef } from 'react';
import { gsap, useGSAP, menosMovimiento } from '@/lib/gsap';

/**
 * Cursor custom: un punto que sigue exacto y un círculo que llega con retraso.
 *
 * Sólo existe con puntero fino y sin reduced-motion. La clase que oculta el
 * cursor del sistema (`has-custom-cursor`) se agrega desde acá y no desde el
 * CSS base: si este componente no monta, el cursor nativo nunca desaparece.
 */
export function Cursor() {
  const punto = useRef<HTMLDivElement>(null);
  const anillo = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const p = punto.current;
    const a = anillo.current;
    if (!p || !a) return;
    if (menosMovimiento()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const html = document.documentElement;
    html.classList.add('has-custom-cursor');
    gsap.set([p, a], { xPercent: -50, yPercent: -50, opacity: 0 });

    const pX = gsap.quickTo(p, 'x', { duration: 0.08, ease: 'none' });
    const pY = gsap.quickTo(p, 'y', { duration: 0.08, ease: 'none' });
    const aX = gsap.quickTo(a, 'x', { duration: 0.45, ease: 'power3.out' });
    const aY = gsap.quickTo(a, 'y', { duration: 0.45, ease: 'power3.out' });

    let visible = false;
    const mover = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([p, a], { opacity: 1, duration: 0.25 });
      }
      pX(e.clientX);
      pY(e.clientY);
      aX(e.clientX);
      aY(e.clientY);
    };

    // El anillo crece sobre cualquier cosa clickeable.
    const SELECTOR = 'a, button, summary, [role="button"], input, label';
    const entrar = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest?.(SELECTOR)) {
        gsap.to(a, { scale: 2.1, borderColor: 'rgba(200,151,63,0.9)', duration: 0.35, ease: 'expo.out' });
        gsap.to(p, { scale: 0.3, duration: 0.35, ease: 'expo.out' });
      }
    };
    const salir = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest?.(SELECTOR)) {
        gsap.to(a, { scale: 1, borderColor: 'rgba(16,16,18,0.35)', duration: 0.35, ease: 'expo.out' });
        gsap.to(p, { scale: 1, duration: 0.35, ease: 'expo.out' });
      }
    };
    const irse = () => gsap.to([p, a], { opacity: 0, duration: 0.2, onComplete: () => (visible = false) });

    window.addEventListener('pointermove', mover, { passive: true });
    document.addEventListener('pointerover', entrar);
    document.addEventListener('pointerout', salir);
    document.addEventListener('pointerleave', irse);

    return () => {
      html.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', mover);
      document.removeEventListener('pointerover', entrar);
      document.removeEventListener('pointerout', salir);
      document.removeEventListener('pointerleave', irse);
    };
  }, []);

  return (
    <>
      <div
        ref={punto}
        aria-hidden="true"
        className="lga-cursor h-[5px] w-[5px] bg-ink opacity-0 mix-blend-difference"
        style={{ backgroundColor: '#fff' }}
      />
      <div
        ref={anillo}
        aria-hidden="true"
        className="lga-cursor h-8 w-8 border opacity-0"
        style={{ borderColor: 'rgba(16,16,18,0.35)' }}
      />
    </>
  );
}
