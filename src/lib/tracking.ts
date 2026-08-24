/**
 * Capa de medición.
 *
 * Un solo punto de entrada (`trackEvent`) que empuja al dataLayer de GTM.
 * Los componentes no llaman a gtag ni conocen ningún ID: si mañana se cambia
 * de GTM a otra cosa, se cambia acá.
 *
 * El ID del contenedor viene de NEXT_PUBLIC_GTM_ID. Si no está definido, no se
 * inyecta GTM y `trackEvent` no hace nada: el sitio funciona igual y no rompe
 * en desarrollo ni en un preview sin variables.
 */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? '';

export type CanalContacto = 'whatsapp' | 'tel' | 'mail' | 'instagram';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(nombre: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: nombre, ...params });
}

/**
 * Evento de contacto. `area` permite atribuir la conversión a la landing:
 * saber si el WhatsApp salió de /penal o de /familia es lo que hace que la
 * campaña de Ads se pueda optimizar por área.
 */
export function trackContacto(canal: CanalContacto, area: string, ubicacion: string): void {
  trackEvent('contacto_click', {
    canal_contacto: canal,
    area_origen: area,
    ubicacion_cta: ubicacion,
  });
}

/**
 * Los UTM de la campaña llegan en la URL de aterrizaje y se pierden cuando el
 * visitante salta a WhatsApp. Los arrastramos al link para poder cerrar el
 * circuito de atribución del lado del estudio.
 */
export function utmsDeLaUrl(search: string): string {
  if (!search) return '';
  const entrada = new URLSearchParams(search);
  const salida = new URLSearchParams();
  for (const [clave, valor] of entrada.entries()) {
    if (/^(utm_|gclid|gbraid|wbraid|fbclid|msclkid)/i.test(clave) && valor) {
      salida.set(clave, valor);
    }
  }
  return salida.toString();
}
