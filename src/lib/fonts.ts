import { Archivo } from 'next/font/google';
import localFont from 'next/font/local';

/**
 * Archivo para títulos y UI, Krub para el cuerpo de texto.
 *
 * Archivo entra por next/font/google, que la descarga EN EL BUILD y la sirve
 * self-hosted: en producción no hay ninguna request a Google. Es variable en
 * peso y en ancho (eje wdth): los titulares la usan semi-expandida
 * (font-variation-settings en globals.css), la UI chica queda en ancho normal.
 *
 * Reemplazó a Inter (24/8/2026): Inter es la fuente por defecto de media web
 * y era lo primero que hacía leer el sitio como plantilla. Archivo en bold
 * semi-expandida tiene el aplomo institucional que pide un estudio jurídico.
 *
 * Krub no es variable, así que van dos cortes self-hosted en /public/fonts.
 */
export const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
});

export const krub = localFont({
  src: [
    { path: '../../public/fonts/krub-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/krub-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-krub',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
  adjustFontFallback: 'Arial',
});
