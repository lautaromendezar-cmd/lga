'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, useGSAP, menosMovimiento } from '@/lib/gsap';
import { LogoHeader } from './Logo';
import { WhatsappLink } from './ContactoLinks';
import { nav } from '@/data/sitio';
import { estudio } from '@/data/estudio';

const MENSAJE = 'Hola, quería hacer una consulta con el estudio.';

/**
 * Header fijo.
 *
 * Todas las páginas abren con un bloque negro, así que el header arranca
 * transparente con texto blanco y pasa a fondo claro cuando el hero queda atrás.
 * El cambio lo dispara un ScrollTrigger, no un listener de scroll suelto: así
 * comparte el reloj de Lenis y no hay medio frame de desfasaje.
 */
export function Header() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [pegado, setPegado] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const botonMenu = useRef<HTMLButtonElement>(null);

  // Cerrar el menú al navegar.
  useEffect(() => {
    setAbierto(false);
  }, [pathname]);

  // Escape cierra y devuelve el foco al botón.
  useEffect(() => {
    if (!abierto) return;
    const alTeclado = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        botonMenu.current?.focus();
      }
    };
    document.addEventListener('keydown', alTeclado);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', alTeclado);
      document.body.style.overflow = '';
    };
  }, [abierto]);

  useGSAP(
    () => {
      // start/end numéricos: es la posición de scroll en px, sin depender de
      // ningún trigger del DOM. A los 90px el hero ya quedó atrás.
      //
      // El end NO puede ser 'max' NI `maxScroll + 1`. Un ScrollTrigger está
      // activo mientras `scroll >= start && scroll < end`. Con 'max' se
      // apagaba en el último pixel de scroll (medido en /penal: a 4953px
      // blanco, a 5153px transparente). Con `maxScroll + 1` calculado en el
      // refresh pasaba algo peor e intermitente: si el documento se ACHICA
      // después (un acordeón de la FAQ que se cierra, un layout que asienta),
      // el end queda viejo, el scroll lo supera y el header volvía a
      // transparente en medio de una sección blanca. Acá no hay "final":
      // pasados los 90px el header es claro para siempre, así que el end es
      // sencillamente infinito y ningún cambio de alto lo puede vencer.
      const st = ScrollTrigger.create({
        start: 90,
        end: Number.MAX_SAFE_INTEGER,
        onToggle: (self) => setPegado(self.isActive),
      });
      setPegado(window.scrollY > 90);
      return () => st.kill();
    },
    { dependencies: [pathname] }
  );

  // Apertura del panel mobile: los links entran escalonados.
  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      if (menosMovimiento()) {
        gsap.set(el, { autoAlpha: abierto ? 1 : 0 });
        return;
      }
      if (abierto) {
        gsap.set(el, { autoAlpha: 1, pointerEvents: 'auto' });
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' }
        );
        gsap.fromTo(
          el.querySelectorAll('[data-menu-item]'),
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.06, delay: 0.12 }
        );
      } else {
        gsap.to(el, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.42,
          ease: 'expo.in',
          onComplete: () => gsap.set(el, { autoAlpha: 0, pointerEvents: 'none' }),
        });
      }
    },
    { dependencies: [abierto], scope: panel }
  );

  const claro = pegado && !abierto;

  return (
    <>
      <header
        /* El fondo y los textos cambian A LA VEZ (300ms los dos). Antes el
           fondo iba a 500ms y los textos a los 150ms default: al cruzar el
           umbral los links ya eran negros sobre un fondo todavía
           transparente, y durante un tercio de segundo no se leía nada. */
        className={`fixed inset-x-0 top-0 z-[120] transition-[background-color,border-color,box-shadow] duration-300 ${
          claro
            ? 'border-b border-line bg-white/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="lga-container flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${estudio.nombre}, inicio`}
            className="shrink-0"
            onClick={() => setAbierto(false)}
          >
            <LogoHeader oscuro={!claro} />
          </Link>

          {/* La nav y el botón van juntos, apoyados contra el margen derecho,
              y no la nav centrada con el botón suelto en la punta. Es el
              reordenamiento que pidió Lautaro sobre la referencia de Oris: el
              logotipo solo a la izquierda y todo lo navegable agrupado del
              otro lado, que además lee como un bloque y no como tres cosas
              repartidas. */}
          <div className="flex items-center gap-8 lg:gap-10">
            <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
              {nav.slice(1).map((item) => {
                const activo = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={activo ? 'page' : undefined}
                    className={`relative py-1 font-display text-[0.78rem] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${
                      claro ? 'text-ink hover:text-gold-ink' : 'text-white hover:text-gold'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${
                        activo ? 'w-full' : 'w-0'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <WhatsappLink
                mensaje={MENSAJE}
                area="header"
                ubicacion="header"
                className={`hidden rounded-xs px-6 py-3 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:inline-flex ${
                  claro
                    ? 'bg-ink text-white hover:bg-gold-ink'
                    : 'border border-gold/70 text-white hover:bg-gold hover:text-ink'
                }`}
              >
                WhatsApp
              </WhatsappLink>

              <button
                ref={botonMenu}
                type="button"
                onClick={() => setAbierto((v) => !v)}
                aria-expanded={abierto}
                aria-controls="menu-mobile"
                className={`relative z-10 flex h-11 w-11 items-center justify-center lg:hidden ${
                  abierto || !claro ? 'text-white' : 'text-ink'
                }`}
              >
                <span className="sr-only">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
                <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                  <span
                    className={`block h-px w-full bg-current transition-transform duration-300 ${
                      abierto ? 'translate-y-[6px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-px w-full bg-current transition-opacity duration-200 ${
                      abierto ? 'opacity-0' : ''
                    }`}
                  />
                  <span
                    className={`block h-px w-full bg-current transition-transform duration-300 ${
                      abierto ? '-translate-y-[6px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Panel mobile */}
      <div
        id="menu-mobile"
        ref={panel}
        aria-hidden={!abierto}
        className="on-ink lga-trama invisible fixed inset-0 z-[110] flex flex-col justify-center bg-ink lg:hidden"
        style={{ pointerEvents: abierto ? 'auto' : 'none' }}
      >
        <nav aria-label="Menú" className="lga-container">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  data-menu-item
                  tabIndex={abierto ? 0 : -1}
                  className="block py-2 lga-display text-[clamp(2rem,10vw,3.25rem)] text-white transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line-dark pt-8">
            <p className="lga-eyebrow">Contacto directo</p>
            <WhatsappLink
              mensaje={MENSAJE}
              area="menu-mobile"
              ubicacion="menu-mobile"
              className="mt-3 inline-block lga-display text-3xl text-gold"
            >
              {estudio.contacto.whatsapp}
            </WhatsappLink>
            <p className="mt-4 text-sm text-[#a5a5aa]">
              {estudio.horario.texto} · {estudio.horario.guardia}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
