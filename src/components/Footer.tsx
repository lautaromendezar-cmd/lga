import Link from 'next/link';
import { MarcaLGA } from './Logo';
import { WhatsappLink, TelLink, MailLink, InstagramLink, IconoWhatsapp } from './ContactoLinks';
import { Pendiente, esPendiente } from './ui';
import { estudio } from '@/data/estudio';
import { areasPublicadas } from '@/data/areas';

const ANIO = 2026;

export function Footer({ area = 'general' }: { area?: string }) {
  const mail = estudio.contacto.mail;

  return (
    /* Negro plano, sin la trama de puntos. Es el último bloque de la página y
       el punteado sólo le agregaba ruido a una zona que es puro texto. Sigue
       en `bg-ink` (#101012), que es el negro de la paleta y el mismo del hero
       y del bloque de CTA: en #000 literal quedaría un escalón visible contra
       el CTA, que va justo arriba. */
    <footer className="on-ink border-t border-line-dark bg-ink text-white">
      <div className="lga-container py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          {/* Marca y dirección */}
          <div>
            <MarcaLGA className="h-16 w-auto" />
            <p className="mt-8 lga-display text-[length:var(--text-h3)] leading-tight text-white">
              {estudio.direccion.calle}
              <br />
              <span className="text-[#b6b6bb]">
                {estudio.direccion.piso}
                <br />
                {estudio.direccion.localidad}
              </span>
            </p>
            <p className="mt-6 text-sm leading-relaxed text-[#a5a5aa]">
              {estudio.horario.texto}
              <br />
              <span className="text-gold">{estudio.horario.guardia}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#a5a5aa]">{estudio.modalidad}</p>
          </div>

          {/* Áreas */}
          <nav aria-label="Áreas de litigio">
            <p className="lga-eyebrow">Áreas</p>
            <ul className="mt-6 space-y-3">
              {areasPublicadas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/${a.slug}`}
                    className="lga-display text-2xl text-white transition-colors hover:text-gold"
                  >
                    {a.nombre}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-2 text-sm">
              <li>
                <Link href="/estudio" className="text-[#a5a5aa] transition-colors hover:text-gold">
                  El estudio
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-[#a5a5aa] transition-colors hover:text-gold">
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal"
                  className="text-[#a5a5aa] transition-colors hover:text-gold"
                >
                  Aviso legal y privacidad
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <p className="lga-eyebrow">Contacto</p>
            <p className="mt-6">
              <WhatsappLink
                mensaje="Hola, quería hacer una consulta con el estudio."
                area={area}
                ubicacion="footer"
                className="lga-display inline-flex items-center gap-3 text-[length:var(--text-h3)] text-gold transition-colors hover:text-white"
              >
                {/* El logo va en el verde de WhatsApp aunque el número siga
                    dorado: lo pidió así la clienta ("con el color de whats"). */}
                <IconoWhatsapp className="h-[0.8em] w-[0.8em] shrink-0" />
                {estudio.contacto.whatsapp}
              </WhatsappLink>
            </p>
            <p className="mt-1 text-sm text-[#a5a5aa]">WhatsApp · el canal que preferimos</p>

            <p className="mt-6">
              <TelLink
                area={area}
                ubicacion="footer"
                className="text-[#b6b6bb] transition-colors hover:text-gold"
              >
                Llamar al {estudio.contacto.whatsapp}
              </TelLink>
            </p>

            <p className="mt-3 text-[#b6b6bb]">
              {esPendiente(mail) ? (
                <>
                  Mail: <Pendiente>{mail}</Pendiente>
                </>
              ) : (
                <MailLink area={area} ubicacion="footer" className="transition-colors hover:text-gold">
                  {mail}
                </MailLink>
              )}
            </p>

            <p className="mt-6">
              <InstagramLink
                area={area}
                ubicacion="footer"
                className="text-[#b6b6bb] transition-colors hover:text-gold"
              >
                {estudio.contacto.instagram}
              </InstagramLink>
            </p>
          </div>
        </div>

        <hr className="lga-rule mt-16" />

        <div className="mt-8 flex flex-col gap-4 text-xs text-[#8a8a90] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ANIO} {estudio.nombre}. Todos los derechos reservados.
          </p>
          <p className="max-w-xl leading-relaxed">
            La información de este sitio es orientativa y no constituye asesoramiento legal. Los
            resultados de casos anteriores no garantizan resultados futuros.
          </p>
        </div>
      </div>
    </footer>
  );
}
