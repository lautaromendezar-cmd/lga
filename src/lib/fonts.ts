import localFont from 'next/font/local';

/**
 * Fuentes self-hosted en /public/fonts. Nada de Google Fonts por CDN:
 * evita un origen extra en el critical path y una request de terceros.
 * Ambas son variables, así que un archivo cubre todo el rango de pesos.
 */
export const cormorant = localFont({
  src: [{ path: '../../public/fonts/cormorant-garamond-var.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-cormorant',
  display: 'swap',
  fallback: ['Iowan Old Style', 'Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
});

export const inter = localFont({
  src: [{ path: '../../public/fonts/inter-var.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
  adjustFontFallback: 'Arial',
});
