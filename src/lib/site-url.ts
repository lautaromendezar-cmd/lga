/**
 * URL canónica del sitio.
 *
 * Vive en su propio módulo y no en `src/data/sitio.ts` a propósito: ahí también
 * está `nav`, que importa el Header (componente cliente), así que ese archivo
 * entero termina en el bundle del navegador. Acá se leen variables de entorno
 * que NO son `NEXT_PUBLIC_`, y sólo la importan Server Components.
 *
 * Dos cosas que se aprendieron rompiendo el build:
 *
 * 1. `??` sólo cae al valor por defecto con `undefined`. Si la variable existe
 *    en Vercel con el valor vacío, `??` devuelve la cadena vacía, y
 *    `new URL('')` tira `ERR_INVALID_URL` y voltea el build entero. Por eso acá
 *    se descarta cualquier valor que quede vacío después de recortarlo, y todo
 *    pasa por un `try/catch`: esta función no puede tirar nunca.
 *
 * 2. Sin variable configurada, antes de inventar un dominio conviene usar el
 *    host real del proyecto en Vercel. Un canonical apuntando a un dominio que
 *    todavía no existe es peor que uno apuntando al `.vercel.app`: Google no
 *    resuelve el primero y descarta la página.
 */

/** Dominio previsto del estudio. Es el último recurso, no el primero. */
const DOMINIO_PREVISTO = 'https://www.legalgroupabogados.com.ar';

/** Normaliza a un origen válido, o `null` si el valor no sirve. */
function comoOrigen(valor: string | undefined): string | null {
  const limpio = (valor ?? '').trim();
  if (!limpio) return null;
  const conEsquema = /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`;
  try {
    return new URL(conEsquema).origin;
  } catch {
    return null;
  }
}

function resolver(): string {
  return (
    // 1 · Lo que se haya configurado explícitamente.
    comoOrigen(process.env.NEXT_PUBLIC_SITE_URL) ??
    // 2 · El dominio de producción real del proyecto en Vercel. También se usa
    //     en los previews, para que sus canonicals apunten a producción.
    comoOrigen(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    // 3 · Recién ahora, el dominio previsto.
    DOMINIO_PREVISTO
  );
}

export const SITE_URL = resolver();
