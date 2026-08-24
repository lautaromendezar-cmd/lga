'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { WhatsappLink, TelLink } from './ContactoLinks';

/**
 * Barra fija inferior en mobile: WhatsApp y llamar.
 *
 * Aparece a los 400px de scroll, cuando la persona ya leyó algo. En desktop no
 * existe (los CTA del cuerpo alcanzan) y por eso está oculta con `md:hidden`.
 * Suma padding-bottom al body mientras está visible, así no tapa el footer.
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
  );
}
