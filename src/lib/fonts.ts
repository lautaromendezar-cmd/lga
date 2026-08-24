import localFont from 'next/font/local';

/**
 * Fuentes self-hosted en /public/fonts. Nada de Google Fonts por CDN: evita un
 * origen extra en el critical path y una request de terceros.
 *
 * Satoshi para títulos y UI (variable: un archivo cubre 300-900), Krub para
 * el cuerpo. Historia: Cormorant leía como plantilla → Inter era la default de
 * media web → Archivo semi-expandida no convenció a Lautaro (24/8/2026: "no me
 * gusta el estilo y me parece enorme"). Satoshi es el punto medio: grotesca
 * moderna con carácter propio, sin el ancho de Archivo ni la neutralidad
 * total de Inter. Licencia Fontshare (ITF FFL), libre para uso comercial.
 *
 * Krub no es variable, así que van dos cortes.
 */
export const satoshi = localFont({
  src: [{ path: '../../public/fonts/satoshi-var.woff2', weight: '300 900', style: 'normal' }],
  variable: '--font-satoshi',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
  adjustFontFallback: 'Arial',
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
