'use client';

import { useRef } from 'react';
import { gsap, useGSAP, EVENTO_PRELOADER, CLAVE_PRELOADER, menosMovimiento } from '@/lib/gsap';
import { LGA_PATHS, LGA_LETRAS, LGA_NEGRO, LGA_DORADO } from './Logo';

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
 * - Duración total ~1.4 s, con el handoff al hero disparado antes del final.
 *   Era 2.15 s: el Speed Index mobile pagaba cada décima en la que se veía el
 *   logo y no el contenido, y en una landing de Ads el click ya está pagado.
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
        { attr: { y: 210, height: 0 } },
        { attr: { y: 148, height: 62 }, duration: 0.4, stagger: 0.055 }
      );

      // 2 · Los hexágonos se cierran desde los costados.
      tl.fromTo(
        q('[data-hex-izq]'),
        { xPercent: -70, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.4 },
        0.2
      ).fromTo(
        q('[data-hex-der]'),
        { xPercent: 70, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.4 },
        0.2
      );

      // 3 · Wipe vertical del panel dorado.
      tl.fromTo(
        q('[data-clip-oro]'),
        { attr: { y: 68, height: 0 } },
        { attr: { y: 68, height: 210 }, duration: 0.38 },
        0.28
      );

      // 4 · Regla, rombo y firma, con stagger de letras.
      // Las líneas crecen desde el rombo hacia afuera: cada una tiene su origen.
      tl.fromTo(
        q('[data-regla-izq]'),
        { scaleX: 0, transformOrigin: '106px 332px' },
        { scaleX: 1, duration: 0.4 },
        0.52
      )
        .fromTo(
          q('[data-regla-der]'),
          { scaleX: 0, transformOrigin: '134px 332px' },
          { scaleX: 1, duration: 0.4 },
          0.52
        )
        .fromTo(
          q('[data-rombo]'),
          { scale: 0, transformOrigin: '120px 332px' },
          { scale: 1, duration: 0.32 },
          0.56
        )
        // Sólo opacidad en los tspan: transform sobre <tspan> no es confiable
        // fuera de Chrome, y un stagger de letras se lee igual de bien así.
        .fromTo(
          q('[data-firma] tspan'),
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: 'power2.out', stagger: 0.016 },
          0.54
        );

      // 5 · Salida: el conjunto escala apenas y el overlay se parte al medio.
      tl.to(q('[data-lockup]'), { scale: 1.06, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.92)
        .to(
          q('[data-cortina]'),
          { scaleY: 0, duration: 0.5, ease: 'expo.inOut', stagger: 0.04, transformOrigin: 'center top' },
          1.0
        )
        // El hero arranca ANTES de que la cortina termine de irse: eso es el handoff.
        .add(avisar, 1.12)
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
        viewBox="-4 67 248 321"
        className="relative w-[min(46vw,15rem)] max-w-[62vh]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="pre-clip-oro">
            <rect data-clip-oro x="80" y="68" width="84" height="0" />
          </clipPath>
          {LGA_LETRAS.map((l, i) => (
            <clipPath key={l.ch} id={`pre-clip-${i}`}>
              <rect data-clip-letra x="0" y="210" width="248" height="0" />
            </clipPath>
          ))}
        </defs>

        <path data-hex-izq d={LGA_PATHS.hexIzq} fill={LGA_NEGRO} />
        <path data-hex-der d={LGA_PATHS.hexDer} fill={LGA_NEGRO} />
        <g clipPath="url(#pre-clip-oro)">
          <path d={LGA_PATHS.oro} fill={LGA_DORADO} />
        </g>

        {/* Las letras son paths (ver Logo.tsx): así el preloader no depende de
            que haya terminado de cargar una fuente para poder animarlas.

            El clip va en un <g> que envuelve, NO en el <path>. Puesto sobre el
            path, el rectángulo de recorte se interpreta en las coordenadas ya
            transformadas de la letra (px del PNG trazado, escalados 0.3664), y
            el reveal recorta cualquier cosa menos lo que uno quiere. Envolviendo,
            el clip queda en las coordenadas del SVG. Los números del clip (y 210
            → 148, alto 62) abrazan las letras nuevas, que van de y 153 a 206. */}
        <g fill="#FFFFFF">
          {LGA_LETRAS.map((l, i) => (
            <g key={l.ch} clipPath={`url(#pre-clip-${i})`}>
              <path d={l.d} transform={l.transform} />
            </g>
          ))}
        </g>

        {/* La firma sí es texto: es la única parte del lockup que se lee como
            palabra y no como marca. Va en `--font-marca` (Cormorant Garamond
            600, la serif del logo nuevo, 24/9/2026), muy espaciada, como está
            armada la firma del logo. El archivo pesa 2 KB y next/font lo
            precarga con display block, así que acá ya está cuando arranca la
            animación. A 24px "LEGAL GROUP" mide ~215 de los 248 del viewBox. */}
        <g data-firma fill="#FFFFFF" fontFamily="var(--font-marca), Georgia, serif" fontWeight="600">
          <text x="120" y="313" fontSize="24" textAnchor="middle" style={{ letterSpacing: '0.2em' }}>
            {'LEGAL GROUP'.split('').map((c, i) => (
              <tspan key={i}>{c}</tspan>
            ))}
          </text>
          <text x="120" y="357" fontSize="13" textAnchor="middle" style={{ letterSpacing: '0.44em' }}>
            {'ABOGADOS'.split('').map((c, i) => (
              <tspan key={i}>{c}</tspan>
            ))}
          </text>
        </g>

        <g stroke={LGA_DORADO} strokeWidth="1.6">
          <line data-regla-izq x1="34" y1="332" x2="106" y2="332" />
          <line data-regla-der x1="134" y1="332" x2="206" y2="332" />
        </g>
        <path data-rombo d={LGA_PATHS.rombo} fill={LGA_DORADO} />
      </svg>
    </div>
  );
}
