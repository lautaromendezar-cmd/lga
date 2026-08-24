'use client';

import { useEffect, useRef, useState } from 'react';
import { menosMovimiento } from '@/lib/gsap';

/**
 * Video de fondo del hero.
 *
 * El elemento `<video>` NO se renderiza en el servidor a propósito. Con
 * `autoplay` puesto desde el HTML, el navegador se lo lleva a descargar junto
 * con todo lo demás y le compite el ancho de banda a la imagen y a la fuente
 * del hero, que es lo que define el LCP. Acá se monta recién después del
 * `load`, cuando lo importante ya está en pantalla.
 *
 * Además no se carga nunca cuando:
 *  - el visitante pidió menos movimiento (queda el póster fijo);
 *  - el navegador informa ahorro de datos;
 *  - la conexión declarada no es 4G o mejor.
 *
 * En todos esos casos se ve la textura del póster, que es lo mismo que había
 * antes del video. Nunca hay un hueco.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const [montar, setMontar] = useState(false);
  const [visible, setVisible] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (menosMovimiento()) return;

    const conexion = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conexion?.saveData) return;
    if (conexion?.effectiveType && conexion.effectiveType !== '4g') return;

    const arrancar = () => setMontar(true);
    if (document.readyState === 'complete') {
      arrancar();
      return;
    }
    window.addEventListener('load', arrancar, { once: true });
    return () => window.removeEventListener('load', arrancar);
  }, []);

  // Un video que sigue corriendo fuera de pantalla gasta batería y CPU al
  // pedo: cuando el hero sale del viewport se pausa solo.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada) return;
        if (entrada.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [montar]);

  if (!montar) return null;

  return (
    <video
      ref={video}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden="true"
      onCanPlay={() => setVisible(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
