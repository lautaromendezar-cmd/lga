'use client';

import { useRef } from 'react';
import { gsap, useGSAP, EVENTO_PRELOADER, CLAVE_PRELOADER, menosMovimiento } from '@/lib/gsap';
import { LGA_PATHS, LGA_NEGRO, LGA_DORADO } from './Logo';

/**
 * Animación de entrada con el isologo.
 *
 * Reglas que condicionan el diseño de este componente:
 *
 * - El overlay arranca APAGADO (`display:none` desde el CSS) y sólo lo enciende
 *   el script inline del <head> cuando confirma que hay JS, que no hay bandera
 *   de sesión y que el visitante no pidió menos movimiento. Si el JS falla, el
 *   overlay nunca aparece: no hay forma de que quede una pantalla negra pegada.
 * - `sessionStorage` se lee en ese script y acá dentro de useGSAP, nunca durante
 *   el render: leerlo en el render rompería la hidratación.
 * - El contenido de la página ya está en el DOM debajo. El overlay es fixed y no
 *   bloquea el LCP ni esconde nada del crawler.
 * - Duración total 2.15 s, con el handoff al hero disparado antes del final.
 */
export function Preloader() {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;

      const html = document.documentElement;
      const avisar = () => {
        html.dataset.preloaderListo = 'si';
        window.dispatchEvent(new Event(EVENTO_PRELOADER));
      };

      // El script del <head> ya decidió si corresponde mostrarlo.
      if (!html.classList.contains('preloader-on')) {
        avisar();
        return;
      }

      try {
        sessionStorage.setItem(CLAVE_PRELOADER, '1');
      } catch {
        /* modo privado: se muestra igual, sólo que otra vez */
      }

      // Salvavidas: pase lo que pase con la animación, a los 3 s no hay overlay.
      const rescate = window.setTimeout(() => {
        html.classList.remove('preloader-on');
        gsap.set(el, { display: 'none' });
        avisar();
      }, 3000);

      const cerrar = () => {
        window.clearTimeout(rescate);
        html.classList.remove('preloader-on');
        gsap.set(el, { display: 'none' });
      };

      if (menosMovimiento()) {
        gsap.to(el, { autoAlpha: 0, duration: 0.2, onComplete: () => { avisar(); cerrar(); } });
        return;
      }

      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // 1 · Las letras se descubren de abajo hacia arriba, con clip, no con fade.
      tl.fromTo(
        q('[data-clip-letra]'),
        { attr: { y: 182, height: 0 } },
        { attr: { y: 56, height: 126 }, duration: 0.62, stagger: 0.085 }
      );

      // 2 · Los hexágonos se cierran desde los costados.
      tl.fromTo(
        q('[data-hex-izq]'),
        { xPercent: -70, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.62 },
        0.34
      ).fromTo(
        q('[data-hex-der]'),
        { xPercent: 70, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.62 },
        0.34
      );

      // 3 · Wipe vertical del panel dorado.
      tl.fromTo(
        q('[data-clip-oro]'),
        { attr: { y: -14, height: 0 } },
        { attr: { y: -14, height: 292 }, duration: 0.58 },
        0.46
      );

      // 4 · Regla, rombo y firma, con stagger de letras.
      // Las líneas crecen desde el rombo hacia afuera: cada una tiene su origen.
      tl.fromTo(
        q('[data-regla-izq]'),
        { scaleX: 0, transformOrigin: '106px 334px' },
        { scaleX: 1, duration: 0.55 },
        0.86
      )
        .fromTo(
          q('[data-regla-der]'),
          { scaleX: 0, transformOrigin: '134px 334px' },
          { scaleX: 1, duration: 0.55 },
          0.86
        )
        .fromTo(
          q('[data-rombo]'),
          { scale: 0, transformOrigin: '120px 334px' },
          { scale: 1, duration: 0.45 },
          0.92
        )
        // Sólo opacidad en los tspan: transform sobre <tspan> no es confiable
        // fuera de Chrome, y un stagger de letras se lee igual de bien así.
        .fromTo(
          q('[data-firma] tspan'),
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.026 },
          0.9
        );

      // 5 · Salida: el conjunto escala apenas y el overlay se parte al medio.
      tl.to(q('[data-lockup]'), { scale: 1.06, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.5)
        .to(
          q('[data-cortina]'),
          { scaleY: 0, duration: 0.62, ease: 'expo.inOut', stagger: 0.05, transformOrigin: 'center top' },
          1.62
        )
        // El hero arranca ANTES de que la cortina termine de irse: eso es el handoff.
        .add(avisar, 1.78)
        .add(cerrar);

      return () => window.clearTimeout(rescate);
    },
    { scope: raiz }
  );

  return (
    <div
      ref={raiz}
      data-preloader
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] hidden items-center justify-center"
    >
      {/* Dos cortinas: la salida es un corte vertical, no un fade. */}
      <div data-cortina className="absolute inset-y-0 left-0 w-1/2 bg-ink" />
      <div data-cortina className="absolute inset-y-0 right-0 w-1/2 bg-ink" />

      <svg
        data-lockup
        viewBox="-4 -12 248 400"
        className="relative w-[min(46vw,15rem)] max-w-[62vh]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="pre-clip-oro">
            <rect data-clip-oro x="90" y="-14" width="70" height="0" />
          </clipPath>
          <clipPath id="pre-clip-l">
            <rect data-clip-letra x="0" y="182" width="248" height="0" />
          </clipPath>
          <clipPath id="pre-clip-g">
            <rect data-clip-letra x="0" y="182" width="248" height="0" />
          </clipPath>
          <clipPath id="pre-clip-a">
            <rect data-clip-letra x="0" y="182" width="248" height="0" />
          </clipPath>
        </defs>

        <path data-hex-izq d={LGA_PATHS.hexIzq} fill={LGA_NEGRO} />
        <path data-hex-der d={LGA_PATHS.hexDer} fill={LGA_NEGRO} />
        <g clipPath="url(#pre-clip-oro)">
          <path d={LGA_PATHS.oro} fill={LGA_DORADO} />
        </g>

        <g
          fill="#FFFFFF"
          fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
          fontSize="122"
          fontWeight="600"
          textAnchor="middle"
        >
          <text x="61" y="170" clipPath="url(#pre-clip-l)">
            L
          </text>
          <text x="124" y="170" clipPath="url(#pre-clip-g)">
            G
          </text>
          <text x="187" y="170" clipPath="url(#pre-clip-a)">
            A
          </text>
        </g>

        <g data-firma fill="#FFFFFF">
          <text
            x="120"
            y="316"
            fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
            fontSize="42"
            textAnchor="middle"
            style={{ letterSpacing: '0.14em' }}
          >
            {'LEGAL GROUP'.split('').map((c, i) => (
              <tspan key={i}>{c}</tspan>
            ))}
          </text>
          <text
            x="120"
            y="376"
            fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
            fontSize="30"
            textAnchor="middle"
            style={{ letterSpacing: '0.3em' }}
          >
            {'ABOGADOS'.split('').map((c, i) => (
              <tspan key={i}>{c}</tspan>
            ))}
          </text>
        </g>

        <g stroke={LGA_DORADO} strokeWidth="1.6">
          <line data-regla-izq x1="22" y1="334" x2="106" y2="334" />
          <line data-regla-der x1="134" y1="334" x2="218" y2="334" />
        </g>
        <path data-rombo d={LGA_PATHS.rombo} fill={LGA_DORADO} />
      </svg>
    </div>
  );
}
