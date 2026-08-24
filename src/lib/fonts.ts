import localFont from 'next/font/local';

/**
 * Fuentes self-hosted en /public/fonts. Nada de Google Fonts por CDN: evita un
 * origen extra en el critical path y una request de terceros.
 *
 * Inter para títulos y UI (variable: un archivo cubre todos los pesos), Krub
 * para el cuerpo de texto. Krub no es variable, así que van dos cortes.
 */
export const inter = localFont({
  src: [{ path: '../../public/fonts/inter-var.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-inter',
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
