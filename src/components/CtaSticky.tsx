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
 * De `md` para arriba: el botón flotante de WhatsApp, abajo a la derecha,
 * con el logo oficial en blanco sobre el verde de la marca (#25D366). Lo pidió
 * la clienta (24/9/2026, "así lo ven más directo") y va sólo donde no está la
 * barra, porque en mobile serían dos accesos fijos a WhatsApp uno encima del
 * otro. Siempre visible: es el patrón que la gente reconoce. Ojo: blanco
 * sobre ese verde da 1,9:1, por debajo del 3:1 de WCAG para gráficos, y es
 * inherente a los colores de la marca; Lighthouse no lo audita.
 */
export function CtaSticky({ mensaje, area }: { mensaje: string; area: string }) {
  const barra = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useGSAP(
    () => {
      const el = barra.current;
      if (!el) return;
      const st = ScrollTrigger.create({
        start: 400,
        end: 'max',
        onToggle: (self) => {
          setVisible(self.isActive);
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
        className="fixed bottom-7 right-7 z-[90] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out hover:scale-105 active:translate-y-[1px] md:flex lg:bottom-8 lg:right-8"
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
