'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { WhatsappLink, TelLink, IconoWhatsapp } from './ContactoLinks';

/**
 * Los CTA fijos de la página, con el mensaje y el área de cada landing.
 *
 * En mobile: barra inferior con WhatsApp y llamar. Aparece a los 400px de
 * scroll, cuando la persona ya leyó algo, y está oculta con `md:hidden`.
 *
 * En todos los anchos: el botón flotante de WhatsApp, abajo a la derecha,
 * con el logo oficial en blanco sobre el verde de la marca (#25D366). Lo pidió
 * la clienta (24/9/2026, "así lo ven más directo"). Siempre visible: es el
 * patrón que la gente reconoce. En mobile convive con la barra: primero iba
 * sólo en desktop, pero Lautaro lo quiso también en el celular ("la barra hay
 * que buscarla, y abajo a la derecha por qué no"), así que cuando la barra
 * entra en pantalla el globo sube lo que ella mide y no queda tapado. Ojo:
 * blanco sobre ese verde da 1,9:1, por debajo del 3:1 de WCAG para gráficos,
 * y es inherente a los colores de la marca; Lighthouse no lo audita.
 */
export function CtaSticky({ mensaje, area }: { mensaje: string; area: string }) {
  const barra = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  /** Cuánto sube el globo mientras la barra está en pantalla (0 en desktop: la barra es display:none). */
  const [subida, setSubida] = useState(0);

  useGSAP(
    () => {
      const el = barra.current;
      if (!el) return;
      /* La clase `translate-y-[130%]` escribe la propiedad CSS `translate`
         (Tailwind v4), y GSAP la absorbe como píxeles en `y` (96px), no como
         `yPercent`. Con eso, el tween a `yPercent: 0` no movía nada —yPercent
         ya era 0— y la barra nunca apareció, en producción tampoco (medido
         el 24/9/2026: `el._gsap` daba yPercent 0 e y 96px, top 866 en un
         viewport de 844). Acá se toma el control: y a 0 y el 130% en yPercent,
         que es lo que los tweens animan. La clase queda para el primer paint
         sin JS, que es lo único que tiene que hacer. */
      gsap.set(el, { y: 0, yPercent: 130 });
      const st = ScrollTrigger.create({
        start: 400,
        end: 'max',
        onToggle: (self) => {
          setVisible(self.isActive);
          setSubida(self.isActive && el.offsetHeight > 0 ? el.offsetHeight + 12 : 0);
          gsap.to(el, {
            yPercent: self.isActive ? 0 : 130,
            duration: 0.45,
            ease: self.isActive ? 'expo.out' : 'power2.in',
          });
        },
      });
      return () => st.kill();
    },
    { scope: barra }
  );

  return (
    <>
      <WhatsappLink
        mensaje={mensaje}
        area={area}
        ubicacion="flotante"
        className="fixed bottom-5 right-5 z-[90] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-[transform,bottom] duration-[300ms,450ms] ease-out hover:scale-105 active:translate-y-[1px] md:bottom-7 md:right-7 md:h-14 md:w-14 lg:bottom-8 lg:right-8"
        style={subida ? { bottom: subida } : undefined}
      >
        <IconoWhatsapp className="h-7 w-7" />
        <span className="sr-only">Consultar por WhatsApp</span>
      </WhatsappLink>

      <div
        ref={barra}
        aria-hidden={!visible}
        className="fixed inset-x-0 bottom-0 z-[100] translate-y-[130%] border-t border-line-dark bg-ink md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-[1.6fr_1fr]">
          <WhatsappLink
            mensaje={mensaje}
            area={area}
            ubicacion="sticky-mobile"
            className="flex items-center justify-center gap-2 bg-gold px-4 py-4 font-display text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Consultar por WhatsApp
          </WhatsappLink>
          <TelLink
            area={area}
            ubicacion="sticky-mobile"
            className="flex items-center justify-center gap-2 px-4 py-4 font-display text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white"
          >
            Llamar
          </TelLink>
        </div>
      </div>
    </>
  );
}
