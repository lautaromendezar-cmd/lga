import localFont from 'next/font/local';

/**
 * Fuentes self-hosted en /public/fonts. Nada de Google Fonts por CDN: evita un
 * origen extra en el critical path y una request de terceros.
 *
 * General Sans para títulos y UI (variable: un archivo cubre 200-700), Krub
 * para el cuerpo. Historia: Cormorant leía como plantilla → Inter era la
 * default de media web → Archivo semi-expandida no convenció a Lautaro
 * (24/8/2026: "no me gusta el estilo y me parece enorme") → Satoshi aguantó un
 * día → Lautaro pidió Aeonik (25/8/2026), que es paga (CoType Foundry), y
 * eligió General Sans como la alternativa gratuita más parecida: grotesca
 * geométrica moderna, de la misma fundición y licencia que Satoshi
 * (Fontshare, ITF FFL, libre para uso comercial).
 *
 * Krub no es variable, así que van dos cortes.
 */
export const generalSans = localFont({
  src: [
    { path: '../../public/fonts/general-sans-var.woff2', weight: '200 700', style: 'normal' },
  ],
  variable: '--font-general-sans',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

/**
 * Cormorant Garamond 600, SÓLO para la firma del logo ("LEGAL GROUP ·
 * ABOGADOS"). En el logo nuevo (24/9/2026) la firma va en esa serif, y al
 * lado del emblema no podía seguir en una grotesca: Lautaro lo marcó al
 * verlas juntas. No es tipografía del sitio (Cormorant se descartó para eso
 * por "plantilla"): es la marca, y por eso el archivo está recortado con
 * subset-font a las once letras que usa la firma (A B D E G L O P R S U,
 * 2 KB). Se identificó comparando la firma del PNG con los pesos 500, 600 y
 * 700: el 600 es el que coincide. `display: 'block'` a propósito: con 2 KB
 * no hay FOUT que valga y la firma no tiene que aparecer primero en Georgia.
 */
export const cormorantMarca = localFont({
  src: [
    { path: '../../public/fonts/cormorant-garamond-600-marca.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-cormorant-marca',
  display: 'block',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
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
