'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { estudio } from '@/data/estudio';
import { trackContacto, utmsDeLaUrl } from '@/lib/tracking';

const BASE_WA = `https://wa.me/${estudio.contacto.whatsappE164}`;

/**
 * Resumen legible de la campaña, para pegar al final del mensaje de WhatsApp.
 *
 * wa.me no acepta parámetros propios más allá de `text`, así que la única forma
 * de que la atribución sobreviva el salto a WhatsApp es meterla dentro del
 * mensaje. Queda una línea corta al pie, separada del texto de la persona.
 */
function refDeCampania(search: string): string {
  const utms = new URLSearchParams(utmsDeLaUrl(search));
  if (![...utms.keys()].length) return '';
  const partes = [
    utms.get('utm_source'),
    utms.get('utm_medium'),
    utms.get('utm_campaign'),
    utms.get('utm_term'),
  ].filter(Boolean);
  if (!partes.length && utms.get('gclid')) partes.push('google-ads');
  if (!partes.length) return '';
  return `\n\n—\nRef. web: ${partes.join(' / ')}`;
}

interface WhatsappProps {
  mensaje: string;
  /** Área de origen: es lo que permite optimizar la campaña por landing. */
  area: string;
  /** Dónde estaba el botón: hero, cta-final, header, sticky, footer. */
  ubicacion: string;
  className?: string;
  /** El botón flotante lo usa para subir por encima de la barra mobile. */
  style?: CSSProperties;
  children: ReactNode;
  /** Se pasa a MagneticButton cuando el CTA es principal. */
  onMouseMove?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onMouseLeave?: () => void;
}

export function WhatsappLink({
  mensaje,
  area,
  ubicacion,
  className,
  children,
  ...resto
}: WhatsappProps) {
  // El href del servidor ya es válido: sin JS el link funciona igual.
  const [href, setHref] = useState(`${BASE_WA}?text=${encodeURIComponent(mensaje)}`);

  useEffect(() => {
    const ref = refDeCampania(window.location.search);
    setHref(`${BASE_WA}?text=${encodeURIComponent(mensaje + ref)}`);
  }, [mensaje]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp"
      className={className}
      onClick={() => trackContacto('whatsapp', area, ubicacion)}
      {...resto}
    >
      {children}
    </a>
  );
}

interface TelProps {
  area: string;
  ubicacion: string;
  className?: string;
  children: ReactNode;
}

export function TelLink({ area, ubicacion, className, children }: TelProps) {
  return (
    <a
      href={`tel:${estudio.contacto.telefonoLink}`}
      data-track="tel"
      className={className}
      onClick={() => trackContacto('tel', area, ubicacion)}
    >
      {children}
    </a>
  );
}

/**
 * Logo de WhatsApp, path de Simple Icons: es una marca ajena y tiene que ser
 * el logo real, no uno dibujado a mano. Toma el color del padre
 * (currentColor); el botón flotante lo pinta en blanco sobre el verde
 * oficial. La clienta lo pidió en verde en el footer (24/9/2026) y Lautaro
 * prefirió dejar el footer como estaba y darle el flotante.
 */
export function IconoWhatsapp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function MailLink({ area, ubicacion, className, children }: TelProps) {
  const mail = estudio.contacto.mail;
  // Sin mail confirmado no se publica un mailto roto.
  if (mail.startsWith('{{FALTA')) {
    return <span className={className}>{children}</span>;
  }
  return (
    <a
      href={`mailto:${mail}`}
      data-track="mail"
      className={className}
      onClick={() => trackContacto('mail', area, ubicacion)}
    >
      {children}
    </a>
  );
}

export function InstagramLink({ area, ubicacion, className, children }: TelProps) {
  return (
    <a
      href={estudio.contacto.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-track="instagram"
      className={className}
      onClick={() => trackContacto('instagram', area, ubicacion)}
    >
      {children}
    </a>
  );
}
