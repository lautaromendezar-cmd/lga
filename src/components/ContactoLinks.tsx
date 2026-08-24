'use client';

import { useEffect, useState, type ReactNode } from 'react';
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
